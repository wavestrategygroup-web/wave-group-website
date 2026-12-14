import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../tools/godbot-core.mjs';

const near = (a, b, t = 1e-9) => assert.ok(Math.abs(a - b) <= t, `${a} vs ${b}`);
const cfg = { ...G.DEFAULT_CONFIG };
const goodAsset = { content: { metadata: { name: 'Test', symbol: 'TST' } }, authorities: [{ scopes: ['full'] }], token_info: { mint_authority: null, freeze_authority: null } };
const goodMarket = { priceUsd: 0.001, liquidityUsd: 2000, solUsd: 200 }; // 10 SOL of liquidity

test('config validation keeps defaults, clamps nothing silently, and refuses live mode', () => {
  assert.deepEqual(G.validateConfig({}).config, G.DEFAULT_CONFIG);
  const r = G.validateConfig({ buyAmount: '0.25', armed: 'true', slippage: 80, mode: 'live' });
  assert.equal(r.config.buyAmount, 0.25);
  assert.equal(r.config.armed, true);
  assert.equal(r.config.slippage, G.DEFAULT_CONFIG.slippage);
  assert.equal(r.config.mode, 'paper');
  assert.deepEqual(r.errors.map((e) => e[0]).sort(), ['mode', 'slippage']);
});

test('a clean token with enough liquidity passes', () => {
  const r = G.checkToken({ asset: goodAsset, market: goodMarket, holders: { count: 50, topPct: 10 } }, cfg);
  assert.equal(r.pass, true, r.reasons.join());
  assert.equal(r.symbol, 'TST');
});

test('each safety check blocks a bad token', () => {
  const mintable = { ...goodAsset, token_info: { mint_authority: 'X', freeze_authority: null } };
  const freezable = { ...goodAsset, token_info: { mint_authority: null, freeze_authority: 'Y' } };
  const noName = { ...goodAsset, content: { metadata: { name: '', symbol: '' } } };
  const cases = [
    [{ asset: mintable, market: goodMarket }, 'Mint authority'],
    [{ asset: freezable, market: goodMarket }, 'Freeze authority'],
    [{ asset: noName, market: goodMarket }, 'No name'],
    [{ asset: goodAsset, market: { ...goodMarket, liquidityUsd: 200 } }, 'Liquidity 1.0 SOL'],
    [{ asset: goodAsset, market: null }, 'No price'],
    [{ asset: goodAsset, market: goodMarket, holders: { count: 3, topPct: 5 } }, '3 holders'],
    [{ asset: goodAsset, market: goodMarket, holders: { count: 50, topPct: 60 } }, 'Top wallet holds 60%'],
    [{ asset: null, market: goodMarket }, 'No token data'],
  ];
  for (const [input, expect] of cases) {
    const r = G.checkToken(input, cfg);
    assert.equal(r.pass, false, expect);
    assert.ok(r.reasons.some((x) => x.startsWith(expect)), `${expect}: ${r.reasons}`);
  }
});

test('authority checks can be switched off, and the older authorities format still works', () => {
  const old = { content: { metadata: { name: 'A', symbol: 'B' } }, authorities: [{ scopes: ['mint'] }, { scopes: ['freeze'] }] };
  assert.equal(G.checkToken({ asset: old, market: goodMarket }, cfg).pass, false);
  assert.equal(G.checkToken({ asset: old, market: goodMarket }, { ...cfg, mintCheck: false, rugCheck: false }).pass, true);
});

test('paper entry pays slippage and fees', () => {
  const p = G.openPaper({ mint: 'M', name: 'T', symbol: 'T', priceUsd: 0.001, solUsd: 200, now: 0 }, cfg);
  near(p.fill_price, 0.00115);
  near(p.tokens, (0.5 * 0.99 * 200) / 0.00115, 1e-6);
  near(p.cost_sol, 0.5005);
  assert.throws(() => G.openPaper({ priceUsd: 1, solUsd: 1 }, { ...cfg, mode: 'live' }));
});

test('selling straight back at the same price loses about slippage twice plus fees', () => {
  const p = G.openPaper({ mint: 'M', priceUsd: 1, solUsd: 100, now: 0 }, cfg);
  const back = G.exitValueSol(p, 1, 100, cfg);
  const expected = ((0.5 * 0.99 * 100) / 1.15) * 0.85 / 100 * 0.99 - 0.0005;
  near(back, expected, 1e-12);
  assert.ok(back < p.cost_sol * 0.75, 'round trip should cost about a quarter at 15% slippage');
});

test('positions close on take profit, stop loss and time limit, and stay open otherwise', () => {
  const p = G.openPaper({ mint: 'M', priceUsd: 1, solUsd: 100, now: 0 }, cfg);
  assert.equal(G.markPosition(p, 1.5, 100, 60000, cfg).status, 'open');
  const tp = G.markPosition(p, 3, 100, 60000, cfg);
  assert.equal(tp.exit_reason, 'take profit');
  near(tp.pnl_sol, tp.proceeds_sol - p.cost_sol);
  assert.ok(tp.pnl_sol > 0);
  assert.equal(G.markPosition(p, 0.7, 100, 60000, cfg).exit_reason, 'stop loss');
  assert.equal(G.markPosition(p, 1.2, 100, 61 * 60000, cfg).exit_reason, 'time limit');
  assert.equal(G.markPosition(p, 1.5, 100, 60000, cfg).peak_price, 1.5);
});

test('write-off loses the whole stake', () => {
  const p = G.openPaper({ mint: 'M', priceUsd: 1, solUsd: 100, now: 0 }, cfg);
  const w = G.writeOff(p, 1000);
  assert.equal(w.status, 'closed'); near(w.pnl_sol, -p.cost_sol); assert.equal(w.pnl_pct, -100);
});

test('stats, drawdown and the go-live check', () => {
  const day = 86400000;
  const mk = (pnl, i) => ({ status: 'closed', opened_at: new Date(i * day).toISOString(), closed_at: new Date(i * day + 1000).toISOString(), cost_sol: 0.5, pnl_sol: pnl, pnl_pct: (pnl / 0.5) * 100 });
  const trades = [mk(1, 0), mk(-2, 1), mk(0.5, 2)];
  const s = G.stats([...trades, { status: 'open', cost_sol: 0.5 }], cfg, 20 * day);
  assert.equal(s.trades, 3); assert.equal(s.open, 1); assert.equal(s.wins, 2);
  near(s.realizedSol, -0.5); near(s.equitySol, 9.5); near(s.availableSol, 9);
  near(s.maxDrawdown, 2 / 11);
  near(s.days, 20);
  const g = G.goLiveCheck(s, cfg);
  assert.equal(g.ready, false);
  assert.deepEqual(g.checks.map((c) => c.ok), [false, true, false, true]);
  const many = Array.from({ length: 60 }, (_, i) => mk(0.05, i / 4));
  const g2 = G.goLiveCheck(G.stats(many, cfg, 20 * day), cfg);
  assert.equal(g2.ready, true);
});

test('launch detection and mint extraction', () => {
  assert.equal(G.isLaunchLog(G.PUMPFUN, ['Program log: Instruction: Create']), true);
  assert.equal(G.isLaunchLog(G.PUMPFUN, ['Program log: Instruction: Buy', 'MintTo']), false);
  assert.equal(G.isLaunchLog(G.RAYDIUM_AMM_V4, ['Program log: initialize2: InitializeInstruction2']), true);
  const mint = '7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr';
  assert.deepEqual(G.mintsFromTx({ tokenTransfers: [{ mint }, { mint: G.SOL_MINT }, { mint: 'bad!' }], meta: { postTokenBalances: [{ mint }] } }), [mint]);
});

test('best DexScreener pool is the deepest Solana one', () => {
  const r = G.bestPair({ pairs: [
    { chainId: 'solana', priceUsd: '0.01', liquidity: { usd: 100 }, pairAddress: 'a' },
    { chainId: 'solana', priceUsd: '0.011', liquidity: { usd: 900 }, pairAddress: 'b' },
    { chainId: 'base', priceUsd: '5', liquidity: { usd: 99999 }, pairAddress: 'c' },
  ] });
  assert.equal(r.pair, 'b'); assert.equal(r.priceUsd, 0.011);
  assert.equal(G.bestPair({ pairs: [] }), null);
});
