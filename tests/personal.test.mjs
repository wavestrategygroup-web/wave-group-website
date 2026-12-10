import test from 'node:test';
import assert from 'node:assert/strict';
import * as f from '../academy/engine/fin.mjs';
const near=(a,b,t=0.01)=>assert.ok(Math.abs(a-b)<=t,`${a} vs ${b}`);

test('US 30-year mortgage payment matches the standard published figure', () => {
  near(f.pmt(320000,f.monthlyRate(0.065,12),360),2022.62);
});
test('semi-annual compounding gives a lower monthly rate than monthly', () => {
  assert.ok(f.monthlyRate(0.05,2)<f.monthlyRate(0.05,12));
  near(f.monthlyRate(0.05,2),Math.pow(1.025,1/6)-1,1e-12);
});
test('amortSchedule without extra equals the level payment and ends at zero', () => {
  const r=f.monthlyRate(0.065,12), p=f.pmt(320000,r,360), s=f.amortSchedule(320000,r,p);
  assert.equal(s.rows.length,360); near(s.rows[359].balance,0,1e-6);
  near(s.rows.reduce((a,x)=>a+x.interest,0),p*360-320000,0.5);
});
test('extra payments shorten the loan and cut interest', () => {
  const r=f.monthlyRate(0.065,12), p=f.pmt(320000,r,360), base=f.amortSchedule(320000,r,p), more=f.amortSchedule(320000,r,p,200);
  assert.ok(more.rows.length<base.rows.length);
  const ib=base.rows.reduce((a,x)=>a+x.interest,0), im=more.rows.reduce((a,x)=>a+x.interest,0);
  assert.ok(im<ib);
});
test('amortSchedule flags a payment that never covers the interest', () => {
  assert.equal(f.amortSchedule(5000,0.22/12,50).never,true);
});
test('investFV agrees with a month-by-month simulation', () => {
  const g=f.investGrowth({start:10000,monthly:500,rate:0.07,years:20});
  near(g[g.length-1].balance,f.investFV({start:10000,monthly:500,rate:0.07,years:20}),1e-6);
  near(g[0].contributed,10000+6000,1e-9);
});
test('a lump sum at an effective rate grows by exactly that rate each year', () => {
  near(f.investFV({start:1000,monthly:0,rate:0.07,years:10}),1000*Math.pow(1.07,10),1e-6);
});
test('zero return just adds the deposits', () => {
  near(f.investFV({start:1000,monthly:100,rate:0,years:5}),7000,1e-9);
});
test('monthlyToReach inverts investFV', () => {
  const m=f.monthlyToReach({target:20000,start:2000,rate:0.04,years:3});
  near(f.investFV({start:2000,monthly:m,rate:0.04,years:3}),20000,1e-6);
  assert.equal(f.monthlyToReach({target:1000,start:5000,rate:0.04,years:3}),0);
});
test('inflation and today\'s dollars are inverses', () => {
  near(f.todaysDollars(f.inflate(100,0.03,20),0.03,20),100,1e-9);
  near(f.inflate(100,0.03,20),180.61,0.01);
});
test('retirement: contributing the extra amount closes the gap', () => {
  const base={age:30,retireAge:65,savings:40000,monthly:800,rate:0.065,inflation:0.025,spending:60000,withdrawal:0.04};
  const r=f.retirement(base);
  const r2=f.retirement({...base,monthly:800+r.extraMonthly});
  near(r2.projected,r2.need,1);
  assert.equal(r2.onTrack,true);
});
test('retirement: other income lowers the nest egg needed', () => {
  const base={age:30,retireAge:65,savings:0,monthly:0,rate:0.06,inflation:0.02,spending:60000,withdrawal:0.04};
  assert.ok(f.retirement({...base,otherIncome:20000}).need<f.retirement(base).need);
});
test('emergency fund', () => {
  const e=f.emergencyFund({expenses:3200,months:6,saved:4500,monthly:400});
  assert.equal(e.target,19200); assert.equal(e.gap,14700); assert.equal(e.monthsToGoal,37);
  assert.equal(f.emergencyFund({expenses:3200,months:6,saved:30000,monthly:0}).monthsToGoal,0);
  assert.equal(f.emergencyFund({expenses:3200,months:6,saved:0,monthly:0}).monthsToGoal,null);
});
test('net worth', () => {
  const n=f.netWorth({assets:[1000,2000],liabilities:[500]});
  assert.equal(n.netWorth,2500); near(n.debtToAssets,500/3000,1e-12);
});
test('budget split', () => {
  assert.deepEqual(f.budgetSplit(4500,0.5,0.3,0.2),{needs:2250,wants:1350,savings:900});
});
