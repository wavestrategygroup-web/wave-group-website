// Deterministic finance calculators used to generate every answer key in the curriculum. No dependencies.
const fin=(x,n)=>{ if(typeof x!=='number'||!Number.isFinite(x)) throw new RangeError(`${n} must be a finite number`); return x; };

// ---- Time value of money ----
export const fv=(pv,r,n)=>fin(pv,'pv')*Math.pow(1+fin(r,'r'),fin(n,'n'));
export const pv=(fvAmt,r,n)=>fin(fvAmt,'fv')/Math.pow(1+fin(r,'r'),fin(n,'n'));
export const pvAnnuity=(pmt,r,n)=>r===0?pmt*n:pmt*(1-Math.pow(1+r,-n))/r;               // ordinary annuity (end of period)
export const fvAnnuity=(pmt,r,n)=>r===0?pmt*n:pmt*(Math.pow(1+r,n)-1)/r;
export const pvAnnuityDue=(pmt,r,n)=>pvAnnuity(pmt,r,n)*(1+r);
export const pvPerpetuity=(cf,r)=>cf/r;
export const pvGrowingPerpetuity=(cf1,r,g)=>{ if(r<=g) throw new RangeError('r must exceed g'); return cf1/(r-g); };
export const pvGrowingAnnuity=(cf1,r,g,n)=>r===g?cf1*n/(1+r):cf1/(r-g)*(1-Math.pow((1+g)/(1+r),n));
export const pmt=(principal,r,n)=>r===0?principal/n:principal*r/(1-Math.pow(1+r,-n));  // level payment on a loan
export const effectiveRate=(nominal,m)=>Math.pow(1+nominal/m,m)-1;
export const continuousRate=(nominal)=>Math.exp(nominal)-1;
export const realRate=(nominal,inflation)=>(1+nominal)/(1+inflation)-1;               // Fisher
export const cagr=(begin,end,years)=>{ if(begin<=0||years<=0) throw new RangeError('begin and years must be positive'); return Math.pow(end/begin,1/years)-1; };
export const ruleOf72=(ratePct)=>72/ratePct;
export function loanSchedule(principal,r,n){
  const pay=pmt(principal,r,n); let bal=principal; const rows=[];
  for(let t=1;t<=n;t++){ const interest=bal*r, princ=pay-interest; bal-=princ; rows.push({t,payment:pay,interest,principal:princ,balance:Math.abs(bal)<1e-8?0:bal}); }
  return rows;
}
// ---- Capital budgeting ----
export const npv=(r,cfs)=>cfs.reduce((a,c,t)=>a+c/Math.pow(1+r,t),0);                // cfs[0] at t=0
export function irr(cfs,lo=-0.99,hi=10){
  const f=r=>npv(r,cfs); let a=lo,b=hi,fa=f(a),fb=f(b);
  if(fa*fb>0) throw new RangeError('no sign change: IRR undefined in range');
  for(let i=0;i<300;i++){ const m=(a+b)/2,fm=f(m); if(Math.abs(fm)<1e-12) return m; if(fa*fm<0){b=m;fb=fm;}else{a=m;fa=fm;} }
  return (a+b)/2;
}
export function payback(cfs){ let cum=0; for(let t=0;t<cfs.length;t++){ const prev=cum; cum+=cfs[t]; if(cum>=0&&t>0) return t-1+(-prev)/cfs[t]; } return null; }
export function discountedPayback(r,cfs){ let cum=0; for(let t=0;t<cfs.length;t++){ const d=cfs[t]/Math.pow(1+r,t),prev=cum; cum+=d; if(cum>=0&&t>0) return t-1+(-prev)/d; } return null; }
export const profitabilityIndex=(r,cfs)=>1+npv(r,cfs)/-cfs[0];
export function mirr(cfs,financeRate,reinvestRate){
  const n=cfs.length-1; const fvPos=cfs.reduce((a,c,t)=>c>0?a+c*Math.pow(1+reinvestRate,n-t):a,0); const pvNeg=cfs.reduce((a,c,t)=>c<0?a+c/Math.pow(1+financeRate,t):a,0);
  return Math.pow(fvPos/-pvNeg,1/n)-1;
}
export const equivalentAnnualAnnuity=(r,npvVal,n)=>npvVal/pvAnnuity(1,r,n);
// ---- Statements and ratios ----
export const margin=(part,rev)=>rev?part/rev:null;
export const growthRate=(cur,prior)=>prior?cur/prior-1:null;
export const dso=(ar,rev,days=365)=>ar/rev*days;
export const dio=(inv,cogs,days=365)=>inv/cogs*days;
export const dpo=(ap,cogs,days=365)=>ap/cogs*days;
export const cashConversionCycle=(dsoV,dioV,dpoV)=>dsoV+dioV-dpoV;
export const currentRatio=(ca,cl)=>ca/cl; export const quickRatio=(cash,ar,cl)=>(cash+ar)/cl;
export const debtToEquity=(debt,eq)=>debt/eq; export const netDebt=(debt,cash)=>debt-cash;
export const interestCoverage=(ebit,interest)=>ebit/interest;
export const roe=(ni,avgEq)=>ni/avgEq; export const roa=(ni,avgAssets)=>ni/avgAssets;
export const roic=(ebit,tax,investedCapital)=>ebit*(1-tax)/investedCapital;
export const dupont=({ni,rev,assets,equity})=>({netMargin:ni/rev,assetTurnover:rev/assets,equityMultiplier:assets/equity,roe:ni/equity});
export const nopat=(ebit,tax)=>ebit*(1-tax);
export const depreciationSL=(cost,salvage,life)=>(cost-salvage)/life;
export function depreciationDDB(cost,salvage,life){ const rate=2/life; let bv=cost; const out=[]; for(let t=1;t<=life;t++){ let d=bv*rate; if(bv-d<salvage) d=Math.max(0,bv-salvage); out.push(d); bv-=d; } return out; }
export const fcff=({ebit,tax,da,capex,dNwc})=>ebit*(1-tax)+da-capex-dNwc;
export const fcfe=({ni,da,capex,dNwc,netBorrowing})=>ni+da-capex-dNwc+netBorrowing;
export const breakEvenUnits=(fixed,price,unitVar)=>fixed/(price-unitVar);
export const dol=(contribution,ebit)=>contribution/ebit;
// ---- Cost of capital ----
export const capm=(rf,beta,erp)=>rf+beta*erp;
export const afterTax=(kd,tax)=>kd*(1-tax);
export const wacc=({E,D,ke,kd,tax})=>E/(E+D)*ke+D/(E+D)*kd*(1-tax);
export const unlever=(betaL,D,E,tax)=>betaL/(1+(1-tax)*D/E);
export const relever=(betaU,D,E,tax)=>betaU*(1+(1-tax)*D/E);
// ---- Valuation ----
export const gordonTV=(fcfN,r,g)=>{ if(r<=g) throw new RangeError('r must exceed g'); return fcfN*(1+g)/(r-g); };
export const exitMultipleTV=(metric,multiple)=>metric*multiple;
export function dcf({fcfs,r,g,exitMultiple,terminalMetric,midYear=false}){
  const n=fcfs.length, shift=midYear?0.5:0;
  const pvFcf=fcfs.map((c,i)=>c/Math.pow(1+r,i+1-shift));
  const tv=exitMultiple!==undefined?exitMultipleTV(terminalMetric,exitMultiple):gordonTV(fcfs[n-1],r,g);
  const pvTv=tv/Math.pow(1+r,midYear&&exitMultiple===undefined?n-shift:n);
  const sumPv=pvFcf.reduce((a,b)=>a+b,0);
  return {pvFcf,sumPvFcf:sumPv,tv,pvTv,ev:sumPv+pvTv,tvShare:pvTv/(sumPv+pvTv)};
}
export const impliedGrowth=(tv,fcfN,r)=>(tv*r-fcfN)/(tv+fcfN);                          // g from TV = FCF(1+g)/(r-g)
export const evToEquity=({ev,debt,cash,minority=0,preferred=0})=>ev-debt+cash-minority-preferred;
export const enterpriseValue=({marketCap,debt,cash,minority=0,preferred=0})=>marketCap+debt-cash+minority+preferred;
export function dilutedShares({basic,options=[],rsu=0,price}){ let add=0; for(const o of options){ if(price>o.strike){ add+=o.n-o.n*o.strike/price; } } return basic+add+rsu; }  // treasury stock method
export const multiple=(num,den)=>num/den;
export const peFromGrowth=(price,eps)=>price/eps;
export const pegRatio=(pe,growthPct)=>pe/growthPct;
// ---- Bonds ----
export function bondPrice({face=1000,couponRate,ytm,n,freq=1}){ const c=face*couponRate/freq,y=ytm/freq,N=n*freq; return pvAnnuity(c,y,N)+face/Math.pow(1+y,N); }
export function bondYtm({face=1000,couponRate,price,n,freq=1}){ const f=y=>bondPrice({face,couponRate,ytm:y,n,freq})-price; let a=1e-9,b=1,fa=f(a); for(let i=0;i<300;i++){ const m=(a+b)/2,fm=f(m); if(fa*fm<=0)b=m; else{a=m;fa=fm;} } return (a+b)/2; }
export function macaulayDuration({face=1000,couponRate,ytm,n,freq=1}){ const c=face*couponRate/freq,y=ytm/freq,N=n*freq; let w=0,p=0; for(let t=1;t<=N;t++){ const cf=c+(t===N?face:0),d=cf/Math.pow(1+y,t); w+=t*d; p+=d; } return w/p/freq; }
export const modifiedDuration=(mac,ytm,freq=1)=>mac/(1+ytm/freq);
export const priceChangeApprox=(modDur,dy)=>-modDur*dy;
export const currentYield=(coupon,price)=>coupon/price;
export const spread=(yieldA,yieldB)=>yieldA-yieldB;
// ---- M&A ----
export function accretionDilution({acqEps,acqShares,acqPrice,targetNi,targetPrice,targetShares,premium=0,pctStock=1,debtRate=0,tax=0.25,synergiesPreTax=0}){
  const offerPerShare=targetPrice*(1+premium), equityPurchase=offerPerShare*targetShares;
  const stockIssued=equityPurchase*pctStock/acqPrice, debtRaised=equityPurchase*(1-pctStock);
  const acqNi=acqEps*acqShares;
  const newNi=acqNi+targetNi+synergiesPreTax*(1-tax)-debtRaised*debtRate*(1-tax);
  const newShares=acqShares+stockIssued, proFormaEps=newNi/newShares;
  return {offerPerShare,equityPurchase,stockIssued,debtRaised,newNi,newShares,proFormaEps,accretion:proFormaEps/acqEps-1};
}
export const exchangeRatio=(offerPerShare,acqPrice)=>offerPerShare/acqPrice;
export const breakEvenSynergies=({acqEps,acqShares,newNiExSynergies,newShares,tax})=>(acqEps*newShares-newNiExSynergies)/(1-tax);
export const goodwill=(purchasePrice,bookEquity,writeUps=0,dtl=0)=>purchasePrice-(bookEquity+writeUps-dtl);
// ---- Credit and leveraged finance ----
export const leverage=(debt,ebitda)=>debt/ebitda;
export const fccr=(ebitda,capex,fixedCharges)=>(ebitda-capex)/fixedCharges;
export function lbo({entryEbitda,entryMultiple,leverageX,fees=0,rate,tax=0.25,exitMultiple,years,ebitdaGrowth,fcfConversion=0.5,minCash=0}){
  const ev=entryEbitda*entryMultiple, debt0=entryEbitda*leverageX, uses=ev+fees, equity=uses-debt0;
  let debt=debt0,ebitda=entryEbitda,cumFcf=0;
  for(let y=1;y<=years;y++){ ebitda*=1+ebitdaGrowth; const interest=debt*rate; const fcf=Math.max(0,(ebitda*fcfConversion)-interest*(1-tax)); const pay=Math.min(debt,fcf); debt-=pay; cumFcf+=pay; }
  const exitEv=ebitda*exitMultiple, exitEquity=exitEv-debt;
  return {ev,debt0,uses,equity,exitEbitda:ebitda,exitEv,exitDebt:debt,exitEquity,moic:exitEquity/equity,irr:Math.pow(exitEquity/equity,1/years)-1};
}
export const moic=(proceeds,invested)=>proceeds/invested;
export const irrFromMoic=(m,years)=>Math.pow(m,1/years)-1;
export function sourcesUses({ev,fees,debtTranches,sponsorEquity}){ const uses=ev+fees; const debt=debtTranches.reduce((a,b)=>a+b,0); return {uses,debt,equity:uses-debt,balanced:Math.abs(uses-(debt+(sponsorEquity??uses-debt)))<1e-6}; }
// ---- Consulting math ----
export const marketSize=(...factors)=>factors.reduce((a,b)=>a*b,1);
export const shareOf=(part,total)=>part/total;
export const paybackMonths=(invest,monthlyBenefit)=>invest/monthlyBenefit;
export const lifetimeValue=(arpa,grossMargin,churn)=>arpa*grossMargin/churn;
export const cac=(spend,newCustomers)=>spend/newCustomers;
export const expectedValue=(outcomes)=>outcomes.reduce((a,[p,v])=>a+p*v,0);
export const weightedAverage=(pairs)=>pairs.reduce((a,[w,v])=>a+w*v,0)/pairs.reduce((a,[w])=>a+w,0);
export const sensitivityGrid=(fn,xs,ys)=>ys.map(y=>xs.map(x=>fn(x,y)));
export const round=(x,d=2)=>{ const m=Math.pow(10,d); return Math.round((x+Number.EPSILON)*m)/m; };
// ---- Statement builders ----
export function incomeStatement({rev,cogs,opex,da=0,interest=0,taxRate=0,otherIncome=0}){
  const grossProfit=rev-cogs, ebitda=grossProfit-opex, ebit=ebitda-da, ebt=ebit-interest+otherIncome, tax=Math.max(0,ebt)*taxRate, ni=ebt-tax;
  return {rev,cogs,grossProfit,opex,ebitda,da,ebit,interest,ebt,tax,ni,grossMargin:margin(grossProfit,rev),ebitdaMargin:margin(ebitda,rev),ebitMargin:margin(ebit,rev),netMargin:margin(ni,rev)};
}
export const indirectCfo=({ni,da,dAr=0,dInv=0,dAp=0,otherNonCash=0})=>ni+da+otherNonCash-dAr-dInv+dAp;   // dX = increase in the balance
export const retainedEarningsEnd=(begin,ni,dividends)=>begin+ni-dividends;

// ---- Accounting and analysis (Module 2) ----
// layers: purchase layers in the order bought, oldest first, e.g. [{units:100,cost:10},{units:200,cost:12}] (include opening inventory as the first layer).
export function inventoryCogs(layers,unitsSold,method='fifo'){
  const total=layers.reduce((a,l)=>a+l.units,0); if(unitsSold>total) throw new RangeError('cannot sell more than available');
  if(method==='wavg'){ const cost=layers.reduce((a,l)=>a+l.units*l.cost,0); const avg=cost/total; return {cogs:avg*unitsSold,endingInv:avg*(total-unitsSold),unitCost:avg}; }
  const order=method==='lifo'?[...layers].reverse():layers; let left=unitsSold,cogs=0;
  for(const l of order){ const take=Math.min(left,l.units); cogs+=take*l.cost; left-=take; if(left===0) break; }
  const cost=layers.reduce((a,l)=>a+l.units*l.cost,0); return {cogs,endingInv:cost-cogs};
}
export const eps=(ni,preferredDividends,shares)=>(ni-preferredDividends)/shares;
export const effectiveTaxRate=(taxExpense,pretax)=>taxExpense/pretax;
export const priceVolume=({budgetUnits,budgetPrice,actualUnits,actualPrice})=>({volume:(actualUnits-budgetUnits)*budgetPrice,price:(actualPrice-budgetPrice)*actualUnits,total:actualUnits*actualPrice-budgetUnits*budgetPrice});
export const economicProfit=(nopatV,investedCapital,waccV)=>nopatV-waccV*investedCapital;
export const accrualsRatio=(ni,cfo,avgAssets)=>(ni-cfo)/avgAssets;
export const allowanceRollforward=({begin,provision,writeOffs,recoveries=0})=>begin+provision-writeOffs+recoveries;
export const operatingLeverage=(contribution,ebit)=>contribution/ebit;

// ---- Financial modeling (Module 3) ----
const dayNum=d=>Date.UTC(+d.slice(0,4),+d.slice(5,7)-1,+d.slice(8,10))/86400000;
export const xnpv=(r,flows)=>{ const t0=dayNum(flows[0].date); return flows.reduce((a,x)=>a+x.amt/Math.pow(1+r,(dayNum(x.date)-t0)/365),0); };
export function xirr(flows,lo=-0.99,hi=10){ let a=lo,b=hi,fa=xnpv(a,flows),fb=xnpv(b,flows); if(fa*fb>0) return null; for(let i=0;i<300;i++){ const m=(a+b)/2,fm=xnpv(m,flows); if(Math.abs(fm)<1e-9) return m; if(fa*fm<0){b=m;fb=fm;}else{a=m;fa=fm;} } return (a+b)/2; }
// Revolver: draws when cash would fall below the minimum, repays when there is surplus. cfBefore = cash flow before revolver and sweep.
export function revolver({openCash,openRevolver,cfBefore,minCash}){ const pre=openCash+cfBefore; const draw=Math.max(0,minCash-pre); const repay=Math.min(openRevolver,Math.max(0,pre-minCash)); return {draw,repay,closing:openRevolver+draw-repay,cashEnd:pre+draw-repay}; }
// Term loan with mandatory amortization and an optional cash sweep of surplus cash above the minimum. Interest on the opening balance.
export function termLoanSweep({opening,rate,mandatory,cashAvailable,minCash=0,sweepPct=0}){ const interest=opening*rate; const mand=Math.min(opening,mandatory); const surplus=Math.max(0,cashAvailable-mand-minCash); const sweep=Math.min(opening-mand,surplus*sweepPct); return {interest,mandatory:mand,sweep,closing:opening-mand-sweep}; }
// Interest on the average balance for a loan with a fixed repayment: solves the circularity by iteration. closing = opening - repay.
export function averageBalanceInterest(opening,repay,rate){ const closing=opening-repay; return {interest:(opening+closing)/2*rate,closing}; }
// Net operating losses carried forward. limit = share of taxable income that can be offset (1 = fully).
export function nolSchedule(pretax,rate,openingNol=0,limit=1){ let nol=openingNol; return pretax.map(p=>{ let used=0,added=0; if(p<0){ added=-p; nol+=added; } else { used=Math.min(nol,p*limit); nol-=used; } const taxable=p>0?p-used:0; return {pretax:p,taxable,tax:taxable*rate,used,added,nolEnd:nol}; }); }
// Cohort revenue: customers acquired each period churn at a constant rate. Returns active customers per period (end of period).
export function cohortCustomers(newPerPeriod,churn,start=0){ let c=start; return newPerPeriod.map(n=>{ c=c*(1-churn)+n; return c; }); }
export const utilization=(billableHours,capacityHours)=>billableHours/capacityHours;
export const stepCost=(volume,stepSize,costPerStep)=>Math.ceil(volume/stepSize)*costPerStep;
export function goalSeek(fn,lo,hi,target=0){ let a=lo,b=hi,fa=fn(a)-target,fb=fn(b)-target; if(fa*fb>0) return null; for(let i=0;i<200;i++){ const m=(a+b)/2,fm=fn(m)-target; if(Math.abs(fm)<1e-9) return m; if(fa*fm<0){b=m;fb=fm;}else{a=m;fa=fm;} } return (a+b)/2; }
// ---- Module 5: valuation helpers ----
export function normCdf(x){ const a1=0.319381530,a2=-0.356563782,a3=1.781477937,a4=-1.821255978,a5=1.330274429; const k=1/(1+0.2316419*Math.abs(x)); const poly=k*(a1+k*(a2+k*(a3+k*(a4+k*a5)))); const c=1-Math.exp(-x*x/2)/Math.sqrt(2*Math.PI)*poly; return x>=0?c:1-c; }
export function blackScholes({S,K,r,T,sigma,q=0}){ const d1=(Math.log(S/K)+(r-q+sigma*sigma/2)*T)/(sigma*Math.sqrt(T)); const d2=d1-sigma*Math.sqrt(T); const call=S*Math.exp(-q*T)*normCdf(d1)-K*Math.exp(-r*T)*normCdf(d2); const put=K*Math.exp(-r*T)*normCdf(-d2)-S*Math.exp(-q*T)*normCdf(-d1); return {d1,d2,call,put,deltaCall:Math.exp(-q*T)*normCdf(d1)}; }
export const impliedMultiple=(tv,metric)=>tv/metric;
export const median=a=>{ const s=[...a].sort((x,y)=>x-y); const m=s.length>>1; return s.length%2?s[m]:(s[m-1]+s[m])/2; };
export const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
// ---- Module 7: debt markets and credit ----
export function convexity({face=1000,couponRate,ytm,n,freq=1}){ const c=face*couponRate/freq,y=ytm/freq,N=n*freq; let s=0,p=0; for(let t=1;t<=N;t++){ const cf=c+(t===N?face:0),d=cf/Math.pow(1+y,t); s+=d*t*(t+1); p+=d; } return s/(p*Math.pow(1+y,2)*freq*freq); }
export const forwardRate=(s1,n1,s2,n2)=>Math.pow(Math.pow(1+s2,n2)/Math.pow(1+s1,n1),1/(n2-n1))-1;
export function waterfall(value,claims){ let left=value; return claims.map(c=>{ const paid=Math.min(left,c.amount); left-=paid; return {name:c.name,amount:c.amount,paid,recovery:c.amount?paid/c.amount:0}; }); }
export const expectedLoss=(pd,lgd,ead=1)=>pd*lgd*ead;
export const dscr=(cfads,debtService)=>cfads/debtService;
export function loanYield({price=100,coupon,years,redemption=100}){ const flows=[-price]; for(let t=1;t<=years;t++) flows.push(coupon+(t===years?redemption:0)); return irr(flows); }
export const swapFixedRate=(dfs)=>(1-dfs[dfs.length-1])/dfs.reduce((a,b)=>a+b,0);

// ---- Leveraged finance and private equity (Module 8) ----
// Year-by-year LBO debt schedule: free cash flow = EBITDA x conv less after-tax interest, all swept to repay debt.
export function lboSchedule({ebitda0,growth,debt0,rate,tax=0.25,conv=0.5,years}){
  const rows=[]; let debt=debt0,e=ebitda0;
  for(let y=1;y<=years;y++){ e*=1+growth; const interest=debt*rate; const fcf=Math.max(0,e*conv-interest*(1-tax)); const pay=Math.min(debt,fcf); debt-=pay; rows.push({y,ebitda:e,interest,fcf,pay,debt}); }
  return rows;
}
// Fund economics: management fee on commitments each year, carry above a preferred return on a whole-fund (European) basis with full catch-up.
export function fundNet({commit,feePct,years,grossProceeds,carryPct=0.2,hurdle=0.08}){
  const fees=commit*feePct*years; const invested=commit-fees; const profit=grossProceeds-commit; // LP contributes commit; fees come out of it
  const pref=commit*(Math.pow(1+hurdle,years)-1);
  let carry=0; if(profit>pref){ carry=Math.min(profit*carryPct, profit-pref); }   // full catch-up: GP takes carryPct of all profit once LP has the pref
  const lpProceeds=grossProceeds-carry;
  return {fees,invested,profit,pref,carry,lpProceeds,netMoic:lpProceeds/commit,netIrr:Math.pow(lpProceeds/commit,1/years)-1,grossMoic:grossProceeds/invested};
}
// ---- Pricing for a trade business ----
export const marginFromPrice=(cost,price)=>{ if(!(price>0)) throw new RangeError('price must be above zero'); return (price-cost)/price; };
export const markupFromPrice=(cost,price)=>{ if(!(cost>0)) throw new RangeError('cost must be above zero'); return (price-cost)/cost; };
export const markupToMargin=(m)=>m/(1+m);
export const marginToMarkup=(g)=>{ if(g>=1) throw new RangeError('margin must be below 100%'); return g/(1-g); };
export const priceForMargin=(cost,g)=>{ if(g>=1) throw new RangeError('margin must be below 100%'); return cost/(1-g); };
// True cost of a billable hour. wage $/hr, burden as a fraction of wages, paidHours a year, efficiency = billable share of paid hours,
// overhead $ a year carried by this technician, margin = target net margin on labor revenue.
export function laborRate({wage,burden,paidHours,efficiency,overhead,margin}){
  if(!(paidHours>0)||!(efficiency>0)||efficiency>1) throw new RangeError('paid hours and billable share must be positive, billable share at most 100%');
  if(margin>=1) throw new RangeError('margin must be below 100%');
  const loaded=wage*(1+burden), billable=paidHours*efficiency;
  const laborPerBillable=loaded*paidHours/billable, overheadPerBillable=overhead/billable, breakEven=laborPerBillable+overheadPerBillable;
  return {loaded,billable,laborPerBillable,overheadPerBillable,breakEven,target:breakEven/(1-margin)};
}
// ---- Personal finance ----
// Monthly rate from a yearly rate that compounds m times a year (m = 12 in the US, 2 for Canadian fixed-rate mortgages).
export const monthlyRate=(apr,m=12)=>Math.pow(1+apr/m,m/12)-1;
// Monthly rate from a yearly rate that is an effective annual return.
export const monthlyFromEffective=(annual)=>Math.pow(1+annual,1/12)-1;
// Month-by-month schedule for a loan with a fixed payment plus an optional extra amount. The last payment is smaller.
export function amortSchedule(principal,r,payment,extra=0,maxMonths=1200){
  const rows=[]; let bal=principal;
  if(payment+extra<=bal*r+1e-9&&r>0) return {rows,never:true};
  for(let t=1;t<=maxMonths&&bal>1e-8;t++){
    const interest=bal*r, pay=Math.min(bal+interest,payment+extra), princ=pay-interest; bal-=princ;
    rows.push({t,payment:pay,interest,principal:princ,balance:bal<1e-8?0:bal});
  }
  return {rows,never:bal>1e-6};
}
// Growth of a starting amount plus equal monthly deposits (end of month) at an effective yearly return.
export function investGrowth({start,monthly,rate,years}){
  const i=monthlyFromEffective(rate), out=[]; let bal=start, put=start;
  for(let m=1;m<=Math.round(years*12);m++){ bal=bal*(1+i)+monthly; put+=monthly; if(m%12===0||m===Math.round(years*12)) out.push({year:m/12,balance:bal,contributed:put,growth:bal-put}); }
  return out;
}
export function investFV({start,monthly,rate,years}){
  const i=monthlyFromEffective(rate), n=Math.round(years*12);
  return i===0?start+monthly*n:start*Math.pow(1+i,n)+monthly*(Math.pow(1+i,n)-1)/i;
}
// Monthly deposit needed to reach a target from a starting balance.
export function monthlyToReach({target,start,rate,years}){
  const i=monthlyFromEffective(rate), n=Math.round(years*12), grown=start*Math.pow(1+i,n);
  const gap=target-grown; if(gap<=0) return 0;
  return i===0?gap/n:gap*i/(Math.pow(1+i,n)-1);
}
export const inflate=(amount,rate,years)=>amount*Math.pow(1+rate,years);
export const todaysDollars=(amount,rate,years)=>amount/Math.pow(1+rate,years);
export function retirement({age,retireAge,savings,monthly,rate,inflation,spending,otherIncome=0,withdrawal}){
  const years=retireAge-age, fvNominal=investFV({start:savings,monthly,rate,years});
  const needAnnualFuture=inflate(Math.max(0,spending-otherIncome),inflation,years), need=needAnnualFuture/withdrawal;
  const gap=Math.max(0,need-fvNominal);
  const extra=monthlyToReach({target:need,start:savings,rate,years})-monthly;
  return {years,projected:fvNominal,projectedToday:todaysDollars(fvNominal,inflation,years),need,needToday:todaysDollars(need,inflation,years),needAnnualFuture,gap,extraMonthly:Math.max(0,extra),onTrack:fvNominal>=need,incomeAtWithdrawal:fvNominal*withdrawal,incomeToday:todaysDollars(fvNominal*withdrawal,inflation,years)};
}
export function emergencyFund({expenses,months,saved,monthly}){
  const target=expenses*months, gap=Math.max(0,target-saved);
  return {target,gap,monthsToGoal:gap===0?0:(monthly>0?Math.ceil(gap/monthly-1e-9):null),coverMonths:expenses>0?saved/expenses:null};
}
export function netWorth({assets,liabilities}){
  const a=assets.reduce((x,y)=>x+y,0), l=liabilities.reduce((x,y)=>x+y,0);
  return {assets:a,liabilities:l,netWorth:a-l,debtToAssets:a>0?l/a:null};
}
export const budgetSplit=(income,needs,wants,savings)=>({needs:income*needs,wants:income*wants,savings:income*savings});
