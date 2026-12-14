// Shared security helpers for the site's server functions.
// Files in api/_lib are not routes (Vercel skips folders that start with an underscore).
//
// Rate limits: counted in Supabase (wave-terminal, table rate_hits) so every server copy shares one count.
// If Supabase isn't configured or doesn't answer, an in-memory count per server copy is used instead.
// Visitor addresses are stored only as keyed hashes, never as raw IP addresses.
import crypto from 'node:crypto';

const sbOf = (env) => {
  const url = env.SUPABASE_URL, key = env.SUPABASE_SERVICE_KEY || env.SUPABASE_SERVICE_ROLE_KEY;
  return url && key ? { url: url.replace(/\/$/, ''), key } : null;
};
const hdrs = (key) => ({ apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' });

// Vercel sets x-real-ip and x-forwarded-for itself, so visitors can't fake them there.
export function clientIp(req) {
  return String(req.headers['x-real-ip'] || String(req.headers['x-forwarded-for'] || '').split(',')[0] || (req.socket && req.socket.remoteAddress) || 'unknown').trim().slice(0, 64);
}
export function ipKey(env, req) {
  const base = env.SUPABASE_SERVICE_KEY || env.SUPABASE_SERVICE_ROLE_KEY || env.GODBOT_SECRET || 'wave-rate-v1';
  return crypto.createHmac('sha256', base).update('ip:' + clientIp(req)).digest('hex').slice(0, 40);
}

function memory(bucket, key, windowMs, max, record) {
  const all = (globalThis.__waveRate = globalThis.__waveRate || new Map());
  const id = bucket + ':' + key, now = Date.now();
  const list = (all.get(id) || []).filter((t) => now - t < windowMs);
  if (list.length >= max) { all.set(id, list); return false; }
  if (record) list.push(now);
  all.set(id, list);
  if (all.size > 5000) for (const k of [...all.keys()].slice(0, 1000)) all.delete(k); // keep memory bounded
  return true;
}

// True if this request is within the limit. With record=false it only checks (used for login, which records failures only).
export async function allow({ env = process.env, fetch: f = fetch, bucket, key, windowSec, max, record = true }) {
  const sb = sbOf(env);
  if (sb) {
    try {
      const r = await f(`${sb.url}/rest/v1/rpc/rate_hit`, { method: 'POST', headers: hdrs(sb.key), body: JSON.stringify({ p_bucket: bucket, p_key: key, p_window_seconds: windowSec, p_max: max, p_record: record }) });
      if (r.ok) { const v = JSON.parse(await r.text()); memory(bucket, key, windowSec * 1000, Infinity, record); return v === true; }
    } catch { /* fall through */ }
  }
  return memory(bucket, key, windowSec * 1000, max, record);
}
export async function record({ env = process.env, fetch: f = fetch, bucket, key }) {
  const sb = sbOf(env);
  memory(bucket, key, 86400000, Infinity, true);
  if (!sb) return;
  try { await f(`${sb.url}/rest/v1/rpc/rate_record`, { method: 'POST', headers: hdrs(sb.key), body: JSON.stringify({ p_bucket: bucket, p_key: key }) }); } catch { /* best effort */ }
}

// ---------- Admin password (God Bot and Trading Lab) ----------
// A password set from the admin page is stored as a scrypt hash in Supabase (private, never in the code).
// Until one is set, the built-in hash in api/godbot.js is used.
const PW_N = 65536, PW_OPTS = (n) => ({ N: n, r: 8, p: 1, maxmem: 256 * 1024 * 1024 });
let cache = { at: 0, row: undefined };
export function resetAdminCache() { cache = { at: 0, row: undefined }; }
export async function storedPassword(env, f = fetch, fresh = false) {
  const sb = sbOf(env);
  if (!sb) return null;
  if (!fresh && cache.row !== undefined && Date.now() - cache.at < 30000) return cache.row;
  try {
    const r = await f(`${sb.url}/rest/v1/admin_settings?id=eq.1&select=pw_hash,pw_salt,pw_n`, { headers: hdrs(sb.key) });
    if (!r.ok) return null;
    const rows = JSON.parse(await r.text());
    cache = { at: Date.now(), row: (rows && rows[0]) || null };
    return cache.row;
  } catch { return null; }
}
export function hashPassword(pw, salt = crypto.randomBytes(16).toString('hex'), n = PW_N) {
  return { pw_hash: crypto.scryptSync(pw, salt, 32, PW_OPTS(n)).toString('hex'), pw_salt: salt, pw_n: n };
}
export function checkHash(pw, row) {
  const got = crypto.scryptSync(pw, row.pw_salt, 32, PW_OPTS(row.pw_n));
  const want = Buffer.from(row.pw_hash, 'hex');
  return got.length === want.length && crypto.timingSafeEqual(got, want);
}
export async function savePassword(env, f, pw) {
  const sb = sbOf(env);
  if (!sb) throw Object.assign(new Error('no database'), { code: 'nodb' });
  const row = { id: 1, ...hashPassword(pw), updated_at: new Date().toISOString() };
  const r = await f(`${sb.url}/rest/v1/admin_settings?on_conflict=id`, { method: 'POST', headers: { ...hdrs(sb.key), Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify(row) });
  if (!r.ok) throw new Error('save failed ' + r.status);
  cache = { at: Date.now(), row: { pw_hash: row.pw_hash, pw_salt: row.pw_salt, pw_n: row.pw_n } };
}
// The key that signs admin login cookies. It changes when the password changes, which signs out every old session.
export async function adminSessionSecret(env, f = fetch) {
  const base = env.GODBOT_SECRET && env.GODBOT_SECRET.length >= 32 ? env.GODBOT_SECRET
    : (env.SUPABASE_SERVICE_KEY || env.SUPABASE_SERVICE_ROLE_KEY || 'unconfigured:wave-admin');
  const row = await storedPassword(env, f);
  return crypto.createHmac('sha256', base).update('wave-session-v2:' + (row ? row.pw_hash.slice(0, 16) : 'builtin')).digest('hex');
}
