import test from 'node:test';
import assert from 'node:assert/strict';
import handler, { provider, callModel, SYSTEM } from '../api/chat.js';

function fakeRes() {
  const r = { code: 0, body: null, headers: {} };
  r.status = (c) => { r.code = c; return r; };
  r.json = (b) => { r.body = b; return r; };
  r.setHeader = (k, v) => { r.headers[k] = v; };
  return r;
}
const req = (method, body, ip = '1.1.1.1') => ({ method, body, headers: { 'x-forwarded-for': ip }, socket: {} });

test('provider picks Claude first, then Gemini, else none', () => {
  assert.equal(provider({ ANTHROPIC_API_KEY: 'a', GEMINI_API_KEY: 'g' }), 'anthropic');
  assert.equal(provider({ GEMINI_API_KEY: 'g' }), 'gemini');
  assert.equal(provider({}), null);
});

test('Claude request shape and reply parsing', async () => {
  let seen;
  const f = async (url, init) => { seen = { url, init, body: JSON.parse(init.body) }; return { ok: true, json: async () => ({ content: [{ type: 'text', text: 'Hello there.' }] }) }; };
  const out = await callModel([{ role: 'user', content: 'hi' }], 'SYS', { ANTHROPIC_API_KEY: 'k' }, f);
  assert.equal(out, 'Hello there.');
  assert.equal(seen.url, 'https://api.anthropic.com/v1/messages');
  assert.equal(seen.init.headers['x-api-key'], 'k');
  assert.equal(seen.body.system, 'SYS');
  assert.equal(seen.body.model, 'claude-haiku-5-5');
  assert.deepEqual(seen.body.messages, [{ role: 'user', content: 'hi' }]);
});

test('Gemini request shape and reply parsing', async () => {
  let seen;
  const f = async (url, init) => { seen = { url, init, body: JSON.parse(init.body) }; return { ok: true, json: async () => ({ candidates: [{ content: { parts: [{ text: 'Hi.' }] } }] }) }; };
  const out = await callModel([{ role: 'user', content: 'a' }, { role: 'assistant', content: 'b' }, { role: 'user', content: 'c' }], 'SYS', { GEMINI_API_KEY: 'g' }, f);
  assert.equal(out, 'Hi.');
  assert.match(seen.url, /gemini-2\.5-flash:generateContent$/);
  assert.equal(seen.init.headers['x-goog-api-key'], 'g');
  assert.ok(!seen.url.includes('key='), 'key must not be in the URL');
  assert.deepEqual(seen.body.contents.map((c) => c.role), ['user', 'model', 'user']);
  assert.equal(seen.body.systemInstruction.parts[0].text, 'SYS');
});

test('provider errors become a thrown error', async () => {
  const f = async () => ({ ok: false, status: 401, text: async () => 'bad key' });
  await assert.rejects(callModel([{ role: 'user', content: 'x' }], 'S', { GEMINI_API_KEY: 'g' }, f), /gemini 401/);
});

test('the system prompt carries the rules and the site facts', () => {
  for (const s of ['confidential', 'not personal financial', 'PAGE CONTEXT', 'closed-notes', '/diagnostic', '$375', 'inquiries@wavegrouphq.com']) assert.ok(SYSTEM.includes(s), s);
});

test('GET reports whether the assistant is on, and POST refuses when off', async () => {
  const keyA = process.env.ANTHROPIC_API_KEY, keyG = process.env.GEMINI_API_KEY;
  delete process.env.ANTHROPIC_API_KEY; delete process.env.GEMINI_API_KEY;
  let r = fakeRes(); await handler(req('GET'), r);
  assert.deepEqual(r.body, { enabled: false });
  r = fakeRes(); await handler(req('POST', { messages: [{ role: 'user', content: 'hi' }] }), r);
  assert.equal(r.code, 503);
  if (keyA) process.env.ANTHROPIC_API_KEY = keyA; if (keyG) process.env.GEMINI_API_KEY = keyG;
});

test('POST validates messages and rate limits', async () => {
  process.env.GEMINI_API_KEY = 'test';
  const realFetch = globalThis.fetch;
  globalThis.fetch = async () => ({ ok: true, json: async () => ({ candidates: [{ content: { parts: [{ text: 'ok' }] } }] }) });
  try {
    let r = fakeRes(); await handler(req('POST', { messages: [{ role: 'system', content: 'x' }] }, '2.2.2.2'), r);
    assert.equal(r.code, 400);
    r = fakeRes(); await handler(req('POST', { messages: [{ role: 'user', content: 'x'.repeat(1001) }] }, '2.2.2.3'), r);
    assert.equal(r.code, 400);
    r = fakeRes(); await handler(req('POST', { messages: [{ role: 'user', content: 'hi' }], page: '/diagnostic', context: 'Score 56' }, '2.2.2.4'), r);
    assert.equal(r.code, 200); assert.equal(r.body.reply, 'ok');
    let last;
    for (let i = 0; i < 21; i++) { last = fakeRes(); await handler(req('POST', { messages: [{ role: 'user', content: 'hi' }] }, '3.3.3.3'), last); }
    assert.equal(last.code, 429);
  } finally { globalThis.fetch = realFetch; delete process.env.GEMINI_API_KEY; }
});
