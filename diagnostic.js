// Free margin diagnostic: the page. Scoring lives in tools/diagnostic-engine.mjs.
import * as D from './tools/diagnostic-engine.mjs';

const app = document.getElementById('dg-app');
const STORE = 'wave-diagnostic.v3';
let answers = {};
let step = 0;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const money = (x) => '$' + Math.round(x).toLocaleString('en-US');
const compact = (x) => x >= 1e6 ? '$' + (x / 1e6).toFixed(x >= 1e7 ? 0 : 1).replace(/\.0$/, '') + 'M' : x >= 1e4 ? '$' + Math.round(x / 1000) + 'K' : money(x);
const cents = (x) => '$' + x.toFixed(2);
const answerText = (id) => D.answerText(answers, id);
const QS = () => D.questionsFor(answers.type);
const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

function readLast() { try { return JSON.parse(localStorage.getItem(STORE) || 'null'); } catch (e) { return null; } }
function saveLast(r) { try { localStorage.setItem(STORE, JSON.stringify({ a: D.encode(answers), s: r.score, d: new Date().toISOString().slice(0, 10) })); } catch (e) {} }
function forgetLast() { try { localStorage.removeItem(STORE); } catch (e) {} }
const fmtDate = (iso) => { const d = new Date(iso + 'T12:00:00'); return isNaN(d) ? '' : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); };

// ---------- Intro ----------
function showLastBanner() {
  const box = document.getElementById('dg-last'), last = readLast();
  if (!box) return;
  if (!last) { box.hidden = true; return; }
  box.hidden = false;
  box.innerHTML = `<p>Last time on this device you scored <b>${esc(last.s)}</b>${last.d ? ` on ${esc(fmtDate(last.d))}` : ''}.</p><a href="#r=${esc(last.a)}">See that result</a><button type="button" class="linkish" data-forget>Forget it</button>`;
  box.querySelector('[data-forget]').addEventListener('click', () => { forgetLast(); showLastBanner(); });
}

// ---------- Form ----------
function field(q) {
  const v = answers[q.id];
  const help = q.help ? `<p class="dg-help" id="${q.id}-help">${esc(q.help)}</p>` : '';
  const err = `<p class="dg-err" id="${q.id}-err" hidden></p>`;
  if (q.kind === 'choice') {
    const opts = q.opts.map((o) => `<label class="dg-opt${o.unsure ? ' unsure' : ''}${o.sub ? ' has-sub' : ''}"><input type="radio" name="${q.id}" value="${o.k}"${v === o.k ? ' checked' : ''}><span>${esc(o.t)}${o.sub ? `<small>${esc(o.sub)}</small>` : ''}</span></label>`).join('');
    return `<fieldset class="dg-q" id="q-${q.id}" aria-describedby="${q.help ? q.id + '-help ' : ''}${q.id}-err"><legend>${esc(q.q)}</legend>${help}<div class="dg-opts${q.id === 'type' ? ' types' : ''}">${opts}</div>${err}</fieldset>`;
  }
  const pre = q.kind === 'money' ? '<span aria-hidden="true">$</span>' : '';
  const shown = v == null ? '' : q.kind === 'money' ? Number(v).toLocaleString('en-US') : v;
  return `<div class="dg-q" id="q-${q.id}"><label class="dg-label" for="f-${q.id}">${esc(q.q)}</label>${help}<div class="dg-num${pre ? ' money' : ''}">${pre}<input id="f-${q.id}" name="${q.id}" type="text" inputmode="numeric" autocomplete="off" value="${esc(shown)}" aria-describedby="${q.help ? q.id + '-help ' : ''}${q.id}-err"${q.kind === 'count' ? ' class="short"' : ''}></div>${err}</div>`;
}

function renderForm(focusFirst) {
  const qs = QS().filter((q) => q.step === step);
  const last = step === D.STEPS.length - 1;
  const steps = D.STEPS.map((s, i) => `<li${i === step ? ' aria-current="step"' : ''} class="${i < step ? 'done' : ''}"><span>${i + 1}</span>${esc(s)}</li>`).join('');
  app.innerHTML = `<div class="wrap dg-wrap"><form class="dg-form" novalidate>
    <ol class="dg-steps" aria-label="Progress">${steps}</ol>
    <h2 class="dg-step-title" tabindex="-1">${esc(D.STEPS[step])} <small>Step ${step + 1} of ${D.STEPS.length}</small></h2>
    ${qs.map(field).join('')}
    <div class="dg-nav">${step > 0 ? '<button type="button" class="btn" data-back>Back</button>' : '<span></span>'}<button type="submit" class="btn btn-primary">${last ? 'See my results' : 'Next'}</button></div>
  </form></div>`;
  const form = app.querySelector('form');
  form.addEventListener('submit', (e) => { e.preventDefault(); next(form); });
  const back = form.querySelector('[data-back]');
  if (back) back.addEventListener('click', () => { collect(form); step--; renderForm(true); });
  form.querySelectorAll('input[inputmode=numeric]').forEach((i) => i.addEventListener('blur', () => {
    const n = parseNum(i.value); if (n != null && D.question(answers.type, i.name).kind === 'money') i.value = n.toLocaleString('en-US');
  }));
  form.querySelectorAll('input[type=radio]').forEach((i) => i.addEventListener('change', () => {
    clearErr(i.name);
    if (i.name === 'type') { collect(form); const keep = { type: answers.type, revenue: answers.revenue, people: answers.people, net: answers.net }; answers = keep; renderForm(false); const next = document.querySelector('#f-revenue'); if (next) next.focus(); }
  }));
  form.querySelectorAll('input[inputmode=numeric]').forEach((i) => i.addEventListener('input', () => clearErr(i.name)));
  if (focusFirst) { const h = form.querySelector('.dg-step-title'); h.focus({ preventScroll: true }); scrollToApp(); }
}

const parseNum = (s) => { const t = String(s).replace(/[$,\s]/g, ''); if (!/^\d+(\.\d+)?$/.test(t)) return null; return Number(t); };

function collect(form) {
  for (const q of QS().filter((x) => x.step === step)) {
    if (q.kind === 'choice') { const c = form.querySelector(`input[name="${q.id}"]:checked`); if (c) answers[q.id] = c.value; }
    else { const el = form.querySelector(`[name="${q.id}"]`); if (!el) continue; const raw = el.value; const n = parseNum(raw); if (n == null) delete answers[q.id]; else answers[q.id] = Math.round(n); }
  }
}
function clearErr(id) { const e = document.getElementById(id + '-err'); if (e) { e.hidden = true; e.textContent = ''; } const q = document.getElementById('q-' + id); if (q) q.classList.remove('bad'); const inp = document.getElementById('f-' + id); if (inp) inp.removeAttribute('aria-invalid'); }

function next(form) {
  collect(form);
  const ids = QS().filter((q) => q.step === step).map((q) => q.id);
  const errs = D.validate(answers).filter(([id]) => ids.includes(id));
  ids.forEach(clearErr);
  if (errs.length) {
    for (const [id, msg] of errs) {
      const e = document.getElementById(id + '-err'); e.textContent = msg; e.hidden = false;
      document.getElementById('q-' + id).classList.add('bad');
      const inp = document.getElementById('f-' + id); if (inp) inp.setAttribute('aria-invalid', 'true');
    }
    const first = document.getElementById('q-' + errs[0][0]);
    const target = first.querySelector('input'); if (target) target.focus();
    return;
  }
  if (step < D.STEPS.length - 1) { step++; renderForm(true); return; }
  history.replaceState(null, '', '#r=' + D.encode(answers));
  renderResults(true);
}

// ---------- Results ----------
function gauge(score) {
  const r = 70, len = Math.PI * r, off = len * (1 - score / 100);
  return `<svg class="dg-gauge" viewBox="0 0 180 104" role="img" aria-label="Wave Margin Score ${score} out of 100">
    <path d="M20 94 A70 70 0 0 1 160 94" class="track"/><path d="M20 94 A70 70 0 0 1 160 94" class="fill" style="stroke-dasharray:${len};stroke-dashoffset:${reduce ? off : len}" data-off="${off}"/>
    <text x="90" y="86" text-anchor="middle" class="num">${score}</text></svg>`;
}

const sawFor = (leakId) => QS().filter((q) => q.leak === leakId).map((q) => `${q.q} ${answerText(q.id)}.`).join(' ');

function renderResults(scroll) {
  const r = D.evaluate(answers);
  const prev = readLast();
  saveLast(r);
  const sorted = [...r.leaks].sort((a, b) => b.cents - a.cents);
  const b = r.benchmarks;
  const keep = Math.max(r.net, 0);
  const change = prev && prev.a !== D.encode(answers) && typeof prev.s === 'number' ? r.score - prev.s : null;
  const unsureNote = r.unsure.length ? `<p class="dg-note">You answered “not sure” to ${r.unsure.length} question${r.unsure.length === 1 ? '' : 's'}, so we used a typical shop for ${r.unsure.length === 1 ? 'that one' : 'those'}. The estimate is ${r.confidence === 'low' ? 'rough' : 'a little less certain'} as a result.</p>` : '';

  app.innerHTML = `<div class="wrap dg-wrap dg-results">
    <h2 class="vh" tabindex="-1" id="dg-res-title">Your results</h2>
    <div class="dg-top">
      <div class="dg-scorebox">${gauge(r.score)}<p class="dg-band">${esc(r.band)}</p><p class="dg-label-s">Wave Margin Score</p>${change != null && change !== 0 ? `<p class="dg-change">${change > 0 ? 'Up' : 'Down'} ${Math.abs(change)} from last time</p>` : ''}</div>
      <div class="dg-summary">
        <p class="dg-kicker">${esc(r.typeName)}, with ${compact(r.revenue)} in revenue and ${r.people} ${esc(r.people === 1 ? r.peopleLabel.replace(/s$/, '').replace(/^people doing/, 'person doing') : r.peopleLabel)}.</p>
        <p class="dg-headline">About <b>${compact(r.leakDollars)}</b> a year is leaking out of this business.</p>
        <div class="dg-stats">
          <div><b>${cents(r.total)}</b><span>leaking from every $100</span></div>
          <div><b>${compact(r.recover[0])} to ${compact(r.recover[1])}</b><span>realistic to win back in a year</span></div>
          <div><b>${r.net < 0 ? 'A loss' : cents(keep)}</b><span>${r.netGuessed ? 'kept from every $100 (typical ' + esc(r.short) + ')' : 'kept from every $100 today'}</span></div>
        </div>
        ${unsureNote}
      </div>
    </div>

    <div class="ledger dg-ledger" id="ledger"><div class="ledger-head"><h3>Where each $100 of your revenue goes</h3><p>Estimated from your answers. Click a row for detail.</p></div>
      <div class="ledger-body"><ul class="lrows" id="lrows"></ul><div class="lcap" id="lcap" aria-live="polite"></div></div></div>

    <h3 class="dg-h">Fix these first</h3>
    <ol class="dg-fixes">${r.top.map((t, i) => `<li class="dg-fix"><div class="dg-fix-head"><span class="dg-rank">${i + 1}</span><h4>${esc(t.name)}</h4><b>${compact(t.dollars)} <small>a year</small></b></div>
      <p class="dg-saw">${esc(sawFor(t.id))}</p><p><strong>First step:</strong> ${esc(t.fix.first)}</p>${t.fix.tool ? `<a class="more" href="${t.fix.tool[0]}">${esc(t.fix.tool[1])}</a>` : ''}</li>`).join('')}</ol>

    <h3 class="dg-h">How you compare</h3>
    <div class="dg-table-wrap"><table class="ctable dg-table"><thead><tr><th scope="col">Measure</th><th scope="col">You</th><th scope="col">Typical ${esc(r.short)}</th><th scope="col">Top performers</th></tr></thead><tbody>
      <tr><th scope="row">Net profit</th><td>${r.netGuessed ? 'Not given' : esc(answerText('net'))}</td><td>About ${b.avgNet}%</td><td>${b.topNet}% or more</td></tr>
      ${b.revPerHeadRange ? `<tr><th scope="row">Revenue per technician</th><td>${compact(b.revPerHead)}</td><td colspan="2">${compact(b.revPerHeadRange[0])} to ${compact(b.revPerHeadRange[1])}. You are ${b.revPerHeadPosition} that range.</td></tr>` : ''}
      ${answers.billable ? `<tr><th scope="row">Billed share of tech hours</th><td>${esc(answerText('billable'))}</td><td>About two thirds</td><td>Three quarters or more</td></tr>` : ''}
      ${answers.utilization ? `<tr><th scope="row">Billed share of paid hours</th><td>${esc(answerText('utilization'))}</td><td>About two thirds</td><td>Four fifths or more</td></tr>` : ''}
    </tbody></table></div>

    <div class="dg-next">
      <div><h3>Want help fixing this?</h3><p>This is an estimate from fifteen answers. A <b>Diagnostic Audit ($375)</b> goes through your real books, confirms which leaks are real, and gives you a written plan. Start with a free 20-minute call.</p></div>
      <div class="btn-row"><a class="btn btn-primary" href="/contact">Book a free call</a><a class="btn" href="/advisory">See how advisory works</a></div>
    </div>

    <div class="dg-actions">
      <button type="button" class="btn" data-print>Save as PDF</button>
      <button type="button" class="btn" data-copy>Copy link to these results</button>
      <button type="button" class="btn" data-edit>Change my answers</button>
      <button type="button" class="linkish" data-restart>Start over</button>
      <span class="dg-copied" role="status" aria-live="polite"></span>
    </div>

    <details class="dg-send" id="send"><summary>Send these results to Wave</summary>
      <form class="dg-send-form" novalidate>
        <p>We'll see your score, your answers and the estimates above, plus what you enter here. Nothing is sent until you press Send. We reply within two business days.</p>
        <div class="dg-send-grid">
          <div class="cfield"><label for="s-name">Your name</label><input id="s-name" name="name" autocomplete="name" required maxlength="100"></div>
          <div class="cfield"><label for="s-email">Email</label><input id="s-email" name="email" type="email" autocomplete="email" required maxlength="254"></div>
          <div class="cfield"><label for="s-biz">Business name <small>optional</small></label><input id="s-biz" name="business" autocomplete="organization" maxlength="120"></div>
          <div class="cfield"><label for="s-phone">Phone <small>optional</small></label><input id="s-phone" name="phone" type="tel" autocomplete="tel" maxlength="40"></div>
        </div>
        <div class="cfield"><label for="s-note">Anything you'd like us to know? <small>optional</small></label><textarea id="s-note" name="note" rows="3" maxlength="2000"></textarea></div>
        <div class="hp" aria-hidden="true"><label for="s-web">Website</label><input id="s-web" name="website" tabindex="-1" autocomplete="off"></div>
        <div class="btn-row"><button type="submit" class="btn btn-primary">Send to Wave</button></div>
        <p class="dg-send-msg" role="status" aria-live="polite"></p>
      </form>
    </details>

    <p class="dg-fine">This is an estimate built from your answers and published industry benchmarks, not an audit of your books or financial advice. <a href="#method">How the estimate works</a>.</p>
  </div>`;

  window.waveChatContext = () => `The visitor ran the Wave free margin diagnostic. Business type: ${r.typeName}. Revenue: ${money(r.revenue)}. Wave Margin Score: ${r.score} (${r.band}). Estimated leak: ${money(r.leakDollars)} a year, ${cents(r.total)} of every $100. Realistic first-year recovery: ${money(r.recover[0])} to ${money(r.recover[1])}. Top leaks: ${r.top.map((t) => `${t.name} (${money(t.dollars)} a year; first step: ${t.fix.first})`).join('; ')}. Confidence: ${r.confidence}.`;
  buildLedger(r, sorted, keep);
  const g = app.querySelector('.dg-gauge .fill');
  if (g && !reduce) requestAnimationFrame(() => requestAnimationFrame(() => { g.style.strokeDashoffset = g.dataset.off; }));
  app.querySelector('[data-print]').addEventListener('click', () => window.print());
  app.querySelector('[data-copy]').addEventListener('click', copyLink);
  app.querySelector('[data-edit]').addEventListener('click', () => { step = 0; history.replaceState(null, '', location.pathname + '#start'); renderForm(true); });
  app.querySelector('[data-restart]').addEventListener('click', () => { answers = {}; step = 0; history.replaceState(null, '', location.pathname + '#start'); renderForm(true); });
  app.querySelector('.dg-send-form').addEventListener('submit', (e) => { e.preventDefault(); send(e.target, r); });
  showLastBanner();
  if (scroll) { scrollToApp(); document.getElementById('dg-res-title').focus({ preventScroll: true }); }
}

function buildLedger(r, sorted, keep) {
  const rows = document.getElementById('lrows'), cap = document.getElementById('lcap');
  const full = r.possible || 1;
  const btns = [];
  const row = (cls, name, val, left, width, key) => {
    const li = document.createElement('li'), bt = document.createElement('button');
    bt.type = 'button'; bt.className = 'lrow ' + cls; bt.setAttribute('aria-pressed', 'false');
    bt.innerHTML = '<span class="n"></span><span class="t"><i></i></span><span class="v"></span>';
    bt.querySelector('.n').textContent = name; bt.querySelector('.v').textContent = val;
    const i = bt.querySelector('i'); i.style.left = left + '%'; i.style.width = Math.max(width, 0) + '%';
    bt.dataset.key = key; bt.addEventListener('click', () => select(key));
    li.appendChild(bt); rows.appendChild(li); btns.push(bt); return bt;
  };
  row('full', 'Possible margin', cents(r.possible), 0, 100, 'full');
  let cum = 0;
  sorted.forEach((l) => { cum += l.cents; row('', l.name, '−' + cents(l.cents).slice(1), ((full - cum) / full) * 100, (l.cents / full) * 100, l.id); });
  row('keep', 'What you keep', r.net < 0 ? 'Loss' : cents(keep), 0, (keep / full) * 100, 'keep');
  function select(key) {
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.key === key)));
    const l = r.leaks.find((x) => x.id === key);
    if (l) cap.innerHTML = `<h3>${esc(l.name)}</h3><div class="amt">${compact(l.dollars)}<small>a year</small></div><p>${esc(l.blurb)}</p><p class="dg-saw">${esc(sawFor(l.id))}</p>`;
    else if (key === 'keep') cap.innerHTML = `<h3 style="color:var(--accent)">What you keep</h3><div class="amt">${r.net < 0 ? 'A loss' : cents(keep)}<small>of every $100</small></div><p>${r.netGuessed ? 'You weren\'t sure of your profit, so this uses a typical ' + esc(r.short) + '.' : 'From the profit range you picked.'}</p>`;
    else cap.innerHTML = `<h3 style="color:var(--foam)">Possible margin</h3><div class="amt">${cents(r.possible)}<small>of every $100</small></div><p>What you keep now plus everything leaking. No shop gets all of it back, so the realistic target is part of it.</p>`;
  }
  select(sorted[0].id);
  const play = () => btns.forEach((x, k) => setTimeout(() => x.classList.add('go'), reduce ? 0 : 120 + k * 80));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { play(); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(document.getElementById('ledger'));
  } else play();
}

async function copyLink() {
  const url = location.origin + location.pathname + '#r=' + D.encode(answers);
  const out = app.querySelector('.dg-copied');
  try { await navigator.clipboard.writeText(url); out.textContent = 'Link copied. It holds your answers, not your name.'; }
  catch (e) { out.textContent = url; }
}

async function send(form, r) {
  const msg = form.querySelector('.dg-send-msg');
  const data = Object.fromEntries(new FormData(form).entries());
  if (!data.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) { msg.textContent = 'Please add your name and a valid email so we can reply.'; return; }
  const btn = form.querySelector('button[type=submit]'); btn.disabled = true; msg.textContent = 'Sending…';
  try {
    const res = await fetch('/api/diagnostic', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, answers }) });
    const j = await res.json().catch(() => ({}));
    if (res.ok) { msg.textContent = 'Sent. We\'ll be in touch within two business days.'; form.querySelectorAll('input,textarea').forEach((i) => (i.disabled = true)); return; }
    msg.innerHTML = esc(j.error || 'That didn\'t send.') + ` You can also email <a href="mailto:inquiries@wavegrouphq.com?subject=${encodeURIComponent('Diagnostic results: score ' + r.score)}&body=${encodeURIComponent('My results: ' + location.origin + location.pathname + '#r=' + D.encode(answers))}">inquiries@wavegrouphq.com</a>.`;
  } catch (e) {
    msg.textContent = 'That didn\'t send. Check your connection and try again.';
  }
  btn.disabled = false;
}

function scrollToApp() { app.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); }

// ---------- Start ----------
function route() {
  const h = location.hash.slice(1);
  if (h.startsWith('r=')) {
    const a = D.decode(h.slice(2));
    if (D.validate(a).length === 0) { answers = a; renderResults(false); return; }
  }
  if (h === 'start') { renderForm(false); return; }
  if (!app.querySelector('form') && !app.querySelector('.dg-results')) renderForm(false);
}
document.getElementById('dg-start').addEventListener('click', (e) => { e.preventDefault(); answers = {}; step = 0; history.replaceState(null, '', location.pathname + '#start'); renderForm(true); });
window.addEventListener('hashchange', () => { if (location.hash.startsWith('#r=')) route(); });
showLastBanner();
route();
