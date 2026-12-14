// Vercel serverless function: Wave Trading Lab. Team only, same login as God Bot.
//
// Environment variables (Vercel, Settings, Environment Variables):
//   Login is shared with God Bot (built-in team password): one login opens both
//   SUPABASE_URL, SUPABASE_SERVICE_KEY (or SUPABASE_SERVICE_ROLE_KEY from the Supabase Vercel integration)
//   ALPACA_KEY_ID, ALPACA_SECRET_KEY  keys from an Alpaca PAPER account (free, works from Canada)
//   CRON_SECRET                       optional, any long random string. Locks the daily run to Vercel's cron.
//   ALPACA_DATA_FEED                  optional, defaults to iex (the free feed)
//   ANTHROPIC_API_KEY or GEMINI_API_KEY  optional, writes the journal in plain English
//
// Paper trading only. Orders go to Alpaca's paper environment; there is no live trading code path.
import crypto from 'node:crypto';
import { verify } from './godbot.js';
import { adminSessionSecret } from './_lib/guard.mjs';
import * as S from '../tools/lab-service.mjs';
import * as L from '../tools/lab-core.mjs';

const COOKIE = 'gb_session';
const cookies = (req) => Object.fromEntries(String(req.headers.cookie || '').split(';').map((c) => c.trim().split('=')).filter((p) => p[0]).map(([k, ...v]) => [k, decodeURIComponent(v.join('='))]));
function safeEqual(a, b) {
  const x = crypto.createHash('sha256').update(String(a)).digest(), y = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
}
// The settings a backtest result depends on.
const fingerprint = (c) => JSON.stringify([c.strategy, c.params[c.strategy], c.symbols, c.positionPct, c.maxPositions, c.stopLossPct, c.maxHoldDays]);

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
      // Vercel Cron: once each weekday before the open. Authenticated by CRON_SECRET, not the cookie.
      if (op === 'cron') {
        // With CRON_SECRET set, Vercel proves the call is its cron. Without it, accept Vercel's cron
        // user agent: a fake call could only trigger the same once-per-day paper run, and only when armed.
        const okCron = env.CRON_SECRET ? safeEqual(req.headers.authorization || '', `Bearer ${env.CRON_SECRET}`) : /^vercel-cron\//.test(String(req.headers['user-agent'] || ''));
        if (!okCron) return res.status(401).json({ error: 'Unauthorized' });
        if (ctx.missing.length) return res.status(503).json({ error: 'Not set up' });
        return res.status(200).json(await S.runDaily(ctx, { source: 'cron' }));
      }

      if (!verify(cookies(req)[COOKIE], secret)) return res.status(401).json({ error: 'Please log in.' });
      if (op === 'whoami') return res.status(200).json({ ok: true, missing: ctx.missing, cronReady: true });
      if (ctx.missing.length) return res.status(503).json({ error: `Missing settings in Vercel: ${ctx.missing.join(', ')}.`, missing: ctx.missing });
      if (req.method === 'POST' && req.headers['x-requested-with'] !== 'wavelab') return res.status(403).json({ error: 'Bad request origin.' });

      if (op === 'state' && req.method === 'GET') return res.status(200).json({ ...(await S.state(ctx)), cronReady: true });

      if (op === 'config' && req.method === 'POST') {
        const cur = await S.load(ctx);
        const { config, errors } = L.validateConfig({ ...cur.config, ...(body.config || {}), armed: cur.config.armed, mode: 'paper' });
        if (errors.length) return res.status(400).json({ error: 'Some settings need fixing.', errors });
        const state = { ...cur.state };
        if (state.lastBacktest && state.lastBacktest.fingerprint !== fingerprint(config)) state.lastBacktest = null; // old test no longer applies
        await S.save(ctx, { config, state });
        await S.note(ctx, 'info', 'Settings changed', `${L.STRATEGIES[config.strategy].name} on ${config.symbols.length} tickers, ${config.positionPct}% per position, up to ${config.maxPositions} at once.`);
        return res.status(200).json({ ok: true, config });
      }

      if (op === 'arm' && req.method === 'POST') {
        const cur = await S.load(ctx);
        const config = { ...cur.config, armed: body.armed === true };
        await S.save(ctx, { config });
        await S.note(ctx, 'info', config.armed ? 'Armed' : 'Disarmed', config.armed ? 'The Lab will paper trade each weekday before the open.' : 'Daily runs are paused. Open positions are kept.');
        return res.status(200).json({ ok: true, armed: config.armed });
      }

      if (op === 'run' && req.method === 'POST') return res.status(200).json(await S.runDaily(ctx, { source: 'manual', force: body.force === true }));

      if (op === 'backtest' && req.method === 'POST') {
        const cur = await S.load(ctx);
        const { config, errors } = L.validateConfig({ ...cur.config, ...(body.config || {}), armed: false, mode: 'paper' });
        if (errors.length) return res.status(400).json({ error: 'Some settings need fixing.', errors });
        const out = await S.runBacktest(ctx, config, body.years);
        if (out.error) return res.status(422).json(out);
        out.summary.fingerprint = fingerprint(config);
        out.summary.isSaved = out.summary.fingerprint === fingerprint(cur.config);
        if (out.summary.isSaved) await S.save(ctx, { state: { ...cur.state, lastBacktest: { at: out.summary.at, fingerprint: out.summary.fingerprint, years: out.summary.years, outOfSample: out.summary.outOfSample, metrics: out.summary.metrics, benchMetrics: out.summary.benchMetrics } } });
        return res.status(200).json(out);
      }

      if (op === 'explain' && req.method === 'POST') {
        const summary = body.summary;
        if (!summary || typeof summary !== 'object' || JSON.stringify(summary).length > 12000) return res.status(400).json({ error: 'Run a backtest first.' });
        const text = await S.explainBacktest(ctx, summary);
        if (!text) return res.status(503).json({ error: 'Add ANTHROPIC_API_KEY or GEMINI_API_KEY in Vercel to get a written review.' });
        return res.status(200).json({ text });
      }

      if (op === 'reset' && req.method === 'POST') {
        if (body.confirm !== 'RESET') return res.status(400).json({ error: 'Type RESET to confirm.' });
        await S.reset(ctx);
        await S.note(ctx, 'info', 'Started over', 'Sold every position, cleared the journal and restarted the go-live clock.');
        return res.status(200).json({ ok: true });
      }
      return res.status(404).json({ error: 'Unknown action.' });
    } catch (e) {
      console.error('lab', op, e && e.message);
      const alpacaAuth = e && (e.status === 401 || e.status === 403) && /Alpaca/.test(e.message);
      return res.status(alpacaAuth ? 502 : 500).json({ error: alpacaAuth ? 'Alpaca refused the keys. Check ALPACA_KEY_ID and ALPACA_SECRET_KEY are from your paper account.' : 'Something went wrong on the server. Check the Vercel logs.' });
    }
  };
}

export default makeHandler();
