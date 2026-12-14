import test from 'node:test';
import assert from 'node:assert/strict';
import { makeHandler } from '../api/lab.js';
import { sign } from '../api/godbot.js';
import { adminSessionSecret } from '../api/_lib/guard.mjs';
import * as S from '../tools/lab-service.mjs';

const SECRET = 'y'.repeat(40);
const NOW = Date.parse('2026-12-14T12:10:00Z');
const env = { GODBOT_PASSWORD: 'pw', GODBOT_SECRET: SECRET, SUPABASE_URL: 'https://sb.test', SUPABASE_SERVICE_KEY: 'svc', ALPACA_KEY_ID: 'k', ALPACA_SECRET_KEY: 's', CRON_SECRET: 'c'.repeat(32) };

function tradingDays(n, end = '2026-12-11') {
  const out = []; const d = new Date(end + 'T00:00:00Z');
  while (out.length < n) { const w = d.getUTCDay(); if (w && w < 6) out.unshift(d.toISOString().slice(0, 10)); d.setUTCDate(d.getUTCDate() - 1); }
  return out;
}
// UP rises steadily (trend buy), DOWN falls (no buy), HELD crashed below its stop.
function world({ held = [], openOrders = [] } = {}) {
  const dates = tradingDays(400);
  const mk = (f) => dates.map((t, i) => { const c = f(i); return { t: t + 'T05:00:00Z', o: c, h: c * 1.01, l: c * 0.99, c }; });
  const series = { UP: mk((i) => 100 + i * 0.5), DOWN: mk((i) => 300 - i * 0.5), SPY: mk((i) => 400 + i * 0.3), HELD: mk((i) => (i < 399 ? 200 : 150)) };
  const db = { config: { symbols: ['UP', 'DOWN'] }, state: {}, journal: [] };
  const w = { db, orders: [], deletes: [], calls: [] };
  w.fetch = async (url, init = {}) => {
    const u = new URL(url), method = init.method || 'GET', body = init.body ? JSON.parse(init.body) : undefined;
    w.calls.push(`${method} ${u.host}${u.pathname}`);
    const ok = (data, status = 200) => ({ ok: true, status, json: async () => data, text: async () => (data == null ? '' : JSON.stringify(data)) });
    if (u.host === 'sb.test') {
      const table = u.pathname.split('/').pop();
      if (table === 'lab_config') { if (method === 'GET') return ok([{ config: db.config, state: db.state }]); if (body.config) db.config = body.config; if (body.state) db.state = body.state; return ok(null, 204); }
      if (table === 'lab_journal') { if (method === 'POST') { db.journal.unshift({ ...body, at: new Date(NOW).toISOString() }); return ok(null, 201); } if (method === 'DELETE') { db.journal = []; return ok(null, 204); } return ok(db.journal); }
    }
    if (u.host === 'data.alpaca.markets') {
      const syms = u.searchParams.get('symbols').split(','), start = u.searchParams.get('start');
      return ok({ bars: Object.fromEntries(syms.filter((s) => series[s]).map((s) => [s, series[s].filter((b) => b.t.slice(0, 10) >= start)])), next_page_token: null });
    }
    if (u.host === 'paper-api.alpaca.markets') {
      const p = u.pathname;
      if (p === '/v2/account') return ok({ equity: '100000', cash: '60000', last_equity: '99000', buying_power: '120000' });
      if (p === '/v2/positions' && method === 'GET') return ok(held.map((s) => ({ symbol: s, qty: '10', avg_entry_price: '200', current_price: '150', market_value: '1500', unrealized_pl: '-500', unrealized_plpc: '-0.25' })));
      if (p.startsWith('/v2/positions') && method === 'DELETE') { w.deletes.push(p); return ok({}); }
      if (p === '/v2/orders' && method === 'GET') return ok(u.searchParams.get('status') === 'open' ? openOrders : w.orders);
      if (p === '/v2/orders' && method === 'POST') { if (w.orders.some((o) => o.client_order_id === body.client_order_id)) return { ok: false, status: 422, text: async () => 'client_order_id must be unique' }; w.orders.push({ ...body, status: 'accepted' }); return ok(body); }
      if (p === '/v2/clock') return ok({ is_open: false, next_open: '2026-12-14T14:30:00Z', next_close: '2026-12-14T21:00:00Z' });
      if (p === '/v2/account/portfolio/history') return ok({ timestamp: [], equity: [] });
      if (p === '/v2/account/activities/FILL') return ok([]);
    }
    if (u.host === 'api.anthropic.com') return ok({ content: [{ type: 'text', text: 'AI journal entry.' }] });
    throw new Error('unexpected ' + url);
  };
  w.handler = (e = env) => { const ctx = S.makeCtx(e, w.fetch); ctx.now = () => NOW; return makeHandler({ env: e, ctx }); };
  return w;
}
let SESSION_KEY = null;
const cookie = () => `gb_session=${encodeURIComponent(sign(NOW + 3600e3 + 1e12, SESSION_KEY))}`;
async function call(h, op, { method = 'GET', body, headers = {} } = {}) {
  SESSION_KEY = await adminSessionSecret(env, async () => { throw new Error('offline'); });
  let status = 0, json = null;
  const res = { setHeader() {}, status(s) { status = s; return this; }, json(j) { json = j; return this; } };
  await h({ method, query: { op }, headers: { cookie: cookie(), ...(method === 'POST' ? { 'x-requested-with': 'wavelab' } : {}), ...headers }, body }, res);
  return { status, json };
}

test('the God Bot login cookie opens the Lab; no cookie, no access', async () => {
  const w = world();
  const h = w.handler();
  const r = await call(h, 'whoami');
  assert.equal(r.status, 200);
  assert.deepEqual(r.json.missing, []);
  let st = 0; await h({ method: 'GET', query: { op: 'state' }, headers: {} }, { setHeader() {}, status(s) { st = s; return this; }, json() { return this; } });
  assert.equal(st, 401);
});

test('POSTs need the custom header', async () => {
  const w = world();
  const r = await call(w.handler(), 'arm', { method: 'POST', body: { armed: true }, headers: { 'x-requested-with': 'nope' } });
  assert.equal(r.status, 403);
});

test('cron: CRON_SECRET when set, else Vercel\'s cron agent; skips while disarmed', async () => {
  const w = world();
  const h = w.handler();
  assert.equal((await call(h, 'cron', { headers: { authorization: 'Bearer wrong' } })).status, 401);
  const r = await call(h, 'cron', { headers: { authorization: `Bearer ${env.CRON_SECRET}` } });
  assert.equal(r.status, 200);
  assert.equal(r.json.skipped, 'disarmed');
  assert.equal(w.orders.length, 0);
  const { CRON_SECRET, ...noSecret } = env;
  const h2 = w.handler(noSecret);
  assert.equal((await call(h2, 'cron', { headers: { 'user-agent': 'curl/8' } })).status, 401);
  assert.equal((await call(h2, 'cron', { headers: { 'user-agent': 'vercel-cron/1.0' } })).json.skipped, 'disarmed');
});

test('the Supabase Vercel integration key name works', async () => {
  const w = world();
  const { SUPABASE_SERVICE_KEY, ...e } = env;
  const r = await call(w.handler({ ...e, SUPABASE_SERVICE_ROLE_KEY: 'svc' }), 'whoami');
  assert.deepEqual(r.json.missing, []);
});

test('daily run buys the uptrend, sells the stopped-out holding, writes the journal, and will not double trade', async () => {
  const w = world({ held: ['HELD'] });
  const h = w.handler();
  await call(h, 'arm', { method: 'POST', body: { armed: true } });
  const r = await call(h, 'cron', { headers: { authorization: `Bearer ${env.CRON_SECRET}` } });
  assert.equal(r.status, 200, JSON.stringify(r.json));
  assert.equal(r.json.date, '2026-12-11');
  assert.deepEqual(r.json.bought.map((b) => b.symbol), ['UP']);
  assert.equal(w.orders[0].client_order_id, 'wavelab-2026-12-11-UP');
  assert.equal(w.orders[0].qty, String(Math.floor(10000 / (299.5 * 1.0005 * 1.0001))));
  assert.deepEqual(r.json.sold.map((s) => [s.symbol, s.reason]), [['HELD', 'Stop loss']]);
  assert.deepEqual(w.deletes, ['/v2/positions/HELD']);
  assert.equal(w.db.state.entries.UP, '2026-12-11');
  assert.ok(w.db.state.startedAt);
  assert.match(w.db.journal[0].body, /Buy \d+ UP/);
  const again = await call(h, 'cron', { headers: { authorization: `Bearer ${env.CRON_SECRET}` } });
  assert.equal(again.json.skipped, 'already-ran');
  assert.equal(w.orders.length, 1);
});

test('the AI writes the journal when a key is set', async () => {
  const w = world();
  const h = w.handler({ ...env, ANTHROPIC_API_KEY: 'a' });
  const r = await call(h, 'run', { method: 'POST', body: {} });
  assert.equal(r.json.journal, 'AI journal entry.');
});

test('symbols with an order still waiting are left alone', async () => {
  const w = world({ openOrders: [{ symbol: 'UP', side: 'buy' }] });
  const r = await call(w.handler(), 'run', { method: 'POST', body: {} });
  assert.equal(r.json.bought.length, 0);
});

test('config: live mode is refused, borrowing is refused, and changing rules clears the old backtest', async () => {
  const w = world();
  const h = w.handler();
  const live = await call(h, 'config', { method: 'POST', body: { config: { mode: 'live' } } });
  assert.equal(live.status, 200);
  assert.equal(w.db.config.mode, 'paper');
  const lev = await call(h, 'config', { method: 'POST', body: { config: { positionPct: 40, maxPositions: 5 } } });
  assert.equal(lev.status, 400);
  const bt = await call(h, 'backtest', { method: 'POST', body: { years: 1 } });
  assert.equal(bt.status, 200, JSON.stringify(bt.json));
  assert.equal(bt.json.summary.isSaved, true);
  assert.ok(w.db.state.lastBacktest);
  assert.ok(bt.json.summary.outOfSample.m);
  assert.ok(bt.json.curve.length > 100);
  await call(h, 'config', { method: 'POST', body: { config: { stopLossPct: 5 } } });
  assert.equal(w.db.state.lastBacktest, null);
});

test('backtesting unsaved settings does not count toward go-live', async () => {
  const w = world();
  const bt = await call(w.handler(), 'backtest', { method: 'POST', body: { years: 1, config: { strategy: 'breakout' } } });
  assert.equal(bt.status, 200);
  assert.equal(bt.json.summary.isSaved, false);
  assert.equal(w.db.state.lastBacktest, undefined);
});

test('state summarizes the account and the go-live checks', async () => {
  const w = world({ held: ['HELD'] });
  const r = await call(w.handler(), 'state');
  assert.equal(r.status, 200);
  assert.equal(r.json.account.equity, 100000);
  assert.equal(r.json.positions[0].symbol, 'HELD');
  assert.equal(r.json.goLive.ready, false);
  assert.equal(r.json.goLive.checks.length, 6);
  assert.equal(r.json.config.mode, 'paper');
});

test('reset needs RESET and closes everything', async () => {
  const w = world({ held: ['HELD'] });
  const h = w.handler();
  assert.equal((await call(h, 'reset', { method: 'POST', body: {} })).status, 400);
  const r = await call(h, 'reset', { method: 'POST', body: { confirm: 'RESET' } });
  assert.equal(r.status, 200);
  assert.deepEqual(w.deletes, ['/v2/positions']);
});

test('trading always goes to the paper URL', async () => {
  const w = world();
  await call(w.handler(), 'run', { method: 'POST', body: {} });
  assert.ok(w.calls.every((c) => !c.includes('api.alpaca.markets') || c.includes('paper-api.alpaca.markets') || c.includes('data.alpaca.markets')));
});
