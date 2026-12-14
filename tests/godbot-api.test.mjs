import test from 'node:test';
import assert from 'node:assert/strict';
import { makeHandler, sign, verify } from '../api/godbot.js';
import { adminSessionSecret, resetAdminCache } from '../api/_lib/guard.mjs';
import * as S from '../tools/godbot-service.mjs';

const SECRET = 'x'.repeat(40);
const MINT = '7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr';

// A tiny fake of Supabase REST, Helius, DexScreener and CoinGecko.
function fakeWorld({ price = 0.001, liquidityUsd = 4000, asset } = {}) {
  const db = { config: {}, logs: [], positions: [], nextId: 1, hits: [], admin: null };
  const w = { db, price, calls: [] };
  w.fetch = async (url, init = {}) => {
    const u = new URL(url), method = init.method || 'GET';
    const body = init.body ? JSON.parse(init.body) : undefined;
    w.calls.push(`${method} ${u.host}${u.pathname}`);
    const ok = (data, status = 200) => ({ ok: true, status, json: async () => data, text: async () => JSON.stringify(data) });
    if (u.host === 'sb.test') {
      const table = u.pathname.split('/').pop();
      if (u.pathname === '/rest/v1/rpc/rate_hit') {
        const n = db.hits.filter((x) => x.b === body.p_bucket && x.k === body.p_key && Date.now() - x.t < body.p_window_seconds * 1000).length;
        if (n >= body.p_max) return ok(false);
        if (body.p_record) db.hits.push({ b: body.p_bucket, k: body.p_key, t: Date.now() });
        return ok(true);
      }
      if (u.pathname === '/rest/v1/rpc/rate_record') { db.hits.push({ b: body.p_bucket, k: body.p_key, t: Date.now() }); return ok(null, 204); }
      if (table === 'admin_settings') {
        if (method === 'GET') return ok(db.admin ? [db.admin] : []);
        db.admin = { pw_hash: body.pw_hash, pw_salt: body.pw_salt, pw_n: body.pw_n }; return ok(null, 201);
      }
      if (table === 'godbot_config') {
        if (method === 'GET') return ok([{ config: db.config }]);
        db.config = body.config; return ok(null, 204);
      }
      if (table === 'godbot_logs') {
        if (method === 'POST') { db.logs.unshift({ ...body, at: new Date().toISOString() }); return ok(null, 201); }
        if (method === 'DELETE') { db.logs = []; return ok(null, 204); }
        return ok(db.logs.slice(0, 100));
      }
      if (table === 'godbot_positions') {
        if (method === 'POST') { const row = { ...body, id: db.nextId++ }; db.positions.push(row); return ok([row], 201); }
        if (method === 'PATCH') { const id = Number(u.searchParams.get('id').split('.')[1]); const i = db.positions.findIndex((p) => p.id === id); db.positions[i] = { ...db.positions[i], ...body }; return ok(null, 204); }
        if (method === 'DELETE') { db.positions = []; return ok(null, 204); }
        const st = u.searchParams.get('status');
        return ok(db.positions.filter((p) => !st || p.status === st.split('.')[1]));
      }
    }
    if (u.host === 'mainnet.helius-rpc.com') {
      if (body.method === 'getAsset') return ok({ result: asset === undefined ? { id: MINT, content: { metadata: { name: 'Frog', symbol: 'FRG' } }, token_info: { mint_authority: null, freeze_authority: null, supply: 1e15, decimals: 6 } } : asset });
      if (body.method === 'getTokenAccounts') return ok({ result: { token_accounts: Array.from({ length: 40 }, () => ({})) } });
      if (body.method === 'getTokenLargestAccounts') return ok({ result: { value: [{ uiAmount: 5e8 }, { uiAmount: 5e7 }] } });
    }
    if (u.host === 'api.coingecko.com') return ok({ solana: { usd: 200 } });
    if (u.host === 'api.dexscreener.com') return ok({ pairs: w.price ? [{ chainId: 'solana', priceUsd: String(w.price), liquidity: { usd: liquidityUsd }, pairAddress: 'P' }] : [] });
    throw new Error('unexpected ' + url);
  };
  return w;
}
const ENV = { GODBOT_PASSWORD: 'hunter2', GODBOT_SECRET: SECRET, SUPABASE_URL: 'https://sb.test', SUPABASE_SERVICE_KEY: 'svc', HELIUS_API_KEY: 'h', GODBOT_WEBHOOK_SECRET: 'whsec' };
function res() { const r = { code: 0, body: null, headers: {} }; r.status = (c) => (r.code = c, r); r.json = (b) => (r.body = b, r); r.setHeader = (k, v) => { r.headers[k] = v; }; return r; }
const call = async (h, { op, method = 'GET', body, cookie, headers = {}, ip = '9.9.9.9' }) => {
  const r = res();
  await h({ method, query: { op }, body, url: `/api/godbot?op=${op}`, headers: { 'x-forwarded-for': ip, ...(cookie ? { cookie } : {}), ...(method === 'POST' ? { 'x-requested-with': 'godbot' } : {}), ...headers }, socket: {} }, r);
  return r;
};

test('session tokens sign, verify and expire', () => {
  const t = sign(Date.now() + 1000, SECRET);
  assert.equal(verify(t, SECRET), true);
  assert.equal(verify(t, 'y'.repeat(40)), false);
  assert.equal(verify(t.slice(0, -1) + (t.endsWith('A') ? 'B' : 'A'), SECRET), false);
  assert.equal(verify(sign(Date.now() - 1, SECRET), SECRET), false);
  assert.equal(verify(undefined, SECRET), false);
});

test('login: wrong password, rate limit, and a working cookie', async () => {
  const w = fakeWorld(), h = makeHandler({ env: ENV, fetch: w.fetch });
  assert.equal((await call(h, { op: 'state' })).code, 401);
  assert.equal((await call(h, { op: 'login', method: 'POST', body: { password: 'nope' }, ip: '1.0.0.1' })).code, 401);
  const ok = await call(h, { op: 'login', method: 'POST', body: { password: 'hunter2' }, ip: '1.0.0.1' });
  assert.equal(ok.code, 200);
  const sc = ok.headers['Set-Cookie'];
  assert.match(sc, /HttpOnly; Secure; SameSite=Strict/);
  const cookie = sc.split(';')[0];
  assert.equal((await call(h, { op: 'state', cookie })).code, 200);
  for (let i = 0; i < 5; i++) await call(h, { op: 'login', method: 'POST', body: { password: 'x' }, ip: '1.0.0.2' });
  assert.equal((await call(h, { op: 'login', method: 'POST', body: { password: 'hunter2' }, ip: '1.0.0.2' })).code, 429);
});

test('built-in password works with no Vercel settings; the cookie key comes from Vercel, not the code', async () => {
  const { passwordOk, sessionSecret } = await import('../api/godbot.js');
  assert.equal(await passwordOk('wrong', {}), false);
  assert.equal(await passwordOk('other', { GODBOT_PASSWORD: 'other' }), true);
  assert.notEqual(sessionSecret({ SUPABASE_SERVICE_KEY: 'a' }), sessionSecret({ SUPABASE_SERVICE_KEY: 'b' }));
  const h = makeHandler({ env: {}, fetch: fakeWorld().fetch });
  const bad = await call(h, { op: 'login', method: 'POST', body: { password: 'wrong' }, ip: '1.0.0.4' });
  assert.equal(bad.code, 401);
});

test('posts need the custom header, so another site can\'t trigger them', async () => {
  const w = fakeWorld(), h = makeHandler({ env: ENV, fetch: w.fetch });
  const cookie = `gb_session=${encodeURIComponent(sign(Date.now() + 60000, await adminSessionSecret(ENV, w.fetch)))}`;
  const r = res();
  await h({ method: 'POST', query: { op: 'arm' }, body: { armed: true }, headers: { cookie }, socket: {} }, r);
  assert.equal(r.code, 403);
});

test('full paper cycle: arm, webhook buy, take profit on tick, stats', async () => {
  const w = fakeWorld(), h = makeHandler({ env: ENV, fetch: w.fetch });
  const cookie = `gb_session=${encodeURIComponent(sign(Date.now() + 60000, await adminSessionSecret(ENV, w.fetch)))}`;
  // disarmed: webhook does nothing
  let r = await call(h, { op: 'webhook', method: 'POST', body: [{ tokenTransfers: [{ mint: MINT }] }], headers: { authorization: 'whsec' } });
  assert.equal(r.body.results[0].skipped, 'disarmed');
  assert.equal((await call(h, { op: 'webhook', method: 'POST', body: [], headers: { authorization: 'wrong' } })).code, 401);
  r = await call(h, { op: 'arm', method: 'POST', body: { armed: true }, cookie });
  assert.equal(r.body.armed, true);
  // config change keeps armed state and validates
  r = await call(h, { op: 'config', method: 'POST', body: { config: { buyAmount: 0.25, slippage: 99 } }, cookie });
  assert.equal(r.code, 400);
  r = await call(h, { op: 'config', method: 'POST', body: { config: { buyAmount: 0.25, armed: false } }, cookie });
  assert.equal(r.body.config.buyAmount, 0.25); assert.equal(r.body.config.armed, true);
  // manual check of a new token opens a paper position
  r = await call(h, { op: 'check', method: 'POST', body: { mint: MINT }, cookie });
  assert.deepEqual(r.body, { pass: true, opened: true });
  assert.equal(w.db.positions.length, 1);
  assert.equal(w.db.positions[0].status, 'open');
  // price triples: tick closes it for a profit
  w.price = 0.0035;
  r = await call(h, { op: 'tick', method: 'POST', body: {}, cookie });
  assert.deepEqual(r.body, { checked: 1, closed: 1 });
  assert.equal(w.db.positions[0].exit_reason, 'take profit');
  assert.ok(w.db.positions[0].pnl_sol > 0);
  r = await call(h, { op: 'state', cookie });
  assert.equal(r.body.stats.trades, 1); assert.equal(r.body.stats.wins, 1);
  assert.equal(r.body.goLive.ready, false);
  assert.ok(r.body.logs.some((l) => l.type === 'TRADE' && /Paper sell/.test(l.msg)));
  // reset needs confirmation
  assert.equal((await call(h, { op: 'reset', method: 'POST', body: {}, cookie })).code, 400);
  assert.equal((await call(h, { op: 'reset', method: 'POST', body: { confirm: 'RESET' }, cookie })).code, 200);
  assert.equal(w.db.positions.length, 0);
});

test('a token that fails the checks is logged and not bought', async () => {
  const w = fakeWorld({ asset: { id: MINT, content: { metadata: { name: 'Rug', symbol: 'RUG' } }, token_info: { mint_authority: 'abc', freeze_authority: null } } });
  const ctx = S.makeCtx(ENV, w.fetch);
  w.db.config = { armed: true };
  const r = await S.processMint(ctx, '9GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr');
  assert.equal(r.pass, false);
  assert.equal(w.db.positions.length, 0);
  assert.ok(w.db.logs.some((l) => /Mint authority/.test(l.msg)));
});

test('a position whose price vanishes is written off after 10 minutes', async () => {
  const w = fakeWorld(); const ctx = S.makeCtx(ENV, w.fetch);
  w.db.config = { armed: true };
  await S.processMint(ctx, '8GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr');
  w.price = 0;
  assert.deepEqual(await S.tick(ctx, Date.now() + 60000), { checked: 1, closed: 0 });
  assert.deepEqual(await S.tick(ctx, Date.now() + 11 * 60000), { checked: 1, closed: 1 });
  assert.equal(w.db.positions[0].pnl_pct, -100);
});

test('position limit and empty paper account stop new buys', async () => {
  const w = fakeWorld(); const ctx = S.makeCtx(ENV, w.fetch);
  w.db.config = { armed: true, maxOpenPositions: 1 };
  await S.processMint(ctx, 'AGCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr');
  const r = await S.processMint(ctx, 'BGCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr');
  assert.deepEqual(r, { pass: true, opened: false });
  w.db.config = { armed: true, bankroll: 0.1 };
  const r2 = await S.processMint(ctx, 'CGCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr');
  assert.deepEqual(r2, { pass: true, opened: false });
});

test('wrong passwords are counted in the shared database, so a new server copy can\'t reset them', async () => {
  resetAdminCache();
  const w = fakeWorld();
  for (let i = 0; i < 5; i++) {
    const h = makeHandler({ env: ENV, fetch: w.fetch }); // a fresh copy every time
    assert.equal((await call(h, { op: 'login', method: 'POST', body: { password: 'bad' }, ip: '5.5.5.5' })).code, 401);
  }
  globalThis.__waveRate = new Map(); // even with the memory of this copy wiped
  const h = makeHandler({ env: ENV, fetch: w.fetch });
  assert.equal((await call(h, { op: 'login', method: 'POST', body: { password: 'hunter2' }, ip: '5.5.5.5' })).code, 429);
  assert.ok(w.db.hits.every((x) => !x.k.includes('5.5.5.5'))); // addresses are stored hashed
  // 30 wrong passwords from anywhere in an hour pauses all logins
  for (let i = 0; i < 25; i++) await call(h, { op: 'login', method: 'POST', body: { password: 'bad' }, ip: `6.6.6.${i}` });
  assert.equal((await call(h, { op: 'login', method: 'POST', body: { password: 'hunter2' }, ip: '7.7.7.7' })).code, 429);
});

test('login needs the custom header too', async () => {
  const w = fakeWorld(), h = makeHandler({ env: ENV, fetch: w.fetch });
  assert.equal((await call(h, { op: 'login', method: 'POST', body: { password: 'hunter2' }, headers: { 'x-requested-with': '' }, ip: '8.8.8.1' })).code, 403);
});

test('changing the password stores only a hash, signs out old sessions, and the old password stops working', async () => {
  resetAdminCache();
  const w = fakeWorld(), h = makeHandler({ env: ENV, fetch: w.fetch });
  const login = await call(h, { op: 'login', method: 'POST', body: { password: 'hunter2' }, ip: '8.8.8.2' });
  const cookie = login.headers['Set-Cookie'].split(';')[0];
  assert.equal((await call(h, { op: 'password', method: 'POST', cookie, body: { current: 'hunter2', next: 'short' }, ip: '8.8.8.2' })).code, 400);
  assert.equal((await call(h, { op: 'password', method: 'POST', cookie, body: { current: 'wrong', next: 'correct horse battery staple' }, ip: '8.8.8.2' })).code, 401);
  const ch = await call(h, { op: 'password', method: 'POST', cookie, body: { current: 'hunter2', next: 'correct horse battery staple' }, ip: '8.8.8.2' });
  assert.equal(ch.code, 200);
  assert.equal(JSON.stringify(w.db.admin).includes('battery'), false);
  assert.equal(w.db.admin.pw_hash.length, 64);
  assert.equal((await call(h, { op: 'state', cookie })).code, 401); // the old session is signed out
  const fresh = ch.headers['Set-Cookie'].split(';')[0];
  assert.equal((await call(h, { op: 'state', cookie: fresh })).code, 200); // this browser stays signed in
  assert.equal((await call(h, { op: 'login', method: 'POST', body: { password: 'hunter2' }, ip: '8.8.8.3' })).code, 401);
  assert.equal((await call(h, { op: 'login', method: 'POST', body: { password: 'correct horse battery staple' }, ip: '8.8.8.3' })).code, 200);
  resetAdminCache();
});
