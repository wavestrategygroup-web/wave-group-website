// Wave Analyst Lab accounts: sign in, and keep progress synced between this browser and the account.
// Talks only to /api/academy/account. Progress still lives in this browser first; the account is a synced copy.
const API = '/api/academy/account';
const META = 'wave-analyst-lab.sync';
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
let H = null, me = { signedIn: false, loaded: false }, mode = 'signin', msg = '', note = '', conflict = null, confirmForget = false, timer = null, offline = false;

const meta = () => { try { return JSON.parse(localStorage.getItem(META) || '{}') || {}; } catch { return {}; } };
const setMeta = (m) => { try { localStorage.setItem(META, JSON.stringify(m)); } catch {} };
async function call(op, body) {
  const r = await fetch(`${API}?op=${op}`, body === undefined ? { credentials: 'same-origin' } : { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'wavelab-academy' }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(j.error || 'Something went wrong. Try again.'); e.status = r.status; e.data = j; throw e; }
  return j;
}
const rerender = () => { if (H && H.rerender) H.rerender(); };
const stamp = () => new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

// ---------- syncing ----------
async function push(force = false) {
  if (!me.signedIn) return;
  const m = meta();
  try {
    const r = await call('state', { data: H.get(), base: m.syncedAt || null, force });
    setMeta({ syncedAt: r.updatedAt, dirty: false, user: me.email });
    note = `Saved to your account at ${stamp()}.`; offline = false;
  } catch (e) {
    if (e.status === 409) return checkCloud();
    if (e.status === 401) { me = { signedIn: false, loaded: true }; note = ''; }
    else { offline = true; note = 'Couldn\'t reach your account. Your progress is safe in this browser and will sync later.'; }
  }
  updateCard();
}
function take(r) {
  H.set(r.data); // re-renders the app
  setMeta({ syncedAt: r.updatedAt, dirty: false, user: me.email });
  note = `Loaded your progress from your account at ${stamp()}.`;
}
async function checkCloud() {
  let r;
  try { r = await call('state'); } catch (e) { offline = true; note = 'Couldn\'t reach your account. Your progress is safe in this browser.'; return rerender(); }
  const m = meta(), localN = H.count(H.get()), otherUser = m.user && m.user !== me.email;
  if (!r.data) {
    if (otherUser && localN) { conflict = { cloud: null, cloudN: 0, localN }; return rerender(); }
    return push(true); // first sign-in: upload what this browser has
  }
  if (!otherUser && m.syncedAt === r.updatedAt) { if (m.dirty) await push(); return rerender(); }
  if (!localN || (!otherUser && !m.dirty)) { take(r); return; }
  conflict = { cloud: r, cloudN: H.count(r.data), localN };
  rerender();
}

// ---------- sign-in from an email link (confirm or reset) ----------
function readLinkTokens() {
  const h = location.hash || '';
  if (!/access_token=|error_description=/.test(h)) return null;
  const q = new URLSearchParams(h.replace(/^#/, ''));
  history.replaceState(null, '', location.pathname + location.search + '#/transcript');
  if (q.get('error_description')) { msg = q.get('error_description').replace(/\+/g, ' ') + '. Try again or ask for a new link.'; return null; }
  return { access_token: q.get('access_token'), refresh_token: q.get('refresh_token'), expires_in: q.get('expires_in'), type: q.get('type') };
}
async function boot() {
  const link = readLinkTokens(); // runs before the app reads the address
  try {
    if (link && link.access_token) {
      const r = await call('session', link);
      me = { signedIn: true, loaded: true, email: r.email };
      if (link.type === 'recovery') { mode = 'newpass'; msg = 'Choose a new password.'; }
      else msg = 'Your email is confirmed and you\'re signed in.';
    } else {
      const r = await call('me');
      me = { ...r, loaded: true };
    }
  } catch (e) { me = { signedIn: false, loaded: true }; if (link) msg = e.message; }
  if (me.signedIn) await checkCloud();
  rerender();
}

// ---------- the card on the transcript page ----------
function view() {
  if (!me.loaded) return '<p class="muted">Checking your account…</p>';
  const m = msg ? `<p class="acct-msg" role="status">${esc(msg)}</p>` : '<p class="acct-msg" role="status"></p>';
  if (conflict) {
    const lessons = (n) => `${n} lesson${n === 1 ? '' : 's'}`;
    return `<p><b>This browser and your account have different progress.</b> Your account has ${lessons(conflict.cloudN)}. This browser has ${lessons(conflict.localN)}. Which one should you keep? The other is replaced, so download a backup first if you might want both.</p>
      <p class="data-btns">${conflict.cloud ? '<button class="btn btn-primary" data-acct="use-cloud">Use my account\'s progress</button>' : ''} <button class="btn${conflict.cloud ? '' : ' btn-primary'}" data-acct="use-local">Keep this browser's progress</button></p>${m}`;
  }
  if (me.signedIn && mode === 'newpass') {
    return `<form class="acct-form" data-form="password" novalidate><div class="cfield"><label for="acct-newpw">New password <small>8 characters or more</small></label><input id="acct-newpw" name="password" type="password" autocomplete="new-password" minlength="8" maxlength="72" required></div>
      <p class="data-btns"><button class="btn btn-primary" type="submit">Save new password</button></p>${m}</form>`;
  }
  if (me.signedIn) {
    return `<p>Signed in as <b>${esc(me.email)}</b>. Your progress syncs to your account automatically, so you can pick up on any device.</p>
      <p class="muted acct-note" aria-live="polite">${esc(note || (offline ? '' : 'Up to date.'))}</p>
      <p class="data-btns"><button class="btn" data-acct="sync">Sync now</button> <button class="btn" data-acct="logout">Sign out</button> <button class="btn" data-acct="forget">Delete my synced progress</button></p>
      ${confirmForget ? '<p><b>Delete the copy in your account?</b> Your progress in this browser stays. To delete the whole account, email inquiries@wavegrouphq.com.</p><p class="data-btns"><button class="btn btn-primary" data-acct="forget-yes">Yes, delete it</button> <button class="btn" data-acct="forget-no">Cancel</button></p>' : ''}${m}`;
  }
  const tabs = [['signin', 'Sign in'], ['signup', 'Create account'], ['forgot', 'Forgot password']];
  const pw = mode === 'forgot' ? '' : `<div class="cfield"><label for="acct-pw">Password${mode === 'signup' ? ' <small>8 characters or more</small>' : ''}</label><input id="acct-pw" name="password" type="password" autocomplete="${mode === 'signup' ? 'new-password' : 'current-password'}" maxlength="72" required></div>`;
  const button = { signin: 'Sign in', signup: 'Create account', forgot: 'Email me a reset link' }[mode];
  return `<p>A free account keeps your progress, scores and certificates across devices. It only stores your email and your Lab progress. <a href="/privacy">Privacy</a></p>
    <div class="acct-tabs" role="group" aria-label="Account">${tabs.map(([k, l]) => `<button type="button" class="${k === mode ? 'on' : ''}" aria-pressed="${k === mode}" data-mode="${k}">${l}</button>`).join('')}</div>
    <form class="acct-form" data-form="${mode}" novalidate><div class="cfield"><label for="acct-email">Email</label><input id="acct-email" name="email" type="email" autocomplete="email" maxlength="254" required></div>${pw}
    <p class="data-btns"><button class="btn btn-primary" type="submit">${button}</button>${mode === 'signup' && msg.startsWith('Check your email') ? ' <button class="btn" type="button" data-acct="resend">Send the email again</button>' : ''}</p>${m}</form>`;
}
function updateCard() { const c = document.getElementById('acct'); if (c) { c.innerHTML = view(); wire(); } }

function wire() {
  const c = document.getElementById('acct'); if (!c) return;
  c.querySelectorAll('[data-mode]').forEach((b) => b.onclick = () => { mode = b.dataset.mode; msg = ''; updateCard(); const e = document.getElementById('acct-email'); if (e) e.focus(); });
  const f = c.querySelector('form');
  if (f) f.onsubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(f), email = String(fd.get('email') || '').trim(), password = fd.get('password'), btn = f.querySelector('[type=submit]');
    btn.disabled = true; msg = '';
    try {
      if (f.dataset.form === 'signin') { const r = await call('login', { email, password }); me = { signedIn: true, loaded: true, email: r.email }; msg = ''; await checkCloud(); return rerender(); }
      if (f.dataset.form === 'signup') {
        const r = await call('signup', { email, password });
        if (r.signedIn) { me = { signedIn: true, loaded: true, email: r.email }; await checkCloud(); return rerender(); }
        msg = 'Check your email for a confirmation link. It brings you back here signed in.'; me.pendingEmail = email;
      }
      if (f.dataset.form === 'forgot') { await call('forgot', { email }); msg = 'If there\'s an account for that email, a reset link is on its way.'; }
      if (f.dataset.form === 'password') { await call('password', { password }); mode = 'signin'; msg = 'Password saved.'; }
    } catch (err) { msg = err.message; }
    updateCard();
  };
  const act = async (b, fn) => { b.disabled = true; try { await fn(); } catch (err) { msg = err.message; } updateCard(); };
  c.querySelectorAll('[data-acct]').forEach((b) => b.onclick = () => act(b, async () => {
    const k = b.dataset.acct;
    if (k === 'resend') { await call('resend', { email: me.pendingEmail || (document.getElementById('acct-email') || {}).value || '' }); msg = 'Sent. Check your inbox and spam folder.'; }
    if (k === 'sync') { msg = ''; await checkCloud(); }
    if (k === 'logout') { await call('logout', {}); me = { signedIn: false, loaded: true }; note = ''; conflict = null; mode = 'signin'; msg = 'Signed out. Your progress is still in this browser.'; rerender(); }
    if (k === 'forget') confirmForget = true;
    if (k === 'forget-no') confirmForget = false;
    if (k === 'forget-yes') { await call('forget', {}); confirmForget = false; setMeta({ user: me.email }); msg = 'Deleted the copy in your account. It will be saved again the next time you make progress.'; }
    if (k === 'use-cloud') { const r = conflict.cloud; conflict = null; take(r); }
    if (k === 'use-local') { conflict = null; setMeta({ ...meta(), user: me.email }); await push(true); rerender(); }
  }));
}

export const Account = {
  hook(h) { H = h; boot(); },
  signedIn: () => me.signedIn,
  // Called after every local save: sync a few seconds later, so a burst of answers is one upload.
  changed() { if (!me.signedIn || conflict) return; const m = meta(); if (!m.dirty) setMeta({ ...m, dirty: true }); clearTimeout(timer); timer = setTimeout(() => push(), 3000); },
  view, wire,
};
