# God Bot 2.0 setup

God Bot watches Solana for new Raydium pools and Pump.fun tokens, runs safety checks, and **paper trades** the ones that pass. It has no wallet and cannot place a real trade. The control room is at `wavegrouphq.com/god-bot` (team login, hidden from search, not linked anywhere).

## 1. Fix the leaked keys first
The old repo (`wave-terminal`) had a Helius API key and a Supabase key typed into `bot/index.js`, so they're in its git history.
- **Helius:** delete that key in the Helius dashboard and create a new one.
- **Supabase:** the leaked one is the public "anon" key. It's only dangerous because the old tables had no row level security. Step 2 locks them down. If you want to be thorough, rotate the JWT secret in Supabase (Settings, API).

## 2. Database
Open Supabase, SQL editor, paste `supabase/godbot.sql` and run it once. It creates three tables (`godbot_config`, `godbot_logs`, `godbot_positions`) with row level security on and no public access, and it locks down the old tables too.

## 3. Vercel settings
Settings, Environment Variables, then redeploy:

| Name | Value |
|---|---|
| `GODBOT_PASSWORD` | optional. Overrides the built-in team password |
| `GODBOT_SECRET` | optional. 32+ random characters to sign logins; otherwise derived from the Supabase key |
| `SUPABASE_URL` | `https://YOUR-PROJECT.supabase.co` |
| `SUPABASE_SERVICE_KEY` | Supabase, Settings, API, service_role key. Server only. |
| `HELIUS_API_KEY` | the new Helius key |
| `GODBOT_WEBHOOK_SECRET` | optional, only for step 4b |

Then open `/god-bot`, log in, check the settings, and press **Disarmed** to arm it.

## 4. Feed it new tokens (pick one)
**4a. Scanner (recommended).** Vercel can't keep a live connection open, so the scanner runs on any always-on machine: a $5 server, Railway, Render, or a home PC.
```
cp bot/.env.example bot/.env   # fill in SUPABASE_URL, SUPABASE_SERVICE_KEY, HELIUS_API_KEY
node --env-file=bot/.env bot/worker.mjs
```
Needs Node 22+. It waits 45 seconds after each launch before checking it, so price data exists. It also checks open positions every 20 seconds.

**4b. Helius webhook (no server, less complete).** In Helius, create an enhanced webhook for the Raydium and Pump.fun program addresses, pointed at `https://wavegrouphq.com/api/godbot?op=webhook`, with the auth header set to your `GODBOT_WEBHOOK_SECRET`. Brand-new tokens often have no price yet when the webhook fires, so more get skipped. Open positions are only re-checked while `/god-bot` is open in a browser.

## 5. How paper trades work
- Entry costs your buy size plus the network fee. The fill price is worse than the quote by your slippage setting, and the swap fee comes off.
- It sells at your take-profit multiple, your stop loss, or the time limit, with slippage and fees again.
- If a token's price disappears (pool pulled), the position is written off as a total loss after 10 minutes.
- These assumptions are kinder than reality. Real fills on brand-new tokens are often much worse, and many are scams or get front-run.

## 6. Before real money
The control room shows a "Ready for real money?" check: 50+ closed trades, 14+ days, profitable after fees, worst drop under 25%. Passing it is the minimum. Live trading means holding a wallet key on a server, and it has tax and possibly legal consequences, so get advice first. There's deliberately no live code here. `mode: 'live'` is refused everywhere.
