// Vercel serverless function: someone chose to send their diagnostic results to Wave.
// Nothing is sent here unless the visitor presses "Send to Wave" on /diagnostic.
//
// Environment variables (Vercel project settings):
//   RESEND_API_KEY       required. Emails every submission to TO_ADDRESS.
//   DISCORD_WEBHOOK_URL  optional. Posts a short alert to Discord when the score is below 60.
//
// The score is recalculated here from the answers, so a tampered request can't change it.
import * as D from '../tools/diagnostic-engine.mjs';

const FROM_ADDRESS = 'Wave Group Website <onboarding@resend.dev>'; // change once wavegrouphq.com is verified in Resend
const TO_ADDRESS = 'inquiries@wavegrouphq.com';
const SITE = 'https://wavegrouphq.com/diagnostic';

const oneLine = (v, max) => (typeof v === 'string' ? v.replace(/[\r\n]+/g, ' ').trim().slice(0, max) : '');
const money = (x) => '$' + Math.round(x).toLocaleString('en-US');

export default async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'Method not allowed' }); }
  const body = req.body || {};
  if (typeof body.website === 'string' && body.website.trim() !== '') return res.status(200).json({ success: true });

  const ip = String((req.headers['x-forwarded-for'] || '').split(',')[0] || req.socket?.remoteAddress || 'unknown').trim();
  const now = Date.now();
  globalThis.__diagHits = globalThis.__diagHits || new Map();
  const recent = (globalThis.__diagHits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= 5) return res.status(429).json({ error: 'Too many requests from this connection. Please try again in a few minutes.' });
  recent.push(now); globalThis.__diagHits.set(ip, recent);

  const name = oneLine(body.name, 100), email = oneLine(body.email, 254).replace(/\s+/g, '');
  const business = oneLine(body.business, 120), phone = oneLine(body.phone, 40);
  const note = typeof body.note === 'string' ? body.note.trim().slice(0, 2000) : '';
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Please add your name and a valid email.' });

  const answers = D.decode(D.encode(typeof body.answers === 'object' && body.answers ? body.answers : {}));
  if (D.validate(answers).length) return res.status(400).json({ error: 'Your answers look incomplete. Please run the diagnostic again.' });
  const r = D.evaluate(answers);
  const link = SITE + '#r=' + D.encode(answers);

  const lines = [
    `Wave Margin Score: ${r.score} (${r.band})`,
    `${r.tradeName}, ${money(r.revenue)} revenue, ${r.techs} technician(s)`,
    `Estimated leak: ${money(r.leakDollars)} a year (${r.total.toFixed(2)} per $100). Recoverable in a year: ${money(r.recover[0])} to ${money(r.recover[1])}.`,
    `Confidence: ${r.confidence}${r.unsure.length ? ` (not sure on: ${r.unsure.join(', ')})` : ''}`,
    '',
    'Top leaks:',
    ...r.top.map((t, i) => `${i + 1}. ${t.name}: ${money(t.dollars)} a year`),
    '',
    'Answers:',
    ...D.QUESTIONS.map((q) => `- ${q.q} ${q.kind === 'choice' ? q.opts.find((o) => o.k === answers[q.id]).t : answers[q.id]}`),
    '',
    `Open the result: ${link}`,
    '',
    '—',
    name, email, business && `Business: ${business}`, phone && `Phone: ${phone}`, note && `\nNote:\n${note}`,
  ].filter((x) => x !== '' && x != null && x !== false);

  if (!process.env.RESEND_API_KEY) {
    console.error('RESEND_API_KEY is not set.');
    return res.status(500).json({ error: "Sending isn't switched on yet." });
  }
  try {
    const sent = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: FROM_ADDRESS, to: [TO_ADDRESS], reply_to: email, subject: `Diagnostic: ${business || name} scored ${r.score}`, text: lines.join('\n') }),
    });
    if (!sent.ok) { console.error('Resend error', sent.status, await sent.text()); return res.status(502).json({ error: "That didn't send. Please try again." }); }
  } catch (e) {
    console.error('Diagnostic send error', e);
    return res.status(500).json({ error: "That didn't send. Please try again." });
  }

  const hook = process.env.DISCORD_WEBHOOK_URL;
  if (hook && /^https:\/\/(discord\.com|discordapp\.com)\/api\/webhooks\//.test(hook) && r.score < 60) {
    try {
      await fetch(hook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
        content: `New diagnostic lead: ${business || name} (${r.tradeName}, ${money(r.revenue)}) scored ${r.score}. About ${money(r.leakDollars)} a year leaking, top leak ${r.top[0].name}. Details are in the inquiries inbox.`,
        allowed_mentions: { parse: [] },
      }) });
    } catch (e) { console.error('Discord webhook error', e); }
  }
  return res.status(200).json({ success: true });
}
