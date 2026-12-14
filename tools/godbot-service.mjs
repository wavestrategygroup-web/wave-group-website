// God Bot 2.0: talks to Supabase, Helius, DexScreener and CoinGecko.
// Used by api/godbot.js (on Vercel) and bot/worker.mjs (always-on scanner).
// Every network call goes through `ctx.fetch` so the tests can fake it.
import * as G from './godbot-core.mjs';

export function makeCtx(env0 = process.env, fetchImpl = fetch) {
  // Supabase's Vercel integration names the key SUPABASE_SERVICE_ROLE_KEY; accept either.
  const env = { ...env0, SUPABASE_SERVICE_KEY: env0.SUPABASE_SERVICE_KEY || env0.SUPABASE_SERVICE_ROLE_KEY };
  const missing = ['SUPABASE_URL', 'SUPABASE_SERVICE_KEY', 'HELIUS_API_KEY'].filter((k) => !env[k]);
  return { env, fetch: fetchImpl, missing, cache: {} };
}

// ---------- Supabase (REST) ----------
async function sb(ctx, path, { method = 'GET', body, prefer } = {}) {
  const r = await ctx.fetch(`${ctx.env.SUPABASE_URL.replace(/\/$/, '')}/rest/v1/${path}`, {
    method,
    headers: { apikey: ctx.env.SUPABASE_SERVICE_KEY, Authorization: `Bearer ${ctx.env.SUPABASE_SERVICE_KEY}`, 'Content-Type': 'application/json', ...(prefer ? { Prefer: prefer } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!r.ok) throw new Error(`Supabase ${method} ${path.split('?')[0]}: ${r.status} ${(await r.text()).slice(0, 200)}`);
  if (r.status === 204) return null;
  const t = await r.text();
  return t ? JSON.parse(t) : null;
}

export async function getConfig(ctx) {
  const rows = await sb(ctx, 'godbot_config?id=eq.1&select=config');
  return G.validateConfig((rows && rows[0] && rows[0].config) || {}).config;
}
export async function saveConfig(ctx, cfg) {
  await sb(ctx, 'godbot_config?id=eq.1', { method: 'PATCH', body: { config: cfg, updated_at: new Date().toISOString() } });
  return cfg;
}
export async function log(ctx, type, msg, mint) {
  try { await sb(ctx, 'godbot_logs', { method: 'POST', body: { type, msg: String(msg).slice(0, 500), mint: mint || null } }); }
  catch (e) { console.error('log failed', e.message); }
}
export const recentLogs = (ctx, n = 100) => sb(ctx, `godbot_logs?select=at,type,msg,mint&order=at.desc&limit=${n}`);
export const positions = (ctx, status) => sb(ctx, `godbot_positions?select=*${status ? `&status=eq.${status}` : ''}&order=opened_at.desc&limit=1000`);
const insertPosition = (ctx, p) => sb(ctx, 'godbot_positions', { method: 'POST', body: p, prefer: 'return=representation' });
const updatePosition = (ctx, id, p) => { const { id: _drop, ...rest } = p; return sb(ctx, `godbot_positions?id=eq.${Number(id)}`, { method: 'PATCH', body: rest }); };
export async function resetPaper(ctx) {
  await sb(ctx, 'godbot_positions?id=gt.0', { method: 'DELETE' });
  await sb(ctx, 'godbot_logs?id=gt.0', { method: 'DELETE' });
}

// ---------- Market data ----------
async function json(ctx, url, init) {
  const r = await ctx.fetch(url, init);
  if (!r.ok) throw new Error(`${new URL(url).host} ${r.status}`);
  return r.json();
}
async function helius(ctx, method, params) {
  const j = await json(ctx, `https://mainnet.helius-rpc.com/?api-key=${encodeURIComponent(ctx.env.HELIUS_API_KEY)}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
  });
  if (j.error) throw new Error(`Helius ${method}: ${j.error.message}`);
  return j.result;
}
export async function solUsd(ctx) {
  const c = ctx.cache.sol;
  if (c && Date.now() - c.at < 60000) return c.v;
  let v = 0;
  try { v = (await json(ctx, 'https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd')).solana.usd; }
  catch { const p = G.bestPair(await json(ctx, `https://api.dexscreener.com/latest/dex/tokens/${G.SOL_MINT}`)); v = p ? p.priceUsd : 0; }
  ctx.cache.sol = { v, at: Date.now() };
  return v;
}
export async function market(ctx, mint) {
  const p = G.bestPair(await json(ctx, `https://api.dexscreener.com/latest/dex/tokens/${mint}`));
  return p ? { ...p, solUsd: await solUsd(ctx) } : null;
}
export async function holders(ctx, asset) {
  try {
    const mint = asset.id;
    const acc = await helius(ctx, 'getTokenAccounts', { mint, limit: 100 });
    const count = (acc && acc.token_accounts ? acc.token_accounts.length : 0);
    const largest = await helius(ctx, 'getTokenLargestAccounts', [mint]);
    const dec = asset?.token_info?.decimals ?? 0, supply = Number(asset?.token_info?.supply || 0) / 10 ** dec;
    // The largest account is almost always the pool or bonding curve, so look at the next one.
    const second = largest?.value?.[1]?.uiAmount || 0;
    return { count, topPct: supply > 0 ? (second / supply) * 100 : 0 };
  } catch { return null; }
}

// ---------- The two jobs ----------
const seen = new Map();
export async function processMint(ctx, mint, source = 'scanner') {
  if (G.BLACKLIST.has(mint)) return { skipped: 'blacklisted' };
  const cfg = await getConfig(ctx);
  if (!cfg.armed && source !== 'manual') return { skipped: 'disarmed' };
  const last = seen.get(mint);
  if (source !== 'manual' && last && Date.now() - last < 30 * 60000) return { skipped: 'seen' };
  seen.set(mint, Date.now()); if (seen.size > 5000) seen.clear();
  if (cfg.mode !== 'paper') { await log(ctx, 'ERROR', 'Live mode is not built. Switch back to paper.'); return { skipped: 'live' }; }

  let asset = null;
  try { asset = await helius(ctx, 'getAsset', { id: mint }); } catch (e) { await log(ctx, 'ERROR', `Couldn't read token ${mint.slice(0, 6)}…: ${e.message}`, mint); return { error: e.message }; }
  const [mk, hd] = await Promise.all([market(ctx, mint).catch(() => null), cfg.minHolders || cfg.maxTopHolderPct ? holders(ctx, asset) : null]);
  const r = G.checkToken({ asset, market: mk, holders: hd }, cfg);
  const label = r.name ? `${r.name} (${r.symbol})` : mint.slice(0, 8) + '…';
  if (!r.pass) { await log(ctx, 'WARN', `${label} skipped: ${r.reasons.join('; ')}`, mint); return { pass: false, reasons: r.reasons }; }

  if (!cfg.armed) { await log(ctx, 'SUCCESS', `${label} passed all checks (disarmed, so no paper buy)`, mint); return { pass: true, opened: false }; }
  const all = await positions(ctx);
  const s = G.stats(all, cfg);
  if (s.open >= cfg.maxOpenPositions) { await log(ctx, 'INFO', `${label} passed, but ${s.open} positions are already open`, mint); return { pass: true, opened: false }; }
  if (s.availableSol < cfg.buyAmount + cfg.networkFeeSol) { await log(ctx, 'WARN', `${label} passed, but the paper account is out of SOL`, mint); return { pass: true, opened: false }; }
  if (all.some((p) => p.status === 'open' && p.mint === mint)) return { pass: true, opened: false };

  const pos = G.openPaper({ mint, name: r.name, symbol: r.symbol, priceUsd: mk.priceUsd, solUsd: mk.solUsd }, cfg);
  await insertPosition(ctx, pos);
  await log(ctx, 'TRADE', `Paper buy: ${label}, ${cfg.buyAmount} SOL at $${mk.priceUsd.toPrecision(4)} (${source})`, mint);
  return { pass: true, opened: true };
}

export async function tick(ctx, now = Date.now()) {
  const cfg = await getConfig(ctx);
  const open = await positions(ctx, 'open');
  const sol = open.length ? await solUsd(ctx) : 0;
  let closed = 0;
  for (const p of open) {
    let mk = null;
    try { mk = await market(ctx, p.mint); } catch { mk = null; }
    let next;
    if (!mk) {
      if (now - Date.parse(p.opened_at) < 10 * 60000) continue;
      next = G.writeOff(p, now);
    } else next = G.markPosition(p, mk.priceUsd, sol || mk.solUsd, now, cfg);
    await updatePosition(ctx, p.id, next);
    if (next.status === 'closed') {
      closed++;
      await log(ctx, 'TRADE', `Paper sell: ${p.symbol || p.mint.slice(0, 6)} (${next.exit_reason}), ${next.pnl_sol >= 0 ? '+' : ''}${next.pnl_sol.toFixed(3)} SOL (${next.pnl_pct.toFixed(0)}%)`, p.mint);
    }
  }
  return { checked: open.length, closed };
}

export async function state(ctx) {
  const [cfg, all, logs] = await Promise.all([getConfig(ctx), positions(ctx), recentLogs(ctx)]);
  const s = G.stats(all, cfg);
  return { config: cfg, stats: s, goLive: G.goLiveCheck(s, cfg), open: all.filter((p) => p.status === 'open'), closed: all.filter((p) => p.status === 'closed').slice(0, 200), logs };
}
