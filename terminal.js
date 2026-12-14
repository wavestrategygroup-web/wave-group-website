// Wave Terminal: public markets dashboard. Data comes from /api/market.
// Watchlist and practice portfolio are saved in this browser only.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const STORE = 'wave-terminal.v1';
const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

let U = { crypto: [], stocks: [], stocksOn: false, newsOn: false };
let Q = { crypto: null, stocks: null, stocksNote: '' };
let state = load();
let view = { sym: state.lastSym || 'BTC', range: '1M', filter: 'All', search: '', sort: ['mcap', -1] };

function load() { try { return { watch: ['BTC', 'ETH', 'SOL'], positions: [], ...JSON.parse(localStorage.getItem(STORE) || '{}') }; } catch (e) { return { watch: ['BTC', 'ETH', 'SOL'], positions: [] }; } }
function save() { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {} }

// ---------- formatting ----------
function price(v) {
  if (v == null || !isFinite(v)) return 'n/a';
  const d = v >= 1000 ? 0 : v >= 1 ? 2 : v >= 0.01 ? 4 : 6;
  return '$' + v.toLocaleString('en-US', { minimumFractionDigits: d === 0 ? 0 : 2, maximumFractionDigits: d });
}
const money = (v) => (v < 0 ? '−' : '') + '$' + Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pct = (v) => (v == null || !isFinite(v) ? 'n/a' : (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(2) + '%');
const big = (v) => (v == null ? 'n/a' : v >= 1e12 ? '$' + (v / 1e12).toFixed(2) + 'T' : v >= 1e9 ? '$' + (v / 1e9).toFixed(1) + 'B' : v >= 1e6 ? '$' + (v / 1e6).toFixed(1) + 'M' : '$' + Math.round(v).toLocaleString('en-US'));
const tone = (v) => (v > 0 ? 'up' : v < 0 ? 'down' : '');

// ---------- data ----------
function rows() {
  const c = (Q.crypto || U.crypto.map((x) => ({ ...x, price: null }))).map((x) => ({ ...x, kind: 'crypto', sector: 'Crypto', price: x.price, chg: x.chg }));
  const s = (Q.stocks || (U.stocksOn ? U.stocks.map((x) => ({ ...x, close: null })) : [])).map((x) => ({ ...x, kind: 'stock', price: x.close, mcap: null }));
  return [...c, ...s];
}
const find = (sym) => rows().find((r) => r.sym === sym);

async function getJSON(url) { const r = await fetch(url); if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || 'Request failed'); return r.json(); }

async function refreshQuotes() {
  try { Q = await getJSON('/api/market?op=quotes'); $('#wt-status').textContent = statusLine(); }
  catch (e) { $('#wt-status').textContent = 'Prices are unavailable right now. Trying again in a minute.'; }
  renderTiles(); renderTable(); renderWatch(); renderPortfolio(); renderHead();
}
function statusLine() {
  const t = new Date(Q.asOf || Date.now()).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  return `Crypto updated ${t}. ${Q.stocksNote || ''}`.trim();
}

// ---------- tiles ----------
function spark(values, w = 120, h = 34) {
  const v = (values || []).filter((x) => isFinite(x));
  if (v.length < 2) return '';
  const lo = Math.min(...v), hi = Math.max(...v), span = hi - lo || 1;
  const pts = v.map((x, i) => `${((i / (v.length - 1)) * w).toFixed(1)},${(h - 2 - ((x - lo) / span) * (h - 4)).toFixed(1)}`).join(' ');
  return `<svg class="wt-spark ${v[v.length - 1] >= v[0] ? 'up' : 'down'}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts}"/></svg>`;
}
function renderTiles() {
  const pick = ['BTC', 'ETH', 'SOL', ...(U.stocksOn ? ['SPY', 'QQQ'] : ['XRP', 'DOGE'])];
  $('#wt-tiles').innerHTML = pick.map((sym) => {
    const r = find(sym) || { sym, name: '' };
    return `<button type="button" class="wt-tile${view.sym === sym ? ' on' : ''}" data-sym="${sym}"><span class="wt-tsym">${esc(sym)}</span><span class="wt-tname">${esc(r.name || '')}</span><b class="wt-num">${price(r.price)}</b><span class="wt-chg ${tone(r.chg)}">${pct(r.chg)}</span>${r.spark ? spark(r.spark) : '<span class="wt-nospark">Daily close</span>'}</button>`;
  }).join('');
  $$('#wt-tiles .wt-tile').forEach((b) => b.addEventListener('click', () => select(b.dataset.sym)));
}

// ---------- chart ----------
let chartData = null, chartReq = 0;
async function loadChart() {
  const r = find(view.sym);
  const range = r && r.kind === 'stock' && view.range === '1D' ? '1W' : view.range;
  if (range !== view.range) view.range = range;
  renderRanges();
  const id = ++chartReq, box = $('#wt-chart');
  box.classList.add('loading');
  try {
    const d = await getJSON(`/api/market?op=chart&sym=${encodeURIComponent(view.sym)}&range=${range}`);
    if (id !== chartReq) return;
    chartData = d; drawChart();
  } catch (e) {
    if (id !== chartReq) return;
    chartData = null; box.innerHTML = `<p class="wt-empty">The chart couldn't load. ${esc(e.message)}</p>`;
  }
  box.classList.remove('loading');
}
function drawChart() {
  const box = $('#wt-chart'), pts = (chartData && chartData.points) || [];
  if (pts.length < 2) { box.innerHTML = `<p class="wt-empty">${esc((chartData && chartData.note) || 'No chart data for this range.')}</p>`; $('#wt-range-stats').innerHTML = ''; return; }
  const W = Math.max(280, Math.round(box.clientWidth || 800)), H = Math.max(200, Math.round(box.clientHeight || 300)), P = { l: 8, r: 70, t: 12, b: 26 };
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const x0 = xs[0], x1 = xs[xs.length - 1], lo = Math.min(...ys), hi = Math.max(...ys), pad = (hi - lo) * 0.08 || hi * 0.01 || 1;
  const yLo = lo - pad, yHi = hi + pad;
  const X = (t) => P.l + ((t - x0) / (x1 - x0 || 1)) * (W - P.l - P.r);
  const Y = (v) => P.t + (1 - (v - yLo) / (yHi - yLo)) * (H - P.t - P.b);
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join('');
  const up = ys[ys.length - 1] >= ys[0];
  const grid = [0, 0.25, 0.5, 0.75, 1].map((f) => { const v = yLo + f * (yHi - yLo); return `<line x1="${P.l}" x2="${W - P.r}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${W - P.r + 6}" y="${Y(v) + 4}">${price(v)}</text>`; }).join('');
  const span = x1 - x0, fmt = span > 40 * 86400000 ? { month: 'short', day: 'numeric' } : span > 2 * 86400000 ? { month: 'short', day: 'numeric' } : { hour: 'numeric', minute: '2-digit' };
  const ticks = (W < 500 ? [0, 0.5, 1] : [0, 0.25, 0.5, 0.75, 1]).map((f) => { const t = x0 + f * span; return `<text x="${X(t)}" y="${H - 6}" text-anchor="${f === 0 ? 'start' : f === 1 ? 'end' : 'middle'}">${new Date(t).toLocaleString('en-US', fmt)}</text>`; }).join('');
  box.innerHTML = `<svg class="wt-svg ${up ? 'up' : 'down'}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(view.sym)} price chart">
    <g class="wt-gridlines">${grid}</g><g class="wt-axis">${ticks}</g>
    <path class="wt-area" d="${line}L${X(x1).toFixed(1)},${H - P.b}L${X(x0).toFixed(1)},${H - P.b}Z"/>
    <path class="wt-line" d="${line}"/>
    <g class="wt-cross" hidden><line class="v" y1="${P.t}" y2="${H - P.b}"/><circle r="4"/></g></svg>
    <div class="wt-tip" hidden></div>`;
  const svg = $('svg', box), cross = $('.wt-cross', box), tip = $('.wt-tip', box);
  const move = (clientX) => {
    const rect = svg.getBoundingClientRect(), x = ((clientX - rect.left) / rect.width) * W;
    let best = 0, bd = Infinity;
    pts.forEach((p, i) => { const d = Math.abs(X(p[0]) - x); if (d < bd) { bd = d; best = i; } });
    const p = pts[best];
    cross.hidden = false; $('line', cross).setAttribute('x1', X(p[0])); $('line', cross).setAttribute('x2', X(p[0]));
    $('circle', cross).setAttribute('cx', X(p[0])); $('circle', cross).setAttribute('cy', Y(p[1]));
    tip.hidden = false; tip.innerHTML = `<b>${price(p[1])}</b><span>${new Date(p[0]).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: span <= 2 * 86400000 ? 'numeric' : undefined, minute: span <= 2 * 86400000 ? '2-digit' : undefined, year: span > 200 * 86400000 ? 'numeric' : undefined })}</span>`;
    const left = (X(p[0]) / W) * rect.width; tip.style.left = Math.min(Math.max(left, 60), rect.width - 60) + 'px';
  };
  svg.addEventListener('pointermove', (e) => move(e.clientX));
  svg.addEventListener('pointerleave', () => { cross.hidden = true; tip.hidden = true; });
  const first = ys[0], last = ys[ys.length - 1], chg = ((last - first) / first) * 100;
  $('#wt-range-stats').innerHTML = `<span>Change <b class="${tone(chg)}">${pct(chg)}</b></span><span>High <b>${price(hi)}</b></span><span>Low <b>${price(lo)}</b></span>${chartData.eod ? '<span class="wt-eod">Daily closes</span>' : ''}`;
  $('#wt-chart-sr').textContent = `${view.sym} over ${view.range}: from ${price(first)} to ${price(last)}, ${pct(chg)}. High ${price(hi)}, low ${price(lo)}.`;
}
function renderRanges() {
  const r = find(view.sym), stock = r && r.kind === 'stock';
  $$('#wt-ranges button').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.range === view.range)); b.disabled = stock && b.dataset.range === '1D'; });
}
function renderHead() {
  const r = find(view.sym) || { sym: view.sym, name: '' };
  const starred = state.watch.includes(view.sym);
  $('#wt-head').innerHTML = `<div><h2>${esc(r.name || r.sym)} <span class="wt-sym">${esc(r.sym)}</span></h2><p class="wt-big wt-num">${price(r.price)} <span class="wt-chg ${tone(r.chg)}">${pct(r.chg)}${r.kind === 'stock' ? ' on the day' : ' in 24h'}</span></p></div>
    <button type="button" class="wt-star${starred ? ' on' : ''}" data-sym="${esc(r.sym)}" aria-pressed="${starred}">${starred ? 'On watchlist' : 'Add to watchlist'}</button>`;
  $('#wt-head .wt-star').addEventListener('click', () => toggleWatch(r.sym));
  const extra = r.kind === 'crypto' ? [['Market cap', big(r.mcap)], ['24h volume', big(r.vol)], ['24h high', price(r.high)], ['24h low', price(r.low)]] : r.kind === 'stock' ? [['Open', price(r.open)], ['High', price(r.high)], ['Low', price(r.low)], ['As of', r.date || 'n/a']] : [];
  $('#wt-facts').innerHTML = extra.map(([k, v]) => `<div><span>${k}</span><b class="wt-num">${esc(v)}</b></div>`).join('');
}
function select(sym) {
  view.sym = sym; state.lastSym = sym; save();
  renderTiles(); renderHead(); renderTable(); loadChart();
  if (window.innerWidth < 900) $('#wt-main').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

// ---------- markets table ----------
function renderTable() {
  const all = rows();
  const groups = ['All', 'Crypto', ...new Set(all.filter((r) => r.kind === 'stock').map((r) => r.sector))];
  $('#wt-filters').innerHTML = groups.map((g) => `<button type="button" aria-pressed="${g === view.filter}" data-g="${esc(g)}">${esc(g)}</button>`).join('');
  $$('#wt-filters button').forEach((b) => b.addEventListener('click', () => { view.filter = b.dataset.g; renderTable(); }));
  const q = view.search.trim().toLowerCase();
  let list = all.filter((r) => (view.filter === 'All' || r.sector === view.filter) && (!q || r.sym.toLowerCase().includes(q) || (r.name || '').toLowerCase().includes(q)));
  const [k, dir] = view.sort;
  list = list.sort((a, b) => {
    const av = k === 'sym' ? a.sym : a[k], bv = k === 'sym' ? b.sym : b[k];
    if (av == null && bv == null) return 0; if (av == null) return 1; if (bv == null) return -1;
    return (typeof av === 'string' ? av.localeCompare(bv) : av - bv) * dir;
  });
  const th = (key, label, cls = '') => `<th scope="col" class="${cls}" aria-sort="${view.sort[0] === key ? (view.sort[1] > 0 ? 'ascending' : 'descending') : 'none'}"><button type="button" data-sort="${key}">${label}</button></th>`;
  $('#wt-table').innerHTML = `<thead><tr>${th('sym', 'Market')}${th('price', 'Price', 'n')}${th('chg', 'Change', 'n')}<th scope="col" class="hide-s">Last 7 days</th>${th('mcap', 'Market cap', 'n hide-s')}<th scope="col"><span class="vh">Watchlist</span></th></tr></thead>
  <tbody>${list.map((r) => `<tr class="${r.sym === view.sym ? 'on' : ''}"><th scope="row"><button type="button" class="wt-pick" data-sym="${esc(r.sym)}"><b>${esc(r.sym)}</b><span>${esc(r.name || '')}</span></button></th>
    <td class="n wt-num">${price(r.price)}</td><td class="n wt-num ${tone(r.chg)}">${pct(r.chg)}</td><td class="hide-s">${r.spark ? spark(r.spark, 100, 26) : `<span class="wt-muted">${r.kind === 'stock' ? 'Daily close' : ''}</span>`}</td>
    <td class="n wt-num hide-s">${r.mcap ? big(r.mcap) : '<span class="wt-muted">n/a</span>'}</td>
    <td><button type="button" class="wt-starbtn${state.watch.includes(r.sym) ? ' on' : ''}" data-sym="${esc(r.sym)}" aria-pressed="${state.watch.includes(r.sym)}" aria-label="${state.watch.includes(r.sym) ? 'Remove ' + esc(r.sym) + ' from' : 'Add ' + esc(r.sym) + ' to'} watchlist">★</button></td></tr>`).join('') || `<tr><td colspan="6" class="wt-empty">No markets match "${esc(view.search)}".</td></tr>`}</tbody>`;
  $$('#wt-table .wt-pick').forEach((b) => b.addEventListener('click', () => select(b.dataset.sym)));
  $$('#wt-table .wt-starbtn').forEach((b) => b.addEventListener('click', () => toggleWatch(b.dataset.sym)));
  $$('#wt-table [data-sort]').forEach((b) => b.addEventListener('click', () => { const key = b.dataset.sort; view.sort = [key, view.sort[0] === key ? -view.sort[1] : key === 'sym' ? 1 : -1]; renderTable(); }));
}

// ---------- watchlist ----------
function toggleWatch(sym) {
  state.watch = state.watch.includes(sym) ? state.watch.filter((s) => s !== sym) : [...state.watch, sym];
  save(); renderWatch(); renderTable(); renderHead();
}
function renderWatch() {
  const list = state.watch.map(find).filter(Boolean);
  $('#wt-watch').innerHTML = list.length ? list.map((r) => `<li><button type="button" data-sym="${esc(r.sym)}" class="${r.sym === view.sym ? 'on' : ''}"><span><b>${esc(r.sym)}</b><small>${esc(r.name || '')}</small></span><span class="n"><b class="wt-num">${price(r.price)}</b><small class="${tone(r.chg)}">${pct(r.chg)}</small></span></button></li>`).join('') : '<li class="wt-empty">Star a market to keep it here.</li>';
  $$('#wt-watch button').forEach((b) => b.addEventListener('click', () => select(b.dataset.sym)));
}

// ---------- practice portfolio ----------
function renderPortfolio() {
  const sel = $('#wt-p-sym');
  if (sel && !sel.options.length) sel.innerHTML = rows().filter((r) => r.kind === 'crypto' || U.stocksOn).map((r) => `<option value="${esc(r.sym)}">${esc(r.sym)} (${esc(r.name || '')})</option>`).join('');
  let cost = 0, value = 0;
  const lines = state.positions.map((p, i) => {
    const r = find(p.sym), now = r && r.price != null ? r.price : null;
    const c = p.qty * p.buy, v = now == null ? null : p.qty * now;
    cost += c; if (v != null) value += v; else value += c;
    const pl = v == null ? null : v - c;
    return `<tr><th scope="row">${esc(p.sym)}</th><td class="n wt-num">${p.qty.toLocaleString('en-US', { maximumFractionDigits: 8 })}</td><td class="n wt-num hide-s">${price(p.buy)}</td><td class="n wt-num">${v == null ? 'n/a' : money(v)}</td><td class="n wt-num ${tone(pl)}">${pl == null ? 'n/a' : money(pl) + ' (' + pct((pl / c) * 100) + ')'}</td><td><button type="button" class="linkish" data-del="${i}" aria-label="Remove ${esc(p.sym)}">Remove</button></td></tr>`;
  });
  const pl = value - cost;
  $('#wt-p-total').innerHTML = state.positions.length ? `<div><span>Value</span><b class="wt-num">${money(value)}</b></div><div><span>Cost</span><b class="wt-num">${money(cost)}</b></div><div><span>Profit or loss</span><b class="wt-num ${tone(pl)}">${money(pl)} (${pct(cost ? (pl / cost) * 100 : 0)})</b></div>` : '';
  $('#wt-p-body').innerHTML = lines.join('') || '<tr><td colspan="6" class="wt-empty">No practice positions yet. Add one above to track it with today\'s prices.</td></tr>';
  $$('#wt-p-body [data-del]').forEach((b) => b.addEventListener('click', () => { state.positions.splice(Number(b.dataset.del), 1); save(); renderPortfolio(); }));
}
function wirePortfolio() {
  const form = $('#wt-p-form'), sym = $('#wt-p-sym'), buy = $('#wt-p-buy');
  const fill = () => { const r = find(sym.value); if (r && r.price != null) buy.placeholder = String(+r.price.toPrecision(6)); };
  sym.addEventListener('change', fill); sym.addEventListener('focus', fill);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = $('#wt-p-msg'), qty = Number($('#wt-p-qty').value.replace(/,/g, '')), r = find(sym.value);
    const b = buy.value.trim() ? Number(buy.value.replace(/[$,]/g, '')) : r && r.price;
    if (!(qty > 0)) { msg.textContent = 'Enter a quantity above zero.'; return; }
    if (!(b > 0)) { msg.textContent = 'Enter the price you bought at.'; return; }
    state.positions.push({ sym: sym.value, qty, buy: b, at: Date.now() }); save();
    $('#wt-p-qty').value = ''; buy.value = ''; msg.textContent = `Added ${sym.value}.`; renderPortfolio();
  });
}

// ---------- news ----------
async function loadNews() {
  if (!U.newsOn) return;
  try {
    const d = await getJSON('/api/market?op=news');
    if (!d.articles.length) return;
    $('#wt-news-wrap').hidden = false;
    $('#wt-news').innerHTML = d.articles.map((a) => `<li><a href="${esc(a.url)}" target="_blank" rel="noopener nofollow">${esc(a.headline)}</a><span>${esc(a.source)}, ${new Date(a.at).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</span></li>`).join('');
  } catch (e) {}
}

// ---------- start ----------
async function start() {
  renderTiles(); renderHead();
  try { U = await getJSON('/api/market?op=universe'); } catch (e) {}
  $$('#wt-ranges button').forEach((b) => b.addEventListener('click', () => { if (b.disabled) return; view.range = b.dataset.range; loadChart(); }));
  $('#wt-search').addEventListener('input', (e) => { view.search = e.target.value; renderTable(); });
  wirePortfolio();
  renderTiles(); renderTable(); renderWatch(); renderPortfolio(); renderHead();
  await refreshQuotes();
  if (!find(view.sym)) view.sym = 'BTC';
  loadChart(); loadNews();
  setInterval(() => { if (!document.hidden) refreshQuotes(); }, 60000);
  let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => chartData && drawChart(), 150); });
}
start();
