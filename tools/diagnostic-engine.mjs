// Wave margin diagnostic: scoring engine.
// Pure functions, no network, no storage. Shared by the page and the tests.
//
// How it works
// 1. Each answer maps to an estimated leak, in cents out of every $100 of revenue,
//    for one of eight margin leaks. The tables below are Wave's working estimates,
//    informed by the published benchmarks listed in SOURCES. They are estimates,
//    not measurements, and the page says so.
// 2. "Possible margin" is what the shop keeps now plus everything leaking.
//    It is capped at CEILING (top-performer territory), so the leaks are scaled
//    down when a shop's answers would imply an impossible total.
// 3. The Wave Margin Score is 100 minus 4 points for every cent leaked (before scaling),
//    floored at 0. A shop leaking $5 of every $100 scores 80.
// 4. Recovery is shown as a range: 30% to 60% of each leak in the first year.

export const VERSION = '2.0';
export const CEILING = 25;       // possible net margin, % of revenue
export const RECOVERY = [0.3, 0.6];
export const POINTS_PER_CENT = 4;

export const TRADES = {
  hvac: { name: 'HVAC', avgNet: 7, topNet: 21, revPerTech: [150000, 250000] },
  plumbing: { name: 'Plumbing', avgNet: 7, topNet: 20, revPerTech: [150000, 250000] },
  electrical: { name: 'Electrical', avgNet: 6, topNet: 20, revPerTech: [130000, 200000] },
  other: { name: 'Other home services', avgNet: 7, topNet: 20, revPerTech: [130000, 220000] },
};

export const LEAKS = [
  { id: 'pricing', name: 'Pricing', blurb: 'Quotes built on old costs or gut feel instead of what the job costs you today.' },
  { id: 'callbacks', name: 'Callbacks', blurb: 'Return visits to redo work, with the truck and the hours never billed.' },
  { id: 'unbilled', name: 'Unbilled time', blurb: 'Travel, diagnosis and extra hours that never make it onto the invoice.' },
  { id: 'materials', name: 'Material markup', blurb: 'Parts passed on at cost, or at a markup that has slipped over the years.' },
  { id: 'payments', name: 'Slow payments', blurb: 'Unpaid invoices you end up financing yourself.' },
  { id: 'discounts', name: 'Discounting', blurb: 'Small favors and "just this once" price cuts that turn into the habit.' },
  { id: 'idle', name: 'Idle capacity', blurb: 'Paid technicians and trucks with nothing booked.' },
  { id: 'warranty', name: 'Warranty costs', blurb: 'Repairs you cover after the job, often without tracking which jobs cause them.' },
];

// Every question. `leak` says which leak an answer feeds; `v` is cents per $100.
// The option with `unsure: true` uses a typical shop and lowers the confidence.
export const QUESTIONS = [
  { id: 'trade', step: 0, q: 'What kind of work do you do?', kind: 'choice', opts: [
    { k: 'hvac', t: 'HVAC' }, { k: 'plumbing', t: 'Plumbing' }, { k: 'electrical', t: 'Electrical' }, { k: 'other', t: 'Other home services' }] },
  { id: 'revenue', step: 0, q: 'About how much revenue did you bring in over the last 12 months?', kind: 'money', min: 50000, max: 100000000, help: 'A round number is fine.' },
  { id: 'techs', step: 0, q: 'How many field technicians do you have, including you if you work in the field?', kind: 'count', min: 1, max: 1000 },
  { id: 'net', step: 0, q: 'After every bill and a fair wage for yourself, what share of revenue is left as profit?', kind: 'choice', help: 'Your accountant\'s net profit line, or your best guess.', opts: [
    { k: 'loss', t: 'We lose money', net: -3 }, { k: 'n0', t: '0 to 5%', net: 2.5 }, { k: 'n5', t: '5 to 10%', net: 7.5 }, { k: 'n10', t: '10 to 15%', net: 12.5 },
    { k: 'n15', t: '15 to 20%', net: 17.5 }, { k: 'n20', t: 'More than 20%', net: 22 }, { k: 'unsure', t: 'Not sure', unsure: true }] },

  { id: 'priceMethod', step: 1, q: 'How do you set prices on most jobs?', kind: 'choice', leak: 'pricing', opts: [
    { k: 'book', t: 'A flat-rate price book', v: 0.5 }, { k: 'tm', t: 'Time and materials at set rates', v: 1.5 },
    { k: 'feel', t: 'We quote each job from experience', v: 2.5 }, { k: 'match', t: 'We match what competitors charge', v: 3 }, { k: 'unsure', t: 'Not sure', v: 2, unsure: true }] },
  { id: 'lastRaise', step: 1, q: 'When did you last raise your prices?', kind: 'choice', leak: 'pricing', opts: [
    { k: 'y0', t: 'In the last 12 months', v: 0 }, { k: 'y1', t: '1 to 2 years ago', v: 1 }, { k: 'y2', t: 'More than 2 years ago', v: 2 }, { k: 'unsure', t: 'Not sure', v: 1.5, unsure: true }] },
  { id: 'discounts', step: 1, q: 'How often do jobs go out below your normal price?', kind: 'choice', leak: 'discounts', opts: [
    { k: 'rare', t: 'Rarely, and only with a reason', v: 0.2 }, { k: 'some', t: 'Sometimes, with the owner\'s OK', v: 0.8 },
    { k: 'often', t: 'Often. Techs can discount on the spot', v: 2 }, { k: 'unsure', t: 'Not sure', v: 1.2, unsure: true }] },
  { id: 'markup', step: 1, q: 'What do you add on top of what parts and materials cost you?', kind: 'choice', leak: 'materials', opts: [
    { k: 'm100', t: '100% or more (double the cost or higher)', v: 0.2 }, { k: 'm50', t: '50 to 100%', v: 0.8 },
    { k: 'm20', t: '20 to 50%', v: 1.8 }, { k: 'm0', t: 'Less than 20%, or at cost', v: 3 }, { k: 'unsure', t: 'Not sure', v: 1.5, unsure: true }] },

  { id: 'billable', step: 2, q: 'Of the hours you pay technicians for, about how many get billed to a customer?', kind: 'choice', leak: 'unbilled', help: 'Drive time, waiting, paperwork and shop time usually aren\'t billed.', opts: [
    { k: 'b75', t: 'Three quarters or more', v: 0.5 }, { k: 'b60', t: 'About two thirds', v: 1.5 }, { k: 'b45', t: 'About half', v: 2.5 }, { k: 'b0', t: 'Less than half', v: 3.5 }, { k: 'unsure', t: 'Not sure', v: 2, unsure: true }] },
  { id: 'tripCharge', step: 2, q: 'Do you charge for the trip or the diagnosis?', kind: 'choice', leak: 'unbilled', opts: [
    { k: 'always', t: 'Always', v: 0 }, { k: 'sometimes', t: 'Sometimes', v: 0.5 }, { k: 'never', t: 'No', v: 1 }, { k: 'unsure', t: 'Not sure', v: 0.5, unsure: true }] },
  { id: 'callbacks', step: 2, q: 'About how many jobs need a return visit to fix the same problem?', kind: 'choice', leak: 'callbacks', opts: [
    { k: 'c2', t: 'Fewer than 1 in 50', v: 0.3 }, { k: 'c5', t: 'About 1 in 25', v: 1 }, { k: 'c10', t: 'About 1 in 12', v: 2 }, { k: 'c15', t: '1 in 10 or more', v: 3.2 }, { k: 'unsure', t: 'We don\'t track it', v: 1.8, unsure: true }] },
  { id: 'schedule', step: 2, q: 'How full is the schedule outside your busy season?', kind: 'choice', leak: 'idle', opts: [
    { k: 'booked', t: 'Booked out, we turn work away', v: 0.2 }, { k: 'full', t: 'Mostly full', v: 0.6 },
    { k: 'gaps', t: 'Some empty slots most weeks', v: 1.5 }, { k: 'empty', t: 'Often whole days with nothing booked', v: 2.5 }, { k: 'unsure', t: 'Not sure', v: 1.2, unsure: true }] },

  { id: 'agreements', step: 3, q: 'Do customers pay you for maintenance plans or service agreements?', kind: 'choice', leak: 'idle', opts: [
    { k: 'many', t: 'Yes, a good share of our customers', v: 0 }, { k: 'few', t: 'A few', v: 0.3 }, { k: 'none', t: 'No', v: 0.8 }, { k: 'unsure', t: 'Not sure', v: 0.4, unsure: true }] },
  { id: 'paidDays', step: 3, q: 'How long after the job do you usually get paid?', kind: 'choice', leak: 'payments', opts: [
    { k: 'd0', t: 'On the spot or within a week', v: 0.1 }, { k: 'd30', t: 'Within a month', v: 0.4 }, { k: 'd60', t: '1 to 2 months', v: 1 }, { k: 'd90', t: 'More than 2 months', v: 1.8 }, { k: 'unsure', t: 'Not sure', v: 0.8, unsure: true }] },
  { id: 'warrantyTrack', step: 3, q: 'Do you track what warranty and redo work costs you, job by job?', kind: 'choice', leak: 'warranty', opts: [
    { k: 'yes', t: 'Yes', v: 0.3 }, { k: 'part', t: 'Roughly', v: 0.7 }, { k: 'no', t: 'No', v: 1.2 }, { k: 'unsure', t: 'Not sure', v: 1, unsure: true }] },
];

export const STEPS = ['Your business', 'Pricing', 'In the field', 'Getting paid'];

// What to do first about each leak, and which free tool helps.
export const FIXES = {
  pricing: { first: 'Pick your ten most common jobs and price each one from today\'s costs: parts, labor at your full hourly cost, and overhead. Compare with what you charge now.', tool: ['/labor-rate-calculator', 'Labor rate calculator'] },
  callbacks: { first: 'Log every return visit for 60 days with the tech, the job type and the cause. Most callbacks come from a few job types or a few people.', tool: null },
  unbilled: { first: 'For two weeks, have techs log drive, wait and paperwork time. Then decide what becomes a trip or diagnostic fee, and what routing can cut.', tool: ['/labor-rate-calculator', 'Labor rate calculator'] },
  materials: { first: 'Set a markup by price band, higher on small parts and lower on big equipment, and load it into how you quote so nobody marks up by memory.', tool: ['/markup-margin-calculator', 'Markup and margin calculator'] },
  payments: { first: 'Take payment on completion for service work and send project invoices the day the work is done. Follow up on anything 15 days late.', tool: null },
  discounts: { first: 'Write down who can discount, by how much and why. Track every discount for a month to see what it costs.', tool: ['/markup-margin-calculator', 'Markup and margin calculator'] },
  idle: { first: 'Offer a simple maintenance plan and book the visits into your slow months. Empty days become planned work.', tool: ['/break-even-calculator', 'Break-even calculator'] },
  warranty: { first: 'Give warranty and redo work its own job code, so its cost shows up by job type and by installer.', tool: null },
};

const byId = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));
export const question = (id) => byId[id];

export function validate(answers) {
  const errs = [];
  for (const q of QUESTIONS) {
    const a = answers[q.id];
    if (a == null || a === '') { errs.push([q.id, 'Please answer this question.']); continue; }
    if (q.kind === 'choice') { if (!q.opts.some((o) => o.k === a)) errs.push([q.id, 'Pick one of the options.']); }
    else {
      const n = Number(a);
      if (!Number.isFinite(n)) errs.push([q.id, 'Enter a number.']);
      else if (n < q.min || n > q.max) errs.push([q.id, `Enter a number from ${q.min.toLocaleString('en-US')} to ${q.max.toLocaleString('en-US')}.`]);
      else if (q.kind === 'count' && Math.round(n) !== n) errs.push([q.id, 'Enter a whole number.']);
    }
  }
  return errs;
}

const opt = (id, k) => question(id).opts.find((o) => o.k === k);

export function evaluate(answers) {
  const errs = validate(answers);
  if (errs.length) throw new Error('Invalid answers: ' + errs.map((e) => e[0]).join(', '));
  const trade = TRADES[answers.trade];
  const revenue = Number(answers.revenue), techs = Number(answers.techs);

  const raw = Object.fromEntries(LEAKS.map((l) => [l.id, 0]));
  const unsure = [];
  for (const q of QUESTIONS) {
    const o = q.kind === 'choice' ? opt(q.id, answers[q.id]) : null;
    if (o && o.unsure) unsure.push(q.id);
    if (q.leak) raw[q.leak] += o.v;
  }
  const rawTotal = Object.values(raw).reduce((a, b) => a + b, 0);

  const netOpt = opt('net', answers.net);
  const net = netOpt.unsure ? trade.avgNet : netOpt.net;
  const room = Math.max(0, CEILING - Math.max(net, 0));
  const scale = rawTotal > room ? room / rawTotal : 1;
  const leaks = LEAKS.map((l) => {
    const cents = raw[l.id] * scale;
    return { ...l, cents, dollars: (revenue * cents) / 100, recover: RECOVERY.map((r) => (revenue * cents * r) / 100) };
  });
  const total = leaks.reduce((a, l) => a + l.cents, 0);
  const sorted = [...leaks].sort((a, b) => b.cents - a.cents);
  const top = sorted.slice(0, 3).map((l) => ({ ...l, fix: FIXES[l.id] }));

  const score = Math.max(0, Math.min(100, Math.round(100 - POINTS_PER_CENT * rawTotal)));
  const band = score >= 80 ? 'Tight ship' : score >= 60 ? 'A few gaps' : score >= 40 ? 'Leaking' : 'Serious leaks';

  const revPerTech = revenue / techs;
  const [lo, hi] = trade.revPerTech;
  const confidence = unsure.length === 0 ? 'high' : unsure.length <= 3 ? 'medium' : 'low';

  return {
    version: VERSION, trade: answers.trade, tradeName: trade.name, revenue, techs,
    score, band, net, netGuessed: !!netOpt.unsure,
    possible: Math.max(net, 0) + total, total, scale, rawTotal,
    leakDollars: (revenue * total) / 100,
    recover: RECOVERY.map((r) => (revenue * total * r) / 100),
    leaks, top,
    benchmarks: {
      avgNet: trade.avgNet, topNet: trade.topNet,
      revPerTech, revPerTechRange: trade.revPerTech,
      revPerTechPosition: revPerTech < lo ? 'below' : revPerTech > hi ? 'above' : 'within',
    },
    unsure, confidence,
  };
}

// Compact, shareable encoding of the answers (no names, no contact details).
export function encode(answers) {
  const p = new URLSearchParams();
  for (const q of QUESTIONS) if (answers[q.id] != null && answers[q.id] !== '') p.set(q.id, String(answers[q.id]));
  return p.toString();
}
export function decode(str) {
  const p = new URLSearchParams(str || ''), a = {};
  for (const q of QUESTIONS) {
    const v = p.get(q.id);
    if (v == null) continue;
    if (q.kind === 'choice') { if (q.opts.some((o) => o.k === v)) a[q.id] = v; }
    else if (/^\d{1,12}$/.test(v)) a[q.id] = Number(v);
  }
  return a;
}

export const SOURCES = [
  ['ACCA and Farmington Consulting Group, 2026 Contractor of the Future Study (average HVAC net profit 7%, high performers 21%)', 'https://www.phcppros.com/articles/24533-acca-and-farmington-consulting-group-to-reveal-2026-contractor-of-the-future-study-results-in-free-webinar'],
  ['ACHR News, report that about 65% of HVAC technician paid time is billable', 'https://www.achrnews.com/articles/166324-report-only-65-of-hvac-technician-time-is-billable-hours'],
  ['ServiceTitan, HVAC, plumbing and electrical profit margin guides (10% to 20% net considered healthy)', 'https://www.servicetitan.com/blog/hvac-profit-margins'],
  ['Simpro, flat-rate versus time-and-materials net margins, and revenue per technician ranges', 'https://www.simprogroup.com/blog/hvac-price-book'],
  ['ServiceTitan, 2026 Commercial Service Market Report (maintenance agreements carry the highest gross margin)', 'https://www.servicetitan.com/guides/commercial-service-report-2026'],
  ['BuildOps, Torque 2026 benchmark report (average 66 days to collect on service invoices, best in class about 25)', 'https://buildops.com/resources/why-profitable-commercial-contractors-still-feel-cash-strapped'],
  ['Housecall Pro, HVAC markup guide (parts commonly marked up 50% to 100%)', 'https://www.housecallpro.com/hvac/templates-calculators/hvac-service-markup-calculator/'],
];
