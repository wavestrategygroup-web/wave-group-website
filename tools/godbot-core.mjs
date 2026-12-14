// God Bot 2.0: core logic. Pure functions, no network.
// Shared by the server function (api/godbot.js), the scanner worker (bot/worker.mjs) and the tests.
//
// Modes: 'paper' only. 'live' exists as a name so the config can be stored, but every
// entry point refuses it until real trading is built and switched on deliberately.

export const SOL_MINT = 'So11111111111111111111111111111111111111112';
export const RAYDIUM_AMM_V4 = '675kPX9MHTjS2zt1qfr1NYHuzeLXfQM9H24wFSUt1Mp8';
export const PUMPFUN = '6EF8rrecthR5Dkzon8Nwu78hRvfCKubJ14M5uBEwF6P';

// Well-known mints that are never "new launches" (stablecoins, wrapped SOL, liquid staking, majors).
export const BLACKLIST = new Set([
  SOL_MINT,
  'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB', // USDT
  'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v', // USDC
  'mSoLzYCxHdYgdzU16g5QSh3i5K3z3KZK7ytfqcJm7So', // mSOL
  '7dHbWXmci3dT8UFYWYZweBLXgycu7Y3iL6trKn1Y7ARj', // stSOL
  'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263', // BONK
  '4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R', // RAY
]);

export const DEFAULT_CONFIG = {
  mode: 'paper',
  armed: false,
  buyAmount: 0.5,       // SOL per trade
  slippage: 15,         // % worse than quoted price, on entry and exit
  takeProfit: 3,        // sell when price reaches this multiple of entry (3 = 3x)
  stopLoss: 30,         // sell when down this % from entry
  maxHoldMinutes: 60,   // sell at market after this long
  minLiquidity: 5,      // SOL of liquidity in the pool
  minHolders: 10,
  maxTopHolderPct: 30,  // refuse tokens where one wallet holds more than this % (0 = off)
  rugCheck: true,       // freeze authority must be gone
  mintCheck: true,      // mint authority must be renounced
  maxOpenPositions: 5,
  bankroll: 10,         // SOL the paper account starts with
  feePct: 1,            // swap fee % per side (DEX + routing)
  networkFeeSol: 0.0005 // priority + base fee per transaction
};

const LIMITS = {
  buyAmount: [0.001, 100], slippage: [0, 50], takeProfit: [1.05, 100], stopLoss: [1, 95], maxHoldMinutes: [1, 10080],
  minLiquidity: [0, 100000], minHolders: [0, 100000], maxTopHolderPct: [0, 100], maxOpenPositions: [1, 50],
  bankroll: [0.01, 100000], feePct: [0, 10], networkFeeSol: [0, 0.1],
};

export function validateConfig(input) {
  const out = { ...DEFAULT_CONFIG }, errors = [];
  for (const [k, def] of Object.entries(DEFAULT_CONFIG)) {
    if (input[k] === undefined) continue;
    if (typeof def === 'boolean') { out[k] = input[k] === true || input[k] === 'true'; continue; }
    if (k === 'mode') {
      if (input.mode === 'live') errors.push(['mode', 'Live trading is not switched on. Use paper mode.']);
      else if (input.mode !== 'paper') errors.push(['mode', 'Unknown mode.']);
      continue;
    }
    const n = Number(input[k]);
    const [lo, hi] = LIMITS[k];
    if (!Number.isFinite(n) || n < lo || n > hi) errors.push([k, `Must be between ${lo} and ${hi}.`]);
    else out[k] = n;
  }
  return { config: out, errors };
}

// asset: Helius DAS getAsset result. market: { priceUsd, liquidityUsd, solUsd } or null.
// holders: { count, topPct } or null when unknown.
export function checkToken({ asset, market, holders }, cfg) {
  const reasons = [], notes = [];
  const name = asset?.content?.metadata?.name?.trim() || '';
  const symbol = asset?.content?.metadata?.symbol?.trim() || '';
  if (!asset) return { pass: false, name, symbol, reasons: ['No token data yet'] };
  if (!name || !symbol) reasons.push('No name or symbol');
  const auths = Array.isArray(asset.authorities) ? asset.authorities : [];
  const has = (scope) => auths.some((a) => Array.isArray(a.scopes) && a.scopes.includes(scope));
  const mintAuth = asset?.token_info?.mint_authority ?? (has('mint') ? 'set' : null);
  const freezeAuth = asset?.token_info?.freeze_authority ?? (has('freeze') ? 'set' : null);
  if (cfg.mintCheck && mintAuth) reasons.push('Mint authority not renounced');
  if (cfg.rugCheck && freezeAuth) reasons.push('Freeze authority active');
  if (!market || !(market.priceUsd > 0)) reasons.push('No price yet');
  else {
    const liqSol = market.solUsd > 0 ? (market.liquidityUsd || 0) / market.solUsd : 0;
    if (liqSol < cfg.minLiquidity) reasons.push(`Liquidity ${liqSol.toFixed(1)} SOL, below ${cfg.minLiquidity}`);
    notes.push(`liquidity ${liqSol.toFixed(1)} SOL`);
  }
  if (holders) {
    if (cfg.minHolders && holders.count < cfg.minHolders) reasons.push(`${holders.count} holders, below ${cfg.minHolders}`);
    if (cfg.maxTopHolderPct && holders.topPct > cfg.maxTopHolderPct) reasons.push(`Top wallet holds ${holders.topPct.toFixed(0)}%`);
  } else if (cfg.minHolders) notes.push('holder count unknown');
  return { pass: reasons.length === 0, name, symbol, reasons, notes };
}

// Paper entry: spend buyAmount SOL at a price made worse by slippage, after fees.
export function openPaper({ mint, name, symbol, priceUsd, solUsd, now = Date.now() }, cfg) {
  if (cfg.mode !== 'paper') throw new Error('Only paper mode is supported');
  const fillPrice = priceUsd * (1 + cfg.slippage / 100);
  const spendSol = cfg.buyAmount;
  const tradeSol = spendSol * (1 - cfg.feePct / 100);
  const tokens = (tradeSol * solUsd) / fillPrice;
  return {
    mint, name, symbol, status: 'open', mode: 'paper',
    opened_at: new Date(now).toISOString(), entry_price: priceUsd, fill_price: fillPrice,
    sol_usd_entry: solUsd, cost_sol: spendSol + cfg.networkFeeSol, tokens,
    last_price: priceUsd, peak_price: priceUsd,
  };
}

// What selling the whole position would return now, in SOL, after slippage and fees.
export function exitValueSol(pos, priceUsd, solUsd, cfg) {
  const fill = priceUsd * (1 - cfg.slippage / 100);
  const gross = (pos.tokens * fill) / solUsd;
  return gross * (1 - cfg.feePct / 100) - cfg.networkFeeSol;
}

// Decide whether an open position should close at this price. Returns a reason or null.
export function exitReason(pos, priceUsd, now, cfg) {
  if (priceUsd >= pos.entry_price * cfg.takeProfit) return 'take profit';
  if (priceUsd <= pos.entry_price * (1 - cfg.stopLoss / 100)) return 'stop loss';
  if (now - Date.parse(pos.opened_at) >= cfg.maxHoldMinutes * 60000) return 'time limit';
  return null;
}

export function markPosition(pos, priceUsd, solUsd, now, cfg) {
  const p = { ...pos, last_price: priceUsd, peak_price: Math.max(pos.peak_price || 0, priceUsd), updated_at: new Date(now).toISOString() };
  const reason = exitReason(p, priceUsd, now, cfg);
  if (reason) {
    const back = exitValueSol(p, priceUsd, solUsd, cfg);
    Object.assign(p, { status: 'closed', closed_at: new Date(now).toISOString(), exit_price: priceUsd, exit_reason: reason, proceeds_sol: back, pnl_sol: back - p.cost_sol, pnl_pct: ((back - p.cost_sol) / p.cost_sol) * 100 });
  }
  return p;
}

// A position whose token can no longer be priced (pool pulled, rugged) is written off.
export function writeOff(pos, now) {
  return { ...pos, status: 'closed', closed_at: new Date(now).toISOString(), exit_price: 0, exit_reason: 'no price (treated as total loss)', proceeds_sol: 0, pnl_sol: -pos.cost_sol, pnl_pct: -100 };
}

export function stats(positions, cfg, now = Date.now()) {
  const closed = positions.filter((p) => p.status === 'closed').sort((a, b) => Date.parse(a.closed_at) - Date.parse(b.closed_at));
  const open = positions.filter((p) => p.status === 'open');
  const realized = closed.reduce((a, p) => a + p.pnl_sol, 0);
  const committed = open.reduce((a, p) => a + p.cost_sol, 0);
  const wins = closed.filter((p) => p.pnl_sol > 0).length;
  // Drawdown on the realized equity curve, from the starting bankroll.
  let eq = cfg.bankroll, peak = eq, maxDd = 0;
  for (const p of closed) { eq += p.pnl_sol; peak = Math.max(peak, eq); maxDd = Math.max(maxDd, peak > 0 ? (peak - eq) / peak : 0); }
  const first = closed.length ? Date.parse(closed[0].opened_at) : null;
  const days = first != null ? (now - first) / 86400000 : 0;
  const best = closed.reduce((a, p) => (a == null || p.pnl_pct > a.pnl_pct ? p : a), null);
  const worst = closed.reduce((a, p) => (a == null || p.pnl_pct < a.pnl_pct ? p : a), null);
  return {
    trades: closed.length, open: open.length, wins, losses: closed.length - wins,
    winRate: closed.length ? wins / closed.length : 0,
    realizedSol: realized, equitySol: cfg.bankroll + realized, availableSol: cfg.bankroll + realized - committed,
    avgPct: closed.length ? closed.reduce((a, p) => a + p.pnl_pct, 0) / closed.length : 0,
    maxDrawdown: maxDd, days, best, worst,
  };
}

// Wave's bar for even discussing real money. Passing it is necessary, not sufficient:
// paper fills on brand-new tokens are kinder than real ones.
export const GO_LIVE = { minTrades: 50, minDays: 14, maxDrawdown: 0.25, minReturnPct: 0 };
export function goLiveCheck(s, cfg) {
  const ret = cfg.bankroll ? (s.realizedSol / cfg.bankroll) * 100 : 0;
  const checks = [
    { label: `At least ${GO_LIVE.minTrades} closed paper trades`, ok: s.trades >= GO_LIVE.minTrades, value: `${s.trades}` },
    { label: `Running for at least ${GO_LIVE.minDays} days`, ok: s.days >= GO_LIVE.minDays, value: `${s.days.toFixed(1)} days` },
    { label: 'Profitable after fees and slippage', ok: ret > GO_LIVE.minReturnPct, value: `${ret >= 0 ? '+' : ''}${ret.toFixed(1)}%` },
    { label: `Worst drop under ${GO_LIVE.maxDrawdown * 100}% of the account`, ok: s.maxDrawdown < GO_LIVE.maxDrawdown, value: `${(s.maxDrawdown * 100).toFixed(1)}%` },
  ];
  return { ready: checks.every((c) => c.ok), checks };
}

// Pull candidate mints out of a parsed transaction (Helius enhanced webhook or getTransaction jsonParsed).
export function mintsFromTx(tx) {
  const set = new Set();
  for (const t of tx?.tokenTransfers || []) if (t?.mint) set.add(t.mint);
  for (const b of tx?.meta?.postTokenBalances || []) if (b?.mint) set.add(b.mint);
  return [...set].filter((m) => typeof m === 'string' && /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(m) && !BLACKLIST.has(m));
}

// Which program log lines mean "a new token or pool was created".
export function isLaunchLog(program, lines) {
  if (!Array.isArray(lines)) return false;
  if (program === RAYDIUM_AMM_V4) return lines.some((l) => /initialize2/i.test(l));
  if (program === PUMPFUN) return lines.some((l) => /Instruction: Create\b/.test(l));
  return false;
}

// DexScreener token response -> best pool by liquidity.
export function bestPair(dex) {
  const pairs = (dex?.pairs || []).filter((p) => p?.chainId === 'solana' && Number(p?.priceUsd) > 0);
  pairs.sort((a, b) => (b?.liquidity?.usd || 0) - (a?.liquidity?.usd || 0));
  const p = pairs[0];
  return p ? { priceUsd: Number(p.priceUsd), liquidityUsd: Number(p?.liquidity?.usd || 0), pair: p.pairAddress, dex: p.dexId } : null;
}
