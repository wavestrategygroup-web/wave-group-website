import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from '../tools/lab-core.mjs';

// Business days from 2020-01-01, n of them.
function days(n, startISO = '2020-01-01') {
  const out = []; const d = new Date(startISO + 'T00:00:00Z');
  while (out.length < n) { const w = d.getUTCDay(); if (w && w < 6) out.push(d.toISOString().slice(0, 10)); d.setUTCDate(d.getUTCDate() + 1); }
  return out;
}
const series = (closes, dates = days(closes.length)) => closes.map((c, i) => ({ t: dates[i], o: i ? closes[i - 1] : c, h: Math.max(c, i ? closes[i - 1] : c), l: Math.min(c, i ? closes[i - 1] : c), c }));
const cfgWith = (o) => L.validateConfig({ ...o }).config;

test('sma and rsi match hand calculations', () => {
  assert.deepEqual(L.sma([1, 2, 3, 4], 2), [null, 1.5, 2.5, 3.5]);
  const r = L.rsi([1, 2, 3, 4, 5], 2);
  assert.equal(r[2], 100);
  const r2 = L.rsi([5, 4, 3, 2, 1], 2);
  assert.equal(r2[4], 0);
  assert.deepEqual(L.priorMax([1, 5, 2, 3], 2), [null, null, 5, 5]);
  assert.deepEqual(L.priorMin([1, 5, 2, 3], 2), [null, null, 1, 2]);
});

test('config refuses live trading and borrowing', () => {
  const a = L.validateConfig({ mode: 'live' });
  assert.equal(a.config.mode, 'paper');
  assert.ok(a.errors.some(([k]) => k === 'mode'));
  const b = L.validateConfig({ positionPct: 30, maxPositions: 5 });
  assert.ok(b.errors.some(([k]) => k === 'positionPct'));
  const c = L.validateConfig({ symbols: 'aapl, msft  AAPL', params: { trend: { fast: 20, slow: 100 } } });
  assert.deepEqual(c.config.symbols, ['AAPL', 'MSFT']);
  assert.equal(c.config.params.trend.fast, 20);
  assert.equal(c.errors.length, 0);
  assert.ok(L.validateConfig({ symbols: 'AAPL, $$$' }).errors.some(([k]) => k === 'symbols'));
  assert.ok(L.validateConfig({ params: { trend: { fast: 200, slow: 100 } } }).errors.some(([k]) => k === 'fast'));
});

test('trend strategy buys an uptrend at the next open and pays costs', () => {
  const closes = Array.from({ length: 300 }, (_, i) => 100 + i);
  const cfg = cfgWith({ symbols: ['UP'], benchmark: 'UP', params: { trend: { fast: 5, slow: 20 } }, positionPct: 50, maxPositions: 1, stopLossPct: 0, slippageBps: 0, feeBps: 0 });
  const r = L.backtest({ UP: series(closes) }, cfg);
  assert.equal(r.trades.length, 0);
  assert.equal(r.open.length, 1);
  // Signal on the close of bar 19 (first day the 20-day average exists), filled at bar 20's open = close of bar 19.
  assert.equal(r.open[0].entryDate, days(300)[20]);
  assert.equal(r.open[0].entry, 119);
  assert.ok(r.metrics.totalReturn > 0);
  assert.ok(r.metrics.exposure > 0.9);
});

test('stop loss exits on the close and sells at the next open', () => {
  const closes = [...Array.from({ length: 30 }, (_, i) => 100 + i), 120, 100, 99, 98];
  const cfg = cfgWith({ symbols: ['X'], params: { trend: { fast: 5, slow: 20 } }, positionPct: 50, maxPositions: 1, stopLossPct: 10, slippageBps: 0, feeBps: 0 });
  const r = L.backtest({ X: series(closes) }, cfg);
  const t = r.trades[0];
  assert.equal(t.reason, 'Stop loss');
  assert.equal(t.entry, 119);
  assert.equal(t.exit, 100); // next open = previous close of 100
  assert.ok(t.pnl < 0);
});

test('costs lower the result', () => {
  const closes = Array.from({ length: 260 }, (_, i) => 100 + 10 * Math.sin(i / 6) + i * 0.05);
  const base = { symbols: ['W'], strategy: 'meanrev', params: { meanrev: { trendDays: 0, buyBelow: 30 } }, positionPct: 50, maxPositions: 1, stopLossPct: 0 };
  const free = L.backtest({ W: series(closes) }, cfgWith({ ...base, slippageBps: 0, feeBps: 0 }));
  const paid = L.backtest({ W: series(closes) }, cfgWith({ ...base, slippageBps: 50, feeBps: 10 }));
  assert.ok(free.trades.length > 3);
  assert.ok(paid.metrics.totalReturn < free.metrics.totalReturn);
});

test('breakout ranks candidates and respects max positions', () => {
  const d = days(80);
  const flat = Array.from({ length: 60 }, () => 50);
  const a = series([...flat, ...Array.from({ length: 20 }, (_, i) => 51 + i)], d);
  const b = series([...flat, ...Array.from({ length: 20 }, (_, i) => 55 + i * 2)], d);
  const cfg = cfgWith({ strategy: 'breakout', symbols: ['A', 'B'], maxPositions: 1, positionPct: 50, stopLossPct: 0 });
  const r = L.backtest({ A: a, B: b }, cfg);
  assert.equal(r.open.length, 1);
  assert.equal(r.open[0].symbol, 'B'); // the stronger breakout wins the only slot
});

test('never spends cash it does not have', () => {
  const closes = Array.from({ length: 260 }, (_, i) => 100 + i);
  const cfg = cfgWith({ symbols: ['A', 'B', 'C'], params: { trend: { fast: 5, slow: 20 } }, positionPct: 50, maxPositions: 2, stopLossPct: 0, startingCash: 10000 });
  const r = L.backtest({ A: series(closes), B: series(closes), C: series(closes) }, cfg);
  assert.ok(r.curve.every((p) => p.equity > 0));
  assert.equal(r.open.length, 2);
});

test('metrics: drawdown, win rate and the split', () => {
  const curve = [100, 120, 90, 130, 117].map((e, i) => ({ t: days(5)[i], equity: e, n: 1 }));
  const m = L.metrics(curve, [{ pnl: 10, pnlPct: 10, days: 3 }, { pnl: -5, pnlPct: -5, days: 1 }]);
  assert.equal(Math.round(m.maxDrawdown * 1000), 250);
  assert.equal(m.winRate, 0.5);
  assert.equal(m.profitFactor, 2);
  const closes = Array.from({ length: 400 }, (_, i) => 100 + i * 0.2 + 5 * Math.sin(i / 9));
  const r = L.backtest({ SPY: series(closes) }, cfgWith({ symbols: ['SPY'], params: { trend: { fast: 10, slow: 40 } }, maxPositions: 1 }));
  const s = L.split(r, 0.7);
  assert.ok(s.inSample.to === s.at && s.outOfSample.from === s.at);
  assert.ok(s.outOfSample.bench);
});

test('benchmark is buy and hold scaled to the same cash', () => {
  const curve = days(3).map((t) => ({ t, equity: 1, n: 0 }));
  const b = L.benchmarkCurve(series([10, 11, 12]), curve, 1000);
  assert.deepEqual(b.map((p) => Math.round(p.equity)), [1000, 1100, 1200]);
});

test('pairFills matches sells to the oldest buys', () => {
  const t = L.pairFills([
    { symbol: 'A', side: 'buy', qty: 10, price: 10, time: '2026-01-01' },
    { symbol: 'A', side: 'buy', qty: 10, price: 20, time: '2026-01-02' },
    { symbol: 'A', side: 'sell', qty: 15, price: 30, time: '2026-01-03' },
  ]);
  assert.equal(t.length, 2);
  assert.equal(t[0].pnl, 200);
  assert.equal(t[1].qty, 5);
  assert.equal(t[1].pnl, 50);
});

test('decideDay: exits before entries, frees slots, sizes by equity', () => {
  const closes = Array.from({ length: 30 }, (_, i) => 100 + i);
  const cfg = cfgWith({ symbols: ['A', 'B'], params: { trend: { fast: 5, slow: 20 } }, positionPct: 10, maxPositions: 1, stopLossPct: 5, slippageBps: 0, feeBps: 0 });
  const prep = L.prepare({ A: series(closes), B: series(closes) }, cfg);
  const date = days(30)[29];
  const out = L.decideDay({ date, prep, held: { A: { qty: 1, entryPrice: 200, days: 3 } }, equity: 10000, cfg });
  assert.equal(out.exits[0].reason, 'Stop loss');
  assert.equal(out.entries.length, 1);
  assert.equal(out.entries[0].symbol, 'B');
  assert.equal(out.entries[0].qty, Math.floor(1000 / 129));
});

test('go-live gate needs time, trades, profit, beating SPY, a small drawdown and a good out-of-sample test', () => {
  const curve = days(100).map((t, i) => ({ t, equity: 100000 + i * 100, n: 1 }));
  const closed = Array.from({ length: 25 }, () => ({ pnl: 10, pnlPct: 1, days: 2 }));
  const good = L.goLiveCheck({ startedAt: '2026-01-01', now: Date.parse('2026-05-01'), closed, curve, benchReturn: 0.02, lastBacktest: { outOfSample: { m: { totalReturn: 0.1 } } } });
  assert.equal(good.ready, true);
  const early = L.goLiveCheck({ startedAt: '2026-04-01', now: Date.parse('2026-05-01'), closed, curve, benchReturn: 0.02 });
  assert.equal(early.ready, false);
  assert.equal(early.checks.filter((c) => !c.ok).length, 2);
  const lagging = L.goLiveCheck({ startedAt: '2026-01-01', now: Date.parse('2026-05-01'), closed, curve, benchReturn: 0.5, lastBacktest: { outOfSample: { m: { totalReturn: 0.1 } } } });
  assert.equal(lagging.ready, false);
});
