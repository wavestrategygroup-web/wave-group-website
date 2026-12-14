// God Bot 2.0 scanner. Watches Solana for new Raydium pools and Pump.fun tokens, runs the
// safety checks, opens paper positions when armed, and checks open positions every 20 seconds.
//
// Run it on any always-on machine (a small cloud server, Railway, Render, a home PC):
//   1. Node 22 or newer.
//   2. Copy bot/.env.example to bot/.env and fill it in.
//   3. node --env-file=bot/.env bot/worker.mjs
//
// It never holds a wallet key and can't send a real transaction. Control it from /god-bot:
// arming, settings and the paper account all live in Supabase.
import * as G from '../tools/godbot-core.mjs';
import * as S from '../tools/godbot-service.mjs';

const ctx = S.makeCtx(process.env);
if (ctx.missing.length) { console.error('Missing settings:', ctx.missing.join(', ')); process.exit(1); }
if (typeof WebSocket === 'undefined') { console.error('Needs Node 22 or newer (built-in WebSocket).'); process.exit(1); }

const WSS = `wss://mainnet.helius-rpc.com/?api-key=${encodeURIComponent(process.env.HELIUS_API_KEY)}`;
const CHECK_DELAY_MS = Number(process.env.CHECK_DELAY_MS || 45000); // give DexScreener time to see the pool
const queue = new Map();
let ws, retry = 1000, launches = 0;

async function rpc(method, params) {
  const r = await fetch(`https://mainnet.helius-rpc.com/?api-key=${encodeURIComponent(process.env.HELIUS_API_KEY)}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }) });
  const j = await r.json(); if (j.error) throw new Error(j.error.message); return j.result;
}

async function onLaunch(program, signature) {
  launches++;
  try {
    const cfg = await S.getConfig(ctx);
    if (!cfg.armed) return;
    const tx = await rpc('getTransaction', [signature, { encoding: 'jsonParsed', maxSupportedTransactionVersion: 0, commitment: 'confirmed' }]);
    for (const mint of G.mintsFromTx(tx)) {
      if (queue.has(mint)) continue;
      queue.set(mint, setTimeout(() => { queue.delete(mint); S.processMint(ctx, mint, program === G.PUMPFUN ? 'Pump.fun' : 'Raydium').catch((e) => S.log(ctx, 'ERROR', e.message, mint)); }, CHECK_DELAY_MS));
    }
  } catch (e) { console.error('launch', e.message); }
}

function connect() {
  ws = new WebSocket(WSS);
  ws.onopen = () => {
    retry = 1000;
    [G.RAYDIUM_AMM_V4, G.PUMPFUN].forEach((p, i) => ws.send(JSON.stringify({ jsonrpc: '2.0', id: i + 1, method: 'logsSubscribe', params: [{ mentions: [p] }, { commitment: 'confirmed' }] })));
    S.log(ctx, 'SUCCESS', 'Scanner connected: watching Raydium and Pump.fun');
    console.log('connected');
  };
  ws.onmessage = (ev) => {
    let m; try { m = JSON.parse(ev.data); } catch { return; }
    const v = m?.params?.result?.value;
    if (!v || v.err) return;
    const lines = v.logs || [];
    for (const p of [G.RAYDIUM_AMM_V4, G.PUMPFUN]) if (lines.some((l) => l.includes(p)) && G.isLaunchLog(p, lines)) onLaunch(p, v.signature);
  };
  ws.onclose = () => { console.log('disconnected, retrying in', retry, 'ms'); setTimeout(connect, retry); retry = Math.min(retry * 2, 60000); };
  ws.onerror = (e) => console.error('socket error', e.message || e.type);
  // Helius closes idle sockets; ping every 30 seconds.
  clearInterval(connect.ping); connect.ping = setInterval(() => { try { ws.readyState === 1 && ws.send(JSON.stringify({ jsonrpc: '2.0', id: 99, method: 'getHealth' })); } catch {} }, 30000);
}

setInterval(() => S.tick(ctx).catch((e) => console.error('tick', e.message)), 20000);
setInterval(() => { if (launches) console.log(`launches seen in the last 10 min: ${launches}`); launches = 0; }, 600000);
S.log(ctx, 'INFO', 'God Bot scanner starting (paper mode)');
connect();
