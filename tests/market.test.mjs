import test from 'node:test';
import assert from 'node:assert/strict';
import { makeHandler, normCrypto, stocksEod, chart, CRYPTO, STOCKS } from '../api/market.js';

const ok = (d) => ({ ok: true, json: async () => d });
function res() { const r = { code: 0, body: null, headers: {} }; r.status = (c) => (r.code = c, r); r.json = (b) => (r.body = b, r); r.setHeader = (k, v) => { r.headers[k] = v; }; return r; }

test('crypto rows are normalized in the fixed order, with gaps for missing coins', () => {
  const out = normCrypto([{ id: 'solana', current_price: 200, price_change_percentage_24h: -2.5, market_cap: 1, sparkline_in_7d: { price: [1, 2, 3, 4, 5, 6, 7, 8] } }]);
  assert.equal(out.length, CRYPTO.length);
  assert.equal(out[0].price, null);
  const sol = out.find((x) => x.sym === 'SOL');
  assert.equal(sol.price, 200); assert.equal(sol.chg, -2.5); assert.deepEqual(sol.spark, [1, 5]);
});

test('stocks are end-of-day only, skip weekends, and compute the daily change', async () => {
  const seen = [];
  const f = async (url) => {
    const date = url.match(/stocks\/(\d{4}-\d{2}-\d{2})/)[1]; seen.push(date);
    if (date === '2026-12-11') return ok({ resultsCount: 2, results: [{ T: 'AAPL', c: 110, o: 100, h: 111, l: 99, v: 5 }, { T: 'SPY', c: 600 }] });
    if (date === '2026-12-10') return ok({ resultsCount: 2, results: [{ T: 'AAPL', c: 100 }, { T: 'SPY', c: 600 }] });
    return ok({ resultsCount: 0, results: [] });
  };
  const r = await stocksEod({ POLYGON_API_KEY: 'k' }, f, new Date('2026-12-14T15:00:00Z')); // a Monday
  assert.deepEqual(seen, ['2026-12-11', '2026-12-10']); // Sunday and Saturday skipped
  const aapl = r.stocks.find((s) => s.sym === 'AAPL');
  assert.equal(aapl.close, 110); assert.equal(aapl.chg, 10); assert.equal(aapl.date, '2026-12-11');
  assert.equal(r.stocks.find((s) => s.sym === 'MSFT').close, null);
  assert.equal(r.stocks.length, STOCKS.length);
  assert.deepEqual(await stocksEod({}, f), { stocks: null, note: 'Stock prices are switched off.' });
});

test('charts: crypto from CoinGecko, stocks daily from Polygon, bad input refused', async () => {
  const urls = [];
  const f = async (url) => { urls.push(url); return url.includes('coingecko') ? ok({ prices: [[1, 10], [2, 11]] }) : ok({ results: [{ t: 1, c: 5 }] }); };
  assert.deepEqual((await chart({}, f, 'BTC', '1W')).points, [[1, 10], [2, 11]]);
  assert.match(urls[0], /coins\/bitcoin\/market_chart\?vs_currency=usd&days=7/);
  const s = await chart({ POLYGON_API_KEY: 'k' }, f, 'AAPL', '1M', new Date('2026-12-14T00:00:00Z'));
  assert.equal(s.eod, true); assert.deepEqual(s.points, [[1, 5]]);
  await assert.rejects(chart({}, f, 'AAPL', '5Y'));
  await assert.rejects(chart({}, f, 'ZZZZ', '1M'));
});

test('handler: quotes still work when a source fails, and responses are edge cached', async () => {
  const h = makeHandler({ env: {}, fetch: async () => ({ ok: false, status: 429, json: async () => ({}) }) });
  const r = res();
  await h({ method: 'GET', query: { op: 'quotes' } }, r);
  assert.equal(r.code, 200); assert.equal(r.body.crypto, null); assert.equal(r.body.stocks, null);
  assert.match(r.headers['Cache-Control'], /s-maxage=60/);
  const bad = res(); await h({ method: 'POST', query: { op: 'quotes' } }, bad); assert.equal(bad.code, 405);
  const u = res(); await h({ method: 'GET', query: { op: 'universe' } }, u); assert.equal(u.body.stocksOn, false);
});

test('news keeps only https links and trims fields', async () => {
  const h = makeHandler({ env: { FINNHUB_API_KEY: 'k' }, fetch: async () => ok([{ headline: 'A', source: 'X', url: 'https://a.com', datetime: 1 }, { headline: 'B', url: 'javascript:alert(1)', datetime: 2 }]) });
  const r = res(); await h({ method: 'GET', query: { op: 'news' } }, r);
  assert.deepEqual(r.body.articles.map((a) => a.headline), ['A']);
});
