import test from 'node:test';
import assert from 'node:assert/strict';
import * as D from '../tools/diagnostic-engine.mjs';

const best = { trade: 'hvac', revenue: 1500000, techs: 8, net: 'n15', priceMethod: 'book', lastRaise: 'y0', discounts: 'rare', markup: 'm100', billable: 'b75', tripCharge: 'always', callbacks: 'c2', schedule: 'booked', agreements: 'many', paidDays: 'd0', warrantyTrack: 'yes' };
const worst = { trade: 'plumbing', revenue: 900000, techs: 6, net: 'n0', priceMethod: 'match', lastRaise: 'y2', discounts: 'often', markup: 'm0', billable: 'b0', tripCharge: 'never', callbacks: 'c15', schedule: 'empty', agreements: 'none', paidDays: 'd90', warrantyTrack: 'no' };
const allUnsure = Object.fromEntries(D.QUESTIONS.map((q) => [q.id, q.kind === 'choice' ? (q.opts.find((o) => o.unsure) || q.opts[0]).k : q.min]));

const near = (a, b, t = 1e-9) => assert.ok(Math.abs(a - b) <= t, `${a} vs ${b}`);

test('every question has unique option keys and every leak question names a real leak', () => {
  const ids = new Set(D.LEAKS.map((l) => l.id));
  for (const q of D.QUESTIONS) {
    if (q.kind !== 'choice') continue;
    assert.equal(new Set(q.opts.map((o) => o.k)).size, q.opts.length, q.id);
    if (q.leak) { assert.ok(ids.has(q.leak), q.id); for (const o of q.opts) assert.equal(typeof o.v, 'number', q.id + o.k); }
  }
  for (const l of D.LEAKS) assert.ok(D.QUESTIONS.some((q) => q.leak === l.id), 'no question for ' + l.id);
  for (const l of D.LEAKS) assert.ok(D.FIXES[l.id], 'no fix for ' + l.id);
});

test('a well-run shop scores high and a struggling shop scores low', () => {
  const a = D.evaluate(best), b = D.evaluate(worst);
  assert.ok(a.score >= 85, 'best ' + a.score);
  assert.ok(b.score <= 20, 'worst ' + b.score);
  assert.equal(a.band, 'Tight ship');
  assert.equal(b.band, 'Serious leaks');
});

test('score is 100 minus 4 points for every cent leaked before scaling', () => {
  const r = D.evaluate(best);
  near(r.rawTotal, 0.5 + 0 + 0.2 + 0.2 + 0.5 + 0 + 0.3 + 0.2 + 0 + 0.1 + 0.3);
  assert.equal(r.score, Math.round(100 - 4 * r.rawTotal));
});

test('possible margin never goes above the ceiling and the ledger adds up', () => {
  for (const a of [best, worst, allUnsure]) {
    const r = D.evaluate(a);
    assert.ok(r.possible <= D.CEILING + 1e-9, String(r.possible));
    near(r.leaks.reduce((s, l) => s + l.cents, 0), r.total);
    near(r.possible, Math.max(r.net, 0) + r.total);
    near(r.leakDollars, r.leaks.reduce((s, l) => s + l.dollars, 0), 1e-6);
  }
});

test('leaks are scaled down only when they would overflow the ceiling', () => {
  const r = D.evaluate(best);
  assert.equal(r.scale, 1);
  const w = D.evaluate(worst);
  assert.ok(w.scale < 1);
  near(w.possible, D.CEILING);
});

test('recovery is 30% to 60% of the leak', () => {
  const r = D.evaluate(worst);
  near(r.recover[0], r.leakDollars * 0.3, 1e-6);
  near(r.recover[1], r.leakDollars * 0.6, 1e-6);
});

test('top three leaks are the largest, each with a first step', () => {
  const r = D.evaluate(worst);
  const sorted = [...r.leaks].map((l) => l.cents).sort((a, b) => b - a);
  assert.deepEqual(r.top.map((l) => l.cents), sorted.slice(0, 3));
  for (const t of r.top) assert.ok(t.fix.first.length > 20);
});

test('not sure answers use the trade average and lower the confidence', () => {
  const r = D.evaluate(allUnsure);
  assert.equal(r.netGuessed, true);
  assert.equal(r.net, D.TRADES.hvac.avgNet);
  assert.equal(r.confidence, 'low');
  assert.equal(D.evaluate(best).confidence, 'high');
});

test('a loss-making shop still gets a sensible ledger', () => {
  const r = D.evaluate({ ...worst, net: 'loss' });
  assert.equal(r.net, -3);
  assert.ok(r.possible <= D.CEILING + 1e-9);
  assert.ok(r.total > 0);
});

test('revenue per technician is compared with the trade range', () => {
  assert.equal(D.evaluate({ ...best, revenue: 800000, techs: 8 }).benchmarks.revPerTechPosition, 'below');
  assert.equal(D.evaluate({ ...best, revenue: 1600000, techs: 8 }).benchmarks.revPerTechPosition, 'within');
  assert.equal(D.evaluate({ ...best, revenue: 3000000, techs: 8 }).benchmarks.revPerTechPosition, 'above');
});

test('validation catches missing, unknown and out-of-range answers', () => {
  assert.deepEqual(D.validate(best), []);
  const e = D.validate({ ...best, trade: 'roofing', revenue: 10, techs: 2.5, callbacks: undefined });
  assert.deepEqual(e.map((x) => x[0]).sort(), ['callbacks', 'revenue', 'techs', 'trade']);
  assert.throws(() => D.evaluate({}));
});

test('share links round-trip and drop anything unexpected', () => {
  assert.deepEqual(D.decode(D.encode(best)), best);
  const d = D.decode('trade=hvac&revenue=abc&techs=5&callbacks=<script>&evil=1');
  assert.deepEqual(d, { trade: 'hvac', techs: 5 });
});
