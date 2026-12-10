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


// ---------- Personal finance ----------
const ym = (m) => { const y = Math.floor(m / 12), r = m % 12; return [y ? `${y} year${y === 1 ? '' : 's'}` : '', r ? `${r} month${r === 1 ? '' : 's'}` : ''].filter(Boolean).join(' ') || '0 months'; };
const sel = (id, root) => Number($('#' + id, root).value);

function mortgageCalc(root) {
  const v = (id) => num($('#' + id, root));
  const price = v('mprice'), down = v('mdown') / 100, apr = v('mapr') / 100, yrs = v('myrs'), tax = v('mtax'), ins = v('mins'), extra = v('mextra'), comp = sel('mcomp', root);
  const out = $('.calc-out', root);
  const miss = need([['the home price', price], ['the down payment', down], ['the interest rate', apr], ['the term', yrs], ['property tax', tax], ['home insurance', ins], ['the extra payment', extra]]);
  if (miss) return (out.innerHTML = problem(miss));
  if (price <= 0) return (out.innerHTML = problem('The home price must be above zero.'));
  if (down < 0 || down >= 1) return (out.innerHTML = problem('The down payment must be from 0% up to, but not including, 100%.'));
  if (apr < 0 || apr > 0.5) return (out.innerHTML = problem('Enter an interest rate between 0% and 50%.'));
  if (yrs < 1 || yrs > 40) return (out.innerHTML = problem('Use a term between 1 and 40 years.'));
  if (tax < 0 || ins < 0 || extra < 0) return (out.innerHTML = problem('Taxes, insurance and the extra payment can’t be negative.'));
  const P = price * (1 - down), n = Math.round(yrs * 12), r = f.monthlyRate(apr, comp), pay = f.pmt(P, r, n);
  const base = f.amortSchedule(P, r, pay), more = extra > 0 ? f.amortSchedule(P, r, pay, extra) : null;
  const sum = (rows, k) => rows.reduce((a, x) => a + x[k], 0);
  const intBase = sum(base.rows, 'interest'), use = more || base;
  const byYear = [];
  for (let y = 0; y < Math.ceil(use.rows.length / 12); y++) {
    const part = use.rows.slice(y * 12, y * 12 + 12);
    byYear.push(`<tr><td>${y + 1}</td><td>${money(sum(part, 'interest'), 0)}</td><td>${money(sum(part, 'principal'), 0)}</td><td>${money(part[part.length - 1].balance, 0)}</td></tr>`);
  }
  const monthlyAll = pay + tax / 12 + ins / 12;
  const lowDown = down < 0.2 ? '<p class="cnote">With less than 20% down, lenders usually add mortgage insurance (PMI in the US, CMHC insurance in Canada). That cost is not included here.</p>' : '';
  out.innerHTML = `<div class="cstats">${stat('Monthly payment', money(pay), 'Principal and interest only.')}${stat('With tax and insurance', money(monthlyAll), `${money(tax / 12)} tax and ${money(ins / 12)} insurance a month.`)}${stat('Total interest over the loan', money(intBase), `On a ${money(P, 0)} loan with ${money(price * down, 0)} down.`)}${more ? stat('With the extra payment', ym(more.rows.length), `Instead of ${ym(base.rows.length)}. Saves ${money(intBase - sum(more.rows, 'interest'), 0)} in interest.`) : stat('Total paid to the lender', money(pay * n), 'Principal plus interest.')}</div>
  <table class="ctable"><caption>${more ? 'Year-by-year, including your extra payment' : 'Year-by-year breakdown'}</caption><thead><tr><th scope="col">Year</th><th scope="col">Interest</th><th scope="col">Principal</th><th scope="col">Balance at year end</th></tr></thead><tbody>${byYear.join('')}</tbody></table>
  ${lowDown}<p class="cnote">${comp === 2 ? 'Uses semi-annual compounding, the usual rule for Canadian fixed-rate mortgages. ' : ''}Property tax and insurance are shown as flat yearly amounts. Real bills change over time, and lenders may add fees.</p>`;
}

function investCalc(root) {
  const v = (id) => num($('#' + id, root));
  const start = v('istart'), monthly = v('imonthly'), rate = v('irate') / 100, years = v('iyrs'), infl = v('iinfl') / 100;
  const out = $('.calc-out', root);
  const miss = need([['the starting amount', start], ['the monthly deposit', monthly], ['the yearly return', rate], ['the number of years', years], ['inflation', infl]]);
  if (miss) return (out.innerHTML = problem(miss));
  if (start < 0 || monthly < 0) return (out.innerHTML = problem('The starting amount and monthly deposit can’t be negative.'));
  if (rate <= -1 || rate > 1) return (out.innerHTML = problem('Enter a yearly return between −100% and 100%.'));
  if (years <= 0 || years > 70 || infl <= -1) return (out.innerHTML = problem('Use a number of years above 0 and up to 70, and inflation above −100%.'));
  const rows = f.investGrowth({ start, monthly, rate, years }), end = rows[rows.length - 1];
  const real = f.todaysDollars(end.balance, infl, years);
  const body = rows.map((x) => `<tr><td>${plain(x.year, x.year % 1 ? 1 : 0)}</td><td>${money(x.contributed, 0)}</td><td>${money(x.growth, 0)}</td><td>${money(x.balance, 0)}</td></tr>`).join('');
  out.innerHTML = `<div class="cstats">${stat('Future value', money(end.balance, 0), `After ${plain(years, years % 1 ? 1 : 0)} years at ${pct(rate, 1)} a year.`)}${stat('Total you put in', money(end.contributed, 0), `${money(start, 0)} to start plus ${money(monthly, 0)} a month.`)}${stat('Growth', money(end.growth, 0), end.balance > 0 ? `${pct(end.growth / end.balance, 0)} of the final balance.` : '')}${stat('In today’s dollars', money(real, 0), `What the future value buys, after ${pct(infl, 1)} a year of inflation.`)}</div>
  <table class="ctable"><caption>Year by year</caption><thead><tr><th scope="col">Year</th><th scope="col">Total put in</th><th scope="col">Growth</th><th scope="col">Balance</th></tr></thead><tbody>${body}</tbody></table>
  <p class="cnote">Assumes a steady return and deposits at the end of each month. Real returns go up and down, and fees and taxes reduce them. ${rate > 0 ? `At ${pct(rate, 1)} a year, money doubles in about ${plain(Math.log(2) / Math.log(1 + rate), 1)} years.` : ''}</p>`;
}

function retireCalc(root) {
  const v = (id) => num($('#' + id, root));
  const age = v('rage'), ret = v('rret'), sav = v('rsav'), mo = v('rmo'), rate = v('rrate') / 100, infl = v('rinfl') / 100, spend = v('rspend'), other = v('rother'), wd = v('rwd') / 100;
  const out = $('.calc-out', root);
  const miss = need([['your age', age], ['the retirement age', ret], ['current savings', sav], ['the monthly saving', mo], ['the yearly return', rate], ['inflation', infl], ['yearly spending', spend], ['other income', other], ['the withdrawal rate', wd]]);
  if (miss) return (out.innerHTML = problem(miss));
  if (age < 0 || ret <= age || ret > 100) return (out.innerHTML = problem('The retirement age must be above your age and no more than 100.'));
  if (sav < 0 || mo < 0 || spend < 0 || other < 0) return (out.innerHTML = problem('Savings, spending and income can’t be negative.'));
  if (rate <= -1 || rate > 1 || infl <= -1 || infl > 1) return (out.innerHTML = problem('Enter returns and inflation between −100% and 100%.'));
  if (wd <= 0 || wd > 0.2) return (out.innerHTML = problem('Use a withdrawal rate above 0% and up to 20%.'));
  const r = f.retirement({ age, retireAge: ret, savings: sav, monthly: mo, rate, inflation: infl, spending: spend, otherIncome: other, withdrawal: wd });
  const verdict = r.onTrack ? `You're on track: the projection is ${money(r.projected - r.need, 0)} above what you need.` : `You're ${money(r.gap, 0)} short at retirement. Saving about ${money(r.extraMonthly, 0)} more a month closes the gap.`;
  out.innerHTML = `<div class="cstats">${stat('Projected savings at retirement', money(r.projected, 0), `${money(r.projectedToday, 0)} in today's dollars.`)}${stat('Savings you need', money(r.need, 0), `${money(r.needToday, 0)} in today's dollars.`)}${stat(r.onTrack ? 'Cushion' : 'Gap', money(r.onTrack ? r.projected - r.need : r.gap, 0), r.onTrack ? 'Projected savings minus the savings you need.' : 'The savings you need minus the projection.')}${stat(r.onTrack ? 'Extra needed each month' : 'Extra to save each month', money(r.extraMonthly, 0), r.onTrack ? 'Nothing more is needed on these numbers.' : 'On top of what you save now, to close the gap.')}</div>
  <p class="cnote"><b>${verdict}</b></p>
  <table class="ctable"><caption>The numbers behind the result</caption><tbody><tr><td>Years until retirement</td><td>${plain(r.years, 0)}</td></tr><tr><td>Yearly spending you want, in today's dollars</td><td>${money(spend, 0)}</td></tr><tr><td>Less other income, in today's dollars</td><td>${money(other, 0)}</td></tr><tr><td>Spending to cover from savings, in the dollars of the year you retire</td><td>${money(r.needAnnualFuture, 0)}</td></tr><tr><td>Income your projected savings would give at a ${pct(wd, 1)} withdrawal rate, in today's dollars</td><td>${money(r.incomeToday, 0)}</td></tr></tbody></table>
  <p class="cnote">A rough planning tool. It assumes a steady return, a flat monthly saving, and a fixed withdrawal rate. It ignores taxes, fees, and changes to your spending. The 4% figure is a common rule of thumb for a retirement of about 30 years, not a guarantee.</p>`;
}

function goalCalc(root) {
  const v = (id) => num($('#' + id, root));
  const target = v('gtarget'), start = v('gstart'), rate = v('grate') / 100, years = v('gyrs');
  const out = $('.calc-out', root);
  const miss = need([['the goal', target], ['the amount saved so far', start], ['the yearly return', rate], ['the number of years', years]]);
  if (miss) return (out.innerHTML = problem(miss));
  if (target <= 0 || start < 0) return (out.innerHTML = problem('The goal must be above zero, and the amount saved can’t be negative.'));
  if (years <= 0 || years > 70 || rate <= -1 || rate > 1) return (out.innerHTML = problem('Use a number of years above 0 and up to 70, and a return between −100% and 100%.'));
  const m = f.monthlyToReach({ target, start, rate, years }), n = Math.round(years * 12);
  const rows = f.investGrowth({ start, monthly: m, rate, years }), end = rows[rows.length - 1];
  const grown = start * Math.pow(1 + f.monthlyFromEffective(rate), n);
  const body = rows.map((x) => `<tr><td>${plain(x.year, x.year % 1 ? 1 : 0)}</td><td>${money(x.contributed, 0)}</td><td>${money(x.balance, 0)}</td></tr>`).join('');
  out.innerHTML = `<div class="cstats">${stat('Save each month', money(m), m === 0 ? 'What you have already will grow to the goal on its own.' : `For ${ym(n)}.`)}${stat('Total you put in', money(end.contributed, 0), `${money(start, 0)} already saved plus ${money(m * n, 0)} in deposits.`)}${stat('Interest earned', money(Math.max(0, target - end.contributed), 0), `At ${pct(rate, 1)} a year.`)}${stat('Your savings so far will grow to', money(grown, 0), 'If you add nothing more.')}</div>
  <table class="ctable"><caption>Year by year</caption><thead><tr><th scope="col">Year</th><th scope="col">Total put in</th><th scope="col">Balance</th></tr></thead><tbody>${body}</tbody></table>
  <p class="cnote">Assumes deposits at the end of each month and a steady return. Savings accounts pay a rate that changes, so check back once a year.</p>`;
}

function cardCalc(root) {
  const v = (id) => num($('#' + id, root));
  const bal = v('cbal'), apr = v('capr') / 100, pay = v('cpay');
  const out = $('.calc-out', root);
  const miss = need([['the balance', bal], ['the interest rate', apr], ['the monthly payment', pay]]);
  if (miss) return (out.innerHTML = problem(miss));
  if (bal <= 0 || pay <= 0) return (out.innerHTML = problem('The balance and the monthly payment must be above zero.'));
  if (apr < 0 || apr > 1) return (out.innerHTML = problem('Enter an interest rate between 0% and 100%.'));
  const r = apr / 12, s = f.amortSchedule(bal, r, pay);
  if (s.never) return (out.innerHTML = problem(`A payment of ${money(pay)} doesn't cover the ${money(bal * r)} of interest charged in the first month, so the balance never goes down. Raise the payment above ${money(bal * r)}.`));
  const interest = s.rows.reduce((a, x) => a + x.interest, 0);
  const rows = [12, 24, 36, 60].filter((m) => m < s.rows.length).map((m) => { const p = f.pmt(bal, r, m); return `<tr><td>${ym(m)}</td><td>${money(p)}</td><td>${money(p * m - bal)}</td></tr>`; }).join('');
  out.innerHTML = `<div class="cstats">${stat('Time to pay off', ym(s.rows.length), `${s.rows.length} payments.`)}${stat('Total interest', money(interest), `${pct(interest / bal, 0)} of what you borrowed.`)}${stat('Total paid', money(bal + interest))}${stat('Interest in the first month', money(bal * r), `${money(pay - bal * r)} of your first payment goes to the balance.`)}</div>
  ${rows ? `<table class="ctable"><caption>What it takes to finish sooner</caption><thead><tr><th scope="col">Paid off in</th><th scope="col">Monthly payment</th><th scope="col">Total interest</th></tr></thead><tbody>${rows}</tbody></table>` : ''}
  <p class="cnote">Assumes no new purchases and a fixed rate. Card issuers charge interest daily, so your statement may differ by a few dollars.</p>`;
}

function emergCalc(root) {
  const v = (id) => num($('#' + id, root));
  const exp = v('eexp'), months = sel('emonths', root), saved = v('esaved'), mo = v('emo');
  const out = $('.calc-out', root);
  const miss = need([['monthly essential costs', exp], ['what you have saved', saved], ['the monthly saving', mo]]);
  if (miss) return (out.innerHTML = problem(miss));
  if (exp <= 0 || saved < 0 || mo < 0) return (out.innerHTML = problem('Monthly costs must be above zero, and savings can’t be negative.'));
  const e = f.emergencyFund({ expenses: exp, months, saved, monthly: mo });
  const to = e.monthsToGoal;
  out.innerHTML = `<div class="cstats">${stat('Emergency fund target', money(e.target, 0), `${months} months of ${money(exp, 0)}.`)}${stat('Still to save', money(e.gap, 0), e.gap === 0 ? 'You have reached the target.' : `You have ${money(saved, 0)} so far.`)}${stat('Time to reach it', to === 0 ? 'Done' : to == null ? 'Add a monthly amount' : ym(to), to ? `Saving ${money(mo, 0)} a month.` : '')}${stat('Your cover today', `${plain(e.coverMonths, 1)} months`, 'How long your savings would cover essential costs.')}</div>
  <p class="cnote">Count only what you can't skip: housing, utilities, food, insurance, minimum debt payments, transport to work. Keep the fund somewhere you can reach in a day, such as a savings account. The time to reach the target ignores interest, so you'll get there slightly sooner.</p>`;
}

function inflCalc(root) {
  const v = (id) => num($('#' + id, root));
  const amt = v('iamt'), rate = v('irt') / 100, years = v('iyr');
  const out = $('.calc-out', root);
  const miss = need([['the amount', amt], ['the inflation rate', rate], ['the number of years', years]]);
  if (miss) return (out.innerHTML = problem(miss));
  if (amt <= 0 || years <= 0 || years > 100) return (out.innerHTML = problem('The amount must be above zero, and the years above 0 and up to 100.'));
  if (rate <= -1 || rate > 1) return (out.innerHTML = problem('Enter an inflation rate between −100% and 100%.'));
  const fut = f.inflate(amt, rate, years), worth = f.todaysDollars(amt, rate, years);
  const steps = [];
  for (let y = Math.max(1, Math.round(years / 5)); y < years; y += Math.max(1, Math.round(years / 5))) steps.push(y);
  steps.push(years);
  const body = steps.map((y) => `<tr><td>${plain(y, y % 1 ? 1 : 0)}</td><td>${money(f.inflate(amt, rate, y))}</td><td>${money(f.todaysDollars(amt, rate, y))}</td></tr>`).join('');
  out.innerHTML = `<div class="cstats">${stat(`What ${money(amt, 0)} of goods costs then`, money(fut), `After ${plain(years, years % 1 ? 1 : 0)} years at ${pct(rate, 1)} a year.`)}${stat(`What ${money(amt, 0)} will buy then`, money(worth), `In today's dollars.`)}${stat('Prices rise by', pct(fut / amt - 1, 1), 'Over the whole period.')}${stat('Purchasing power lost', pct(1 - worth / amt, 1), `Of the ${money(amt, 0)}.`)}</div>
  <table class="ctable"><caption>Along the way</caption><thead><tr><th scope="col">Year</th><th scope="col">Cost of the same goods</th><th scope="col">Buying power of ${money(amt, 0)}</th></tr></thead><tbody>${body}</tbody></table>
  <p class="cnote">Inflation isn't steady in real life. Pick a rate to test. Central banks in the US and Canada aim for about 2% a year.</p>`;
}

function networthCalc(root) {
  const ids = (p) => $$(`[data-g="${p}"]`, root).map(num);
  const a = ids('a'), l = ids('l');
  const out = $('.calc-out', root);
  const miss = need([...a.map((x, i) => [`asset ${i + 1}`, x]), ...l.map((x, i) => [`debt ${i + 1}`, x])]);
  if (miss) return (out.innerHTML = problem(miss));
  if ([...a, ...l].some((x) => x < 0)) return (out.innerHTML = problem('Enter every amount as zero or more. Debts go in the right-hand column.'));
  const n = f.netWorth({ assets: a, liabilities: l }), liquid = a[0] + a[1];
  out.innerHTML = `<div class="cstats">${stat('Net worth', money(n.netWorth, 0), n.netWorth >= 0 ? 'Assets minus debts.' : 'You owe more than you own right now. Plenty of people start here.')}${stat('Total assets', money(n.assets, 0))}${stat('Total debts', money(n.liabilities, 0))}${stat('Debts as a share of assets', n.debtToAssets == null ? 'n/a' : pct(n.debtToAssets, 0), 'Lower is stronger.')}</div>
  <p class="cnote">${n.assets > 0 ? `Cash and savings make up ${pct(liquid / n.assets, 0)} of your assets. ` : ''}Count each asset at what you could sell it for today, not what you paid. Work it out again every six months to see the trend.</p>`;
}

function budgetCalc(root) {
  const v = (id) => num($('#' + id, root));
  const inc = v('binc'), pn = v('bpn') / 100, pw = v('bpw') / 100, ps = v('bps') / 100, an = v('ban'), aw = v('baw'), as_ = v('bas');
  const out = $('.calc-out', root);
  const miss = need([['your monthly income', inc], ['the needs share', pn], ['the wants share', pw], ['the savings share', ps]]);
  if (miss) return (out.innerHTML = problem(miss));
  if (inc <= 0) return (out.innerHTML = problem('Income must be above zero.'));
  if (pn < 0 || pw < 0 || ps < 0) return (out.innerHTML = problem('Shares can’t be negative.'));
  const total = pn + pw + ps;
  const t = f.budgetSplit(inc, pn, pw, ps);
  const act = [an, aw, as_], haveAct = act.every(Number.isFinite);
  const row = (name, share, target, actual) => `<tr><td>${name}</td><td>${pct(share, 0)}</td><td>${money(target, 0)}</td>${haveAct ? `<td>${money(actual, 0)}</td><td>${actual - target > 0 ? '+' : actual - target < 0 ? '−' : ''}${money(Math.abs(actual - target), 0).replace('−', '')}</td>` : ''}</tr>`;
  out.innerHTML = `<div class="cstats">${stat('Needs', money(t.needs, 0), `${pct(pn, 0)} of income: housing, food, utilities, insurance, minimum debt payments.`)}${stat('Wants', money(t.wants, 0), `${pct(pw, 0)}: eating out, subscriptions, hobbies, trips.`)}${stat('Savings and extra debt payments', money(t.savings, 0), `${pct(ps, 0)} of income.`)}${stat('Shares add up to', pct(total, 0), Math.abs(total - 1) < 1e-9 ? 'Every dollar has a job.' : 'They should add up to 100%.')}</div>
  <table class="ctable"><caption>${haveAct ? 'Your plan against what you actually spend' : 'Your monthly plan'}</caption><thead><tr><th scope="col">Category</th><th scope="col">Share</th><th scope="col">Target</th>${haveAct ? '<th scope="col">Actual</th><th scope="col">Difference</th>' : ''}</tr></thead><tbody>${row('Needs', pn, t.needs, an)}${row('Wants', pw, t.wants, aw)}${row('Savings and debt', ps, t.savings, as_)}</tbody></table>
  <p class="cnote">Use your take-home pay, after tax. 50/30/20 is a starting point, not a rule. In an expensive city, needs may take more, and that's fine if you adjust the other two on purpose.</p>`;
}

const CALCS = { npv: npvCalc, wacc: waccCalc, dcf: dcfCalc, cagr: cagrCalc, loan: loanCalc, markup: markupCalc, breakeven: breakevenCalc, labor: laborCalc, mortgage: mortgageCalc, invest: investCalc, retire: retireCalc, goal: goalCalc, card: cardCalc, emerg: emergCalc, infl: inflCalc, networth: networthCalc, budget: budgetCalc };

for (const root of $$('[data-calc]')) {
  const kind = root.dataset.calc, run = () => CALCS[kind](root);
  const form = $('form', root);
  const defaults = $$('input, select', form).map((i) => [i.id, i.value]);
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
