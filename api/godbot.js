// Vercel serverless function: God Bot 2.0 control room. Team only.
//
// Environment variables (Vercel, Settings, Environment Variables):
//   (Login) The team password is built in, stored below only as a scrypt hash. GODBOT_PASSWORD overrides it if set.
//   GODBOT_SECRET          optional. Signs the login cookie; if unset, a key derived from SUPABASE_SERVICE_KEY is used.
//   SUPABASE_URL           your Supabase project URL
//   SUPABASE_SERVICE_KEY   the service role key (Supabase, Settings, API). Server only, never in the browser.
//   HELIUS_API_KEY         a NEW Helius key (the old one was committed to GitHub)
//   GODBOT_WEBHOOK_SECRET  optional. Set the same value as the auth header on a Helius webhook pointed at
//                          https://wavegrouphq.com/api/godbot?op=webhook
//
// Paper trading only. There is no code path that signs or sends a real transaction.
import crypto from 'node:crypto';
import * as S from '../tools/godbot-service.mjs';
import * as G from '../tools/godbot-core.mjs';
import { allow, record, ipKey, storedPassword, checkHash, savePassword, adminSessionSecret } from './_lib/guard.mjs';

const COOKIE = 'gb_session', HOURS = 12;

// Built-in team password (the plain text is not stored anywhere in the code). It is used only until a new
// password is set from the admin page, which stores its hash privately in Supabase (api/_lib/guard.mjs).
const PW_SALT = 'wave-admin-v1';
const PW_HASH = 'c6add42c91c52f8b0e47dd9c5e45623f0a87c6710bd27ce21eec69b81eb81dae';
export async function passwordOk(pw, env = process.env, f = fetch) {
  if (typeof pw !== 'string' || !pw || pw.length > 200) return false;
  const stored = await storedPassword(env, f, true);
  if (stored) return checkHash(pw, stored);
  if (env.GODBOT_PASSWORD) return safeEqual(pw, env.GODBOT_PASSWORD);
  return crypto.timingSafeEqual(crypto.scryptSync(pw, PW_SALT, 32), Buffer.from(PW_HASH, 'hex'));
}
// Kept for callers that need a key without a database round trip (tests). Handlers use adminSessionSecret.
export function sessionSecret(env = process.env) {
  if (env.GODBOT_SECRET && env.GODBOT_SECRET.length >= 32) return env.GODBOT_SECRET;
  const base = env.SUPABASE_SERVICE_KEY || env.SUPABASE_SERVICE_ROLE_KEY || 'unconfigured:wave-admin';
  return crypto.createHmac('sha256', base).update('wave-session-v2:builtin').digest('hex');
}

export function sign(exp, secret) { return `${exp}.${crypto.createHmac('sha256', secret).update(String(exp)).digest('base64url')}`; }
export function verify(token, secret, now = Date.now()) {
  if (!token || !secret) return false;
  const [exp, mac] = String(token).split('.');
  if (!exp || !mac || Number(exp) < now) return false;
  const good = sign(exp, secret).split('.')[1];
  const a = Buffer.from(mac), b = Buffer.from(good);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
function safeEqual(a, b) {
  const x = crypto.createHash('sha256').update(String(a)).digest(), y = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
}
const cookies = (req) => Object.fromEntries(String(req.headers.cookie || '').split(';').map((c) => c.trim().split('=')).filter((p) => p[0]).map(([k, ...v]) => [k, decodeURIComponent(v.join('='))]));

export function makeHandler(deps = {}) {
  return async function handler(req, res) {
    const env = deps.env || process.env;
    const ctx = deps.ctx || S.makeCtx(env, deps.fetch);
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Robots-Tag', 'noindex');
    const op = String((req.query && req.query.op) || new URL(req.url || '/', 'http://x').searchParams.get('op') || '');
    const body = req.body || {};
    const secret = await adminSessionSecret(ctx.env, ctx.fetch);

    try {
      // Helius webhook: authenticated by a shared header, not the cookie.
      if (op === 'webhook') {
        if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
        if (!env.GODBOT_WEBHOOK_SECRET || !safeEqual(req.headers.authorization || '', env.GODBOT_WEBHOOK_SECRET)) return res.status(401).json({ error: 'Unauthorized' });
        if (ctx.missing.length) return res.status(503).json({ error: 'Not set up' });
        const txs = Array.isArray(body) ? body : [body];
        const mints = [...new Set(txs.flatMap((t) => G.mintsFromTx(t)))].slice(0, 10);
        const results = [];
        for (const m of mints) results.push(await S.processMint(ctx, m, 'webhook'));
        return res.status(200).json({ ok: true, checked: mints.length, results });
      }

      if (op === 'login') {
        if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
        if (req.headers['x-requested-with'] !== 'godbot') return res.status(403).json({ error: 'Bad request origin.' });
        // Wrong passwords are counted across every server copy: 5 per address per 15 minutes, 30 in total per hour.
        const lim = { env: ctx.env, fetch: ctx.fetch };
        const who = ipKey(ctx.env, req);
        if (!(await allow({ ...lim, bucket: 'admin-login', key: who, windowSec: 900, max: 5, record: false }))) return res.status(429).json({ error: 'Too many wrong passwords. Wait 15 minutes.' });
        if (!(await allow({ ...lim, bucket: 'admin-login-all', key: 'all', windowSec: 3600, max: 30, record: false }))) return res.status(429).json({ error: 'Login is paused for an hour after too many wrong passwords.' });
        if (!(await passwordOk(body.password, ctx.env, ctx.fetch))) {
          await record({ ...lim, bucket: 'admin-login', key: who });
          await record({ ...lim, bucket: 'admin-login-all', key: 'all' });
          return res.status(401).json({ error: 'Wrong password.' });
        }
        const exp = Date.now() + HOURS * 3600000;
        res.setHeader('Set-Cookie', `${COOKIE}=${encodeURIComponent(sign(exp, secret))}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${HOURS * 3600}`);
        return res.status(200).json({ ok: true });
      }
      if (op === 'logout') {
        res.setHeader('Set-Cookie', `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`);
        return res.status(200).json({ ok: true });
      }

      // Everything below needs a valid session.
      if (!verify(cookies(req)[COOKIE], secret)) return res.status(401).json({ error: 'Please log in.' });
      if (op === 'whoami') return res.status(200).json({ ok: true, missing: ctx.missing, customPassword: !!(await storedPassword(ctx.env, ctx.fetch)) });
      if (req.method === 'POST' && req.headers['x-requested-with'] !== 'godbot') return res.status(403).json({ error: 'Bad request origin.' });
      // Change the admin password. Stored as a hash in Supabase; every other session is signed out.
      if (op === 'password' && req.method === 'POST') {
        const who = ipKey(ctx.env, req), lim = { env: ctx.env, fetch: ctx.fetch };
        if (!(await allow({ ...lim, bucket: 'admin-login', key: who, windowSec: 900, max: 5, record: false }))) return res.status(429).json({ error: 'Too many wrong passwords. Wait 15 minutes.' });
        if (!(await passwordOk(body.current, ctx.env, ctx.fetch))) { await record({ ...lim, bucket: 'admin-login', key: who }); return res.status(401).json({ error: 'Your current password is wrong.' }); }
        const next = body.next;
        if (typeof next !== 'string' || next.length < 14 || next.length > 200) return res.status(400).json({ error: 'Use at least 14 characters. Four random words works well.' });
        if (next === body.current) return res.status(400).json({ error: 'Pick a password you haven\'t used here before.' });
        try { await savePassword(ctx.env, ctx.fetch, next); }
        catch (e) { return res.status(e.code === 'nodb' ? 503 : 500).json({ error: e.code === 'nodb' ? 'Add the Supabase keys in Vercel first. The new password is stored there, not in the code.' : 'Couldn\'t save the new password. Try again.' }); }
        const exp = Date.now() + HOURS * 3600000;
        res.setHeader('Set-Cookie', `${COOKIE}=${encodeURIComponent(sign(exp, await adminSessionSecret(ctx.env, ctx.fetch)))}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${HOURS * 3600}`);
        return res.status(200).json({ ok: true });
      }
      if (ctx.missing.length) return res.status(503).json({ error: `Missing settings in Vercel: ${ctx.missing.join(', ')}.`, missing: ctx.missing });

      if (op === 'state' && req.method === 'GET') return res.status(200).json(await S.state(ctx));
      if (op === 'config' && req.method === 'POST') {
        const current = await S.getConfig(ctx);
        const { config, errors } = G.validateConfig({ ...current, ...(body.config || {}), armed: current.armed });
        if (errors.length) return res.status(400).json({ error: 'Some settings are out of range.', errors });
        await S.saveConfig(ctx, config); await S.log(ctx, 'INFO', 'Settings updated');
        return res.status(200).json({ ok: true, config });
      }
      if (op === 'arm' && req.method === 'POST') {
        const cfg = await S.getConfig(ctx);
        cfg.armed = body.armed === true;
        await S.saveConfig(ctx, cfg); await S.log(ctx, cfg.armed ? 'SUCCESS' : 'INFO', cfg.armed ? 'Armed (paper trading)' : 'Disarmed');
        return res.status(200).json({ ok: true, armed: cfg.armed });
      }
      if (op === 'tick' && req.method === 'POST') return res.status(200).json(await S.tick(ctx));
      if (op === 'check' && req.method === 'POST') {
        const mint = String(body.mint || '').trim();
        if (!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(mint)) return res.status(400).json({ error: 'That doesn\'t look like a Solana token address.' });
        return res.status(200).json(await S.processMint(ctx, mint, 'manual'));
      }
      if (op === 'reset' && req.method === 'POST') {
        if (body.confirm !== 'RESET') return res.status(400).json({ error: 'Type RESET to confirm.' });
        await S.resetPaper(ctx); await S.log(ctx, 'INFO', 'Paper account reset');
        return res.status(200).json({ ok: true });
      }
      return res.status(404).json({ error: 'Unknown action.' });
    } catch (e) {
      console.error('godbot', op, e && e.message);
      return res.status(500).json({ error: 'Something went wrong on the server. Check the Vercel logs.' });
    }
  };
}

export default makeHandler();
