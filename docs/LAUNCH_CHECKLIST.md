# Wave Group launch checklist

Everything the code can't do for you. Tick these off before you point people (or an admissions reader) at the site.

## Before you take money
- [ ] Register the LLC (Pennsylvania) and sign an operating agreement that covers Connor being Canadian. Until then "Managing Partner" titles can create personal liability.
- [ ] Resolve the "Wave Strategy" trademark (USPTO serial 97603644, Class 035, owned by an Ohio entity). Search CIPO and USPTO for "Wave Group" and "Wave Analyst Lab" too. The LinkedIn page URL and the @WaveGroupLLC handle still use the old name.
- [ ] Set real prices and checkout links in `products.js` (Self-Audit $19, Debt Tracker $9, Budget $9 are placeholders). Confirm the currency; the page data says USD.
- [ ] Use a checkout that handles sales tax (Stripe Tax, Lemon Squeezy). Register for HST once past the small-supplier threshold.
- [ ] Register the business name in Ontario and Pennsylvania if you trade under it.
- [ ] Have a lawyer read terms.html and privacy.html. Choices to confirm: Ontario law, 14-day refund window, 2-year retention, accounts for 16+.

## Before you deploy
- [ ] Set RESEND_API_KEY in Vercel. Verify wavegrouphq.com in Resend, then change FROM_ADDRESS in api/contact.js.
- [ ] After deploy, check that /api/_content/m1.mjs returns 404 (answer keys must not be public).
- [ ] Decide the email domain: wavegrouphq.com vs wavegroup.capital (the free diagnostic lives at strategy.wavegroup.capital).
- [ ] When Supabase, analytics or checkout are added: allow the new domains in the Content-Security-Policy in vercel.json and update privacy.html in the same change.

## Search
- [ ] Add the site to Google Search Console and Bing Webmaster Tools. Submit https://wavegrouphq.com/sitemap.xml.
- [ ] Claim a Google Business Profile.
- [ ] Link the free course and the DCF/LBO templates from LinkedIn, X and any student groups. Links from other sites matter most.
- [ ] After a month, read Search Console to see what people searched, then retitle the lesson pages to match.

## Credibility
- [ ] Get the course reviewed by a finance professional or accountant. Then update the "not yet reviewed" line on sources.html.
- [ ] Add real photos of the team (with consent). Drop them in assets/team/ as connor, hattan, kion and xavier, then run `python3 scripts/team_photos.py`. Use similar framing and lighting for all four: shoulders up, plain background, face in the upper third.
- [x] Client work is under NDA. Never publish client names, numbers, results or screenshots, even anonymized. The site uses a made-up example shop instead, and says client work is confidential.
- [ ] Check you are allowed to run Wave alongside your day jobs (moonlighting, conflict and IP clauses).
- [ ] Get a lawyer's view before the Wave Terminal ever shows anything to the public.

## Later
- [ ] Switch on accounts (Supabase) so progress and certificates survive a new device. Require the Excel task for a day to count.
- [ ] Ask an accessibility specialist to audit the site and Lab, then update accessibility.html.
