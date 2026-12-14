// Wave Trading Lab. Talks only to /api/lab (same team login as God Bot).
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#gb-app');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const money = (v, d = 0) => (v == null || !Number.isFinite(v) ? 'n/a' : (v < 0 ? '−$' : '$') + Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }));
const signed = (v, d = 0) => (v > 0 ? '+' : '') + money(v, d);
const pct = (v, d = 1) => (v == null || !Number.isFinite(v) ? 'n/a' : (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(d) + '%');
const ratio = (v) => (v == null ? 'n/a' : v === Infinity ? '∞' : v.toFixed(2));
const tone = (v) => (v > 0 ? 'up' : v < 0 ? 'down' : '');
const day = (iso) => (iso ? new Date(iso.length === 10 ? iso + 'T12:00:00Z' : iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '');
const et = (iso) => new Date(iso).toLocaleString('en-US', { weekday: 'short', hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York' }) + ' ET';
let S = null, BT = null, timers = [], flash = {};
const say = (sel, text) => { flash[sel] = text; const el = $(sel + ' .gb-msg', app); if (el) el.textContent = text; };

async function api(op, body) {
  const r = await fetch('/api/lab?op=' + op, body === undefined ? { credentials: 'same-origin' } : { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'wavelab' }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(j.error || 'Request failed'); e.status = r.status; e.data = j; throw e; }
  return j;
}

// Same password and session as God Bot.
function login(msg) {
  timers.forEach(clearInterval); timers = [];
  app.innerHTML = `<form class="gb-login wt-panel" novalidate><h2 class="wt-h">Team login</h2><p class="wt-muted">The Trading Lab uses the God Bot password. Logging in here opens both.</p>
    <div class="cfield"><label for="gb-pw">Password</label><input id="gb-pw" type="password" autocomplete="current-password" required></div>
    <button class="btn btn-primary" type="submit">Log in</button><p class="gb-msg" role="alert">${esc(msg || '')}</p></form>`;
  const f = $('form', app); $('#gb-pw').focus();
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const r = await fetch('/api/godbot?op=login', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'godbot' }, body: JSON.stringify({ password: $('#gb-pw').value }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || 'Login failed');
      start();
    } catch (err) { $('.gb-msg', f).textContent = err.message; }
  });
}
async function logout() { await fetch('/api/godbot?op=logout', { method: 'POST', credentials: 'same-origin', headers: { 'X-Requested-With': 'godbot' } }).catch(() => {}); login('Logged out.'); }
function setup(missing) {
  app.innerHTML = `<div class="wt-panel"><h2 class="wt-h">Almost there</h2><p>You're logged in, but the Lab needs these settings in Vercel before it can run:</p><ul>${missing.map((m) => `<li><code>${esc(m)}</code></li>`).join('')}</ul>
  <ol class="lab-steps"><li>Supabase: in Vercel, open Integrations and add Supabase. It fills in the Supabase keys for you.</li><li>Alpaca: make a free paper account at alpaca.markets (it works from Canada), switch to the paper account and generate API keys. Add them in Vercel as <code>ALPACA_KEY_ID</code> and <code>ALPACA_SECRET_KEY</code>.</li><li>Redeploy and reload this page.</li></ol>
  <button class="btn" type="button" data-out>Log out</button></div>`;
  $('[data-out]', app).addEventListener('click', logout);
}

// ---------- Chart ----------
// series: [{ name, cls, points: [{t, equity}] }]. Drawn at the container's real size.
function chart(el, series, label) {
  const pts = series.flatMap((s) => s.points || []);
  el.classList.toggle('is-empty', pts.length < 2);
  if (pts.length < 2) { el.innerHTML = '<p class="wt-empty">The chart starts after the first few days of trading.</p>'; return; }
  const W = Math.max(el.clientWidth, 280), H = el.clientHeight || 260, pad = { l: 62, r: 12, t: 12, b: 26 };
  const ts = [...new Set(pts.map((p) => p.t))].sort(), xi = new Map(ts.map((t, i) => [t, i]));
  let lo = Math.min(...pts.map((p) => p.equity)), hi = Math.max(...pts.map((p) => p.equity));
  if (hi === lo) { hi += 1; lo -= 1; } const m = (hi - lo) * 0.06; lo -= m; hi += m;
  const X = (t) => pad.l + (xi.get(t) / Math.max(ts.length - 1, 1)) * (W - pad.l - pad.r), Y = (v) => pad.t + (1 - (v - lo) / (hi - lo)) * (H - pad.t - pad.b);
  const grid = [0, 1, 2, 3].map((i) => lo + ((hi - lo) * i) / 3);
  const fmt = (v) => (Math.abs(v) >= 1e6 ? '$' + (v / 1e6).toFixed(2) + 'M' : '$' + Math.round(v / 1000) + 'k');
  const years = ts.length > 300;
  const ticks = [0, 0.5, 1].map((f) => ts[Math.round(f * (ts.length - 1))]);
  el.innerHTML = `<svg class="lab-svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(label)}">
    <g class="wt-gridlines">${grid.map((v) => `<line x1="${pad.l}" x2="${W - pad.r}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${pad.l - 8}" y="${Y(v) + 4}" text-anchor="end">${fmt(v)}</text>`).join('')}</g>
    <g class="lab-xt">${ticks.map((t, i) => `<text x="${X(t)}" y="${H - 6}" text-anchor="${['start', 'middle', 'end'][i]}">${new Date(t + 'T12:00:00Z').toLocaleDateString('en-US', years ? { month: 'short', year: 'numeric' } : { month: 'short', day: 'numeric' })}</text>`).join('')}</g>
    ${series.filter((s) => s.points && s.points.length > 1).map((s) => `<polyline class="lab-line ${s.cls}" points="${s.points.map((p) => `${X(p.t).toFixed(1)},${Y(p.equity).toFixed(1)}`).join(' ')}"/>`).join('')}
  </svg><ul class="lab-legend">${series.filter((s) => s.points && s.points.length > 1).map((s) => { const a = s.points[0].equity, b = s.points[s.points.length - 1].equity; return `<li class="${s.cls}"><span aria-hidden="true"></span>${esc(s.name)} <b class="wt-num ${tone(b - a)}">${pct((b / a - 1) * 100)}</b></li>`; }).join('')}</ul>`;
}

// ---------- Settings ----------
const BASIC = [['positionPct', 'Position size', '% of the account per stock'], ['maxPositions', 'Most positions at once', ''], ['stopLossPct', 'Stop loss', '% below the entry, checked on the close. 0 turns it off'], ['maxHoldDays', 'Time limit', 'trading days, 0 turns it off'], ['slippageBps', 'Slippage', 'basis points per trade, for backtests'], ['feeBps', 'Fees', 'basis points per trade, for backtests']];
function readForm(f) {
  const fd = new FormData(f), strategy = fd.get('strategy'), c = { strategy, symbols: fd.get('symbols'), params: { [strategy]: {} } };
  for (const [k] of BASIC) c[k] = fd.get(k);
  for (const [n] of S.strategies[strategy].params) c.params[strategy][n] = fd.get('p-' + n);
  return c;
}
function paramFields(strategy, values) {
  return S.strategies[strategy].params.map(([n, label, help, , lo, hi]) => `<div class="cfield"><label for="lab-p-${n}">${esc(label)}${help ? ` <small>${esc(help)}</small>` : ''}</label><input id="lab-p-${n}" name="p-${n}" inputmode="numeric" value="${esc(values[n])}" aria-describedby="lab-r-${n}"><small id="lab-r-${n}" class="lab-range">${lo} to ${hi}</small></div>`).join('');
}
const fieldLabel = (k) => ((BASIC.find((b) => b[0] === k) || [])[1]) || ({ symbols: 'Tickers', strategy: 'Strategy', fast: 'Fast average' })[k] || '';
const errText = (err) => (err.data && err.data.errors ? err.data.errors.map(([k, v]) => (fieldLabel(k) && !String(v).startsWith(fieldLabel(k)) ? `${fieldLabel(k)}: ${v}` : v)).join(' ') : err.message);

// ---------- Main view ----------
function render() {
  const { config: c, account: a, clock, positions, orders, closed, goLive: g, curve, benchReturn, journal } = S;
  const paperRet = curve.length > 1 ? (curve[curve.length - 1].equity / curve[0].equity - 1) * 100 : null;
  const wins = closed.filter((t) => t.pnl > 0).length;
  let peak = -Infinity, dd = 0; for (const p of curve) { peak = Math.max(peak, p.equity); dd = Math.max(dd, 1 - p.equity / peak); }
  const strat = S.strategies[c.strategy];
  app.innerHTML = `
  <div class="gb-bar wt-panel">
    <div class="gb-arm"><button type="button" class="gb-switch ${c.armed ? 'on' : ''}" aria-pressed="${c.armed}" data-arm><span></span>${c.armed ? 'Armed' : 'Disarmed'}</button>
      <p>${c.armed ? (S.cronReady ? `Runs ${esc(strat.name.toLowerCase())} every weekday before the open. Orders fill at the open.` : 'Armed, but the daily run needs CRON_SECRET in Vercel. Until then, press Run now each morning.') : 'Paused. Nothing will be traded.'}</p></div>
    <div class="gb-mode"><span class="lab-clock ${clock.isOpen ? 'open' : ''}">${clock.isOpen ? 'Market open' : `Market closed · opens ${esc(et(clock.nextOpen))}`}</span><span class="gb-badge">Paper trading</span><button class="linkish" type="button" data-out>Log out</button></div>
  </div>
  <div class="gb-stats">
    ${[['Paper account', money(a.equity), `${money(a.cash)} in cash`], ['Today', `<span class="${tone(a.equity - a.lastEquity)}">${signed(a.equity - a.lastEquity)}</span>`, 'since yesterday\'s close'],
       ['Since starting', `<span class="${tone(paperRet)}">${pct(paperRet)}</span>`, benchReturn == null ? 'starts with the first run' : `SPY ${pct(benchReturn * 100)} over the same days`],
       ['Closed trades', String(closed.length), closed.length ? `${Math.round((wins / closed.length) * 100)}% won` : 'none yet'], ['Worst drop', curve.length > 1 ? (dd * 100).toFixed(1) + '%' : 'n/a', 'from the account\'s peak']].map(([k, v, sub]) => `<div class="wt-panel"><span>${k}</span><b class="wt-num">${v}</b><small>${sub}</small></div>`).join('')}
  </div>
  <div class="gb-grid">
    <div class="wt-panel"><div class="lab-head"><h2 class="wt-h">Paper account</h2><div class="lab-actions"><button class="btn" type="button" data-run>Run now</button></div></div>
      <div class="lab-chart" id="lab-live"></div><p class="gb-msg lab-run-msg" role="status"></p>
      <p class="wt-muted gb-note">${S.lastRunFor ? `Last decided on the ${day(S.lastRunFor)} close.` : 'No runs yet. Arm it, or press Run now to place today\'s orders.'} Runs happen once per trading day, so pressing Run now twice does nothing.</p></div>
    <div class="wt-panel"><h2 class="wt-h">Ready for real money?</h2><p class="wt-muted">Wave's bar before even talking about live trading. Passing it doesn't make live trading safe, and Alpaca's live accounts aren't open to Canadians, so going live would mean a Canadian broker.</p>
      <ul class="gb-checks">${g.checks.map((x) => `<li class="${x.ok ? 'ok' : ''}"><span aria-hidden="true">${x.ok ? '✓' : '○'}</span>${esc(x.label)}<b class="wt-num">${esc(x.value)}</b></li>`).join('')}</ul>
      <p class="gb-verdict ${g.ready ? 'ok' : ''}">${g.ready ? 'Paper results clear the bar. Talk it through as a team, and get legal and tax advice, before any real money.' : 'Keep paper trading.'}</p></div>
  </div>
  <div class="gb-grid">
    <div class="wt-panel"><h2 class="wt-h">Holdings</h2>${positions.length ? `<div class="wt-table-wrap"><table class="wt-table"><thead><tr><th>Stock</th><th class="n">Shares</th><th class="n">Bought at</th><th class="n">Now</th><th class="n">Value</th><th class="n">Gain</th></tr></thead><tbody>${positions.map((p) => `<tr><th scope="row">${esc(p.symbol)}${p.since ? `<small class="gb-sub">since ${esc(day(p.since))}</small>` : ''}</th><td class="n">${p.qty}</td><td class="n">${money(p.entry, 2)}</td><td class="n">${money(p.price, 2)}</td><td class="n">${money(p.value)}</td><td class="n ${tone(p.pnl)}">${signed(p.pnl)}<small class="gb-sub">${pct(p.pnlPct)}</small></td></tr>`).join('')}</tbody></table></div>` : '<p class="wt-empty">All cash. No positions.</p>'}
      <h3 class="lab-h3">Recent orders</h3>${orders.length ? `<div class="wt-table-wrap lab-scroll"><table class="wt-table"><thead><tr><th>Order</th><th>Status</th><th class="n">Fill</th><th class="n">When</th></tr></thead><tbody>${orders.map((o) => `<tr><th scope="row">${o.side === 'buy' ? 'Buy' : 'Sell'} ${o.qty || ''} ${esc(o.symbol)}</th><td>${esc(o.status.replace(/_/g, ' '))}</td><td class="n">${o.filledPrice ? money(o.filledPrice, 2) : '–'}</td><td class="n">${esc(day(o.at))}</td></tr>`).join('')}</tbody></table></div>` : '<p class="wt-empty">No orders yet.</p>'}</div>
    <div class="wt-panel"><h2 class="wt-h">Journal</h2><p class="wt-muted">${S.ai ? 'Written by AI from each run\'s facts. The AI explains trades. The rules make them.' : 'Plain summaries. Add an AI key in Vercel to have each run explained in plain English.'}</p>
      <ol class="lab-journal">${journal.map((j) => `<li class="k-${esc(j.kind)}"><div><b>${esc(j.title)}</b><time>${esc(day(j.at))}</time></div>${j.body ? `<p>${esc(j.body)}</p>` : ''}</li>`).join('') || '<li class="wt-empty">Nothing yet.</li>'}</ol></div>
  </div>
  <form class="wt-panel lab-settings" novalidate><h2 class="wt-h">Strategy</h2>
    <fieldset class="lab-strats"><legend class="vh">Strategy</legend>${Object.entries(S.strategies).map(([k, s]) => `<label class="lab-strat"><input type="radio" name="strategy" value="${k}" ${k === c.strategy ? 'checked' : ''}><span><b>${esc(s.name)}</b><small>${esc(s.blurb)}</small></span></label>`).join('')}</fieldset>
    <div class="gb-fields lab-params">${paramFields(c.strategy, c.params[c.strategy])}</div>
    <div class="cfield lab-symbols"><label for="lab-symbols">Tickers <small>US stocks and ETFs, separated by commas, up to 30</small></label><textarea id="lab-symbols" name="symbols" rows="2" spellcheck="false">${esc(c.symbols.join(', '))}</textarea></div>
    <div class="gb-fields">${BASIC.map(([k, label, help]) => `<div class="cfield"><label for="lab-${k}">${label}${help ? ` <small>${help}</small>` : ''}</label><input id="lab-${k}" name="${k}" inputmode="decimal" value="${esc(c[k])}"></div>`).join('')}</div>
    <div class="btn-row"><button class="btn btn-primary" type="submit">Save strategy</button></div><p class="gb-msg" role="status"></p>
    <p class="wt-muted gb-note">Saving changes the rules for the next run. It also clears the saved backtest, so run a new one.</p>
  </form>
  <section class="wt-panel lab-bt" aria-labelledby="lab-bt-h"><div class="lab-head"><h2 class="wt-h" id="lab-bt-h">Backtest</h2>
    <div class="lab-actions"><label for="lab-years" class="vh">Years of history</label><select id="lab-years">${[1, 3, 5, 8, 10].map((y) => `<option value="${y}" ${y === 5 ? 'selected' : ''}>Last ${y} year${y > 1 ? 's' : ''}</option>`).join('')}</select><button class="btn btn-primary" type="button" data-bt>Run backtest</button></div></div>
    <p class="wt-muted">Tests the settings in the form above on past daily prices, with the same rules and timing as the paper bot: decide on the close, trade at the next open, pay slippage and fees. The first 70% of the period is in-sample. The last 30% is the honest test.</p>
    <div class="lab-bt-out">${btView()}</div><p class="gb-msg" role="status"></p>
  </section>
  ${closed.length ? `<div class="wt-panel"><h2 class="wt-h">Closed paper trades</h2><div class="wt-table-wrap lab-scroll"><table class="wt-table"><thead><tr><th>Stock</th><th class="n">Bought</th><th class="n">Sold</th><th class="n">Result</th><th class="n">Closed</th></tr></thead><tbody>${closed.map((t) => `<tr><th scope="row">${esc(t.symbol)}</th><td class="n">${money(t.entry, 2)}</td><td class="n">${money(t.exit, 2)}</td><td class="n ${tone(t.pnl)}">${signed(t.pnl)}<small class="gb-sub">${pct(t.pnlPct)}</small></td><td class="n">${esc(day(t.closedAt))}</td></tr>`).join('')}</tbody></table></div></div>` : ''}
  <form class="wt-panel gb-reset" novalidate><h2 class="wt-h">Start over</h2><p class="wt-muted">Sells every paper position, clears the journal and restarts the 90-day clock. To reset the paper cash to $100,000, use the Alpaca dashboard. Type RESET to confirm.</p>
    <div class="cfield"><label for="lab-reset" class="vh">Type RESET</label><input id="lab-reset" autocomplete="off"></div>
    <button class="btn" type="submit">Start over</button><p class="gb-msg" role="status"></p></form>
  <form class="wt-panel gb-pass" novalidate><h2 class="wt-h">Change admin password</h2><p class="wt-muted">Opens both God Bot and the Trading Lab. It's stored privately as a hash in your database, never in the code. Use 14 or more characters (four random words works well). Every other signed-in device gets signed out.</p>
        <div class="cfield"><label for="pw-cur">Current password</label><input id="pw-cur" type="password" autocomplete="current-password" maxlength="200"></div>
        <div class="cfield"><label for="pw-new">New password</label><input id="pw-new" type="password" autocomplete="new-password" minlength="14" maxlength="200"></div>
        <button class="btn" type="submit">Change password</button><p class="gb-msg" role="status"></p></form>`;

  chart($('#lab-live', app), [{ name: 'Paper account', cls: 's-main', points: curve }], 'Paper account value over time');
  if (BT) drawBt();
  for (const [sel, text] of Object.entries(flash)) { const el = $(sel + ' .gb-msg', app); if (el) el.textContent = text; }
  wire();
}

function btView() {
  if (!BT) return `<p class="wt-empty">No backtest yet.${S.lastBacktest ? ` The saved settings were last tested ${esc(day(S.lastBacktest.at))} (out-of-sample ${pct(S.lastBacktest.outOfSample.m.totalReturn * 100)}).` : ''}</p>`;
  const s = BT.summary, cols = [['Whole period', s.metrics], ['In-sample', s.inSample.m], ['Out-of-sample', s.outOfSample.m], [`Buy and hold SPY`, s.benchMetrics]];
  const rows = [['Return', (m) => pct(m.totalReturn * 100)], ['Per year', (m) => pct(m.cagr * 100)], ['Worst drop', (m) => (m.maxDrawdown * 100).toFixed(1) + '%'], ['Sharpe ratio', (m) => m.sharpe.toFixed(2)],
    ['Trades', (m, i) => (i === 3 ? '–' : String(m.trades))], ['Won', (m, i) => (i === 3 || !m.trades ? '–' : Math.round(m.winRate * 100) + '%')], ['Profit factor', (m, i) => (i === 3 || !m.trades ? '–' : ratio(m.profitFactor))], ['Time invested', (m, i) => (i === 3 ? '100%' : Math.round(m.exposure * 100) + '%')]];
  return `<p class="lab-bt-meta">${esc(S.strategies[s.strategy].name)} on ${s.symbols.length} tickers, ${esc(day(s.from))} to ${esc(day(s.to))}. ${s.isSaved ? 'These are the saved settings, so this counts toward the go-live check.' : '<b>Unsaved settings.</b> Save the strategy to make this count toward the go-live check.'}${s.missing && s.missing.length ? ` No data for ${esc(s.missing.join(', '))}.` : ''}</p>
    <div class="lab-chart lab-chart-bt" id="lab-btc"></div>
    <div class="wt-table-wrap"><table class="wt-table lab-metrics"><caption class="vh">Backtest results</caption><thead><tr><th></th>${cols.map(([n], i) => `<th class="n" scope="col">${n}${i === 1 || i === 2 ? `<small class="gb-sub">${esc(day(i === 1 ? s.inSample.from : s.outOfSample.from))} to ${esc(day(i === 1 ? s.inSample.to : s.outOfSample.to))}</small>` : ''}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(([label, f]) => `<tr><th scope="row">${label}</th>${cols.map(([, m], i) => `<td class="n">${m ? f(m, i) : 'n/a'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <div class="lab-review">${S.ai ? '<button class="btn" type="button" data-explain>Get an AI review</button>' : ''}<div class="lab-review-text" aria-live="polite"></div></div>
    ${BT.trades.length ? `<details class="lab-trades"><summary>Last ${BT.trades.length} backtest trades</summary><div class="wt-table-wrap lab-scroll"><table class="wt-table"><thead><tr><th>Stock</th><th>Why it sold</th><th class="n">Held</th><th class="n">Result</th><th class="n">Sold</th></tr></thead><tbody>${BT.trades.map((t) => `<tr><th scope="row">${esc(t.symbol)}</th><td>${esc(t.reason)}</td><td class="n">${t.days} d</td><td class="n ${tone(t.pnl)}">${pct(t.pnlPct)}</td><td class="n">${esc(day(t.exitDate))}</td></tr>`).join('')}</tbody></table></div></details>` : '<p class="wt-empty">No trades closed in this period.</p>'}`;
}
function drawBt() { const el = $('#lab-btc', app); if (el) chart(el, [{ name: 'Strategy', cls: 's-main', points: BT.curve }, { name: 'Buy and hold SPY', cls: 's-bench', points: BT.bench || [] }], 'Backtest: strategy compared with buying and holding SPY'); }

function wire() {
  $('[data-arm]', app).addEventListener('click', async (e) => { e.currentTarget.disabled = true; try { await api('arm', { armed: !S.config.armed }); await refresh(); } catch (err) { fail(err); } });
  $('[data-out]', app).addEventListener('click', logout);
  $('[data-run]', app).addEventListener('click', async (e) => {
    const b = e.currentTarget; b.disabled = true; say('.wt-panel:has(#lab-live)', 'Running…');
    try {
      const r = await api('run', {});
      const msg = r.skipped === 'already-ran' ? `Already traded on the ${day(r.date)} close. The next run is after the next close.` : `Done: ${r.bought.length} buy${r.bought.length === 1 ? '' : 's'} and ${r.sold.length} sell${r.sold.length === 1 ? '' : 's'} queued for the open.${r.failed.length ? ` ${r.failed.length} rejected, see the journal.` : ''}`;
      await refresh(); say('.wt-panel:has(#lab-live)', msg);
    } catch (err) { b.disabled = false; say('.wt-panel:has(#lab-live)', err.message); }
  });
  const f = $('.lab-settings', app);
  $$('input[name="strategy"]', f).forEach((r) => r.addEventListener('change', () => { $('.lab-params', f).innerHTML = paramFields(r.value, S.config.params[r.value]); }));
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    try { await api('config', { config: readForm(f) }); await refresh(); say('.lab-settings', 'Saved. Run a backtest to check the new rules.'); }
    catch (err) { say('.lab-settings', errText(err)); }
  });
  $('[data-bt]', app).addEventListener('click', async (e) => {
    const b = e.currentTarget; b.disabled = true; say('.lab-bt', 'Downloading prices and testing. This can take up to a minute.');
    try { BT = await api('backtest', { config: readForm(f), years: Number($('#lab-years').value) }); flash['.lab-bt'] = ''; if (BT.summary.isSaved) await refresh(); else { $('.lab-bt-out', app).innerHTML = btView(); drawBt(); wireBt(); } say('.lab-bt', ''); }
    catch (err) { say('.lab-bt', err.data && err.data.missing ? `${err.message} Missing: ${err.data.missing.join(', ')}.` : errText(err)); }
    b.disabled = false;
  });
  wireBt();
  const rf = $('.gb-reset', app);
  rf.addEventListener('submit', async (e) => { e.preventDefault(); try { await api('reset', { confirm: $('#lab-reset').value.trim() }); await refresh(); say('.gb-reset', 'Started over.'); } catch (err) { say('.gb-reset', err.message); } });

  const pf = $('.gb-pass', app);
  if (pf) pf.addEventListener('submit', async (e) => {
    e.preventDefault();
    const b = pf.querySelector('button'); b.disabled = true;
    try {
      const r = await fetch('/api/godbot?op=password', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'godbot' }, body: JSON.stringify({ current: $('#pw-cur').value, next: $('#pw-new').value }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || 'That didn\'t work. Try again.');
      $('#pw-cur').value = ''; $('#pw-new').value = '';
      say('.gb-pass', 'Password changed. Other devices are signed out.');
    } catch (err) { say('.gb-pass', err.message); }
    b.disabled = false;
  });
}
function wireBt() {
  const x = $('[data-explain]', app); if (!x) return;
  x.addEventListener('click', async () => {
    x.disabled = true; const out = $('.lab-review-text', app); out.textContent = 'Reviewing…';
    try { const { curve, bench, trades, open, ...rest } = BT; const r = await api('explain', { summary: { ...rest.summary, fingerprint: undefined } }); out.textContent = r.text; }
    catch (err) { out.textContent = err.message; x.disabled = false; }
  });
}
function fail(err) { if (err.status === 401) return login('Your session ended. Please log in again.'); const b = document.createElement('p'); b.className = 'gb-msg'; b.textContent = err.message; app.prepend(b); }

async function refresh() {
  try {
    S = await api('state');
    const focus = document.activeElement && document.activeElement.id;
    const years = $('#lab-years') && $('#lab-years').value, review = $('.lab-review-text', app) && $('.lab-review-text', app).textContent;
    render();
    if (years) $('#lab-years').value = years;
    if (review && $('.lab-review-text', app)) $('.lab-review-text', app).textContent = review;
    if (focus && document.getElementById(focus)) document.getElementById(focus).focus();
  } catch (err) { if (err.status === 401) login(); else if (err.status === 503 && err.data.missing) setup(err.data.missing); else fail(err); }
}
async function start() {
  try { const w = await api('whoami'); if (w.missing && w.missing.length) return setup(w.missing); }
  catch (err) { return login(err.status === 401 ? '' : err.message); }
  await refresh();
  timers.push(setInterval(() => { const a = document.activeElement; const typing = a && app.contains(a) && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName); if (!document.hidden && !typing) refresh(); }, 60000));
  let w = window.innerWidth;
  window.addEventListener('resize', () => { if (Math.abs(window.innerWidth - w) < 40 || !S) return; w = window.innerWidth; chart($('#lab-live', app), [{ name: 'Paper account', cls: 's-main', points: S.curve }], 'Paper account value over time'); if (BT) drawBt(); });
}
start();
