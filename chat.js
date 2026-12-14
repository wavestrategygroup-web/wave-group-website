/* Ask Wave: the site assistant. Shows only when the server has an AI key switched on. */
(function () {
  if (window.__askWave) return; window.__askWave = 1;
  if (/^\/(academy|god-bot|trading-lab)/.test(location.pathname)) return; // keep the Lab's closed-notes exams fair
  var KEY = 'wave-chat.v1', ON = 'wave-chat-on', OPEN = 'wave-chat-open';
  var store = { get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} } };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SUGGEST = ['How does the free diagnostic work?', 'What does the $375 audit include?', 'Which calculator should I use?', 'Explain markup vs margin'];

  function enabled(cb) {
    var c = store.get(ON);
    if (c === '1') return cb(true);
    if (c === '0') return cb(false);
    fetch('/api/chat', { method: 'GET' }).then(function (r) { return r.ok ? r.json() : { enabled: false }; })
      .then(function (j) { store.set(ON, j.enabled ? '1' : '0'); cb(!!j.enabled); })
      .catch(function () { cb(false); });
  }

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  // Small, safe markdown: **bold**, [text](/site-path) links, "- " lists, paragraphs.
  function render(md) {
    var lines = esc(md).split(/\n/), out = [], list = false;
    lines.forEach(function (l) {
      l = l.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
        .replace(/\[([^\]]+)\]\(((?:\/(?!\/)|https:\/\/wavegrouphq\.com\/(?!\/))[a-z0-9\-\/#?=&.]*)\)/gi, function (m, t, u) { return '<a href="' + u.replace('https://wavegrouphq.com', '') + '">' + t + '</a>'; })
        .replace(/\[([^\]]+)\]\(mailto:([^)\s]+@[^)\s]+)\)/gi, '<a href="mailto:$2">$1</a>');
      var li = /^\s*(?:[-*]|\d+\.)\s+(.*)$/.exec(l);
      if (li) { if (!list) { out.push('<ul>'); list = true; } out.push('<li>' + li[1] + '</li>'); return; }
      if (list) { out.push('</ul>'); list = false; }
      if (l.trim()) out.push('<p>' + l + '</p>');
    });
    if (list) out.push('</ul>');
    return out.join('');
  }

  function load() { try { return JSON.parse(store.get(KEY) || '[]'); } catch (e) { return []; } }
  function save(m) { store.set(KEY, JSON.stringify(m.slice(-20))); }

  function build() {
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'askw-btn'; btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'askw');
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z"/></svg><span>Ask Wave</span>';
    var box = document.createElement('section');
    box.id = 'askw'; box.className = 'askw'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Ask Wave assistant');
    box.innerHTML =
      '<header class="askw-head"><div><b>Ask Wave</b><span>AI assistant. It can make mistakes.</span></div>' +
      '<div class="askw-tools"><button type="button" class="askw-new" title="New conversation">New</button><button type="button" class="askw-x" aria-label="Close">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div></header>' +
      '<div class="askw-log" role="log" aria-live="polite"></div>' +
      '<form class="askw-form"><label class="vh" for="askw-in">Your question</label><textarea id="askw-in" rows="1" maxlength="1000" placeholder="Ask about Wave, the diagnostic or a finance idea"></textarea>' +
      '<button type="submit" class="askw-send" aria-label="Send"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>' +
      '<p class="askw-fine">General information, not financial, tax or legal advice. Don\'t share private details. <a href="/privacy">Privacy</a></p>';
    document.body.appendChild(box); document.body.appendChild(btn);

    var log = box.querySelector('.askw-log'), form = box.querySelector('form'), input = box.querySelector('textarea'), send = box.querySelector('.askw-send');
    var msgs = load(), busy = false;

    function bubble(role, html) { var d = document.createElement('div'); d.className = 'askw-msg ' + role; d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; }
    function draw() {
      log.innerHTML = '';
      bubble('bot', '<p>Hi. I can answer questions about Wave\'s advisory work, the free diagnostic, the Analyst Lab and the calculators, or explain a business or finance idea in plain English.</p>');
      msgs.forEach(function (m) { bubble(m.role === 'user' ? 'user' : 'bot', m.role === 'user' ? '<p>' + esc(m.content) + '</p>' : render(m.content)); });
      if (!msgs.length) {
        var s = document.createElement('div'); s.className = 'askw-sugg';
        SUGGEST.forEach(function (q) { var b = document.createElement('button'); b.type = 'button'; b.textContent = q; b.addEventListener('click', function () { ask(q); }); s.appendChild(b); });
        log.appendChild(s);
      }
    }
    function context() { try { return typeof window.waveChatContext === 'function' ? String(window.waveChatContext() || '') : ''; } catch (e) { return ''; } }
    function ask(text) {
      text = String(text || '').trim();
      if (!text || busy) return;
      busy = true; send.disabled = true;
      msgs.push({ role: 'user', content: text }); save(msgs); draw();
      var wait = bubble('bot typing', '<p><span></span><span></span><span></span><span class="vh">Thinking</span></p>');
      fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: msgs, page: location.pathname, context: context() }) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (x) {
          wait.remove();
          if (x.ok && x.j.reply) { msgs.push({ role: 'assistant', content: x.j.reply }); save(msgs); bubble('bot', render(x.j.reply)); }
          else { msgs.pop(); save(msgs); bubble('bot err', '<p>' + esc(x.j.error || 'That didn\'t go through. Please try again.') + '</p>'); input.value = text; }
        })
        .catch(function () { wait.remove(); msgs.pop(); save(msgs); bubble('bot err', '<p>That didn\'t go through. Check your connection and try again.</p>'); input.value = text; })
        .then(function () { busy = false; send.disabled = false; input.focus(); });
    }
    function open(v) {
      box.hidden = !v; btn.setAttribute('aria-expanded', String(v)); btn.classList.toggle('on', v); store.set(OPEN, v ? '1' : '0');
      if (v) { draw(); if (!reduce) box.classList.add('in'); setTimeout(function () { input.focus(); }, 30); }
      else { box.classList.remove('in'); btn.focus(); }
    }
    btn.addEventListener('click', function () { open(box.hidden); });
    box.querySelector('.askw-x').addEventListener('click', function () { open(false); });
    box.querySelector('.askw-new').addEventListener('click', function () { msgs = []; save(msgs); draw(); input.focus(); });
    box.addEventListener('keydown', function (e) { if (e.key === 'Escape') open(false); });
    form.addEventListener('submit', function (e) { e.preventDefault(); var t = input.value; input.value = ''; autosize(); ask(t); });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event('submit')); } });
    function autosize() { input.style.height = 'auto'; input.style.height = Math.min(input.scrollHeight, 120) + 'px'; }
    input.addEventListener('input', autosize);
    if (store.get(OPEN) === '1' && window.innerWidth > 640) open(true);
  }

  function start() { enabled(function (on) { if (on) build(); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
