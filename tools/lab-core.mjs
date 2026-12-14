// Wave Trading Lab: the rules, the backtester and the go-live checks.
// Pure functions, no network. The backtester and the live paper bot both call decideDay(),
// so paper trading tests exactly the rules that were backtested.
//
// Timing model (the same in backtests and live):
//   decide after a day's close, using only data up to that close,
//   then trade at the next session's open. Stops are checked on the close, not intraday.

export const VERSION = '1.0';

// ---------- Indicators ----------
export function sma(xs, n) {
  const out = new Array(xs.length).fill(null); let s = 0;
  for (let i = 0; i < xs.length; i++) { s += xs[i]; if (i >= n) s -= xs[i - n]; if (i >= n - 1) out[i] = s / n; }
  return out;
}
// Wilder's RSI.
export function rsi(xs, n) {
  const out = new Array(xs.length).fill(null); let g = 0, l = 0;
  for (let i = 1; i < xs.length; i++) {
    const d = xs[i] - xs[i - 1], up = Math.max(d, 0), dn = Math.max(-d, 0);
    if (i <= n) { g += up; l += dn; if (i === n) { g /= n; l /= n; out[i] = l === 0 ? 100 : 100 - 100 / (1 + g / l); } continue; }
    g = (g * (n - 1) + up) / n; l = (l * (n - 1) + dn) / n;
    out[i] = l === 0 ? 100 : 100 - 100 / (1 + g / l);
  }
  return out;
}
// Highest high / lowest low of the n bars BEFORE i (today excluded).
export function priorMax(xs, n) { return xs.map((_, i) => (i < n ? null : Math.max(...xs.slice(i - n, i)))); }
export function priorMin(xs, n) { return xs.map((_, i) => (i < n ? null : Math.min(...xs.slice(i - n, i)))); }

// ---------- Strategies ----------
// Each returns per-bar arrays: entry (buy signal on that close), exit (sell signal), score (to rank buys).
export const STRATEGIES = {
  trend: {
    name: 'Trend following',
    blurb: 'Owns a stock while its 50-day average is above its 200-day average, and sells when it drops below. Slow, few trades, sits out long declines.',
    params: [['fast', 'Fast average', 'days', 50, 5, 150], ['slow', 'Slow average', 'days', 200, 20, 300]],
    signals(b, p) {
      const c = b.map((x) => x.c), f = sma(c, p.fast), s = sma(c, p.slow);
      return c.map((_, i) => {
        if (f[i] == null || s[i] == null) return null;
        return { entry: f[i] > s[i], exit: f[i] < s[i], score: f[i] / s[i] - 1 };
      });
    },
  },
  breakout: {
    name: 'Breakout',
    blurb: 'Buys when a stock closes above its highest price of the last 55 days, and sells when it closes below its lowest of the last 20. The classic "turtle" rule.',
    params: [['entryDays', 'Breakout window', 'days', 55, 10, 250], ['exitDays', 'Exit window', 'days', 20, 5, 100]],
    signals(b, p) {
      const c = b.map((x) => x.c), hi = priorMax(b.map((x) => x.h), p.entryDays), lo = priorMin(b.map((x) => x.l), p.exitDays);
      return c.map((_, i) => {
        if (hi[i] == null || lo[i] == null) return null;
        return { entry: c[i] > hi[i], exit: c[i] < lo[i], score: c[i] / hi[i] - 1 };
      });
    },
  },
  meanrev: {
    name: 'Buy the dip',
    blurb: 'Buys a stock in a long-term uptrend after a sharp two-day drop (2-day RSI under 10), and sells once it bounces back above its 5-day average. Many short trades.',
    params: [['rsiDays', 'RSI length', 'days', 2, 2, 14], ['buyBelow', 'Buy when RSI is under', '', 10, 1, 40], ['trendDays', 'Uptrend filter', 'day average, 0 turns it off', 200, 0, 300], ['exitDays', 'Sell above the', 'day average', 5, 2, 50]],
    signals(b, p) {
      const c = b.map((x) => x.c), r = rsi(c, p.rsiDays), t = p.trendDays ? sma(c, p.trendDays) : null, e = sma(c, p.exitDays);
      return c.map((_, i) => {
        if (r[i] == null || e[i] == null || (t && t[i] == null)) return null;
        return { entry: r[i] < p.buyBelow && (!t || c[i] > t[i]), exit: c[i] > e[i], score: -r[i] };
      });
    },
  },
};

export const DEFAULT_SYMBOLS = ['SPY', 'QQQ', 'AAPL', 'MSFT', 'NVDA', 'AMZN', 'GOOGL', 'META', 'JPM', 'XOM', 'UNH', 'COST'];
export const DEFAULT_CONFIG = {
  mode: 'paper', armed: false, strategy: 'trend',
  params: Object.fromEntries(Object.entries(STRATEGIES).map(([k, s]) => [k, Object.fromEntries(s.params.map(([n, , , d]) => [n, d]))])),
  symbols: DEFAULT_SYMBOLS, positionPct: 10, maxPositions: 8, stopLossPct: 10, maxHoldDays: 0,
  slippageBps: 5, feeBps: 1, startingCash: 100000, benchmark: 'SPY',
};

const RANGES = { positionPct: [1, 50], maxPositions: [1, 20], stopLossPct: [0, 50], maxHoldDays: [0, 250], slippageBps: [0, 100], feeBps: [0, 50], startingCash: [1000, 10000000] };
const SYM = /^[A-Z]{1,5}(\.[A-Z])?$/;

// Cleans a config. Live trading is refused: there is no live code path.
export function validateConfig(input = {}) {
  const errors = [], c = { ...DEFAULT_CONFIG, ...input };
  c.params = Object.fromEntries(Object.entries(DEFAULT_CONFIG.params).map(([k, d]) => [k, { ...d, ...((input.params || {})[k] || {}) }]));
  if (c.mode !== 'paper') { errors.push(['mode', 'Live trading is locked. The Lab only paper trades.']); c.mode = 'paper'; }
  c.armed = c.armed === true;
  if (!STRATEGIES[c.strategy]) { errors.push(['strategy', 'Pick one of the strategies.']); c.strategy = 'trend'; }
  for (const [k, [lo, hi]] of Object.entries(RANGES)) {
    const v = Number(c[k]);
    if (!Number.isFinite(v) || v < lo || v > hi) { errors.push([k, `between ${lo} and ${hi}`]); c[k] = DEFAULT_CONFIG[k]; } else c[k] = v;
  }
  c.maxPositions = Math.round(c.maxPositions); c.maxHoldDays = Math.round(c.maxHoldDays);
  if (c.positionPct * c.maxPositions > 100) errors.push(['positionPct', `${c.positionPct}% × ${c.maxPositions} positions is more than 100% of the account. The Lab never borrows.`]);
  for (const [k, s] of Object.entries(STRATEGIES)) for (const [n, label, , d, lo, hi] of s.params) {
    const v = Number(c.params[k][n]);
    if (!Number.isFinite(v) || v < lo || v > hi) { if (k === c.strategy) errors.push([n, `${label}: between ${lo} and ${hi}`]); c.params[k][n] = d; } else c.params[k][n] = Math.round(v);
  }
  if (c.params.trend.fast >= c.params.trend.slow) errors.push(['fast', 'The fast average has to be shorter than the slow one.']);
  const syms = (Array.isArray(c.symbols) ? c.symbols : String(c.symbols || '').split(/[\s,]+/)).map((s) => String(s).trim().toUpperCase()).filter(Boolean);
  const bad = syms.filter((s) => !SYM.test(s));
  if (bad.length) errors.push(['symbols', `Not a ticker: ${bad.slice(0, 5).join(', ')}`]);
  c.symbols = [...new Set(syms.filter((s) => SYM.test(s)))];
  if (!c.symbols.length) { errors.push(['symbols', 'Add at least one ticker.']); c.symbols = DEFAULT_SYMBOLS; }
  if (c.symbols.length > 30) { errors.push(['symbols', 'At most 30 tickers.']); c.symbols = c.symbols.slice(0, 30); }
  c.benchmark = SYM.test(String(c.benchmark || '').toUpperCase()) ? String(c.benchmark).toUpperCase() : 'SPY';
  return { config: c, errors };
}

// Per-symbol signals for the active strategy.
export function prepare(barsBySymbol, cfg) {
  const s = STRATEGIES[cfg.strategy], p = cfg.params[cfg.strategy], out = {};
  for (const [sym, bars] of Object.entries(barsBySymbol)) {
    const idx = new Map(bars.map((b, i) => [b.t, i]));
    out[sym] = { bars, idx, sig: s.signals(bars, p) };
  }
  return out;
}

// The one decision function. `held` maps symbol -> { qty, entryPrice, days }.
// Returns sells and buys to place at the next open.
export function decideDay({ date, prep, held, equity, cfg }) {
  const exits = [], entries = [];
  for (const [sym, h] of Object.entries(held)) {
    const P = prep[sym]; const i = P ? P.idx.get(date) : undefined;
    if (i === undefined) continue; // no bar today: hold
    const close = P.bars[i].c, s = P.sig[i];
    let reason = null;
    if (cfg.stopLossPct > 0 && close <= h.entryPrice * (1 - cfg.stopLossPct / 100)) reason = 'Stop loss';
    else if (s && s.exit) reason = 'Strategy exit';
    else if (cfg.maxHoldDays > 0 && h.days >= cfg.maxHoldDays) reason = 'Time limit';
    if (reason) exits.push({ symbol: sym, qty: h.qty, reason, close });
  }
  const slots = cfg.maxPositions - (Object.keys(held).length - exits.length);
  if (slots > 0) {
    const leaving = new Set(exits.map((e) => e.symbol));
    const cands = [];
    for (const sym of cfg.symbols) {
      if (held[sym] || leaving.has(sym)) continue;
      const P = prep[sym]; const i = P ? P.idx.get(date) : undefined;
      if (i === undefined) continue;
      const s = P.sig[i];
      if (s && s.entry) cands.push({ symbol: sym, close: P.bars[i].c, score: s.score });
    }
    cands.sort((a, b) => b.score - a.score);
    const budget = equity * cfg.positionPct / 100;
    for (const c of cands.slice(0, slots)) {
      const qty = Math.floor(budget / (c.close * (1 + cfg.slippageBps / 1e4) * (1 + cfg.feeBps / 1e4)));
      if (qty > 0) entries.push({ symbol: c.symbol, qty, close: c.close, score: c.score });
    }
  }
  return { exits, entries };
}

// ---------- Backtester ----------
// barsBySymbol: { SYM: [{t:'YYYY-MM-DD', o,h,l,c}] } ascending. Trades only on dates >= from.
export function backtest(barsBySymbol, cfg, { from } = {}) {
  const tradeSyms = Object.fromEntries(cfg.symbols.filter((s) => barsBySymbol[s] && barsBySymbol[s].length).map((s) => [s, barsBySymbol[s]]));
  const prep = prepare(tradeSyms, cfg);
  const dates = [...new Set(Object.values(tradeSyms).flatMap((b) => b.map((x) => x.t)))].sort();
  const start = Math.max(0, from ? dates.findIndex((d) => d >= from) : 0);
  const slip = cfg.slippageBps / 1e4, fee = cfg.feeBps / 1e4;
  let cash = cfg.startingCash, pending = null;
  const pos = {}, last = {}, trades = [], curve = [];
  for (let k = 0; k < dates.length; k++) {
    const d = dates[k];
    if (pending && k >= start) {
      for (const e of pending.exits) {
        const P = prep[e.symbol], i = P.idx.get(d), p = pos[e.symbol];
        if (i === undefined || !p) continue;
        const px = P.bars[i].o * (1 - slip), proceeds = p.qty * px * (1 - fee);
        cash += proceeds;
        trades.push({ symbol: e.symbol, qty: p.qty, entryDate: p.entryDate, exitDate: d, entry: p.entryPrice, exit: px, pnl: proceeds - p.cost, pnlPct: (proceeds / p.cost - 1) * 100, days: p.days, reason: e.reason });
        delete pos[e.symbol];
      }
      for (const e of pending.entries) {
        const P = prep[e.symbol], i = P.idx.get(d);
        if (i === undefined || pos[e.symbol]) continue;
        const px = P.bars[i].o * (1 + slip);
        let qty = e.qty;
        if (qty * px * (1 + fee) > cash) qty = Math.floor(cash / (px * (1 + fee)));
        if (qty <= 0) continue;
        const cost = qty * px * (1 + fee);
        cash -= cost;
        pos[e.symbol] = { qty, entryPrice: px, entryDate: d, cost, days: 0 };
      }
    }
    for (const [s, P] of Object.entries(prep)) { const i = P.idx.get(d); if (i !== undefined) { last[s] = P.bars[i].c; if (pos[s]) pos[s].days++; } }
    const equity = cash + Object.entries(pos).reduce((a, [s, p]) => a + p.qty * (last[s] ?? p.entryPrice), 0);
    if (k >= start) {
      curve.push({ t: d, equity, n: Object.keys(pos).length });
      pending = decideDay({ date: d, prep, held: Object.fromEntries(Object.entries(pos).map(([s, p]) => [s, { qty: p.qty, entryPrice: p.entryPrice, days: p.days - 1 }])), equity, cfg });
    }
  }
  const bench = benchmarkCurve(barsBySymbol[cfg.benchmark], curve, cfg.startingCash);
  const open = Object.entries(pos).map(([symbol, p]) => ({ symbol, qty: p.qty, entryDate: p.entryDate, entry: p.entryPrice, last: last[symbol], pnlPct: (last[symbol] / p.entryPrice - 1) * 100 }));
  return { curve, bench, trades, open, metrics: metrics(curve, trades), benchMetrics: bench ? metrics(bench, []) : null };
}

// Buy and hold of the benchmark over the same dates, scaled to the same starting cash.
export function benchmarkCurve(bars, curve, cash) {
  if (!bars || !bars.length || !curve.length) return null;
  const m = new Map(bars.map((b) => [b.t, b.c]));
  let base = null, lastC = null; const out = [];
  for (const p of curve) { const c = m.get(p.t) ?? lastC; if (c == null) continue; if (base == null) base = c; lastC = c; out.push({ t: p.t, equity: cash * c / base, n: 1 }); }
  return out.length ? out : null;
}

// ---------- Metrics ----------
export function metrics(curve, trades = []) {
  if (!curve || curve.length < 2) return { totalReturn: 0, cagr: 0, maxDrawdown: 0, sharpe: 0, volatility: 0, trades: trades.length, winRate: 0, profitFactor: 0, avgTradePct: 0, avgDays: 0, exposure: 0, days: curve ? curve.length : 0 };
  const e0 = curve[0].equity, e1 = curve[curve.length - 1].equity;
  const years = Math.max((Date.parse(curve[curve.length - 1].t) - Date.parse(curve[0].t)) / (365.25 * 864e5), 1 / 365);
  let peak = -Infinity, dd = 0; const rets = [];
  for (let i = 0; i < curve.length; i++) {
    peak = Math.max(peak, curve[i].equity); dd = Math.max(dd, 1 - curve[i].equity / peak);
    if (i) rets.push(curve[i].equity / curve[i - 1].equity - 1);
  }
  const mean = rets.reduce((a, b) => a + b, 0) / rets.length;
  const sd = Math.sqrt(rets.reduce((a, b) => a + (b - mean) ** 2, 0) / Math.max(rets.length - 1, 1));
  const wins = trades.filter((t) => t.pnl > 0), losses = trades.filter((t) => t.pnl <= 0);
  const gw = wins.reduce((a, t) => a + t.pnl, 0), gl = -losses.reduce((a, t) => a + t.pnl, 0);
  return {
    totalReturn: e1 / e0 - 1, cagr: (e1 / e0) ** (1 / years) - 1, maxDrawdown: dd,
    sharpe: sd > 0 ? (mean / sd) * Math.sqrt(252) : 0, volatility: sd * Math.sqrt(252),
    trades: trades.length, winRate: trades.length ? wins.length / trades.length : 0,
    profitFactor: gl > 0 ? gw / gl : gw > 0 ? Infinity : 0,
    avgTradePct: trades.length ? trades.reduce((a, t) => a + t.pnlPct, 0) / trades.length : 0,
    avgDays: trades.length ? trades.reduce((a, t) => a + t.days, 0) / trades.length : 0,
    exposure: curve.filter((p) => p.n > 0).length / curve.length, days: curve.length,
  };
}

// Splits a backtest into the first part (in-sample) and the rest (out-of-sample).
// Tune settings looking only at in-sample; the out-of-sample part is the honest test.
export function split(result, frac = 0.7) {
  const cut = Math.max(1, Math.floor(result.curve.length * frac)), at = result.curve[cut].t;
  const part = (curve, trades) => ({ m: metrics(curve, trades), from: curve[0].t, to: curve[curve.length - 1].t });
  const inC = result.curve.slice(0, cut + 1), outC = result.curve.slice(cut);
  const tIn = result.trades.filter((t) => t.exitDate <= at), tOut = result.trades.filter((t) => t.exitDate > at);
  const bIn = result.bench ? result.bench.filter((p) => p.t <= at) : null, bOut = result.bench ? result.bench.filter((p) => p.t >= at) : null;
  return {
    at, inSample: { ...part(inC, tIn), bench: bIn && bIn.length > 1 ? metrics(bIn) : null },
    outOfSample: { ...part(outC, tOut), bench: bOut && bOut.length > 1 ? metrics(bOut) : null },
  };
}

// Shrinks a long curve for charts and storage.
export function thin(curve, max = 400) {
  if (!curve || curve.length <= max) return curve;
  const step = (curve.length - 1) / (max - 1);
  return Array.from({ length: max }, (_, i) => curve[Math.round(i * step)]);
}

// ---------- Live paper results ----------
// Pairs broker fills first-in, first-out into closed trades.
export function pairFills(fills) {
  const lots = {}, out = [];
  for (const f of [...fills].sort((a, b) => String(a.time).localeCompare(String(b.time)))) {
    const L = (lots[f.symbol] = lots[f.symbol] || []);
    if (f.side === 'buy') { L.push({ qty: f.qty, price: f.price, time: f.time }); continue; }
    let left = f.qty;
    while (left > 1e-9 && L.length) {
      const lot = L[0], q = Math.min(left, lot.qty);
      out.push({ symbol: f.symbol, qty: q, entry: lot.price, exit: f.price, pnl: q * (f.price - lot.price), pnlPct: (f.price / lot.price - 1) * 100, openedAt: lot.time, closedAt: f.time });
      lot.qty -= q; left -= q; if (lot.qty <= 1e-9) L.shift();
    }
  }
  return out;
}

// Trading days held, counted from bars after the entry date.
export function daysHeld(bars, entryDate) { if (!entryDate) return 0; return bars.filter((b) => b.t > entryDate).length; }

export const GO_LIVE = { days: 90, trades: 20, maxDrawdown: 0.2 };
export function goLiveCheck({ startedAt, now = Date.now(), closed = [], curve = [], benchReturn = null, lastBacktest = null }) {
  const days = startedAt ? Math.floor((now - Date.parse(startedAt)) / 864e5) : 0;
  const m = metrics(curve, closed);
  const oos = lastBacktest && lastBacktest.outOfSample ? lastBacktest.outOfSample.m.totalReturn : null;
  const pctS = (v) => (v == null ? 'n/a' : (v * 100).toFixed(1) + '%');
  const checks = [
    { label: `${GO_LIVE.days}+ days of paper trading`, value: `${days} days`, ok: days >= GO_LIVE.days },
    { label: `${GO_LIVE.trades}+ closed trades`, value: String(closed.length), ok: closed.length >= GO_LIVE.trades },
    { label: 'Made money after costs', value: pctS(curve.length > 1 ? m.totalReturn : null), ok: curve.length > 1 && m.totalReturn > 0 },
    { label: 'Beat just buying SPY', value: benchReturn == null ? 'n/a' : `SPY ${pctS(benchReturn)}`, ok: curve.length > 1 && benchReturn != null && m.totalReturn > benchReturn },
    { label: `Worst drop under ${GO_LIVE.maxDrawdown * 100}%`, value: pctS(curve.length > 1 ? m.maxDrawdown : null), ok: curve.length > 1 && m.maxDrawdown < GO_LIVE.maxDrawdown },
    { label: 'Made money in the out-of-sample backtest', value: pctS(oos), ok: oos != null && oos > 0 },
  ];
  return { checks, ready: checks.every((c) => c.ok), days };
}
