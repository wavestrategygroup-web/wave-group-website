// God Bot 2.0 control room. Talks only to /api/godbot (team login required).
const $ = (s, r = document) => r.querySelector(s);
const app = $('#gb-app');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const sol = (v, d = 3) => (v < 0 ? '−' : v > 0 ? '+' : '') + Math.abs(v || 0).toFixed(d) + ' SOL';
const plain = (v, d = 3) => (v || 0).toFixed(d) + ' SOL';
const pct = (v) => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v || 0).toFixed(1) + '%';
const usd = (v) => (v == null ? 'n/a' : '$' + (v >= 1 ? v.toFixed(4) : v.toPrecision(4)));
const tone = (v) => (v > 0 ? 'up' : v < 0 ? 'down' : '');
const ago = (iso) => { const m = Math.round((Date.now() - Date.parse(iso)) / 60000); return m < 1 ? 'now' : m < 60 ? m + ' min' : m < 1440 ? Math.floor(m / 60) + ' h ' + (m % 60) + ' min' : Math.floor(m / 1440) + ' d'; };
let S = null, timers = [], flash = null;
const say = (sel, text) => { flash = { sel, text }; const el = $(sel + ' .gb-msg', app); if (el) el.textContent = text; };

async function api(op, body) {
  const r = await fetch('/api/godbot?op=' + op, body === undefined ? { credentials: 'same-origin' } : { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'godbot' }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(j.error || 'Request failed'); e.status = r.status; e.data = j; throw e; }
  return j;
}

function login(msg) {
  timers.forEach(clearInterval); timers = [];
  app.innerHTML = `<form class="gb-login wt-panel" novalidate><h2 class="wt-h">Team login</h2><p class="wt-muted">God Bot is private to the Wave team.</p>
    <div class="cfield"><label for="gb-pw">Password</label><input id="gb-pw" type="password" autocomplete="current-password" required></div>
    <button class="btn btn-primary" type="submit">Log in</button><p class="gb-msg" role="alert">${esc(msg || '')}</p></form>`;
  const f = $('form', app); $('#gb-pw').focus();
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    try { await api('login', { password: $('#gb-pw').value }); start(); }
    catch (err) { $('.gb-msg', f).textContent = err.message; }
  });
}

function setup(missing) {
  app.innerHTML = `<div class="wt-panel"><h2 class="wt-h">Almost there</h2><p>You're logged in, but God Bot needs these settings in Vercel before it can run:</p><ul>${missing.map((m) => `<li><code>${esc(m)}</code></li>`).join('')}</ul>
  <p>Then run <code>supabase/godbot.sql</code> once in the Supabase SQL editor, redeploy, and reload this page. The full steps are in the launch checklist.</p><button class="btn" type="button" data-out>Log out</button></div>`;
  $('[data-out]', app).addEventListener('click', logout);
}
async function logout() { await api('logout', {}).catch(() => {}); login('Logged out.'); }

const FIELDS = [
  ['buyAmount', 'Buy size', 'SOL per trade'], ['slippage', 'Slippage', '% assumed on entry and exit'], ['takeProfit', 'Take profit', 'multiple of entry, 3 = 3x'],
  ['stopLoss', 'Stop loss', '% drop from entry'], ['maxHoldMinutes', 'Time limit', 'minutes before selling at market'], ['maxOpenPositions', 'Max open positions', ''],
  ['minLiquidity', 'Minimum liquidity', 'SOL in the pool'], ['minHolders', 'Minimum holders', '0 turns it off'], ['maxTopHolderPct', 'Biggest wallet', 'max % outside the pool, 0 turns it off'],
  ['bankroll', 'Paper bankroll', 'SOL the account starts with'], ['feePct', 'Swap fee', '% per side'], ['networkFeeSol', 'Network fee', 'SOL per transaction'],
];

function render() {
  const { config: c, stats: s, goLive: g, open, closed, logs } = S;
  app.innerHTML = `
  <div class="gb-bar wt-panel">
    <div class="gb-arm"><button type="button" class="gb-switch ${c.armed ? 'on' : ''}" aria-pressed="${c.armed}" data-arm><span></span>${c.armed ? 'Armed' : 'Disarmed'}</button>
      <p>${c.armed ? 'New tokens that pass the checks are bought on paper.' : 'Scanning is paused. Nothing will be bought.'}</p></div>
    <div class="gb-mode"><span class="gb-badge">Paper trading</span><button class="linkish" type="button" data-out>Log out</button></div>
  </div>
  <div class="gb-stats">
    ${[['Paper account', plain(s.equitySol), `${plain(s.availableSol)} free`], ['Profit or loss', `<span class="${tone(s.realizedSol)}">${sol(s.realizedSol)}</span>`, `${pct(c.bankroll ? (s.realizedSol / c.bankroll) * 100 : 0)} of the bankroll`],
       ['Win rate', `${(s.winRate * 100).toFixed(0)}%`, `${s.wins} won, ${s.losses} lost`], ['Average trade', `<span class="${tone(s.avgPct)}">${pct(s.avgPct)}</span>`, `${s.trades} closed, ${s.open} open`],
       ['Worst drop', `${(s.maxDrawdown * 100).toFixed(1)}%`, 'from the account\'s peak']].map(([k, v, sub]) => `<div class="wt-panel"><span>${k}</span><b class="wt-num">${v}</b><small>${sub}</small></div>`).join('')}
  </div>
  <div class="gb-grid">
    <div class="wt-panel"><h2 class="wt-h">Open positions</h2>${open.length ? `<div class="wt-table-wrap"><table class="wt-table"><thead><tr><th>Token</th><th class="n">Entry</th><th class="n">Now</th><th class="n">Change</th><th class="n">Held</th></tr></thead><tbody>${open.map((p) => { const ch = ((p.last_price - p.entry_price) / p.entry_price) * 100; return `<tr><th scope="row"><a href="https://dexscreener.com/solana/${esc(p.mint)}" target="_blank" rel="noopener">${esc(p.symbol || p.mint.slice(0, 6))}</a></th><td class="n">${usd(p.entry_price)}</td><td class="n">${usd(p.last_price)}</td><td class="n ${tone(ch)}">${pct(ch)}</td><td class="n">${ago(p.opened_at)}</td></tr>`; }).join('')}</tbody></table></div><p class="wt-muted gb-note">Each sells at ${c.takeProfit}x the entry price, ${c.stopLoss}% below it, or after ${c.maxHoldMinutes} minutes.</p>` : '<p class="wt-empty">No open positions.</p>'}</div>
    <div class="wt-panel"><h2 class="wt-h">Ready for real money?</h2><p class="wt-muted">Wave's bar before even talking about live trading. Passing it doesn't make live trading safe: real fills on new tokens are usually worse than paper ones.</p>
      <ul class="gb-checks">${g.checks.map((x) => `<li class="${x.ok ? 'ok' : ''}"><span aria-hidden="true">${x.ok ? '✓' : '○'}</span>${esc(x.label)}<b class="wt-num">${esc(x.value)}</b></li>`).join('')}</ul>
      <p class="gb-verdict ${g.ready ? 'ok' : ''}">${g.ready ? 'Paper results clear the bar. Talk it through as a team, and get legal and tax advice, before building live trading.' : 'Keep paper trading.'}</p></div>
  </div>
  <div class="gb-grid">
    <div class="wt-panel"><h2 class="wt-h">Live feed</h2><ol class="gb-log">${logs.map((l) => `<li class="t-${esc(l.type.toLowerCase())}"><time>${new Date(l.at).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit' })}</time><span class="gb-type">${esc(l.type)}</span><span>${esc(l.msg)}</span></li>`).join('') || '<li class="wt-empty">Nothing yet. Arm the bot and start the scanner.</li>'}</ol></div>
    <div class="wt-panel"><h2 class="wt-h">Closed trades</h2>${closed.length ? `<div class="wt-table-wrap gb-closed"><table class="wt-table"><thead><tr><th>Token</th><th>Why</th><th class="n">Result</th><th class="n">When</th></tr></thead><tbody>${closed.slice(0, 60).map((p) => `<tr><th scope="row">${esc(p.symbol || p.mint.slice(0, 6))}</th><td>${esc(p.exit_reason)}</td><td class="n ${tone(p.pnl_sol)}">${sol(p.pnl_sol)}<small class="gb-sub">${pct(p.pnl_pct)}</small></td><td class="n">${ago(p.closed_at)} ago</td></tr>`).join('')}</tbody></table></div>` : '<p class="wt-empty">No closed trades yet.</p>'}</div>
  </div>
  <div class="gb-grid">
    <form class="wt-panel gb-settings" novalidate><h2 class="wt-h">Settings</h2>
      <div class="gb-fields">${FIELDS.map(([k, label, help]) => `<div class="cfield"><label for="gb-${k}">${label}${help ? ` <small>${help}</small>` : ''}</label><input id="gb-${k}" name="${k}" inputmode="decimal" value="${esc(c[k])}"></div>`).join('')}</div>
      <label class="gb-check"><input type="checkbox" name="mintCheck" ${c.mintCheck ? 'checked' : ''}> Skip tokens whose mint authority isn't renounced</label>
      <label class="gb-check"><input type="checkbox" name="rugCheck" ${c.rugCheck ? 'checked' : ''}> Skip tokens with a freeze authority</label>
      <div class="btn-row"><button class="btn btn-primary" type="submit">Save settings</button></div><p class="gb-msg" role="status"></p></form>
    <div class="gb-side">
      <form class="wt-panel gb-manual" novalidate><h2 class="wt-h">Check a token</h2><p class="wt-muted">Paste a Solana token address to run the checks now${c.armed ? ' and paper buy it if it passes' : ''}.</p>
        <div class="cfield"><label for="gb-mint" class="vh">Token address</label><input id="gb-mint" autocomplete="off" spellcheck="false" placeholder="Token mint address"></div>
        <button class="btn" type="submit">Run checks</button><p class="gb-msg" role="status"></p></form>
      <form class="wt-panel gb-reset" novalidate><h2 class="wt-h">Start over</h2><p class="wt-muted">Deletes every paper trade and the feed. Type RESET to confirm.</p>
        <div class="cfield"><label for="gb-reset" class="vh">Type RESET</label><input id="gb-reset" autocomplete="off"></div>
        <button class="btn" type="submit">Reset paper account</button><p class="gb-msg" role="status"></p></form>
      <form class="wt-panel gb-pass" novalidate><h2 class="wt-h">Change admin password</h2><p class="wt-muted">Opens both God Bot and the Trading Lab. It's stored privately as a hash in your database, never in the code. Use 14 or more characters (four random words works well). Every other signed-in device gets signed out.</p>
        <div class="cfield"><label for="pw-cur">Current password</label><input id="pw-cur" type="password" autocomplete="current-password" maxlength="200"></div>
        <div class="cfield"><label for="pw-new">New password</label><input id="pw-new" type="password" autocomplete="new-password" minlength="14" maxlength="200"></div>
        <button class="btn" type="submit">Change password</button><p class="gb-msg" role="status"></p></form>
    </div>
  </div>`;
  $('[data-arm]', app).addEventListener('click', async (e) => { e.currentTarget.disabled = true; try { await api('arm', { armed: !S.config.armed }); await refresh(); } catch (err) { alertMsg(err); } });
  $('[data-out]', app).addEventListener('click', logout);
  const sf = $('.gb-settings', app);
  sf.addEventListener('submit', async (e) => {
    e.preventDefault(); const m = $('.gb-msg', sf); const fd = new FormData(sf);
    const cfg = Object.fromEntries(FIELDS.map(([k]) => [k, fd.get(k)])); cfg.mintCheck = fd.get('mintCheck') === 'on'; cfg.rugCheck = fd.get('rugCheck') === 'on';
    try { await api('config', { config: cfg }); await refresh(); say('.gb-settings', 'Saved.'); }
    catch (err) { say('.gb-settings', err.data && err.data.errors ? err.data.errors.map(([k, v]) => `${(FIELDS.find((f) => f[0] === k) || [k, k])[1]}: ${v}`).join(' ') : err.message); }
  });
  const mf = $('.gb-manual', app);
  mf.addEventListener('submit', async (e) => {
    e.preventDefault(); say('.gb-manual', 'Checking…');
    try { const r = await api('check', { mint: $('#gb-mint').value.trim() }); await refresh(); say('.gb-manual', r.pass ? (r.opened ? 'Passed. Paper position opened.' : 'Passed all checks.') : r.reasons ? 'Failed: ' + r.reasons.join('; ') : r.skipped ? 'Skipped (' + r.skipped + ').' : 'Done.'); }
    catch (err) { say('.gb-manual', err.message); }
  });
  const rf = $('.gb-reset', app);
  rf.addEventListener('submit', async (e) => {
    e.preventDefault();
    try { await api('reset', { confirm: $('#gb-reset').value.trim() }); await refresh(); say('.gb-reset', 'Paper account reset.'); } catch (err) { say('.gb-reset', err.message); }
  });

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
function alertMsg(err) { if (err.status === 401) return login('Your session ended. Please log in again.'); const b = document.createElement('p'); b.className = 'gb-msg'; b.textContent = err.message; app.prepend(b); }

async function refresh() {
  try { S = await api('state'); const focus = document.activeElement && document.activeElement.id; render(); if (flash) { const el = $(flash.sel + ' .gb-msg', app); if (el) el.textContent = flash.text; } if (focus && document.getElementById(focus)) document.getElementById(focus).focus(); }
  catch (err) { if (err.status === 401) login(); else if (err.status === 503 && err.data.missing) setup(err.data.missing); else alertMsg(err); }
}
async function start() {
  try { const w = await api('whoami'); if (w.missing && w.missing.length) return setup(w.missing); }
  catch (err) { return login(err.status === 401 ? '' : err.message); }
  await refresh();
  timers.push(setInterval(() => { const a = document.activeElement; const typing = a && app.contains(a) && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName); if (!document.hidden && !typing) refresh(); }, 15000));
  timers.push(setInterval(() => { if (!document.hidden && S && S.open.length) api('tick', {}).catch(() => {}); }, 30000));
}
start();
