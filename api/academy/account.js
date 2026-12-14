// Vercel serverless function: Wave Analyst Lab accounts (sign-up, sign-in, synced progress).
// The browser only ever talks to this function; it talks to Supabase (project wave-academy, Canada).
// Tokens live in HttpOnly cookies scoped to /api/academy, so page scripts can't read them.
//
// The publishable key below is public by design: it can only do what row level security allows,
// and every table lets a signed-in learner touch only their own rows. No secret key is used here.
const SB_URL = process.env.ACADEMY_SUPABASE_URL || 'https://uaqvbeaonoeghazafffc.supabase.co';
const SB_KEY = process.env.ACADEMY_SUPABASE_KEY || 'sb_publishable_7QDUWqsNlsFIOYooyaiu1A_n18Inpme';
const SITE = 'https://wavegrouphq.com/academy';
const AT = 'wa_at', RT = 'wa_rt', MAX_STATE = 1_900_000;

const cookies = (req) => Object.fromEntries(String(req.headers.cookie || '').split(';').map((c) => c.trim().split('=')).filter((p) => p[0]).map(([k, ...v]) => [k, decodeURIComponent(v.join('='))]));
const ipOf = (req) => String((req.headers['x-forwarded-for'] || '').split(',')[0] || req.socket?.remoteAddress || 'unknown').trim();
function limited(ip, max = 10, windowMs = 15 * 60000) {
  const m = (globalThis.__acctHits = globalThis.__acctHits || new Map());
  const now = Date.now(), list = (m.get(ip) || []).filter((t) => now - t < windowMs);
  if (list.length >= max) return true;
  list.push(now); m.set(ip, list); return false;
}
const emailOk = (e) => typeof e === 'string' && e.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const pwOk = (p) => typeof p === 'string' && p.length >= 8 && p.length <= 72;

function setTokens(res, s) {
  const base = 'Path=/api/academy; HttpOnly; Secure; SameSite=Lax';
  res.setHeader('Set-Cookie', s
    ? [`${AT}=${encodeURIComponent(s.access_token)}; ${base}; Max-Age=${Math.max(60, Number(s.expires_in) || 3600)}`, `${RT}=${encodeURIComponent(s.refresh_token)}; ${base}; Max-Age=${30 * 86400}`]
    : [`${AT}=; ${base}; Max-Age=0`, `${RT}=; ${base}; Max-Age=0`]);
}

export function makeHandler(deps = {}) {
  const f = deps.fetch || fetch;
  async function sb(path, { method = 'GET', body, token, headers = {} } = {}) {
    const r = await f(SB_URL + path, {
      method,
      headers: { apikey: SB_KEY, 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...headers },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const text = await r.text();
    let json = null; try { json = text ? JSON.parse(text) : null; } catch { json = null; }
    return { ok: r.ok, status: r.status, json };
  }
  // A valid access token for this request, refreshing it if needed. Returns null when signed out.
  async function session(req, res) {
    const c = cookies(req);
    if (c[AT]) {
      const u = await sb('/auth/v1/user', { token: c[AT] });
      if (u.ok) return { token: c[AT], user: u.json };
    }
    if (c[RT]) {
      const r = await sb('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: { refresh_token: c[RT] } });
      if (r.ok && r.json && r.json.access_token) { setTokens(res, r.json); return { token: r.json.access_token, user: r.json.user }; }
      setTokens(res, null);
    }
    return null;
  }
  const authError = (r) => {
    const code = (r.json && (r.json.error_code || r.json.code)) || '';
    const msg = String((r.json && (r.json.msg || r.json.error_description || r.json.message)) || '');
    if (/email_address_not_authorized/i.test(code) || /not authorized/i.test(msg)) return 'Accounts are open to the Wave team only for now. Your progress is still saved in this browser, and you can download a backup.';
    if (/email_not_confirmed/i.test(code) || /not confirmed/i.test(msg)) return 'Please confirm your email first. Check your inbox for the link, or send it again.';
    if (/invalid_credentials|invalid_grant/i.test(code) || /invalid login/i.test(msg)) return 'That email and password don\'t match.';
    if (/user_already_exists/i.test(code) || /already registered/i.test(msg)) return 'There\'s already an account with that email. Sign in instead.';
    if (/weak_password/i.test(code)) return 'Pick a stronger password: at least 8 characters, not a common one.';
    if (r.status === 429 || /rate/i.test(code)) return 'Too many emails or tries just now. Wait a few minutes and try again.';
    return 'That didn\'t work. Please try again.';
  };

  return async function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    const op = String((req.query && req.query.op) || new URL(req.url || '/', 'http://x').searchParams.get('op') || '');
    const body = (req.body && typeof req.body === 'object') ? req.body : {};
    if (req.method === 'POST' && req.headers['x-requested-with'] !== 'wavelab-academy') return res.status(403).json({ error: 'Bad request origin.' });
    try {
      if (op === 'me' && req.method === 'GET') {
        const s = await session(req, res);
        return res.status(200).json(s ? { signedIn: true, email: s.user && s.user.email } : { signedIn: false });
      }
      if (['signup', 'login', 'resend', 'forgot'].includes(op) && req.method === 'POST' && limited(ipOf(req))) return res.status(429).json({ error: 'Too many tries. Wait 15 minutes and try again.' });

      if (op === 'signup' && req.method === 'POST') {
        const email = String(body.email || '').trim().toLowerCase();
        if (!emailOk(email)) return res.status(400).json({ error: 'Enter a valid email address.' });
        if (!pwOk(body.password)) return res.status(400).json({ error: 'Use a password of 8 to 72 characters.' });
        const r = await sb(`/auth/v1/signup?redirect_to=${encodeURIComponent(SITE)}`, { method: 'POST', body: { email, password: body.password } });
        if (!r.ok) return res.status(400).json({ error: authError(r) });
        if (r.json && r.json.access_token) { setTokens(res, r.json); return res.status(200).json({ signedIn: true, email }); }
        return res.status(200).json({ signedIn: false, confirm: true });
      }
      if (op === 'login' && req.method === 'POST') {
        const email = String(body.email || '').trim().toLowerCase();
        if (!emailOk(email) || typeof body.password !== 'string') return res.status(400).json({ error: 'Enter your email and password.' });
        const r = await sb('/auth/v1/token?grant_type=password', { method: 'POST', body: { email, password: body.password } });
        if (!r.ok || !r.json || !r.json.access_token) return res.status(401).json({ error: authError(r) });
        setTokens(res, r.json);
        return res.status(200).json({ signedIn: true, email: r.json.user && r.json.user.email });
      }
      if (op === 'resend' && req.method === 'POST') {
        const email = String(body.email || '').trim().toLowerCase();
        if (!emailOk(email)) return res.status(400).json({ error: 'Enter a valid email address.' });
        const r = await sb(`/auth/v1/resend?redirect_to=${encodeURIComponent(SITE)}`, { method: 'POST', body: { type: 'signup', email } });
        if (!r.ok && r.status === 429) return res.status(429).json({ error: authError(r) });
        return res.status(200).json({ ok: true }); // same answer either way, so emails can't be probed
      }
      if (op === 'forgot' && req.method === 'POST') {
        const email = String(body.email || '').trim().toLowerCase();
        if (!emailOk(email)) return res.status(400).json({ error: 'Enter a valid email address.' });
        const r = await sb(`/auth/v1/recover?redirect_to=${encodeURIComponent(SITE)}`, { method: 'POST', body: { email } });
        if (!r.ok && r.status === 429) return res.status(429).json({ error: authError(r) });
        return res.status(200).json({ ok: true });
      }
      // The link in a confirmation or reset email lands on /academy with tokens in the address. The page posts them here.
      if (op === 'session' && req.method === 'POST') {
        if (typeof body.access_token !== 'string' || typeof body.refresh_token !== 'string' || body.access_token.length > 4000 || body.refresh_token.length > 400) return res.status(400).json({ error: 'That link didn\'t work. Try signing in.' });
        const u = await sb('/auth/v1/user', { token: body.access_token });
        if (!u.ok) return res.status(401).json({ error: 'That link has expired. Try signing in, or ask for a new one.' });
        setTokens(res, { access_token: body.access_token, refresh_token: body.refresh_token, expires_in: Number(body.expires_in) || 3600 });
        return res.status(200).json({ signedIn: true, email: u.json && u.json.email });
      }
      if (op === 'logout' && req.method === 'POST') {
        const c = cookies(req);
        if (c[AT]) await sb('/auth/v1/logout', { method: 'POST', token: c[AT] }).catch(() => {});
        setTokens(res, null);
        return res.status(200).json({ signedIn: false });
      }

      // Everything below needs a signed-in learner.
      const s = await session(req, res);
      if (!s) return res.status(401).json({ error: 'Please sign in.' });

      if (op === 'password' && req.method === 'POST') {
        if (!pwOk(body.password)) return res.status(400).json({ error: 'Use a password of 8 to 72 characters.' });
        const r = await sb('/auth/v1/user', { method: 'PUT', token: s.token, body: { password: body.password } });
        if (!r.ok) return res.status(400).json({ error: authError(r) });
        return res.status(200).json({ ok: true });
      }
      if (op === 'state' && req.method === 'GET') {
        const r = await sb('/rest/v1/learner_state?select=data,updated_at', { token: s.token });
        if (!r.ok) throw new Error(`state read ${r.status}`);
        const row = r.json && r.json[0];
        return res.status(200).json(row ? { data: row.data, updatedAt: row.updated_at } : { data: null, updatedAt: null });
      }
      if (op === 'state' && req.method === 'POST') {
        const data = body.data;
        if (!data || typeof data !== 'object' || typeof data.lessons !== 'object') return res.status(400).json({ error: 'Nothing to save.' });
        if (JSON.stringify(data).length > MAX_STATE) return res.status(413).json({ error: 'Your progress is too large to sync. Download a backup instead.' });
        // Don't overwrite a newer copy saved from another device unless the learner chose to.
        if (!body.force) {
          const cur = await sb('/rest/v1/learner_state?select=updated_at', { token: s.token });
          const at = cur.ok && cur.json && cur.json[0] && cur.json[0].updated_at;
          if (at && at !== body.base) return res.status(409).json({ error: 'Your account has newer progress from another device.', updatedAt: at });
        }
        const r = await sb('/rest/v1/learner_state?on_conflict=user_id', {
          method: 'POST', token: s.token, headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
          body: { user_id: s.user.id, data, updated_at: new Date().toISOString() },
        });
        if (!r.ok) throw new Error(`state write ${r.status}`);
        return res.status(200).json({ updatedAt: r.json && r.json[0] && r.json[0].updated_at });
      }
      if (op === 'forget' && req.method === 'POST') {
        const r = await sb(`/rest/v1/learner_state?user_id=eq.${encodeURIComponent(s.user.id)}`, { method: 'DELETE', token: s.token, headers: { Prefer: 'return=minimal' } });
        if (!r.ok) throw new Error(`state delete ${r.status}`);
        return res.status(200).json({ ok: true });
      }
      return res.status(404).json({ error: 'Unknown action.' });
    } catch (e) {
      console.error('academy account', op, e && e.message);
      return res.status(502).json({ error: 'Accounts aren\'t reachable right now. Your progress is still saved in this browser.' });
    }
  };
}

export default makeHandler();
