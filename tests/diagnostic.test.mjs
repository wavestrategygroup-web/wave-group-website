import test from 'node:test';
import assert from 'node:assert/strict';
import * as D from '../tools/diagnostic-engine.mjs';

const TYPES = Object.keys(D.TYPES);
const near = (a, b, t = 1e-9) => assert.ok(Math.abs(a - b) <= t, `${a} vs ${b}`);

// Build an answer set for a type by choosing an option index for every choice question.
function make(type, pick, extra = {}) {
  const a = { type, revenue: 1000000, people: 8 };
  for (const q of D.questionsFor(type)) {
    if (q.kind !== 'choice' || q.id === 'type') continue;
    if (q.id === 'net') { a.net = 'n5'; continue; }
    const real = q.opts.filter((o) => !o.unsure);
    a[q.id] = real[Math.min(pick(real.length), real.length - 1)].k;
  }
  return { ...a, ...extra };
}
const best = (t) => make(t, () => 0, { net: 'n15' });
const worst = (t) => make(t, (n) => n - 1, { net: 'n0' });
const unsureAll = (t) => {
  const a = { type: t, revenue: 50000, people: 1 };
  for (const q of D.questionsFor(t)) if (q.kind === 'choice' && q.id !== 'type') a[q.id] = (q.opts.find((o) => o.unsure) || q.opts[0]).k;
  return a;
};

test('every type has 15 questions, 8 leaks, and every leak has a question and a fix', () => {
  for (const t of TYPES) {
    const qs = D.questionsFor(t), leaks = D.leaksFor(t);
    assert.equal(qs.length, 15, t);
    assert.equal(new Set(qs.map((q) => q.id)).size, 15, t + ' duplicate question id');
    assert.equal(leaks.length, 8, t);
    for (const l of leaks) {
      assert.ok(qs.some((q) => q.leak === l.id), `${t}: no question feeds ${l.id}`);
      assert.ok(D.FIXES[l.id], `${t}: no fix for ${l.id}`);
    }
    for (const q of qs) {
      if (q.kind !== 'choice') continue;
      assert.equal(new Set(q.opts.map((o) => o.k)).size, q.opts.length, `${t}.${q.id}`);
      if (q.leak) { assert.ok(leaks.some((l) => l.id === q.leak), `${t}.${q.id} feeds unknown leak`); for (const o of q.opts) assert.equal(typeof o.v, 'number', `${t}.${q.id}.${o.k}`); }
    }
    assert.equal(D.STEPS.length, Math.max(...qs.map((q) => q.step)) + 1);
  }
});

test('a well-run business scores high and a struggling one low, for every type', () => {
  for (const t of TYPES) {
    const a = D.evaluate(best(t)), b = D.evaluate(worst(t));
    assert.ok(a.score >= 85, `${t} best ${a.score}`);
    assert.ok(b.score <= 20, `${t} worst ${b.score}`);
    assert.equal(a.band, 'Tight ship');
    assert.equal(b.band, 'Serious leaks');
  }
});

test('score is 100 minus 4 points for every cent leaked before scaling', () => {
  for (const t of TYPES) { const r = D.evaluate(best(t)); assert.equal(r.score, Math.round(100 - 4 * r.rawTotal)); }
});

test('possible margin never passes the type ceiling and the ledger adds up', () => {
  for (const t of TYPES) for (const a of [best(t), worst(t), unsureAll(t), make(t, () => 1)]) {
    const r = D.evaluate(a);
    assert.ok(r.possible <= r.ceiling + 1e-9, `${t} ${r.possible}`);
    assert.ok(r.ceiling >= D.ceiling(t));
    near(r.leaks.reduce((s, l) => s + l.cents, 0), r.total);
    near(r.possible, Math.max(r.net, 0) + r.total);
    near(r.leakDollars, r.leaks.reduce((s, l) => s + l.dollars, 0), 1e-6);
  }
});

test('leaks are scaled down only when they would overflow the ceiling', () => {
  for (const t of TYPES) {
    const b = D.evaluate(best(t));
    assert.ok(b.scale > 0 && b.total > 0, t + ' a strong business still shows some leak');
    assert.equal(D.evaluate({ ...best(t), net: 'n0' }).scale, 1, t);
    const w = D.evaluate(worst(t));
    assert.ok(w.scale < 1, t);
    near(w.possible, D.ceiling(t));
  }
});

test('recovery is 30% to 60% of the leak', () => {
  const r = D.evaluate(worst('services'));
  near(r.recover[0], r.leakDollars * 0.3, 1e-6);
  near(r.recover[1], r.leakDollars * 0.6, 1e-6);
});

test('top three leaks are the largest, each with a first step', () => {
  for (const t of TYPES) {
    const r = D.evaluate(worst(t));
    const sorted = r.leaks.map((l) => l.cents).sort((a, b) => b - a);
    assert.deepEqual(r.top.map((l) => l.cents), sorted.slice(0, 3));
    for (const x of r.top) assert.ok(x.fix.first.length > 20);
  }
});

test('not sure answers use the type average and lower the confidence', () => {
  for (const t of TYPES) {
    const r = D.evaluate(unsureAll(t));
    assert.equal(r.netGuessed, true);
    assert.equal(r.net, D.TYPES[t].avgNet);
    assert.equal(r.confidence, 'low');
  }
  assert.equal(D.evaluate(best('retail')).confidence, 'high');
});

test('a business above the type ceiling gets room above its own profit', () => {
  const r = D.evaluate({ ...best('retail'), net: 'n20' });
  assert.equal(r.ceiling, 26);
  assert.ok(r.total > 0 && r.possible <= 26 + 1e-9);
});

test('a loss-making business still gets a sensible ledger', () => {
  const r = D.evaluate({ ...worst('food'), net: 'loss' });
  assert.equal(r.net, -3);
  assert.ok(r.possible <= D.ceiling('food') + 1e-9);
});

test('revenue per technician is compared only for trades', () => {
  assert.equal(D.evaluate({ ...best('trades'), revenue: 800000, people: 8 }).benchmarks.revPerHeadPosition, 'below');
  assert.equal(D.evaluate({ ...best('trades'), revenue: 1600000, people: 8 }).benchmarks.revPerHeadPosition, 'within');
  assert.equal(D.evaluate({ ...best('trades'), revenue: 3000000, people: 8 }).benchmarks.revPerHeadPosition, 'above');
  assert.equal(D.evaluate(best('retail')).benchmarks.revPerHeadPosition, null);
});

test('leak names follow the type', () => {
  const names = (t) => D.leaksFor(t).map((l) => l.name);
  assert.ok(names('trades').includes('Callbacks and warranty'));
  assert.ok(names('services').includes('Scope creep'));
  assert.ok(names('retail').includes('Shrink and stock loss'));
  assert.ok(names('food').includes('Food cost drift'));
  assert.ok(names('product').includes('Unrecovered freight'));
  assert.ok(names('other').includes('Supplier costs'));
});

test('validation catches missing, unknown and out-of-range answers', () => {
  assert.deepEqual(D.validate(best('trades')), []);
  const e = D.validate({ ...best('trades'), revenue: 10, people: 2.5, rework: undefined, capacity: 'zzz' });
  assert.deepEqual(e.map((x) => x[0]).sort(), ['capacity', 'people', 'revenue', 'rework']);
  assert.deepEqual(D.validate({}).map((x) => x[0]), ['type']);
  assert.throws(() => D.evaluate({}));
});

test('share links round-trip for every type and drop anything unexpected', () => {
  for (const t of TYPES) assert.deepEqual(D.decode(D.encode(best(t))), best(t));
  assert.deepEqual(D.decode('type=retail&revenue=abc&people=5&rework=<script>&evil=1'), { type: 'retail', people: 5 });
  assert.deepEqual(D.decode('type=bogus&revenue=5'), {});
});

test('readable answers', () => {
  const a = best('services');
  assert.equal(D.answerText(a, 'revenue'), '$1,000,000');
  assert.equal(D.answerText(a, 'scopeControl'), 'We send a change order or a new quote');
});
