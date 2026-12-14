// Wave margin diagnostic: scoring engine.
// Pure functions, no network, no storage. Shared by the page, the server and the tests.
//
// How it works
// 1. The owner picks a type of business. Questions and leak names adapt to it.
// 2. Each answer adds an estimated leak, in cents out of every $100 of revenue,
//    to one of eight margin leaks. The amounts are Wave's working estimates,
//    set against the published benchmarks in SOURCES. They are estimates, not
//    measurements, and the page says so.
// 3. "Possible margin" is what the business keeps now plus everything leaking,
//    capped at the type's ceiling (or 4 points above today's profit, if that is higher).
//    Leaks are scaled down if they would overflow it.
// 4. The Wave Margin Score is 100 minus 4 points for every cent leaked (before
//    scaling), floored at 0. A business leaking $5 of every $100 scores 80.
// 5. Recovery is shown as a range: 30% to 60% of each leak in the first year.

export const VERSION = '3.0';
export const RECOVERY = [0.3, 0.6];
export const POINTS_PER_CENT = 4;

// avgNet / topNet: net profit as % of revenue.
export const TYPES = {
  trades: { name: 'Trades and home services', short: 'trades business', examples: 'HVAC, plumbing, electrical, roofing, landscaping, cleaning', avgNet: 7, topNet: 21, people: 'field technicians', revPerHead: [150000, 250000] },
  services: { name: 'Professional and creative services', short: 'services firm', examples: 'agencies, consulting, accounting, legal, IT, design, clinics', avgNet: 10, topNet: 20, people: 'people doing client work', revPerHead: null },
  retail: { name: 'Retail and e-commerce', short: 'retailer', examples: 'shops, online stores, boutiques', avgNet: 4, topNet: 10, people: 'employees', revPerHead: null },
  food: { name: 'Restaurants and food', short: 'food business', examples: 'restaurants, cafes, bars, catering, food trucks', avgNet: 4, topNet: 10, people: 'employees', revPerHead: null },
  product: { name: 'Manufacturing, wholesale and distribution', short: 'product business', examples: 'makers, wholesalers, distributors', avgNet: 5, topNet: 12, people: 'employees', revPerHead: null },
  other: { name: 'Something else', short: 'business', examples: 'any other business', avgNet: 7, topNet: 15, people: 'employees', revPerHead: null },
};
export const ceiling = (type) => TYPES[type].topNet + 4;

const COMMON = {
  pricing: { name: 'Pricing', blurb: 'Prices built on old costs, gut feel or a competitor\'s list instead of what the work costs you today.' },
  discounts: { name: 'Discounting', blurb: 'Small favors and "just this once" price cuts that turn into the habit.' },
  payments: { name: 'Slow payments', blurb: 'Money you\'ve earned but haven\'t collected, which you end up financing yourself.' },
  overhead: { name: 'Overhead creep', blurb: 'Subscriptions, insurance, phone plans and other recurring costs that grow quietly and never get reviewed.' },
  idle: { name: 'Idle capacity', blurb: 'People, space or equipment you pay for with no paying work on it.' },
};
const REWORK = {
  trades: ['Callbacks and warranty', 'Return visits and warranty repairs, with the truck and the hours never billed.'],
  services: ['Rework and free revisions', 'Work redone or extra rounds given away because the first pass missed the brief.'],
  retail: ['Returns and refunds', 'Sales that come back, often as stock you can no longer sell at full price.'],
  food: ['Waste and comps', 'Food thrown out, over-portioned or given away.'],
  product: ['Defects and scrap', 'Output that is scrapped, reworked or sent back by customers.'],
  other: ['Redo work and returns', 'Work done twice, or sales that come back.'],
};
const SPECIFIC = {
  trades: [['unbilled', 'Unbilled time', 'Travel, diagnosis and extra hours that never make it onto the invoice.'], ['materials', 'Material markup', 'Parts passed on at cost, or at a markup that has slipped over the years.']],
  services: [['unbilled', 'Unbilled hours', 'Paid time that never gets billed to a client.'], ['scope', 'Scope creep', 'Extra requests done for free because nobody wrote a change order.']],
  retail: [['shrink', 'Shrink and stock loss', 'Stock that goes missing through theft, damage or miscounts.'], ['deadstock', 'Dead stock', 'Cash tied up in products that sit on the shelf and get sold off cheap.']],
  food: [['foodcost', 'Food cost drift', 'Supplier prices that rose while the menu prices stayed put.'], ['labor', 'Labor scheduling', 'More staff on shift than the covers need, or overtime that planning could avoid.']],
  product: [['deadstock', 'Slow-moving inventory', 'Cash tied up in stock that sits for months and loses value.'], ['freight', 'Unrecovered freight', 'Shipping and delivery costs you pay but don\'t pass on.']],
  other: [['unbilled', 'Unbilled work', 'Work you do that never makes it onto an invoice.'], ['supplier', 'Supplier costs', 'Paying more than you need to for what you buy, because nobody shops it around.']],
};
export function leaksFor(type) {
  const t = TYPES[type] ? type : 'other';
  const [rn, rb] = REWORK[t];
  return [
    { id: 'pricing', ...COMMON.pricing },
    ...SPECIFIC[t].map(([id, name, blurb]) => ({ id, name, blurb })),
    { id: 'rework', name: rn, blurb: rb },
    { id: 'idle', ...COMMON.idle },
    { id: 'discounts', ...COMMON.discounts },
    { id: 'payments', ...COMMON.payments },
    { id: 'overhead', ...COMMON.overhead },
  ];
}

export const STEPS = ['Your business', 'Pricing', 'Day to day', 'Money'];

const S4 = [0.2, 0.6, 1.5, 2.5];      // capacity: full -> empty
const R4 = [0.3, 1, 2, 3.2];          // rework: rare -> constant
const o = (k, t, v) => ({ k, t, v });
const unsure = (v, t = 'Not sure') => ({ k: 'unsure', t, v, unsure: true });

const Q_TYPE = { id: 'type', step: 0, kind: 'choice', q: 'What kind of business do you run?', opts: Object.entries(TYPES).map(([k, v]) => ({ k, t: v.name, sub: v.examples })) };
const Q_REVENUE = { id: 'revenue', step: 0, kind: 'money', min: 20000, max: 500000000, q: 'About how much revenue did you bring in over the last 12 months?', help: 'A round number is fine.' };
const Q_NET = { id: 'net', step: 0, kind: 'choice', q: 'After every bill and a fair wage for yourself, what share of revenue is left as profit?', help: 'Your accountant\'s net profit line, or your best guess.', opts: [
  { k: 'loss', t: 'We lose money', net: -3 }, { k: 'n0', t: '0 to 5%', net: 2.5 }, { k: 'n5', t: '5 to 10%', net: 7.5 }, { k: 'n10', t: '10 to 15%', net: 12.5 },
  { k: 'n15', t: '15 to 20%', net: 17.5 }, { k: 'n20', t: 'More than 20%', net: 22 }, { k: 'unsure', t: 'Not sure', unsure: true }] };
const Q_RAISE = { id: 'lastRaise', step: 1, kind: 'choice', leak: 'pricing', q: 'When did you last raise your prices?', opts: [o('y0', 'In the last 12 months', 0), o('y1', '1 to 2 years ago', 1), o('y2', 'More than 2 years ago', 2), unsure(1.5)] };
const Q_DISC = { id: 'discounts', step: 1, kind: 'choice', leak: 'discounts', q: 'How often do sales go out below your normal price?', opts: [o('rare', 'Rarely, and only with a reason', 0.2), o('some', 'Sometimes, with the owner\'s OK', 0.8), o('often', 'Often. Staff can discount on the spot', 2), unsure(1.2)] };
const Q_PAID = { id: 'paidDays', step: 3, kind: 'choice', leak: 'payments', q: 'How long after a sale do you usually get paid?', opts: [o('d0', 'On the spot or within a week', 0.1), o('d30', 'Within a month', 0.4), o('d60', '1 to 2 months', 1), o('d90', 'More than 2 months', 1.8), unsure(0.8)] };
const Q_OVER = { id: 'overhead', step: 3, kind: 'choice', leak: 'overhead', q: 'When did you last go through your recurring costs line by line?', help: 'Software and subscriptions, insurance, phone plans, leases, bank and card fees.', opts: [o('o0', 'In the last 12 months', 0.2), o('o1', '1 to 2 years ago', 0.8), o('o2', 'Longer ago, or never', 1.6), unsure(1)] };

// Per-type questions: people count, pricing method, one pricing-step question,
// capacity, rework, two day-to-day questions, and a repeat-revenue question.
const PER = {
  trades: {
    people: 'How many field technicians do you have, including you if you work in the field?',
    method: ['How do you set prices on most jobs?', ['A flat-rate price book', 'Time and materials at set rates', 'We quote each job from experience', 'We match what competitors charge']],
    p1: { id: 'markup', leak: 'materials', q: 'What do you add on top of what parts and materials cost you?', opts: [o('m100', '100% or more (double the cost or higher)', 0.2), o('m50', '50 to 100%', 0.8), o('m20', '20 to 50%', 1.8), o('m0', 'Less than 20%, or at cost', 3), unsure(1.5)] },
    cap: ['How full is the schedule outside your busy season?', ['Booked out, we turn work away', 'Mostly full', 'Some empty slots most weeks', 'Often whole days with nothing booked']],
    rework: ['About how many jobs need a return visit to fix the same problem?', ['Fewer than 1 in 50', 'About 1 in 25', 'About 1 in 12', '1 in 10 or more'], 'We don\'t track it'],
    d1: { id: 'billable', leak: 'unbilled', q: 'Of the hours you pay technicians for, about how many get billed to a customer?', help: 'Drive time, waiting, paperwork and shop time usually aren\'t billed.', opts: [o('b75', 'Three quarters or more', 0.5), o('b60', 'About two thirds', 1.5), o('b45', 'About half', 2.5), o('b0', 'Less than half', 3.5), unsure(2)] },
    d2: { id: 'tripCharge', leak: 'unbilled', q: 'Do you charge for the trip or the diagnosis?', opts: [o('always', 'Always', 0), o('sometimes', 'Sometimes', 0.5), o('never', 'No', 1), unsure(0.5)] },
    repeat: 'Do customers pay you for maintenance plans or service agreements?',
  },
  services: {
    people: 'How many people do billable or client work, including you?',
    method: ['How do you price most of your work?', ['Fixed fees or packages based on value', 'Hourly or day rates we review each year', 'We quote each project from experience', 'We match what competitors charge']],
    p1: { id: 'scopeControl', leak: 'scope', q: 'When a client asks for something outside the agreed work, what usually happens?', opts: [o('order', 'We send a change order or a new quote', 0.3), o('sometimes', 'Sometimes we charge, sometimes not', 1.2), o('free', 'We usually just do it', 2.4), unsure(1.4)] },
    cap: ['How steady is your pipeline of work?', ['Booked out, we turn work away', 'Mostly full', 'Gaps most months', 'Often weeks with too little work']],
    rework: ['How often does work need redoing, or get extra rounds of revisions for free?', ['Rarely', 'On some projects', 'On most projects', 'On nearly every project'], 'We don\'t track it'],
    d1: { id: 'utilization', leak: 'unbilled', q: 'Of the hours your team is paid for, about how many get billed to a client?', help: 'Admin, sales, internal meetings and unbilled overruns usually aren\'t billed.', opts: [o('u75', 'Three quarters or more', 0.5), o('u65', 'About two thirds', 1.5), o('u50', 'About half', 2.5), o('u0', 'Less than half', 3.5), unsure(2)] },
    d2: { id: 'timeTrack', leak: 'unbilled', q: 'Does your team track time against each client or project?', opts: [o('always', 'Yes, every day', 0), o('loosely', 'Roughly, or now and then', 0.6), o('never', 'No', 1.2), unsure(0.6)] },
    repeat: 'Do clients pay you on retainer or for ongoing work?',
  },
  retail: {
    people: 'How many employees do you have, including you?',
    method: ['How do you set your prices?', ['A target margin for each category, reviewed often', 'The supplier\'s suggested price', 'By feel, product by product', 'We match competitors or marketplace prices']],
    p1: { id: 'markdowns', leak: 'deadstock', q: 'What happens to products that don\'t sell?', opts: [o('plan', 'We mark them down on a set schedule', 0.3), o('sometimes', 'We clear them out now and then', 1), o('sit', 'They mostly sit until we notice', 2), unsure(1.2)] },
    cap: ['How often do you have staff on shift with few customers?', ['Rarely, we staff to traffic', 'Now and then', 'Most weekdays', 'Often for long stretches']],
    rework: ['About what share of sales come back as returns or refunds?', ['Under 2%', '2 to 5%', '5 to 10%', 'More than 10%'], 'We don\'t track it'],
    d1: { id: 'counts', leak: 'shrink', q: 'How often do you count stock and compare it with what your system says?', opts: [o('monthly', 'Monthly or more often', 0.3), o('yearly', 'Once or twice a year', 1), o('never', 'Rarely or never', 2), unsure(1.2)] },
    d2: { id: 'agedStock', leak: 'deadstock', q: 'About how much of your stock has sat unsold for more than six months?', opts: [o('a5', 'Very little', 0.2), o('a15', 'Some', 0.8), o('a30', 'A lot', 1.6), unsure(0.9)] },
    repeat: 'Do customers come back regularly through a loyalty program, subscription or repeat orders?',
  },
  food: {
    people: 'How many employees do you have, including you?',
    method: ['How do you set menu prices?', ['Each dish costed to a food cost target', 'Costed once, then rarely updated', 'By feel', 'We match nearby competitors']],
    p1: { id: 'recost', leak: 'foodcost', q: 'When did you last re-cost your menu against current supplier prices?', opts: [o('r6', 'In the last six months', 0.2), o('r12', '6 to 12 months ago', 0.8), o('r24', 'More than a year ago, or never', 1.8), unsure(1.2)] },
    cap: ['How full are you outside your peak hours?', ['Busy most of the day', 'Steady with quiet patches', 'Quiet most afternoons or weekdays', 'Often nearly empty']],
    rework: ['How much food gets thrown out, over-portioned or comped?', ['Very little, we measure it', 'Some', 'A fair amount', 'A lot'], 'We don\'t track it'],
    d1: { id: 'foodPct', leak: 'foodcost', q: 'Do you know your food cost as a share of sales, and check it at least monthly?', opts: [o('yes', 'Yes', 0.2), o('rough', 'Roughly, not every month', 0.8), o('no', 'No', 1.5), unsure(1)] },
    d2: { id: 'staffing', leak: 'labor', q: 'How do you set staff schedules?', opts: [o('forecast', 'From forecast covers or sales', 0.3), o('habit', 'The same schedule week to week', 1.2), o('reactive', 'We call people in or send them home as it goes', 1.6), unsure(1)] },
    repeat: 'Do you have regular catering, private events or wholesale customers?',
  },
  product: {
    people: 'How many employees do you have, including you?',
    method: ['How do you set prices?', ['Cost plus a target margin, by product line', 'A price list we update now and then', 'We quote each order', 'We match competitors']],
    p1: { id: 'freight', leak: 'freight', q: 'How do you handle shipping and delivery costs?', opts: [o('passed', 'Charged at cost or more on every order', 0.2), o('some', 'Charged on some orders', 0.8), o('absorbed', 'Mostly built into price, or absorbed', 1.6), unsure(1)] },
    cap: ['How much of your production or warehouse capacity goes unused?', ['Very little, we\'re at capacity', 'Some', 'A fair amount', 'A lot']],
    rework: ['About what share of output is scrapped, reworked or returned?', ['Under 1%', '1 to 3%', '3 to 6%', 'More than 6%'], 'We don\'t track it'],
    d1: { id: 'agedStock', leak: 'deadstock', q: 'About how much of your inventory has sat for more than six months?', opts: [o('a5', 'Very little', 0.2), o('a15', 'Some', 0.9), o('a30', 'A lot', 1.8), unsure(1)] },
    d2: { id: 'counts', leak: 'deadstock', q: 'How often do you count inventory and compare it with your records?', opts: [o('monthly', 'Monthly or more often', 0.1), o('yearly', 'Once or twice a year', 0.5), o('never', 'Rarely or never', 1), unsure(0.6)] },
    repeat: 'Do customers buy from you on contracts or standing orders?',
  },
  other: {
    people: 'How many employees do you have, including you?',
    method: ['How do you set prices?', ['A written price list built from our costs', 'Set rates we review each year', 'We quote each sale from experience', 'We match competitors']],
    p1: { id: 'supplier', leak: 'supplier', q: 'When did you last get competing quotes from your main suppliers?', opts: [o('s1', 'In the last year', 0.2), o('s2', '1 to 2 years ago', 0.8), o('s3', 'Longer ago, or never', 1.6), unsure(1)] },
    cap: ['How often do your people have no paid work to do?', ['Rarely', 'Now and then', 'Most weeks', 'Often']],
    rework: ['How often does work get redone, or sales come back?', ['Rarely', 'Sometimes', 'Often', 'Very often'], 'We don\'t track it'],
    d1: { id: 'billedWork', leak: 'unbilled', q: 'How much of the work you do makes it onto an invoice?', opts: [o('all', 'Nearly all of it', 0.3), o('most', 'Most of it', 1.2), o('some', 'A lot slips through', 2.4), unsure(1.4)] },
    d2: { id: 'timeTrack', leak: 'unbilled', q: 'Do you track time or materials against each job or customer?', opts: [o('always', 'Yes, always', 0), o('loosely', 'Roughly', 0.6), o('never', 'No', 1.2), unsure(0.6)] },
    repeat: 'Do customers pay you on a recurring basis, such as plans, memberships or contracts?',
  },
};

const CACHE = {};
export function questionsFor(type) {
  if (!TYPES[type]) return [Q_TYPE];
  if (CACHE[type]) return CACHE[type];
  const P = PER[type];
  const people = { id: 'people', step: 0, kind: 'count', min: 1, max: 100000, q: P.people };
  const method = { id: 'priceMethod', step: 1, kind: 'choice', leak: 'pricing', q: P.method[0], opts: [...P.method[1].map((txt, i) => o('m' + (i + 1), txt, [0.5, 1.5, 2.5, 3][i])), unsure(2)] };
  const cap = { id: 'capacity', step: 2, kind: 'choice', leak: 'idle', q: P.cap[0], opts: [...P.cap[1].map((txt, i) => o('c' + (i + 1), txt, S4[i])), unsure(1.2)] };
  const rework = { id: 'rework', step: 2, kind: 'choice', leak: 'rework', q: P.rework[0], opts: [...P.rework[1].map((txt, i) => o('r' + (i + 1), txt, R4[i])), unsure(1.8, P.rework[2])] };
  const repeat = { id: 'repeat', step: 3, kind: 'choice', leak: 'idle', q: P.repeat, opts: [o('many', 'Yes, a good share of them', 0), o('few', 'A few', 0.3), o('none', 'No', 0.8), unsure(0.4)] };
  return (CACHE[type] = [
    Q_TYPE, Q_REVENUE, people, Q_NET,
    method, Q_RAISE, Q_DISC, { ...P.p1, step: 1, kind: 'choice' },
    cap, rework, { ...P.d1, step: 2, kind: 'choice' }, { ...P.d2, step: 2, kind: 'choice' },
    repeat, Q_PAID, Q_OVER,
  ]);
}
export const question = (type, id) => questionsFor(type).find((q) => q.id === id);

const TOOL = { labor: ['/labor-rate-calculator', 'Labor rate calculator'], markup: ['/markup-margin-calculator', 'Markup and margin calculator'], breakeven: ['/break-even-calculator', 'Break-even calculator'] };
export const FIXES = {
  pricing: { first: 'Pick your ten best sellers and price each from today\'s costs: materials or stock, labor at its full hourly cost, and a share of overhead. Compare with what you charge now.', tool: TOOL.markup },
  discounts: { first: 'Write down who can discount, by how much and why. Track every discount for a month to see what it costs.', tool: TOOL.markup },
  payments: { first: 'Take payment at the time of sale where you can, invoice the day work is done, and follow up on anything 15 days late.', tool: null },
  overhead: { first: 'Go through the last three months of card and bank statements and mark every recurring charge. Cancel, downgrade or rebid anything nobody can defend.', tool: TOOL.breakeven },
  idle: { first: 'Look at your quietest days and fill them on purpose: plans or retainers booked into slow periods, off-peak offers, or fewer paid hours when it\'s quiet.', tool: TOOL.breakeven },
  rework: { first: 'Log every redo, return or comp for 60 days with the cause. Most come from a few products, job types or people.', tool: null },
  unbilled: { first: 'For two weeks, log where paid time goes. Then decide what becomes billable, what gets a fee, and what process can cut.', tool: TOOL.labor },
  materials: { first: 'Set a markup by price band, higher on small parts and lower on big items, and load it into how you quote so nobody marks up by memory.', tool: TOOL.markup },
  scope: { first: 'Write a one-paragraph scope into every proposal and send a short change order for anything outside it, even if the price is small.', tool: null },
  shrink: { first: 'Count your 50 most valuable items every month and look into any gap over 1%.', tool: null },
  deadstock: { first: 'List everything unsold for six months. Mark it down on a schedule to free the cash, and reorder less of what sits.', tool: TOOL.markup },
  foodcost: { first: 'Re-cost your ten best-selling dishes at this week\'s supplier prices and reprice or re-portion any that miss your target.', tool: TOOL.markup },
  labor: { first: 'Build next month\'s schedule from last year\'s covers or sales by hour, and compare labor cost with sales every week.', tool: null },
  freight: { first: 'Add up last quarter\'s shipping costs against what you charged for shipping. Set a freight charge or a minimum order to close the gap.', tool: TOOL.breakeven },
  supplier: { first: 'Get two competing quotes for your three biggest purchases this quarter. Even if you stay, you\'ll know if your price is fair.', tool: null },
};

export function validate(answers) {
  const errs = [];
  for (const q of questionsFor(answers.type)) {
    const a = answers[q.id];
    if (a == null || a === '') { errs.push([q.id, 'Please answer this question.']); continue; }
    if (q.kind === 'choice') { if (!q.opts.some((x) => x.k === a)) errs.push([q.id, 'Pick one of the options.']); }
    else {
      const n = Number(a);
      if (!Number.isFinite(n)) errs.push([q.id, 'Enter a number.']);
      else if (n < q.min || n > q.max) errs.push([q.id, `Enter a number from ${q.min.toLocaleString('en-US')} to ${q.max.toLocaleString('en-US')}.`]);
      else if (q.kind === 'count' && Math.round(n) !== n) errs.push([q.id, 'Enter a whole number.']);
    }
  }
  return errs;
}

export function evaluate(answers) {
  const errs = validate(answers);
  if (errs.length) throw new Error('Invalid answers: ' + errs.map((e) => e[0]).join(', '));
  const type = answers.type, T = TYPES[type], qs = questionsFor(type), L = leaksFor(type);
  const revenue = Number(answers.revenue), people = Number(answers.people);
  const pick = (q) => q.opts.find((x) => x.k === answers[q.id]);
  const raw = Object.fromEntries(L.map((l) => [l.id, 0]));
  const unsureIds = [];
  for (const q of qs) {
    if (q.kind !== 'choice') continue;
    const c = pick(q);
    if (c.unsure) unsureIds.push(q.id);
    if (q.leak) raw[q.leak] += c.v;
  }
  const rawTotal = Object.values(raw).reduce((a, b) => a + b, 0);
  const netOpt = pick(Q_NET);
  const net = netOpt.unsure ? T.avgNet : netOpt.net;
  const cap = Math.max(ceiling(type), net + 4); // a business already beating the type ceiling still has room to leak
  const room = Math.max(0, cap - Math.max(net, 0));
  const scale = rawTotal > room ? room / rawTotal : 1;
  const leaks = L.map((l) => {
    const cents = raw[l.id] * scale;
    return { ...l, cents, dollars: (revenue * cents) / 100, recover: RECOVERY.map((r) => (revenue * cents * r) / 100) };
  });
  const total = leaks.reduce((a, l) => a + l.cents, 0);
  const sorted = [...leaks].sort((a, b) => b.cents - a.cents);
  const top = sorted.slice(0, 3).map((l) => ({ ...l, fix: FIXES[l.id] }));
  const score = Math.max(0, Math.min(100, Math.round(100 - POINTS_PER_CENT * rawTotal)));
  const band = score >= 80 ? 'Tight ship' : score >= 60 ? 'A few gaps' : score >= 40 ? 'Leaking' : 'Serious leaks';
  const revPerHead = revenue / people, range = T.revPerHead;
  return {
    version: VERSION, type, typeName: T.name, short: T.short, revenue, people, peopleLabel: T.people,
    score, band, net, netGuessed: !!netOpt.unsure, ceiling: cap,
    possible: Math.max(net, 0) + total, total, scale, rawTotal,
    leakDollars: (revenue * total) / 100,
    recover: RECOVERY.map((r) => (revenue * total * r) / 100),
    leaks, top,
    benchmarks: {
      avgNet: T.avgNet, topNet: T.topNet, revPerHead, revPerHeadRange: range,
      revPerHeadPosition: range ? (revPerHead < range[0] ? 'below' : revPerHead > range[1] ? 'above' : 'within') : null,
    },
    unsure: unsureIds, confidence: unsureIds.length === 0 ? 'high' : unsureIds.length <= 3 ? 'medium' : 'low',
  };
}

export function answerText(answers, id) {
  const q = question(answers.type, id);
  if (!q) return '';
  const v = answers[id];
  if (q.kind === 'choice') return (q.opts.find((x) => x.k === v) || {}).t || '';
  return q.kind === 'money' ? '$' + Math.round(v).toLocaleString('en-US') : String(v);
}

export function encode(answers) {
  const p = new URLSearchParams();
  for (const q of questionsFor(answers.type)) if (answers[q.id] != null && answers[q.id] !== '') p.set(q.id, String(answers[q.id]));
  return p.toString();
}
export function decode(str) {
  const p = new URLSearchParams(str || ''), a = {};
  const t = p.get('type');
  if (!t || !TYPES[t]) return a;
  a.type = t;
  for (const q of questionsFor(t)) {
    if (q.id === 'type') continue;
    const v = p.get(q.id);
    if (v == null) continue;
    if (q.kind === 'choice') { if (q.opts.some((x) => x.k === v)) a[q.id] = v; }
    else if (/^\d{1,12}$/.test(v)) a[q.id] = Number(v);
  }
  return a;
}

export const SOURCES = [
  ['ACCA and Farmington Consulting Group, 2026 Contractor of the Future Study (average HVAC net profit 7%, high performers 21%)', 'https://www.phcppros.com/articles/24533-acca-and-farmington-consulting-group-to-reveal-2026-contractor-of-the-future-study-results-in-free-webinar'],
  ['ACHR News, report that about 65% of HVAC technician paid time is billable', 'https://www.achrnews.com/articles/166324-report-only-65-of-hvac-technician-time-is-billable-hours'],
  ['Deltek and SPI Research, 2026 Professional Services Maturity Benchmark (billable utilization 66.4%, EBITDA 9.9% against a 15% benchmark)', 'https://www.deltek.com/resources/articles/professional-services-billable-utilization-historic-low/'],
  ['National Restaurant Association, 2025 Restaurant Operations Data Abstract (median pretax income 2.8% full-service, 4.0% limited-service)', 'https://restaurant.org/research-and-media/media/press-releases/new-resource-from-national-restaurant-association-provides-insights-into-operational-realities/'],
  ['Cleverence, small business margin ranges by industry (retail net 2% to 8%, wholesale 2% to 6%)', 'https://www.cleverence.com/amp/articles/for-business/average-profit-margins-for-small-business-4821/'],
  ['ServiceTitan, profit margin guides for trade businesses (10% to 20% net considered healthy)', 'https://www.servicetitan.com/blog/hvac-profit-margins'],
  ['BuildOps, Torque 2026 benchmark report (average 66 days to collect on service invoices, best in class about 25)', 'https://buildops.com/resources/why-profitable-commercial-contractors-still-feel-cash-strapped'],
  ['Housecall Pro, markup guide (parts commonly marked up 50% to 100%)', 'https://www.housecallpro.com/hvac/templates-calculators/hvac-service-markup-calculator/'],
];
