// Free finance calculators. All math comes from academy/engine/fin.mjs,
// the same tested module that produces the Analyst Lab answer keys.
import * as f from './academy/engine/fin.mjs';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const num = (el) => {
  const v = String(el.value).replace(/[, $%]/g, '').trim();
  if (v === '') return NaN;
  return Number(v);
};
const money = (x, d = 2) => (x < 0 ? '−$' : '$') + Math.abs(x).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const pct = (x, d = 2) => (x * 100).toFixed(d) + '%';
const plain = (x, d = 2) => x.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function stat(label, value, note = '') {
  return `<div class="cstat"><span>${esc(label)}</span><b>${value}</b>${note ? `<small>${note}</small>` : ''}</div>`;
}
function problem(msg) { return `<p class="cerr" role="alert">${esc(msg)}</p>`; }
function need(vals) {
  for (const [name, v] of vals) if (!Number.isFinite(v)) return `Enter a number for ${name}.`;
  return '';
}

// ---------- NPV and IRR ----------
function npvRows(root) {
  return $$('.cf-row input', root).map(num);
}
function renderNpvRows(root, flows) {
  const box = $('.cf-rows', root);
  box.innerHTML = flows.map((v, i) => `<div class="cf-row"><label for="cf${i}">Year ${i}${i === 0 ? ' (today)' : ''}</label><input id="cf${i}" type="text" inputmode="decimal" value="${v}"></div>`).join('');
}
function npvCalc(root) {
  const r = num($('#rate', root)) / 100;
  const cfs = npvRows(root);
  const out = $('.calc-out', root);
  const miss = need([['the discount rate', r], ...cfs.map((c, i) => [`year ${i}`, c])]);
  if (miss) return (out.innerHTML = problem(miss));
  if (r <= -1) return (out.innerHTML = problem('The discount rate must be above −100%.'));
  const npv = f.npv(r, cfs);
  let irrTxt = 'Not defined', irrNote = 'The cash flows need to change sign at least once.';
  const signChanges = cfs.slice(1).reduce((n, c, i) => n + (c !== 0 && cfs[i] !== 0 && Math.sign(c) !== Math.sign(cfs[i]) ? 1 : 0), 0);
  try { const irr = f.irr(cfs); irrTxt = pct(irr); irrNote = signChanges > 1 ? 'The cash flows change sign more than once, so there may be more than one IRR. Rely on NPV.' : (irr > r ? 'Above your required return.' : irr < r ? 'Below your required return.' : 'Equal to your required return.'); } catch (e) { /* keep defaults */ }
  const pb = f.payback(cfs);
  const pi = cfs[0] < 0 ? f.profitabilityIndex(r, cfs) : null;
  const rows = cfs.map((c, t) => { const df = 1 / Math.pow(1 + r, t); return `<tr><td>${t}</td><td>${money(c)}</td><td>${df.toFixed(4)}</td><td>${money(c * df)}</td></tr>`; }).join('');
  out.innerHTML = `<div class="cstats">${stat('Net present value', money(npv), npv > 0 ? 'Positive: it beats your required return.' : npv < 0 ? 'Negative: it falls short of your required return.' : 'Exactly breaks even.')}${stat('Internal rate of return', irrTxt, irrNote)}${stat('Payback period', pb == null ? 'Never' : plain(pb) + ' years', 'Undiscounted.')}${pi == null ? '' : stat('Profitability index', plain(pi), 'Present value of inflows per $1 invested.')}</div>
  <table class="ctable"><caption>Each year's cash flow in today's dollars</caption><thead><tr><th scope="col">Year</th><th scope="col">Cash flow</th><th scope="col">Discount factor</th><th scope="col">Present value</th></tr></thead><tbody>${rows}</tbody></table>`;
}

// ---------- WACC ----------
function waccCalc(root) {
  const E = num($('#E', root)), D = num($('#D', root)), rf = num($('#rf', root)) / 100, beta = num($('#beta', root)),
    erp = num($('#erp', root)) / 100, kd = num($('#kd', root)) / 100, tax = num($('#tax', root)) / 100;
  const out = $('.calc-out', root);
  const miss = need([['equity value', E], ['debt', D], ['the risk-free rate', rf], ['beta', beta], ['the equity risk premium', erp], ['the cost of debt', kd], ['the tax rate', tax]]);
  if (miss) return (out.innerHTML = problem(miss));
  if (E < 0 || D < 0 || E + D === 0) return (out.innerHTML = problem('Equity and debt must be zero or more, and not both zero.'));
  if (tax < 0 || tax >= 1) return (out.innerHTML = problem('The tax rate must be between 0% and 100%.'));
  const ke = f.capm(rf, beta, erp), kdAt = f.afterTax(kd, tax), w = f.wacc({ E, D, ke, kd, tax });
  out.innerHTML = `<div class="cstats">${stat('WACC', pct(w))}${stat('Cost of equity (CAPM)', pct(ke), `${pct(rf, 1)} + ${plain(beta)} × ${pct(erp, 1)}`)}${stat('After-tax cost of debt', pct(kdAt), `${pct(kd, 1)} × (1 − ${pct(tax, 0)})`)}${stat('Weights', `${pct(E / (E + D), 1)} equity, ${pct(D / (E + D), 1)} debt`)}</div>
  <p class="cnote">WACC = ${pct(E / (E + D), 1)} × ${pct(ke)} + ${pct(D / (E + D), 1)} × ${pct(kdAt)} = ${pct(w)}</p>`;
}

// ---------- DCF ----------
function dcfCalc(root) {
  const fcfs = $$('.fcf', root).map(num), r = num($('#wacc', root)) / 100, g = num($('#g', root)) / 100,
    nd = num($('#nd', root)), sh = num($('#sh', root));
  const out = $('.calc-out', root);
  const miss = need([...fcfs.map((c, i) => [`year ${i + 1} free cash flow`, c]), ['WACC', r], ['terminal growth', g], ['net debt', nd], ['shares', sh]]);
  if (miss) return (out.innerHTML = problem(miss));
  if (r <= g) return (out.innerHTML = problem('Terminal growth must be below WACC, or the terminal value has no finite answer.'));
  if (sh <= 0) return (out.innerHTML = problem('Shares outstanding must be above zero.'));
  const d = f.dcf({ fcfs, r, g }), eq = d.ev - nd, ps = eq / sh;
  const ws = [r - 0.01, r, r + 0.01], gs = [g - 0.005, g, g + 0.005];
  const grid = ws.map((wr) => `<tr><th scope="row">${pct(wr, 1)}</th>${gs.map((gg) => { if (wr <= gg) return '<td>n/a</td>'; const v = (f.dcf({ fcfs, r: wr, g: gg }).ev - nd) / sh; return `<td${wr === r && gg === g ? ' class="base"' : ''}>${money(v)}</td>`; }).join('')}</tr>`).join('');
  const rows = fcfs.map((c, i) => `<tr><td>${i + 1}</td><td>${money(c, 1)}</td><td>${money(d.pvFcf[i], 1)}</td></tr>`).join('');
  out.innerHTML = `<div class="cstats">${stat('Enterprise value', money(d.ev, 1))}${stat('Equity value', money(eq, 1), 'Enterprise value minus net debt.')}${stat('Value per share', money(ps))}${stat('Terminal value share', pct(d.tvShare, 1), d.tvShare > 0.85 ? 'Very high. The answer rests mostly on WACC and growth.' : 'Share of enterprise value from the years after year 5.')}</div>
  <table class="ctable"><caption>Present value of each year's free cash flow</caption><thead><tr><th scope="col">Year</th><th scope="col">Free cash flow</th><th scope="col">Present value</th></tr></thead><tbody>${rows}<tr><td>Terminal</td><td>${money(d.tv, 1)}</td><td>${money(d.pvTv, 1)}</td></tr></tbody></table>
  <table class="ctable sens"><caption>Value per share as WACC (rows) and terminal growth (columns) change</caption><thead><tr><th scope="col">WACC</th>${gs.map((gg) => `<th scope="col">g ${pct(gg, 1)}</th>`).join('')}</tr></thead><tbody>${grid}</tbody></table>`;
}

// ---------- CAGR ----------
function cagrCalc(root) {
  const b = num($('#b', root)), e = num($('#e', root)), n = num($('#n', root));
  const out = $('.calc-out', root);
  const miss = need([['the starting value', b], ['the ending value', e], ['the number of years', n]]);
  if (miss) return (out.innerHTML = problem(miss));
  if (b <= 0 || n <= 0) return (out.innerHTML = problem('The starting value and the number of years must be above zero.'));
  if (e < 0) return (out.innerHTML = problem('CAGR needs an ending value of zero or more.'));
  const c = f.cagr(b, e, n);
  const total = e / b - 1;
  const rows = Number.isInteger(n) && n <= 30 ? Array.from({ length: n + 1 }, (_, t) => `<tr><td>${t}</td><td>${plain(b * Math.pow(1 + c, t))}</td></tr>`).join('') : '';
  out.innerHTML = `<div class="cstats">${stat('Compound annual growth rate', pct(c))}${stat('Total change', pct(total, 1))}${stat('Doubling time at this rate', c > 0 ? plain(Math.log(2) / Math.log(1 + c), 1) + ' years' : 'Does not double')}</div>
  ${rows ? `<table class="ctable"><caption>Smooth path at the CAGR</caption><thead><tr><th scope="col">Year</th><th scope="col">Value</th></tr></thead><tbody>${rows}</tbody></table>` : ''}
  <p class="cnote">CAGR is the steady yearly rate that takes ${plain(b)} to ${plain(e)} in ${plain(n, n % 1 ? 2 : 0)} years. Real growth is rarely this smooth.</p>`;
}

// ---------- Loan payment ----------
function loanCalc(root) {
  const P = num($('#p', root)), apr = num($('#apr', root)) / 100, yrs = num($('#yrs', root));
  const out = $('.calc-out', root);
  const miss = need([['the loan amount', P], ['the interest rate', apr], ['the term', yrs]]);
  if (miss) return (out.innerHTML = problem(miss));
  if (P <= 0 || yrs <= 0 || apr < 0) return (out.innerHTML = problem('The amount and term must be above zero, and the rate can’t be negative.'));
  const n = Math.round(yrs * 12);
  if (n < 1 || n > 600) return (out.innerHTML = problem('Use a term between 1 month and 50 years.'));
  const r = apr / 12, sched = f.loanSchedule(P, r, n), pay = sched[0].payment;
  const totInt = sched.reduce((a, x) => a + x.interest, 0);
  const byYear = [];
  for (let y = 0; y < Math.ceil(n / 12); y++) {
    const part = sched.slice(y * 12, y * 12 + 12);
    byYear.push(`<tr><td>${y + 1}</td><td>${money(part.reduce((a, x) => a + x.interest, 0))}</td><td>${money(part.reduce((a, x) => a + x.principal, 0))}</td><td>${money(part[part.length - 1].balance)}</td></tr>`);
  }
  out.innerHTML = `<div class="cstats">${stat('Monthly payment', money(pay))}${stat('Total interest', money(totInt))}${stat('Total paid', money(pay * n))}${stat('Number of payments', String(n))}</div>
  <table class="ctable"><caption>Year-by-year breakdown</caption><thead><tr><th scope="col">Year</th><th scope="col">Interest</th><th scope="col">Principal</th><th scope="col">Balance at year end</th></tr></thead><tbody>${byYear.join('')}</tbody></table>
  <p class="cnote">Assumes a fixed rate, monthly payments at the end of each month, and no fees. Your lender's figures may differ slightly.</p>`;
}


// ---------- Markup and margin ----------
function markupCalc(root) {
  const cost = num($('#cost', root)), price = num($('#price', root)), tm = num($('#tm', root)) / 100;
  const out = $('.calc-out', root);
  const miss = need([['the cost', cost], ['the price', price], ['the target margin', tm]]);
  if (miss) return (out.innerHTML = problem(miss));
  if (cost <= 0 || price <= 0) return (out.innerHTML = problem('Cost and price must be above zero.'));
  if (tm < 0 || tm >= 1) return (out.innerHTML = problem('The target margin must be from 0% up to, but not including, 100%.'));
  const g = f.marginFromPrice(cost, price), m = f.markupFromPrice(cost, price), need$ = f.priceForMargin(cost, tm);
  const rows = [0.25, 0.5, 0.75, 1].map((mk) => `<tr><td>${pct(mk, 0)}</td><td>${pct(f.markupToMargin(mk), 1)}</td><td>${money(cost * (1 + mk))}</td></tr>`).join('');
  out.innerHTML = `<div class="cstats">${stat('Gross margin', pct(g, 1), 'Profit as a share of the price.')}${stat('Markup', pct(m, 1), 'Profit as a share of the cost.')}${stat('Gross profit', money(price - cost))}${stat(`Price for a ${pct(tm, 0)} margin`, money(need$), `A markup of ${pct(f.marginToMarkup(tm), 1)}.${price < need$ ? ` You're ${money(need$ - price)} short.` : ''}`)}</div>
  <table class="ctable"><caption>Common markups and the margin they really give, at this cost</caption><thead><tr><th scope="col">Markup</th><th scope="col">Margin</th><th scope="col">Price</th></tr></thead><tbody>${rows}</tbody></table>
  <p class="cnote">Margin is always lower than markup on the same job. Pricing with a markup while budgeting with a margin is one of the most common ways a trade business loses profit.</p>`;
}

// ---------- Break-even ----------
function breakevenCalc(root) {
  const fixed = num($('#fixed', root)), price = num($('#bprice', root)), vc = num($('#vc', root)), target = num($('#target', root)), expected = num($('#expected', root));
  const out = $('.calc-out', root);
  const miss = need([['fixed costs', fixed], ['the price per job', price], ['the variable cost per job', vc], ['the target profit', target], ['the jobs you expect', expected]]);
  if (miss) return (out.innerHTML = problem(miss));
  if (fixed < 0 || price <= 0 || vc < 0 || target < 0 || expected < 0) return (out.innerHTML = problem('Use zero or more for every amount, and a price above zero.'));
  if (price <= vc) return (out.innerHTML = problem('The price must be higher than the variable cost per job, or no number of jobs breaks even.'));
  const cm = price - vc, be = f.breakEvenUnits(fixed, price, vc), forTarget = (fixed + target) / cm;
  const profitAtExpected = expected * cm - fixed, mos = expected > 0 ? (expected - be) / expected : null;
  out.innerHTML = `<div class="cstats">${stat('Break-even jobs a month', plain(Math.ceil(be - 1e-9), 0), `${plain(be, 1)} exactly. Fewer than this and you lose money.`)}${stat('Break-even sales a month', money(be * price, 0))}${stat(`Jobs for ${money(target, 0)} profit`, plain(Math.ceil(forTarget - 1e-9), 0), `${plain(forTarget, 1)} exactly.`)}${stat('Contribution per job', money(cm), `${pct(cm / price, 1)} of the price goes toward fixed costs and profit.`)}</div>
  <table class="ctable"><caption>At the number of jobs you expect</caption><tbody><tr><td>Jobs a month</td><td>${plain(expected, 0)}</td></tr><tr><td>Profit a month</td><td>${money(profitAtExpected, 0)}</td></tr>${mos === null ? '' : `<tr><td>Margin of safety</td><td>${pct(mos, 1)}</td></tr>`}</tbody></table>
  <p class="cnote">${mos === null ? '' : mos >= 0 ? `Sales could fall ${pct(mos, 1)} before you stop covering your costs.` : `You're ${plain(be - expected, 1)} jobs a month short of breaking even.`}</p>`;
}

// ---------- Labor rate ----------
function laborCalc(root) {
  const v = (id) => num($('#' + id, root));
  const wage = v('wage'), burden = v('burden') / 100, hours = v('hours'), eff = v('eff') / 100, overhead = v('overhead'), margin = v('lmargin') / 100;
  const out = $('.calc-out', root);
  const miss = need([['the hourly wage', wage], ['the burden', burden], ['paid hours a year', hours], ['the billable share', eff], ['overhead', overhead], ['the target margin', margin]]);
  if (miss) return (out.innerHTML = problem(miss));
  if (wage <= 0 || burden < 0 || hours <= 0 || overhead < 0) return (out.innerHTML = problem('Wage and hours must be above zero, and burden and overhead zero or more.'));
  if (eff <= 0 || eff > 1) return (out.innerHTML = problem('The billable share must be above 0% and at most 100%.'));
  if (margin < 0 || margin >= 1) return (out.innerHTML = problem('The target margin must be from 0% up to, but not including, 100%.'));
  const r = f.laborRate({ wage, burden, paidHours: hours, efficiency: eff, overhead, margin });
  out.innerHTML = `<div class="cstats">${stat(`Rate for a ${pct(margin, 0)} margin`, money(r.target) + ' / hr')}${stat('Break-even rate', money(r.breakEven) + ' / hr', 'Charge less than this and every billed hour loses money.')}${stat('Loaded cost per paid hour', money(r.loaded), `${money(wage)} wage plus ${pct(burden, 0)} burden.`)}${stat('Billable hours a year', plain(r.billable, 0), `${pct(eff, 0)} of ${plain(hours, 0)} paid hours.`)}</div>
  <table class="ctable"><caption>What each billed hour has to cover</caption><thead><tr><th scope="col">Part</th><th scope="col">Per billed hour</th></tr></thead><tbody><tr><td>Technician pay and burden</td><td>${money(r.laborPerBillable)}</td></tr><tr><td>Overhead</td><td>${money(r.overheadPerBillable)}</td></tr><tr><td>Break-even</td><td>${money(r.breakEven)}</td></tr><tr><td>Profit at your target</td><td>${money(r.target - r.breakEven)}</td></tr><tr><td><b>Rate to charge</b></td><td><b>${money(r.target)}</b></td></tr></tbody></table>
  <p class="cnote">Materials aren't included. Price them separately with a markup. Paid hours that can't be billed, like driving, training and callbacks, are why the billable share matters so much.</p>`;
}

const CALCS = { npv: npvCalc, wacc: waccCalc, dcf: dcfCalc, cagr: cagrCalc, loan: loanCalc, markup: markupCalc, breakeven: breakevenCalc, labor: laborCalc };

for (const root of $$('[data-calc]')) {
  const kind = root.dataset.calc, run = () => CALCS[kind](root);
  const form = $('form', root);
  const defaults = $$('input', form).map((i) => [i.id, i.value]);
  form.addEventListener('input', run);
  form.addEventListener('submit', (e) => { e.preventDefault(); run(); });
  if (kind === 'npv') {
    $('[data-add]', root).addEventListener('click', () => { const v = npvRows(root); if (v.length < 31) { renderNpvRows(root, [...v.map((x) => (Number.isFinite(x) ? x : 0)), 0]); run(); } });
    $('[data-remove]', root).addEventListener('click', () => { const v = npvRows(root); if (v.length > 2) { renderNpvRows(root, v.slice(0, -1).map((x) => (Number.isFinite(x) ? x : 0))); run(); } });
  }
  $('[data-reset]', root).addEventListener('click', () => {
    if (kind === 'npv') renderNpvRows(root, defaults.filter(([id]) => id.startsWith('cf')).map(([, v]) => v));
    for (const [id, v] of defaults) { const el = root.querySelector('#' + id); if (el) el.value = v; }
    run();
  });
  root.classList.add('live');
  run();
}
