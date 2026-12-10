import test from 'node:test'; import assert from 'node:assert/strict';
import * as f from '../academy/engine/fin.mjs';
const near=(a,b,t=0.01)=>assert.ok(Math.abs(a-b)<=t,`${a} vs ${b}`);
test('time value of money',()=>{
  near(f.fv(1000,.05,3),1157.625,1e-6); near(f.pv(1157.625,.05,3),1000,1e-6);
  near(f.pvAnnuity(100,.05,10),772.1735,1e-3); near(f.fvAnnuity(100,.05,10),1257.789,1e-3);
  near(f.pmt(200000,.06/12,360),1199.10,.01); near(f.pvPerpetuity(50,.05),1000); near(f.pvGrowingPerpetuity(100,.10,.03),1428.571,1e-3);
  near(f.effectiveRate(.12,12),.126825,1e-6); near(f.realRate(.08,.03),.0485437,1e-6); near(f.cagr(100,200,5),.148698,1e-5); near(f.ruleOf72(8),9);
  near(f.pvAnnuityDue(100,.05,10),f.pvAnnuity(100,.05,10)*1.05,1e-9);
  assert.throws(()=>f.pvGrowingPerpetuity(1,.03,.05),RangeError);
});
test('loan schedule closes to zero and interest+principal=payment',()=>{
  const s=f.loanSchedule(10000,.01,12); near(s[11].balance,0,1e-6); near(s[0].interest,100,1e-9); near(s[0].payment,s[0].interest+s[0].principal,1e-9);
  near(s.reduce((a,r)=>a+r.principal,0),10000,1e-6);
});
test('capital budgeting',()=>{
  near(f.npv(.10,[-100,60,60]),4.1322,1e-3); near(f.irr([-100,60,60]),.130662,1e-5); near(f.npv(f.irr([-100,60,60]),[-100,60,60]),0,1e-6);
  near(f.payback([-100,60,60]),1.6667,1e-3); near(f.discountedPayback(.1,[-100,60,60]),1.9167,1e-3); near(f.profitabilityIndex(.10,[-100,60,60]),1.0413,1e-3);
  assert.throws(()=>f.irr([100,50,50]),RangeError); near(f.mirr([-100,60,60],.10,.10),Math.sqrt(1.26)-1,1e-9);
});
test('ratios and statements',()=>{
  near(f.dso(150,1200),45.625,1e-3); near(f.cashConversionCycle(45,60,30),75); near(f.dupont({ni:10,rev:100,assets:200,equity:80}).roe,.125,1e-9);
  assert.deepEqual(f.depreciationDDB(1000,100,5).map(x=>Math.round(x*100)/100),[400,240,144,86.4,29.6]);
  near(f.fcff({ebit:100,tax:.25,da:20,capex:30,dNwc:5}),60); near(f.breakEvenUnits(1e6,50,30),50000); near(f.dol(2e6,1e6),2);
});
test('cost of capital',()=>{
  near(f.capm(.04,1.2,.055),.106,1e-9); near(f.wacc({E:600,D:400,ke:.10,kd:.06,tax:.25}),.078,1e-9);
  near(f.relever(f.unlever(1.3,40,60,.25),40,60,.25),1.3,1e-9);
});
test('DCF and valuation bridge',()=>{
  const r=f.dcf({fcfs:[100,110,120],r:.10,g:.02}); near(r.sumPvFcf,90.909+90.909+90.158,.01); near(r.tv,120*1.02/.08,1e-9); near(r.ev,r.sumPvFcf+r.pvTv,1e-9);
  near(f.impliedGrowth(f.gordonTV(100,.1,.03),100,.1),.03,1e-9); near(f.evToEquity({ev:1000,debt:300,cash:50}),750);
  near(f.dilutedShares({basic:100,options:[{n:10,strike:20}],price:40}),105,1e-9); near(f.dilutedShares({basic:100,options:[{n:10,strike:50}],price:40}),100);
});
test('bonds',()=>{
  near(f.bondPrice({couponRate:.05,ytm:.06,n:10}),926.40,.01); near(f.bondPrice({couponRate:.05,ytm:.05,n:10}),1000,1e-6);
  near(f.bondYtm({couponRate:.05,price:926.3991,n:10}),.06,1e-6); near(f.macaulayDuration({couponRate:0,ytm:.05,n:5}),5,1e-9);
  near(f.modifiedDuration(7.5,.05),7.142857,1e-5);
});
test('M&A accretion/dilution and LBO',()=>{
  const a=f.accretionDilution({acqEps:2,acqShares:100,acqPrice:40,targetNi:30,targetPrice:20,targetShares:50,premium:.25,pctStock:1});
  near(a.equityPurchase,1250); near(a.stockIssued,31.25); near(a.newNi,230); near(a.proFormaEps,230/131.25,1e-9);
  const l=f.lbo({entryEbitda:100,entryMultiple:8,leverageX:5,rate:.08,exitMultiple:8,years:5,ebitdaGrowth:0});
  near(l.ev,800); near(l.equity,300); assert.ok(l.moic>1&&l.irr>0); near(l.exitEv,800);
  near(f.irrFromMoic(2,5),.1487,1e-3);
});
test('consulting math',()=>{ near(f.marketSize(1e6,.3,12,5),1.8e7); near(f.lifetimeValue(100,.8,.1),800); near(f.expectedValue([[.5,100],[.5,-20]]),40); });
test('statement builders',()=>{
  const s=f.incomeStatement({rev:800,cogs:440,opex:280,da:30,interest:20,taxRate:.25}); near(s.ebitda,80);near(s.ebit,50);near(s.ebt,30);near(s.tax,7.5);near(s.ni,22.5);
  near(f.indirectCfo({ni:22.5,da:30,dAr:10,dInv:5,dAp:8}),45.5,1e-9); near(f.retainedEarningsEnd(100,22.5,5),117.5);
});

test('accounting helpers',()=>{
  const F=f; const layers=[{units:100,cost:10},{units:200,cost:12},{units:100,cost:14}];
  const a=F.inventoryCogs(layers,250,'fifo'), b=F.inventoryCogs(layers,250,'lifo'), c=F.inventoryCogs(layers,250,'wavg');
  assert.equal(a.cogs,100*10+150*12); assert.equal(b.cogs,100*14+150*12); assert.ok(Math.abs(c.cogs-250*(1000+2400+1400)/400)<1e-9);
  assert.equal(a.cogs+a.endingInv,4800); assert.equal(b.cogs+b.endingInv,4800); assert.ok(Math.abs(c.cogs+c.endingInv-4800)<1e-9);
  assert.throws(()=>F.inventoryCogs(layers,401));
  assert.equal(F.eps(90,10,40),2); const pv=F.priceVolume({budgetUnits:100,budgetPrice:10,actualUnits:110,actualPrice:9});
  assert.equal(pv.volume,100); assert.equal(pv.price,-110); assert.equal(pv.total,pv.volume+pv.price);
  assert.equal(F.economicProfit(120,1000,.1),20); assert.equal(F.allowanceRollforward({begin:10,provision:8,writeOffs:6,recoveries:1}),13);
});

test('modeling helpers',()=>{
  const flows=[{date:'2026-01-01',amt:-1000},{date:'2027-01-01',amt:1100}]; near(f.xnpv(.10,flows),0,0.01); near(f.xirr(flows),.10,1e-6);
  const r=f.revolver({openCash:20,openRevolver:0,cfBefore:-50,minCash:10}); assert.equal(r.draw,40); assert.equal(r.cashEnd,10);
  const r2=f.revolver({openCash:20,openRevolver:40,cfBefore:60,minCash:10}); assert.equal(r2.repay,40); assert.equal(r2.cashEnd,40);
  const t=f.termLoanSweep({opening:1000,rate:.1,mandatory:100,cashAvailable:500,minCash:50,sweepPct:.5}); assert.equal(t.interest,100); assert.equal(t.sweep,175); assert.equal(t.closing,725);
  const n=f.nolSchedule([-100,60,80],.25); assert.equal(n[1].tax,0); assert.equal(n[2].taxable,40); assert.equal(n[2].nolEnd,0);
  assert.deepEqual(f.cohortCustomers([100,100],.1),[100,190]); assert.equal(f.stepCost(250,100,1000),3000);
  near(f.goalSeek(x=>x*x,0,10,49),7,1e-6);
});

test('valuation helpers',()=>{
  near(f.normCdf(0),.5,1e-7); near(f.normCdf(1.96),.9750021,1e-6); near(f.normCdf(-1),.1586553,1e-6);
  const bs=f.blackScholes({S:100,K:100,r:.05,T:1,sigma:.2}); near(bs.call,10.4506,1e-3); near(bs.put,5.5735,1e-3);
  near(bs.call-bs.put,100-100*Math.exp(-.05),1e-6); assert.equal(f.median([3,1,2]),2); assert.equal(f.median([1,2,3,4]),2.5); assert.equal(f.mean([1,2,3]),2);
});

test('credit helpers',()=>{
  const bp=f.bondPrice({couponRate:.05,ytm:.05,n:5}); near(bp,1000,1e-6);
  const cv=f.convexity({couponRate:.05,ytm:.05,n:5}); assert.ok(cv>20&&cv<25);
  const dm=f.modifiedDuration(f.macaulayDuration({couponRate:.05,ytm:.05,n:5}),.05);
  const up=f.bondPrice({couponRate:.05,ytm:.06,n:5}), dn=f.bondPrice({couponRate:.05,ytm:.04,n:5});
  near((up-bp)/bp,-dm*.01+.5*cv*.0001,5e-4); near((dn-bp)/bp,dm*.01+.5*cv*.0001,5e-4);
  near(f.forwardRate(.04,1,.05,2),(1.05**2/1.04)-1,1e-12);
  const w=f.waterfall(1200,[{name:'a',amount:800},{name:'b',amount:500},{name:'c',amount:300}]); assert.equal(w[0].paid,800); assert.equal(w[1].paid,400); assert.equal(w[2].paid,0); near(w[1].recovery,.8);
  near(f.expectedLoss(.02,.6,1000),12); near(f.dscr(150,100),1.5);
  near(f.loanYield({price:100,coupon:5,years:5}),.05,1e-6); assert.ok(f.loanYield({price:98,coupon:5,years:5})>.05);
  near(f.swapFixedRate([1/1.04,1/1.04**2]),(1-1/1.04**2)/(1/1.04+1/1.04**2),1e-12);
});

test('buyout helpers',()=>{
  const rows=f.lboSchedule({ebitda0:100,growth:.06,debt0:500,rate:.0755,years:5});
  near(rows[0].ebitda,106,1e-9); near(rows[0].interest,37.75,1e-9); near(rows[0].fcf,53-37.75*.75,1e-9); near(rows[0].debt,500-(53-37.75*.75),1e-9);
  assert.ok(rows[4].debt<rows[0].debt&&rows[4].pay>rows[0].pay,'repayments grow as debt falls');
  const hi=f.fundNet({commit:1000,feePct:.02,years:5,grossProceeds:2000}); near(hi.fees,100); near(hi.carry,200); near(hi.lpProceeds,1800); near(hi.netMoic,1.8);
  const lo=f.fundNet({commit:1000,feePct:.02,years:5,grossProceeds:1200}); near(lo.carry,0); near(lo.lpProceeds,1200);
  near(f.irr([-300,-300,-200,0,100,1200]),0.1264,5e-4);
});

test('markup and margin convert correctly', async () => {
  const f = await import('../academy/engine/fin.mjs');
  assert.ok(Math.abs(f.markupToMargin(0.5) - 1/3) < 1e-12);
  assert.ok(Math.abs(f.marginToMarkup(0.4) - 2/3) < 1e-12);
  assert.equal(f.priceForMargin(600, 0.4), 1000);
  assert.ok(Math.abs(f.marginFromPrice(600, 900) - 1/3) < 1e-12);
  assert.equal(f.markupFromPrice(600, 900), 0.5);
  assert.throws(() => f.marginToMarkup(1));
});

test('labor rate: worked example matches the calculator page', async () => {
  const f = await import('../academy/engine/fin.mjs');
  const r = f.laborRate({ wage: 32, burden: 0.25, paidHours: 2080, efficiency: 0.65, overhead: 60000, margin: 0.15 });
  assert.equal(r.loaded, 40);
  assert.equal(r.billable, 1352);
  assert.ok(Math.abs(r.breakEven - (83200 + 60000) / 1352) < 1e-9);
  assert.ok(Math.abs(r.target - 105.917 / 0.85) < 0.01);
  assert.throws(() => f.laborRate({ wage: 30, burden: 0, paidHours: 2080, efficiency: 1.2, overhead: 0, margin: 0 }));
});
