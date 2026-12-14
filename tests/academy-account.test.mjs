import test from 'node:test';
import assert from 'node:assert/strict';
import { makeHandler } from '../api/academy/account.js';

// Fake Supabase Auth + REST for one project.
function fake() {
  const w = { users: { 'a@x.com': { id: 'u1', password: 'password1', confirmed: true } }, rows: {}, tokens: {}, calls: [], n: 0 };
  const ok = (j, status = 200) => ({ ok: status < 400, status, text: async () => (j == null ? '' : JSON.stringify(j)) });
  const issue = (email) => { const id = w.users[email].id; const at = `at${++w.n}`, rt = `rt${w.n}`; w.tokens[at] = id; w.tokens[rt] = id; return { access_token: at, refresh_token: rt, expires_in: 3600, user: { id, email } }; };
  const who = (init) => { const a = (init.headers.Authorization || '').replace('Bearer ', ''); const id = w.tokens[a]; return id && Object.entries(w.users).find(([, u]) => u.id === id); };
  w.fetch = async (url, init = {}) => {
    const u = new URL(url), body = init.body ? JSON.parse(init.body) : {}, m = init.method || 'GET';
    w.calls.push(`${m} ${u.pathname}${u.search}`);
    assert.equal(init.headers.apikey.startsWith('sb_publishable_'), true);
    if (u.pathname === '/auth/v1/signup') { if (w.blockEmail) return ok({ error_code: 'email_address_not_authorized', msg: 'Email address not authorized' }, 400); if (w.users[body.email]) return ok({ error_code: 'user_already_exists' }, 422); w.users[body.email] = { id: 'u' + (Object.keys(w.users).length + 1), password: body.password, confirmed: false }; return ok({ id: 'x' }); }
    if (u.pathname === '/auth/v1/token' && u.searchParams.get('grant_type') === 'password') {
      const usr = w.users[body.email];
      if (!usr || usr.password !== body.password) return ok({ error_code: 'invalid_credentials' }, 400);
      if (!usr.confirmed) return ok({ error_code: 'email_not_confirmed' }, 400);
      return ok(issue(body.email));
    }
    if (u.pathname === '/auth/v1/token') { const id = w.tokens[body.refresh_token]; if (!id) return ok({ error_code: 'invalid_grant' }, 400); const email = Object.keys(w.users).find((e) => w.users[e].id === id); return ok(issue(email)); }
    if (u.pathname === '/auth/v1/user') { const me = who(init); if (!me) return ok({ msg: 'bad jwt' }, 401); if (m === 'PUT') { me[1].password = body.password; } return ok({ id: me[1].id, email: me[0] }); }
    if (u.pathname === '/auth/v1/logout') return ok(null, 204);
    if (u.pathname === '/auth/v1/recover' || u.pathname === '/auth/v1/resend') return ok({});
    if (u.pathname === '/rest/v1/learner_state') {
      const me = who(init); if (!me) return ok({ msg: 'jwt' }, 401);
      const id = me[1].id;
      if (m === 'GET') return ok(w.rows[id] ? [w.rows[id]] : []);
      if (m === 'POST') { assert.equal(body.user_id, id); w.rows[id] = { data: body.data, updated_at: `t${++w.n}` }; return ok([w.rows[id]], 201); }
      if (m === 'DELETE') { assert.equal(u.searchParams.get('user_id'), `eq.${id}`); delete w.rows[id]; return ok(null, 204); }
    }
    throw new Error('unexpected ' + url);
  };
  return w;
}
function client(w) {
  const h = makeHandler({ fetch: w.fetch }); const jar = {};
  return async (op, { method = 'GET', body, header = true, ip = '9.9.9.9' } = {}) => {
    let status = 0, json = null; const set = [];
    const res = { setHeader(k, v) { if (k === 'Set-Cookie') set.push(...[].concat(v)); }, status(s) { status = s; return this; }, json(j) { json = j; return this; } };
    const cookie = Object.entries(jar).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('; ');
    await h({ method, query: { op }, headers: { cookie, 'x-forwarded-for': ip, ...(method === 'POST' && header ? { 'x-requested-with': 'wavelab-academy' } : {}) }, body }, res);
    for (const c of set) { const [kv, ...attrs] = c.split('; '); const [k, v] = kv.split('='); if (attrs.includes('Max-Age=0')) delete jar[k]; else jar[k] = decodeURIComponent(v); assert.ok(attrs.includes('HttpOnly') && attrs.includes('Path=/api/academy')); }
    return { status, json, jar };
  };
}

test('sign-up asks for email confirmation; unconfirmed sign-in is refused politely', async () => {
  const w = fake(), c = client(w);
  const r = await c('signup', { method: 'POST', body: { email: 'New@X.com', password: 'longenough' } });
  assert.equal(r.json.confirm, true);
  assert.ok(w.calls.some((x) => x.includes('/auth/v1/signup?redirect_to=https%3A%2F%2Fwavegrouphq.com%2Facademy')));
  const l = await c('login', { method: 'POST', body: { email: 'new@x.com', password: 'longenough' } });
  assert.equal(l.status, 401); assert.match(l.json.error, /confirm your email/);
  assert.equal((await c('signup', { method: 'POST', body: { email: 'bad', password: 'longenough' } })).status, 400);
  w.blockEmail = true;
  const blocked = await c('signup', { method: 'POST', body: { email: 'pub@x.com', password: 'longenough' } });
  assert.match(blocked.json.error, /Wave team only/);
  w.blockEmail = false;
  assert.equal((await c('signup', { method: 'POST', body: { email: 'z@x.com', password: 'short' } })).status, 400);
});

test('sign-in sets HttpOnly cookies, me works, wrong password does not', async () => {
  const w = fake(), c = client(w);
  assert.equal((await c('login', { method: 'POST', body: { email: 'a@x.com', password: 'nope' } })).status, 401);
  const r = await c('login', { method: 'POST', body: { email: 'a@x.com', password: 'password1' } });
  assert.equal(r.status, 200); assert.ok(r.jar.wa_at && r.jar.wa_rt);
  const me = await c('me');
  assert.deepEqual(me.json, { signedIn: true, email: 'a@x.com' });
});

test('an expired access token is refreshed with the refresh cookie', async () => {
  const w = fake(), c = client(w);
  const r = await c('login', { method: 'POST', body: { email: 'a@x.com', password: 'password1' } });
  delete w.tokens[r.jar.wa_at];
  const me = await c('me');
  assert.equal(me.json.signedIn, true);
  assert.ok(w.calls.some((x) => x.includes('grant_type=refresh_token')));
});

test('progress sync: first save, conflict from another device, forced overwrite, delete', async () => {
  const w = fake(), c = client(w);
  await c('login', { method: 'POST', body: { email: 'a@x.com', password: 'password1' } });
  assert.deepEqual((await c('state')).json, { data: null, updatedAt: null });
  const s1 = await c('state', { method: 'POST', body: { data: { lessons: { d001: {} } }, base: null } });
  assert.equal(s1.status, 200);
  const got = await c('state'); assert.deepEqual(got.json.data, { lessons: { d001: {} } });
  const s2 = await c('state', { method: 'POST', body: { data: { lessons: {} }, base: s1.json.updatedAt } });
  assert.equal(s2.status, 200);
  const stale = await c('state', { method: 'POST', body: { data: { lessons: {} }, base: s1.json.updatedAt } });
  assert.equal(stale.status, 409);
  const forced = await c('state', { method: 'POST', body: { data: { lessons: { d002: {} } }, force: true } });
  assert.equal(forced.status, 200);
  assert.equal((await c('state', { method: 'POST', body: { data: { lessons: {}, notes: 'x'.repeat(2_000_000) } } })).status, 413);
  assert.equal((await c('forget', { method: 'POST', body: {} })).status, 200);
  assert.equal((await c('state')).json.data, null);
});

test('signed out: progress endpoints say sign in; POSTs need the custom header', async () => {
  const w = fake(), c = client(w);
  assert.equal((await c('state')).status, 401);
  assert.equal((await c('login', { method: 'POST', header: false, body: { email: 'a@x.com', password: 'password1' } })).status, 403);
});

test('email-link sign-in and password reset', async () => {
  const w = fake(), c = client(w);
  w.tokens.linkAT = 'u1'; w.tokens.linkRT = 'u1';
  assert.equal((await c('session', { method: 'POST', body: { access_token: 'forged', refresh_token: 'x' } })).status, 401);
  const r = await c('session', { method: 'POST', body: { access_token: 'linkAT', refresh_token: 'linkRT', expires_in: '3600' } });
  assert.equal(r.json.signedIn, true);
  assert.equal((await c('password', { method: 'POST', body: { password: 'brandnew99' } })).status, 200);
  assert.equal(w.users['a@x.com'].password, 'brandnew99');
  await c('logout', { method: 'POST', body: {} });
  assert.equal((await c('me')).json.signedIn, false);
});

test('forgot password gives the same answer whether or not the account exists, and is rate limited', async () => {
  const w = fake(), c = client(w);
  const a = await c('forgot', { method: 'POST', body: { email: 'nobody@x.com' }, ip: '7.7.7.7' });
  assert.deepEqual(a.json, { ok: true });
  for (let i = 0; i < 9; i++) await c('forgot', { method: 'POST', body: { email: 'a@x.com' }, ip: '7.7.7.7' });
  assert.equal((await c('forgot', { method: 'POST', body: { email: 'a@x.com' }, ip: '7.7.7.7' })).status, 429);
});
