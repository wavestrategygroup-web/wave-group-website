// Vercel serverless function: data for the public Wave Terminal (/terminal).
//
//   Crypto  CoinGecko public API, attribution shown on the page. Optional COINGECKO_API_KEY (free Demo key)
//           raises the rate limit.
//   Stocks  End-of-day prices only (no real-time or 15-minute-delayed quotes, which need exchange licenses
//           for public display). Needs POLYGON_API_KEY. Check your Polygon plan allows showing end-of-day
//           data on a public website before switching it on.
//   News    Optional FINNHUB_API_KEY. Headlines link to the publisher.
//
// Responses are cached at Vercel's edge, so the free API limits are shared by every visitor.

export const CRYPTO = [
  ['bitcoin', 'BTC', 'Bitcoin'], ['ethereum', 'ETH', 'Ethereum'], ['solana', 'SOL', 'Solana'], ['ripple', 'XRP', 'XRP'],
  ['binancecoin', 'BNB', 'BNB'], ['cardano', 'ADA', 'Cardano'], ['dogecoin', 'DOGE', 'Dogecoin'], ['chainlink', 'LINK', 'Chainlink'],
];
export const STOCKS = [
  ['SPY', 'S&P 500 ETF', 'ETF'], ['QQQ', 'Nasdaq 100 ETF', 'ETF'], ['DIA', 'Dow Jones ETF', 'ETF'],
  ['AAPL', 'Apple', 'Tech'], ['MSFT', 'Microsoft', 'Tech'], ['NVDA', 'Nvidia', 'Tech'], ['GOOGL', 'Alphabet', 'Tech'], ['AMZN', 'Amazon', 'Tech'], ['META', 'Meta', 'Tech'], ['TSLA', 'Tesla', 'Tech'],
  ['JPM', 'JPMorgan Chase', 'Finance'], ['BAC', 'Bank of America', 'Finance'], ['GS', 'Goldman Sachs', 'Finance'], ['MS', 'Morgan Stanley', 'Finance'], ['BLK', 'BlackRock', 'Finance'],
  ['LMT', 'Lockheed Martin', 'Defense'], ['GD', 'General Dynamics', 'Defense'], ['RTX', 'RTX', 'Defense'], ['NOC', 'Northrop Grumman', 'Defense'], ['BA', 'Boeing', 'Defense'],
  ['XOM', 'Exxon Mobil', 'Energy'], ['CVX', 'Chevron', 'Energy'],
];
const RANGES = { '1D': 1, '1W': 7, '1M': 30, '6M': 180, '1Y': 365 };

const cg = (env, path) => `https://api.coingecko.com/api/v3${path}`;
const cgHeaders = (env) => (env.COINGECKO_API_KEY ? { 'x-cg-demo-api-key': env.COINGECKO_API_KEY } : {});
async function j(f, url, init) { const r = await f(url, init); if (!r.ok) throw new Error(`${new URL(url).host} ${r.status}`); return r.json(); }
const ymd = (d) => d.toISOString().slice(0, 10);

export function normCrypto(rows) {
  const by = Object.fromEntries((rows || []).map((r) => [r.id, r]));
  return CRYPTO.map(([id, sym, name]) => {
    const r = by[id];
    if (!r) return { id, sym, name, price: null };
    const spark = (r.sparkline_in_7d && r.sparkline_in_7d.price) || [];
    return { id, sym, name, price: r.current_price, chg: r.price_change_percentage_24h, mcap: r.market_cap, vol: r.total_volume, high: r.high_24h, low: r.low_24h, spark: spark.filter((_, i) => i % 4 === 0) };
  });
}

// Two Polygon "grouped daily" calls give every US stock's last two closes.
export async function stocksEod(env, f, now = new Date()) {
  if (!env.POLYGON_API_KEY) return { stocks: null, note: 'Stock prices are switched off.' };
  const days = [];
  for (let i = 1; i <= 8 && days.length < 2; i++) {
    const d = new Date(now); d.setUTCDate(d.getUTCDate() - i);
    if ([0, 6].includes(d.getUTCDay())) continue;
    const g = await j(f, `https://api.polygon.io/v2/aggs/grouped/locale/us/market/stocks/${ymd(d)}?adjusted=true&apiKey=${encodeURIComponent(env.POLYGON_API_KEY)}`);
    if (g && g.resultsCount > 0) days.push({ date: ymd(d), map: Object.fromEntries(g.results.map((r) => [r.T, r])) });
  }
  if (!days.length) return { stocks: null, note: 'No end-of-day prices found.' };
  const [last, prev] = days;
  const stocks = STOCKS.map(([sym, name, sector]) => {
    const r = last.map[sym], p = prev && prev.map[sym];
    if (!r) return { sym, name, sector, close: null };
    return { sym, name, sector, close: r.c, open: r.o, high: r.h, low: r.l, vol: r.v, chg: p ? ((r.c - p.c) / p.c) * 100 : null, date: last.date };
  });
  return { stocks, note: `End-of-day prices for ${last.date}.` };
}

export async function chart(env, f, sym, range, now = new Date()) {
  const days = RANGES[range];
  if (!days) throw new Error('bad range');
  const c = CRYPTO.find((x) => x[1] === sym);
  if (c) {
    const d = await j(f, cg(env, `/coins/${c[0]}/market_chart?vs_currency=usd&days=${days}`), { headers: cgHeaders(env) });
    return { sym, range, points: (d.prices || []).map(([t, v]) => [t, v]) };
  }
  const s = STOCKS.find((x) => x[0] === sym);
  if (!s) throw new Error('unknown symbol');
  if (!env.POLYGON_API_KEY) return { sym, range, points: [], note: 'Stock prices are switched off.' };
  const to = new Date(now); to.setUTCDate(to.getUTCDate() - 1);
  const from = new Date(now); from.setUTCDate(from.getUTCDate() - Math.max(days, 7) - 1);
  const d = await j(f, `https://api.polygon.io/v2/aggs/ticker/${sym}/range/1/day/${ymd(from)}/${ymd(to)}?adjusted=true&sort=asc&limit=400&apiKey=${encodeURIComponent(env.POLYGON_API_KEY)}`);
  return { sym, range, points: (d.results || []).map((r) => [r.t, r.c]), eod: true };
}

export async function news(env, f) {
  if (!env.FINNHUB_API_KEY) return { articles: [] };
  const d = await j(f, `https://finnhub.io/api/v1/news?category=general&token=${encodeURIComponent(env.FINNHUB_API_KEY)}`);
  return { articles: (Array.isArray(d) ? d : []).filter((a) => a.headline && /^https:\/\//.test(a.url || '')).slice(0, 12).map((a) => ({ headline: String(a.headline).slice(0, 220), source: String(a.source || '').slice(0, 60), url: a.url, at: a.datetime * 1000 })) };
}

export function makeHandler(deps = {}) {
  return async function handler(req, res) {
    const env = deps.env || process.env, f = deps.fetch || fetch;
    const q = req.query || Object.fromEntries(new URL(req.url, 'http://x').searchParams);
    if (req.method !== 'GET') { res.setHeader('Allow', 'GET'); return res.status(405).json({ error: 'GET only' }); }
    try {
      if (q.op === 'quotes') {
        const [rows, st] = await Promise.all([
          j(f, cg(env, `/coins/markets?vs_currency=usd&ids=${CRYPTO.map((c) => c[0]).join(',')}&sparkline=true&price_change_percentage=24h`), { headers: cgHeaders(env) }).catch(() => null),
          stocksEod(env, f).catch(() => ({ stocks: null, note: 'Stock prices are unavailable right now.' })),
        ]);
        res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
        return res.status(200).json({ asOf: Date.now(), crypto: rows ? normCrypto(rows) : null, stocks: st.stocks, stocksNote: st.note });
      }
      if (q.op === 'chart') {
        const out = await chart(env, f, String(q.sym || '').toUpperCase(), String(q.range || '1M'));
        res.setHeader('Cache-Control', `public, s-maxage=${out.eod ? 3600 : 120}, stale-while-revalidate=600`);
        return res.status(200).json(out);
      }
      if (q.op === 'news') {
        res.setHeader('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=1800');
        return res.status(200).json(await news(env, f));
      }
      if (q.op === 'universe') return res.status(200).json({ crypto: CRYPTO.map(([id, sym, name]) => ({ sym, name })), stocks: STOCKS.map(([sym, name, sector]) => ({ sym, name, sector })), stocksOn: !!env.POLYGON_API_KEY, newsOn: !!env.FINNHUB_API_KEY });
      return res.status(404).json({ error: 'Unknown request' });
    } catch (e) {
      console.error('market', q.op, e.message);
      res.setHeader('Cache-Control', 'no-store');
      return res.status(502).json({ error: 'Market data is unavailable right now.' });
    }
  };
}
export default makeHandler();
