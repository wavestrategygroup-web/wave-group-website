// Module 5: Valuation (days 121-150). Days 121-147 authored here; 148-150 are generated review/exam days. All companies are fictional. Keys computed from academy/engine/fin.mjs.
import {L} from './dsl.mjs';
import * as f from '../../academy/engine/fin.mjs';
const R=(x,d=2)=>f.round(x,d), P=(x,d=2)=>f.round(x*100,d), $=n=>'$'+Math.round(n).toLocaleString('en-US');
export const lessons=[];
const add=(...a)=>lessons.push(L(...a));

// ---------- Day 121 ----------
{ const px=25, sh=40, debt=300, cash=80, mi=20, ebitda=155, rev=1000, ni=60; const mc=px*sh; const ev=f.enterpriseValue({marketCap:mc,debt,cash,minority:mi}); const nd=debt-cash; const ev9=9*ebitda; const eq9=f.evToEquity({ev:ev9,debt,cash,minority:mi});
add(121,'What valuation is: intrinsic and relative value',{kind:'F',skills:['val.basics'],
 obj:['Distinguish intrinsic (DCF) from relative (multiples) valuation.','Move between enterprise value and equity value.','Calculate common multiples from market data.'],
 teach:[
  'Valuation estimates what a business is worth. There are two families of method. Intrinsic valuation (the discounted cash flow, DCF) values the business from its own future cash flows. Relative valuation (multiples) values it by what the market pays for similar businesses.',
  'Neither is the truth; each is an estimate with a margin of error. Professionals use several methods and look for where they agree. A single number from a single method should make you suspicious.',
  'Two measures of value matter. Equity value (market capitalization) belongs to shareholders: share price × shares. Enterprise value (EV) is the value of the whole operating business to all capital providers: equity value + debt − cash + minority interest + preferred shares.',
  'Use EV for measures that come before interest (revenue, EBITDA, EBIT) because those profits belong to all capital providers. Use equity value for measures after interest (earnings, book value). Mixing them is a classic error: EV ÷ net income compares unlike things.',
  'With a $25 share price and 40 million shares, market cap is $1,000 million. Add debt of $300 million and minority interest of $20 million and subtract cash of $80 million: EV is $1,240 million. With EBITDA of $155 million, EV/EBITDA is 8.0×; P/E on earnings of $60 million is 16.7×.',
  `Worked example: price $10, 50 million shares, debt $100 million, cash $20 million. Market cap $500 million; EV = 500 + 100 − 20 = $580 million. EBITDA $58 million gives EV/EBITDA of 10.0×.`],
 kc:[
  ['Intrinsic valuation values a business from:','Its own future cash flows',['Peer prices only','Book value only','Tax paid'],'The DCF approach.'],
  ['Enterprise value equals:','Equity value + debt − cash + minority + preferred',['Equity value only','Debt only','Revenue × 2'],'Value to all capital providers.'],
  ['EV multiples pair with:','Metrics before interest such as EBITDA',['Net income','Dividends per share','EPS'],'Both belong to all capital providers.'],
  ['P/E pairs equity value with:','Earnings after interest',['EBITDA','Revenue','Capex'],'Both belong to shareholders.'],
  ['A sensible approach to valuation is to:','Use several methods and compare',['Trust one number','Avoid multiples','Ignore the market'],'Triangulate.'],
  ['Net debt equals:','Debt − cash',['Debt + cash','Cash − debt','Equity − debt'],'Debt less cash.']],
 case:{title:'Valuation basics at Pembroke Industries (fictional)',scenario:'Pembroke trades at $25 a share with 40 million shares. Debt is $300 million, cash $80 million and minority interest $20 million. Revenue is $1,000 million, EBITDA $155 million and net income $60 million. Round to 2 decimals ($ million).',
  items:[['Market capitalization ($m)',mc,'$25 × 40 million.'],['Net debt ($m)',nd,'$300 − $80.'],['Enterprise value ($m)',ev,'$1,000 + $300 − $80 + $20.'],['EV/EBITDA (x)',R(ev/ebitda),'$1,240 ÷ $155.'],['EV/Revenue (x)',R(ev/rev),'$1,240 ÷ $1,000.'],['P/E (x)',R(mc/ni),'$1,000 ÷ $60.'],['Equity value if the business were worth 9× EBITDA ($m)',eq9,'$1,395 − $300 + $80 − $20.'],['Value per share at 9× EBITDA ($)',R(eq9/sh),'$1,155 ÷ 40.']],
  w:['In 100 words or fewer: a client asks whether the $1,240 million figure or the $1,000 million figure is the "value" of Pembroke. Explain the difference.',[['equity',2,'Explains market cap is the value of equity.'],['enterprise',2,'Explains EV is the whole operating business including debt.'],['use',2,'Says which multiples pair with which.']]]},
 x:{brief:'Build a valuation bridge in Excel. Put share price, shares, debt, cash, minority interest, revenue, EBITDA and net income in blue inputs. Calculate market cap, net debt, EV, EV/EBITDA, EV/Revenue and P/E. Add an implied valuation block: a target EV/EBITDA input, implied EV, equity value and value per share. Then change the target multiple to 10 and note the value per share; restore 9.',
   acc:`EV is ${$(ev)} million and EV/EBITDA is ${R(ev/ebitda)}x.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Enterprise value',expected:ev},{cell:'B11',label:'EV/EBITDA',expected:ev/ebitda,tolerance:{abs:0.01}}]},scenario:{targetMultiple:10,expectedPerShare:(10*ebitda-debt+cash-mi)/sh}},
 exam:{title:'Valuation arithmetic',items:[
  ['Price $10, 50 million shares. Market cap ($m)?',500,'$10 × 50.'],
  ['Debt $100m, cash $20m. EV ($m)?',580,'$500 + $100 − $20.'],
  ['EBITDA $58m. EV/EBITDA (x)?',10,'$580 ÷ $58.'],
  ['Equity value at 9× EBITDA ($m)?',442,'$522 − $100 + $20.']],
  w:['In 75 words or fewer: why should EV multiples not be applied to net income?',[['mismatch',2,'Explains EV includes debt but net income is after interest.'],['pairing',2,'Notes EV pairs with EBITDA or EBIT.']]]}});
}

// ---------- Day 122 ----------
{ const rev=2000, ebitda=400, da=100, capex=130, dn=20, t=.25; const ebit=ebitda-da; const nopat=f.nopat(ebit,t); const fcf=f.fcff({ebit,tax:t,da,capex,dNwc:dn}); const fcf30=f.fcff({ebit,tax:.30,da,capex,dNwc:dn}); const fcfC=f.fcff({ebit,tax:t,da,capex:160,dNwc:dn}); const reinv=(capex-da+dn)/nopat;
add(122,'Free cash flow to the firm (FCFF)',{kind:'F',skills:['val.fcff'],
 obj:['Build unlevered free cash flow from EBIT.','Explain why interest is excluded.','Calculate cash conversion and the reinvestment rate.'],
 teach:[
  'A DCF discounts free cash flow to the firm (FCFF): the cash the operating business generates for all capital providers, after tax and after the investment needed to sustain growth, before any financing payments.',
  'FCFF = EBIT × (1 − tax rate) + depreciation and amortization − capital expenditure − increase in net working capital. The first term is NOPAT, operating profit after tax as if the firm had no debt. Interest is left out because the cost of debt is already in the discount rate.',
  'Taxes are computed on EBIT, not on profit after interest, so the free cash flow is "unlevered". The tax benefit of interest shows up in the after-tax cost of debt inside WACC. Counting it in both places double counts it.',
  'With revenue of $2,000, EBITDA of $400 and D&A of $100, EBIT is $300 and NOPAT $225 at 25% tax. Add back $100 of D&A, deduct capex of $130 and a working capital increase of $20, and FCFF is $175. That is 78% of NOPAT.',
  'The reinvestment rate = (capex − D&A + increase in working capital) ÷ NOPAT shows how much of profit is ploughed back: here (130 − 100 + 20) ÷ 225 = 22%. Growth needs reinvestment, so check that forecast growth and reinvestment tell a consistent story.',
  `Worked example: EBIT $100, tax 25%, D&A $30, capex $40, working capital increase $10. NOPAT $75; FCFF = 75 + 30 − 40 − 10 = $55. Reinvestment rate = (40 − 30 + 10) ÷ 75 = 26.7%.`],
 kc:[
  ['FCFF excludes interest because:','The cost of debt is in the discount rate',['Interest is zero','Interest is tax free','Debt is ignored'],'It avoids double counting.'],
  ['FCFF starts from:','EBIT × (1 − tax)',['Net income','Revenue','Dividends'],'NOPAT.'],
  ['Depreciation is added back because it is:','A non-cash expense',['A cash cost','A tax','Interest'],'It reduced EBIT without cash leaving.'],
  ['An increase in working capital:','Reduces free cash flow',['Increases it','Is ignored','Is a tax'],'It absorbs cash.'],
  ['Tax in FCFF is computed on:','EBIT',['Net income','EBITDA','Revenue'],'Unlevered tax.'],
  ['The reinvestment rate shows:','The share of NOPAT reinvested in the business',['The tax rate','The interest rate','The dividend'],'Capex net of D&A plus working capital, over NOPAT.']],
 case:{title:'Free cash flow at Redstone Fabrication (fictional)',scenario:'Redstone has revenue of $2,000 ($m), EBITDA of $400, D&A of $100, capex of $130 and a working capital increase of $20. The tax rate is 25%. Round to 2 decimals.',
  items:[['EBIT ($m)',ebit,'$400 − $100.'],['NOPAT ($m)',nopat,'$300 × 75%.'],['FCFF ($m)',fcf,'$225 + $100 − $130 − $20.'],['FCFF as a share of EBITDA (%)',P(fcf/ebitda),'$175 ÷ $400.'],['FCFF as a share of NOPAT (%)',P(fcf/nopat),'$175 ÷ $225.'],['Reinvestment rate (%)',P(reinv),'(130 − 100 + 20) ÷ 225.'],['FCFF if the tax rate is 30% ($m)',R(fcf30),'$300 × 70% + $100 − $130 − $20.'],['FCFF if capex rises to $160 ($m)',fcfC,'Recompute with capex of $160.']],
  w:['In 100 words or fewer: the owner says "our free cash flow is our net income". Explain the difference.',[['definition',2,'Defines FCFF as unlevered cash after reinvestment.'],['difference',2,'Explains net income is after interest and is accrual-based.'],['numbers',2,'Uses a number from the case.']]]},
 x:{brief:'Build an FCFF bridge in Excel. Put revenue, EBITDA, D&A, capex, working capital increase and tax rate in blue inputs. Calculate EBIT, NOPAT, FCFF, FCFF as a share of EBITDA and NOPAT, and the reinvestment rate. Then change the tax rate to 30% and note the FCFF; restore 25%.',
   acc:`FCFF is ${fcf} ($m) and the reinvestment rate is ${P(reinv)}%.`,key:{sheet:'Model',cells:[{cell:'B12',label:'FCFF',expected:fcf},{cell:'B15',label:'Reinvestment rate (decimal)',expected:reinv,tolerance:{abs:0.0005}}]},scenario:{taxRate:.30,expectedFcff:fcf30}},
 exam:{title:'FCFF arithmetic',items:[
  ['EBIT $100, tax 25%. NOPAT ($)?',75,'$100 × 75%.'],
  ['D&A $30, capex $40, working capital increase $10. FCFF ($)?',55,'$75 + $30 − $40 − $10.'],
  ['Net reinvestment ($)?',20,'$40 − $30 + $10.'],
  ['Reinvestment rate (%)?',R(20/75*100),'$20 ÷ $75.']],
  w:['In 75 words or fewer: why is interest not deducted in FCFF?',[['discount rate',2,'Explains debt cost is in WACC.'],['double counting',2,'Notes deducting it would count it twice.']]]}});
}

// ---------- Day 123 ----------
function proj(){ const g=[.10,.08,.06,.05,.04], m=[.18,.185,.19,.195,.20]; const da=.05, cx=.06, nw=.10, t=.25; let rev=1000, prev=1000; const rows=[]; for(let i=0;i<5;i++){ const r0=rev; rev*=1+g[i]; const ebitda=rev*m[i]; const d=rev*da; const ebit=ebitda-d; const cap=rev*cx; const dn=(rev-r0)*nw; const fcf=f.fcff({ebit,tax:t,da:d,capex:cap,dNwc:dn}); rows.push({rev,ebitda,ebit,d,cap,dn,fcf,nopat:ebit*(1-t)}); } return rows; }
{ const rows=proj(); const cagr=Math.pow(rows[4].rev/1000,1/5)-1; const sumF=rows.reduce((a,r)=>a+r.fcf,0); const reinv5=(rows[4].cap-rows[4].d+rows[4].dn)/rows[4].nopat;
add(123,'Forecasting for a DCF: growth fade and margin drivers',{kind:'F',skills:['val.forecast'],
 obj:['Forecast revenue with a growth rate that fades toward a sustainable level.','Drive margins, capex and working capital from simple ratios.','Check that the forecast produces sensible cash flows.'],
 teach:[
  'A DCF is only as good as its forecast. The usual explicit period is five to ten years, long enough for growth and margins to settle at levels that can be sustained. After that, the terminal value takes over.',
  'Forecast revenue growth as a fade: fast early growth that declines toward the long-run growth rate of the economy. For example 10%, 8%, 6%, 5% and 4%. Abrupt jumps in growth need an explanation. Compound growth over five years shows the total change: a 1,000 business growing as above reaches about 1,375.',
  'Drive costs with ratios you can defend: EBITDA margin (with a path toward a target based on peers), D&A as a percentage of revenue, capex as a percentage of revenue, and net working capital as a percentage of revenue so that growth consumes cash. Link them to history.',
  'Check the result. Is free cash flow growing faster than revenue because margins expand? Is that plausible? Does capex exceed D&A while the company grows, as it must? Look at FCFF as a share of NOPAT: reinvestment should fall as growth slows, but not to zero.',
  'Write down the story behind the numbers in a sentence per driver. If you cannot explain why the margin goes from 18% to 20%, the assumption is not ready. Keep one place for all assumptions so they can be reviewed and flexed.',
  `Worked example: revenue $100 growing 10% then 8%. Year 1 revenue $110; year 2 $118.80. With a 20% EBITDA margin, year 2 EBITDA is $23.76. Working capital at 10% of revenue absorbs $0.88 of cash in year 2 (10% × $8.80 increase).`],
 kc:[
  ['Revenue growth in a DCF forecast typically:','Fades toward a sustainable rate',['Accelerates forever','Is constant at 20%','Is random'],'Growth cannot outpace the economy forever.'],
  ['Working capital as a percentage of revenue means growth:','Consumes cash',['Releases cash','Has no effect','Raises tax'],'More sales need more receivables and inventory.'],
  ['Capex should exceed D&A when a firm is:','Growing',['Shrinking','Closing','Idle'],'Growth needs net investment.'],
  ['A margin assumption should be:','Supported by history and peers',['A guess','Secret','Always rising'],'It must be defensible.'],
  ['The reinvestment rate as growth slows should:','Fall but not to zero',['Rise','Be negative forever','Be ignored'],'Some reinvestment sustains the business.'],
  ['Assumptions should be kept:','In one reviewable place',['In many cells','Hidden','In formulas'],'So they can be flexed.']],
 case:{title:'Forecast for Lakeview Appliances (fictional)',scenario:'Lakeview has revenue of $1,000 ($m). Growth fades 10%, 8%, 6%, 5%, 4%. EBITDA margin rises 18.0%, 18.5%, 19.0%, 19.5%, 20.0%. D&A is 5% of revenue, capex 6%, working capital 10% of revenue, tax 25%. Round to 2 decimals.',
  items:[['Year 1 revenue ($m)',R(rows[0].rev),'$1,000 × 1.10.'],['Year 5 revenue ($m)',R(rows[4].rev),'Compounded through five years.'],['Revenue CAGR over five years (%)',P(cagr),'(Year 5 ÷ $1,000)^(1/5) − 1.'],['Year 5 EBITDA ($m)',R(rows[4].ebitda),'Year 5 revenue × 20%.'],['Year 1 FCFF ($m)',R(rows[0].fcf),'NOPAT + D&A − capex − change in working capital.'],['Year 5 FCFF ($m)',R(rows[4].fcf),'Same calculation for year 5.'],['Sum of five years of FCFF ($m)',R(sumF),'Sum of the yearly FCFF.'],['Year 5 reinvestment rate (%)',P(reinv5),'(Capex − D&A + working capital increase) ÷ NOPAT.']],
  w:['In 100 words or fewer: the CEO insists on 15% growth for all five years. How would you respond?',[['evidence',2,'Asks for evidence and compares with history and market size.'],['mechanics',2,'Notes the effect on reinvestment and margins.'],['alternative',2,'Offers a scenario rather than the base case.']]]},
 x:{brief:'Build a five-year DCF forecast in Excel. Put growth, EBITDA margin, D&A, capex, working capital percentages and tax in blue inputs by year. Calculate revenue, EBITDA, D&A, EBIT, NOPAT, capex, working capital change and FCFF for each year, the CAGR and the year 5 reinvestment rate. Then change year 1 growth to 15% and note year 1 FCFF; restore 10%.',
   acc:`Year 5 revenue is ${R(rows[4].rev)} and year 5 FCFF is ${R(rows[4].fcf)} ($m).`,key:{sheet:'Model',cells:[{cell:'F6',label:'Year 5 revenue',expected:rows[4].rev,tolerance:{abs:0.05}},{cell:'F14',label:'Year 5 FCFF',expected:rows[4].fcf,tolerance:{abs:0.05}}]},scenario:{year1Growth:.15,expectedYear1Fcff:(()=>{ const r=1150, e=r*.18, d=r*.05, c=r*.06, n=(r-1000)*.10; return f.fcff({ebit:e-d,tax:.25,da:d,capex:c,dNwc:n}); })()}},
 exam:{title:'Forecast arithmetic',items:[
  ['Revenue $100 grows 10% then 8%. Year 2 revenue ($)?',118.8,'$100 × 1.10 × 1.08.'],
  ['EBITDA margin 20%. Year 2 EBITDA ($)?',23.76,'$118.80 × 20%.'],
  ['Working capital 10% of revenue. Year 2 increase ($)?',0.88,'10% × ($118.80 − $110).'],
  ['Revenue CAGR over two years (%)?',R((Math.sqrt(1.188)-1)*100),'(1.188)^(1/2) − 1.']],
  w:['In 75 words or fewer: why should growth fade rather than stay constant?',[['sustainability',2,'Explains growth cannot exceed the economy forever.'],['realism',2,'Notes competition and size limit growth.']]]}});
}

// ---------- Day 124 ----------
{ const fcfs=[150,165,180,190,200], r=.09, g=.025, ebitda5=500; const d=f.dcf({fcfs,r,g}); const d3=f.dcf({fcfs,r,g:.03}); const impMult=f.impliedMultiple(d.tv,ebitda5);
add(124,'Terminal value: the perpetuity growth method',{kind:'F',skills:['val.tv_gordon'],
 obj:['Calculate terminal value with the perpetuity growth formula.','Discount it and measure its share of enterprise value.','Convert it into an implied exit multiple as a check.'],
 teach:[
  'A business is expected to keep operating beyond the forecast period. The terminal value (TV) captures all cash flows after the last forecast year. It is usually the largest part of a DCF, often 60 to 80% of enterprise value, so it deserves the most scrutiny.',
  'The perpetuity growth method assumes the final year\'s free cash flow grows at a constant rate g forever: TV = FCFF(N) × (1 + g) ÷ (r − g). With final-year FCFF of $200, WACC of 9% and growth of 2.5%, TV = 200 × 1.025 ÷ 0.065 = $3,153.8.',
  'TV is a value at year N, so discount it back N years: $3,153.8 ÷ 1.09⁵ = $2,049.8. Add the present value of the five forecast cash flows ($680.1) to get an enterprise value of about $2,729.9.',
  'The growth rate must be below the discount rate and in line with long-run nominal growth of the economy, usually 2 to 3%. A rate above the economy\'s growth implies the company eventually becomes larger than the economy. Small changes matter: raising g from 2.5% to 3% lifts TV by about 9%.',
  'Check the result with an implied multiple. TV of $3,154 on year 5 EBITDA of $500 is 6.3× EBITDA. If comparable companies trade at 9×, ask whether the growth or WACC assumptions are too conservative, or whether the peers are richer for good reasons.',
  `Worked example: FCFF in year 5 is $100, WACC 10%, g 2%. TV = 100 × 1.02 ÷ 0.08 = $1,275. Discounted five years at 10% (÷ 1.6105) it is $791.7.`],
 kc:[
  ['Terminal value captures:','Cash flows after the forecast period',['Past cash flows','Only year 1','Tax'],'The long-run value.'],
  ['The perpetuity growth formula is:','FCFF × (1 + g) ÷ (r − g)',['FCFF ÷ (r + g)','FCFF × r × g','FCFF ÷ g'],'Gordon growth.'],
  ['The growth rate g must be:','Below the discount rate and near long-run growth',['Above r','10%','Zero always'],'It cannot exceed the economy forever.'],
  ['The TV is discounted:','N years back to today',['Zero years','One year','Never'],'It is a year-N value.'],
  ['A high terminal value share (over 80%) means:','The valuation relies on distant assumptions',['The model is exact','No risk','No growth'],'Scrutinize it.'],
  ['An implied exit multiple helps to:','Cross-check the growth assumption',['Hide TV','Set the tax','Raise g'],'Compare with market multiples.']],
 case:{title:'Terminal value for Harmon Textiles (fictional)',scenario:'Harmon\'s forecast free cash flows for years 1 to 5 are $150, $165, $180, $190 and $200 ($m). WACC is 9% and terminal growth 2.5%. Year 5 EBITDA is $500. Round to 2 decimals.',
  items:[['Terminal value at year 5 ($m)',R(d.tv),'$200 × 1.025 ÷ 0.065.'],['PV of the terminal value ($m)',R(d.pvTv),'TV ÷ 1.09⁵.'],['PV of the five forecast cash flows ($m)',R(d.sumPvFcf),'Sum of FCFF discounted at 9%.'],['Enterprise value ($m)',R(d.ev),'PV of flows + PV of TV.'],['Terminal value share of EV (%)',P(d.tvShare),'PV of TV ÷ EV.'],['Implied TV/EBITDA (x)',R(impMult),'$3,153.8 ÷ $500.'],['Terminal value if g is 3% ($m)',R(d3.tv),'$200 × 1.03 ÷ 0.06.'],['Enterprise value if g is 3% ($m)',R(d3.ev),'Recompute with g of 3%.']],
  w:['In 100 words or fewer: the buyer says 3% growth is "conservative". How do you test the growth assumption?',[['benchmark',2,'Compares g with long-run nominal growth.'],['implied multiple',2,'Uses the implied multiple as a cross-check.'],['sensitivity',2,'Shows the effect on EV.']]]},
 x:{brief:'Build a terminal value calculator in Excel. Put the five free cash flows, WACC, terminal growth and year 5 EBITDA in blue inputs. Calculate each year\'s PV with a discount factor row, the TV, PV of TV, sum of PVs, EV, TV share and implied TV/EBITDA. Then change growth to 3% and note the EV; restore 2.5%.',
   acc:`EV is ${R(d.ev)} ($m) and the terminal value share is ${P(d.tvShare)}%.`,key:{sheet:'Model',cells:[{cell:'B14',label:'Enterprise value',expected:d.ev,tolerance:{abs:0.5}},{cell:'B15',label:'TV share of EV (decimal)',expected:d.tvShare,tolerance:{abs:0.001}}]},scenario:{growth:.03,expectedEv:d3.ev}},
 exam:{title:'Terminal value arithmetic',items:[
  ['FCFF year 5 $100, r 10%, g 2%. TV ($)?',1275,'$100 × 1.02 ÷ 0.08.'],
  ['Discount factor for 5 years at 10%?',R(1/1.61051,4),'1 ÷ 1.1⁵.'],
  ['PV of TV ($)?',R(1275/1.61051),'$1,275 ÷ 1.6105.'],
  ['TV if g is 3% ($)?',R(100*1.03/.07),'$100 × 1.03 ÷ 0.07.']],
  w:['In 75 words or fewer: why is the terminal value the most scrutinized part of a DCF?',[['size',2,'Explains it is usually most of the value.'],['sensitivity',2,'Notes it depends on distant, uncertain assumptions.']]]}});
}

// ---------- Day 125 ----------
{ const fcfs=[150,165,180,190,200], r=.09, ebitda5=500; const dG=f.dcf({fcfs,r,g:.025}); const dM=f.dcf({fcfs,r,exitMultiple:8,terminalMetric:ebitda5}); const ig=f.impliedGrowth(dM.tv,fcfs[4],r); const d7=f.dcf({fcfs,r,exitMultiple:7,terminalMetric:ebitda5}); const diff=dM.ev-dG.ev;
add(125,'Terminal value: the exit multiple method',{kind:'F',skills:['val.tv_multiple'],
 obj:['Calculate terminal value from an exit multiple.','Back out the implied perpetual growth rate.','Compare the two terminal value methods and reconcile them.'],
 teach:[
  'The exit multiple method values the business at the end of the forecast as if it were sold: TV = final-year EBITDA × an exit multiple taken from comparable companies. With year 5 EBITDA of $500 and a multiple of 8×, TV is $4,000.',
  'It is quick and anchored to the market, but it imports the market\'s mood into a DCF, which is meant to be independent of it. If peers are priced at a peak, the exit multiple bakes that peak into your value. Use the long-run average or a conservative figure.',
  'Check it with the implied growth rate: g = (TV × r − FCFF) ÷ (TV + FCFF). For TV of $4,000, FCFF of $200 and r of 9%, g = (360 − 200) ÷ 4,200 = 3.8%. That is above long-run growth, so an 8× multiple looks generous compared with the perpetuity method.',
  'Use both methods and compare. The perpetuity method gave an EV of about $2,730; the 8× exit gives $3,280 (the TV is higher by $846 at year 5). A gap this size should be explained. If the multiple method gives a much higher value, challenge the multiple; if lower, challenge g or WACC.',
  'Be consistent about discounting: with year-end cash flows, discount the exit-multiple TV N years. State the multiple and why: "8× is the median of five peers over the last cycle". Show a sensitivity of EV to the multiple, since each turn of EBITDA is worth many dollars.',
  `Worked example: year 5 EBITDA $100; exit multiple 7×; FCFF $50; WACC 10%. TV = $700. Implied g = (700 × 0.10 − 50) ÷ (700 + 50) = 20 ÷ 750 = 2.7%, a reasonable long-run rate.`],
 kc:[
  ['The exit multiple method sets TV equal to:','Final-year EBITDA × a multiple',['FCFF ÷ r','Revenue × 2','Net income ÷ g'],'It prices the end-of-period sale.'],
  ['A risk of the method is that it:','Imports market pricing into an intrinsic value',['Ignores EBITDA','Uses no data','Raises growth'],'DCF should be independent.'],
  ['The implied growth rate is calculated from:','TV, FCFF and the discount rate',['Revenue only','Tax only','Equity only'],'Gordon formula solved for g.'],
  ['If implied g exceeds long-run growth:','The multiple may be too high',['The multiple is too low','Growth is zero','Tax is zero'],'The assumption is aggressive.'],
  ['A sensible practice is to:','Use both methods and reconcile them',['Use neither','Use only one without a check','Ignore differences'],'Cross-checks improve confidence.'],
  ['Each turn of exit multiple is worth:','EBITDA × discount factor in EV',['Nothing','The tax rate','Debt'],'It scales with EBITDA.']],
 case:{title:'Exit multiple for Harmon Textiles (fictional)',scenario:'Same forecast as before: free cash flows $150, $165, $180, $190 and $200 ($m), WACC 9%, year 5 EBITDA $500. Peers trade at a median of 8× EBITDA. The perpetuity growth method (2.5%) gave an EV of about $2,730. Round to 2 decimals.',
  items:[['Terminal value at 8× EBITDA ($m)',dM.tv,'$500 × 8.'],['PV of the terminal value ($m)',R(dM.pvTv),'$4,000 ÷ 1.09⁵.'],['Enterprise value using the exit multiple ($m)',R(dM.ev),'PV of flows + PV of TV.'],['Implied perpetual growth rate (%)',P(ig),'($4,000 × 9% − $200) ÷ ($4,000 + $200).'],['Enterprise value using perpetuity growth ($m)',R(dG.ev),'From the previous lesson.'],['Difference between the two methods ($m)',R(diff),'Exit-multiple EV minus perpetuity EV.'],['Terminal value share of EV with the exit multiple (%)',P(dM.tvShare),'PV of TV ÷ EV.'],['Enterprise value at a 7× exit multiple ($m)',R(d7.ev),'Recompute with TV of $3,500.']],
  w:['In 100 words or fewer: explain why the two methods differ and which one you would lean on.',[['gap',2,'Explains the gap through implied growth.'],['judgment',2,'Chooses a method or range with a reason.'],['numbers',2,'Uses implied g or EV values correctly.']]]},
 x:{brief:'Build an exit multiple TV model in Excel. Put the five free cash flows, WACC, year 5 EBITDA, exit multiple and a perpetuity growth rate in blue inputs. Calculate both TVs, both EVs, the implied growth from the multiple, the implied multiple from the growth method and the difference. Then change the exit multiple to 7 and note the EV; restore 8.',
   acc:`EV at 8x is ${R(dM.ev)} ($m); implied growth is ${P(ig)}%.`,key:{sheet:'Model',cells:[{cell:'B14',label:'EV using exit multiple',expected:dM.ev,tolerance:{abs:0.5}},{cell:'B16',label:'Implied growth (decimal)',expected:ig,tolerance:{abs:0.0005}}]},scenario:{exitMultiple:7,expectedEv:d7.ev}},
 exam:{title:'Exit multiple arithmetic',items:[
  ['Year 5 EBITDA $100, exit multiple 7×. TV ($)?',700,'$100 × 7.'],
  ['FCFF $50, r 10%. Implied g (%)?',R((700*.1-50)/(700+50)*100),'($70 − $50) ÷ $750.'],
  ['Discount factor for 5 years at 10%?',R(1/1.61051,4),'1 ÷ 1.1⁵.'],
  ['PV of the TV ($)?',R(700/1.61051),'$700 ÷ 1.6105.']],
  w:['In 75 words or fewer: why check an exit multiple with an implied growth rate?',[['sanity',2,'Explains it tests whether the multiple implies sensible growth.'],['consistency',2,'Notes it links the two TV methods.']]]}});
}

// ---------- Day 126 ----------
{ const fcfs=[120,135,150,160,170], r=.085, g=.025; const d=f.dcf({fcfs,r,g}); const debt=600, cash=150; const eq=f.evToEquity({ev:d.ev,debt,cash}); const dil=f.dilutedShares({basic:100,options:[{n:10,strike:12}],price:30}); const ps=eq/dil; const prem=ps/30-1; const ebitda1=200;
add(126,'A complete DCF: from cash flows to value per share',{kind:'F',skills:['val.dcf'],
 obj:['Assemble a DCF from forecast cash flows to equity value per share.','Apply the treasury stock method to options.','Compare the result with the market price.'],
 teach:[
  'A full DCF has six steps: forecast free cash flow, choose the discount rate (WACC), compute terminal value, discount everything to enterprise value, bridge to equity value, and divide by diluted shares for a value per share.',
  'The bridge from EV to equity subtracts debt (and other debt-like claims such as leases, pensions, minority interest and preferred shares) and adds cash. With EV of about $2,500 million, debt of $600 million and cash of $150 million, equity value is the EV less $450 million of net debt.',
  'Dilution matters. In-the-money options add shares under the treasury stock method: assume options are exercised, and the proceeds are used to buy back shares at the current price. With 10 million options struck at $12 and a price of $30, net new shares = 10 − (10 × 12 ÷ 30) = 6 million.',
  'Value per share = equity value ÷ diluted shares. Compare it with the market price. A value above the price suggests the market may be undervaluing the company or that your assumptions are more optimistic than the market\'s. Say which, and show what you would have to believe to get there.',
  'Check the sanity of the output: the implied EV/EBITDA, the terminal value share and the growth embedded in the forecast. A DCF that produces a value 50% above the market should prompt questions about the inputs, not celebration.',
  `Worked example: EV $1,000 million, debt $300 million, cash $100 million; 80 million shares and no options. Equity value = 1,000 − 300 + 100 = $800 million; value per share = $10.`],
 kc:[
  ['Equity value equals:','EV − debt + cash (and other claims)',['EV + debt','EV only','Debt − cash'],'Remove the claims of lenders.'],
  ['The treasury stock method assumes:','Option proceeds buy back shares at the market price',['Options are ignored','Options expire','Shares double'],'Only the net new shares count.'],
  ['Value per share equals:','Equity value ÷ diluted shares',['EV ÷ basic shares','Debt ÷ shares','Cash ÷ shares'],'Use diluted shares.'],
  ['A DCF value far above the market price should prompt:','A check of assumptions',['Celebration','No review','More debt'],'Large gaps need explanation.'],
  ['Debt-like claims include:','Leases, pensions and preferred shares',['Revenue','Inventory','Goodwill'],'They rank ahead of common equity.'],
  ['The first step in a DCF is:','Forecasting free cash flow',['Dividing by shares','Taking the tax','Adding cash'],'Everything flows from it.']],
 case:{title:'DCF of Silverbrook Water (fictional)',scenario:'Silverbrook\'s free cash flows for years 1 to 5 are $120, $135, $150, $160 and $170 ($m). WACC is 8.5% and terminal growth 2.5%. Debt is $600 million and cash $150 million. There are 100 million basic shares and 10 million options struck at $12; the share price is $30. Year 1 EBITDA is $200. Round to 2 decimals.',
  items:[['PV of the five forecast cash flows ($m)',R(d.sumPvFcf),'Discount each FCFF at 8.5%.'],['PV of the terminal value ($m)',R(d.pvTv),'TV discounted five years.'],['Enterprise value ($m)',R(d.ev),'Sum of the two PVs.'],['Equity value ($m)',R(eq),'EV − $600 + $150.'],['Diluted shares (millions)',dil,'100 + 10 − (10 × $12 ÷ $30).'],['Value per share ($)',R(ps),'Equity value ÷ diluted shares.'],['Premium of DCF value to the $30 price (%)',P(prem),'Value ÷ $30 − 1.'],['Implied EV / year 1 EBITDA (x)',R(d.ev/ebitda1),'EV ÷ $200.']],
  w:['In 100 words or fewer: the DCF value per share is above the market price. What do you tell the client and what would you check?',[['interpretation',2,'Explains the market may be more cautious or the assumptions more optimistic.'],['checks',2,'Names checks such as terminal value share, growth and WACC.'],['numbers',2,'Uses the value and premium correctly.']]]},
 x:{brief:'Build a complete DCF in Excel. Put the five free cash flows, WACC, terminal growth, debt, cash, basic shares, options, strike and share price in blue inputs. Calculate discount factors, PV of flows, TV, PV of TV, EV, equity value, diluted shares by the treasury stock method, value per share, premium to price and implied EV/EBITDA. Then change WACC to 9.5% and note the value per share; restore 8.5%.',
   acc:`Value per share is $${R(ps)}, a ${P(prem)}% premium to the $30 price.`,key:{sheet:'Model',cells:[{cell:'B18',label:'Equity value',expected:eq,tolerance:{abs:0.5}},{cell:'B20',label:'Value per share',expected:ps,tolerance:{abs:0.01}}]},scenario:{wacc:.095,expectedPerShare:f.evToEquity({ev:f.dcf({fcfs,r:.095,g}).ev,debt,cash})/dil}},
 exam:{title:'DCF arithmetic',items:[
  ['EV $1,000m, debt $300m, cash $100m. Equity value ($m)?',800,'$1,000 − $300 + $100.'],
  ['80 million shares. Value per share ($)?',10,'$800 ÷ 80.'],
  ['10 million options, strike $12, price $30. Net new shares (millions)?',6,'10 − 10 × 12 ÷ 30.'],
  ['Diluted shares if basic is 100 (millions)?',106,'100 + 6.']],
  w:['In 75 words or fewer: why use diluted rather than basic shares?',[['dilution',2,'Explains options and convertibles add shares.'],['value',2,'Notes it avoids overstating value per share.']]]}});
}

// ---------- Day 127 ----------
{ const fcfs=[100,110,120], r=.10, g=.02; const e=f.dcf({fcfs,r,g}); const m=f.dcf({fcfs,r,g,midYear:true}); const up=m.ev/e.ev-1; const pv1e=100/1.1, pv1m=100/Math.pow(1.1,.5); const stub=50/Math.pow(1.1,.25); const m11=f.dcf({fcfs,r:.11,g,midYear:true});
add(127,'Mid-year discounting and stub periods',{kind:'F',skills:['val.midyear'],
 obj:['Explain why mid-year discounting raises a DCF value.','Calculate the uplift from the mid-year convention.','Handle a stub period when the valuation date is part-way through a year.'],
 teach:[
  'Year-end discounting assumes all of a year\'s cash arrives on the last day. In reality cash flows arrive through the year, so on average about half a year earlier. The mid-year convention discounts each flow at (t − 0.5) years, which raises value.',
  'The effect is a uniform shift: every cash flow is brought forward by half a year, so EV rises by a factor of (1 + r)^0.5. At 10% that is 4.9%. With flows of $100, $110, $120 and growth of 2%, EV is about $1,421 at year end and $1,491 mid-year.',
  'The terminal value must be treated consistently. For the perpetuity growth method, the cash flows continue to arrive mid-year, so TV is also discounted at N − 0.5. For an exit multiple, the sale is at the end of the year, so discount at N.',
  'A stub period arises when the valuation date is not at a year start. If you value on 30 June, only half of this year\'s cash flow remains: take 50% of the full-year FCFF ($50) and discount it from the midpoint of the stub, 0.25 years away: $50 ÷ 1.10^0.25 = $48.8.',
  'State the convention you use and apply it throughout. Mixing year-end and mid-year assumptions is a common error that silently changes value by several percent. For short stubs and big values, the difference is material.',
  `Worked example: FCFF of $100 at 10%. Year-end discounting gives $100 ÷ 1.10 = $90.91; mid-year gives $100 ÷ 1.10^0.5 = $95.35. The uplift is $4.44 or 4.9%.`],
 kc:[
  ['Mid-year discounting assumes cash flows arrive:','On average halfway through each year',['At year end only','At year start only','Never'],'Cash arrives through the year.'],
  ['Mid-year discounting versus year-end gives:','A higher value',['A lower value','The same value','No value'],'Flows are discounted for less time.'],
  ['The uplift factor on EV is about:','(1 + r)^0.5',['(1 + r)²','r ÷ 2','1 − r'],'Half a year of extra growth.'],
  ['A stub period is:','A partial first period when valuing mid-year',['A tax period','A loan term','An interest rate'],'Valuation date is part-way through the year.'],
  ['For a stub the cash flow taken is:','The remaining fraction of the year\'s FCFF',['The full year','Zero','Double'],'Only what is left.'],
  ['Mixing year-end and mid-year assumptions:','Silently changes value',['Is correct','Has no effect','Lowers risk'],'Be consistent.']],
 case:{title:'Timing in the Keystone Cable DCF (fictional)',scenario:'Keystone\'s free cash flows are $100, $110 and $120 ($m) in years 1 to 3. WACC is 10% and terminal growth 2%. The valuation date is 30 June, so half of year 1\'s cash flow remains. Round to 2 decimals.',
  items:[['Enterprise value with year-end discounting ($m)',R(e.ev),'PV of flows + PV of TV, discounted N years.'],['Enterprise value with mid-year discounting ($m)',R(m.ev),'Flows at t − 0.5; TV at N − 0.5.'],['Uplift from the mid-year convention (%)',P(up),'Mid-year EV ÷ year-end EV − 1.'],['PV of the year 1 flow, year-end ($m)',R(pv1e),'$100 ÷ 1.10.'],['PV of the year 1 flow, mid-year ($m)',R(pv1m),'$100 ÷ 1.10^0.5.'],['Stub cash flow: half of year 1 ($m)',50,'50% × $100.'],['PV of the stub flow at 0.25 years ($m)',R(stub),'$50 ÷ 1.10^0.25.'],['Mid-year enterprise value at a 11% WACC ($m)',R(m11.ev),'Recompute at 11%.']],
  w:['In 100 words or fewer: a reviewer says your value is 5% higher than theirs. How do you check whether timing explains it?',[['convention',2,'Identifies mid-year versus year-end.'],['size',2,'Calculates the roughly 4.9% uplift.'],['consistency',2,'Checks TV treatment is consistent.']]]},
 x:{brief:'Build a timing model in Excel. Put the three free cash flows, WACC, growth and a mid-year switch (1 or 0) in blue inputs. Calculate discount periods using the switch, PV of flows, TV and PV of TV with the right period, EV under both conventions and the uplift. Add a stub block with the fraction of year remaining. Then switch to year-end and note the EV; restore mid-year.',
   acc:`Mid-year EV is ${R(m.ev)} ($m), ${P(up)}% above year-end.`,key:{sheet:'Model',cells:[{cell:'B14',label:'Mid-year EV',expected:m.ev,tolerance:{abs:0.5}},{cell:'B15',label:'Uplift (decimal)',expected:up,tolerance:{abs:0.0005}}]},scenario:{midYear:0,expectedEv:e.ev}},
 exam:{title:'Timing arithmetic',items:[
  ['FCFF $100 at 10%, year-end PV ($)?',R(100/1.1),'$100 ÷ 1.10.'],
  ['Mid-year PV ($)?',R(100/Math.sqrt(1.1)),'$100 ÷ 1.10^0.5.'],
  ['Uplift (%)?',R((Math.sqrt(1.1)-1)*100),'1.10^0.5 − 1.'],
  ['Stub flow when 25% of the year remains and FCFF is $100 ($)?',25,'25% × $100.']],
  w:['In 75 words or fewer: why is mid-year discounting more realistic?',[['timing',2,'Explains cash arrives through the year.'],['value',2,'Notes year-end discounting understates value.']]]}});
}

// ---------- Day 128 ----------
{ const fcfs=[150,165,180,190,200]; const ev=(r,g)=>f.dcf({fcfs,r,g}); const base=ev(.09,.025); const mx=ev(.08,.03), mn=ev(.10,.02); const rUp=ev(.10,.025).ev/base.ev-1; const gUp=ev(.09,.03).ev/base.ev-1;
add(128,'Sensitivity of a DCF: WACC, growth and terminal value share',{kind:'F',skills:['val.sensitivity'],
 obj:['Build a WACC and terminal growth sensitivity grid.','Measure the effect of a one-point WACC change.','Interpret the range as part of the conclusion.'],
 teach:[
  'A DCF gives a single number, but that number rests on assumptions you cannot know precisely. A sensitivity table shows how enterprise value changes when WACC and terminal growth change together, and it is a core part of presenting a DCF.',
  'WACC and terminal growth are the usual pair because they drive terminal value. A grid with WACC of 8%, 9% and 10% across and growth of 2%, 2.5% and 3% down shows nine values. The base case sits in the center.',
  'Read the grid for shape. EV moves much more with WACC than with growth in this case: a one-point rise in WACC (9% to 10%) cuts EV by about 14%, while a half-point rise in growth lifts it by about 7%. WACC deserves more of your research time.',
  'The highest and lowest cells give the range. Here EV runs from about $2,245 to $3,503 million, an unavoidably wide band. Present the range, not just the center, and state which cell you believe in and why.',
  'The share of EV in the terminal value rises as WACC falls or growth rises. If the terminal value is 85% of value in the optimistic corner, the valuation depends almost entirely on a distant, uncertain assumption. Report the share alongside the grid.',
  `Worked example: EV is $1,000 at WACC 9% and growth 2.5%; $890 at 10% and $1,060 at 9% and 3%. A one-point WACC rise cuts value 11%; a half-point growth rise adds 6%.`],
 kc:[
  ['A DCF sensitivity table usually varies:','WACC and terminal growth',['Revenue and tax','Cash and debt','Beta and size'],'They drive the terminal value.'],
  ['The base case should sit:','At the center of the grid',['At the corner','Outside the grid','Nowhere'],'It anchors the table.'],
  ['EV is typically more sensitive to:','WACC than to growth',['Growth than WACC','Neither','Tax only'],'A discount rate change compounds.'],
  ['When WACC falls, terminal value share:','Rises',['Falls','Stays equal','Disappears'],'Distant cash flows matter more.'],
  ['The range of the grid should be:','Presented as part of the conclusion',['Hidden','Ignored','Deleted'],'It shows uncertainty.'],
  ['Research time should go first to:','The most sensitive assumption',['The least sensitive','The font','The title'],'Effort follows impact.']],
 case:{title:'Sensitivity of the Harmon Textiles DCF (fictional)',scenario:'Harmon\'s free cash flows are $150, $165, $180, $190 and $200 ($m). Base case: WACC 9%, terminal growth 2.5%. Grid: WACC 8%, 9%, 10%; growth 2%, 2.5%, 3%. Round to 2 decimals.',
  items:[['Base-case EV ($m)',R(base.ev),'WACC 9%, growth 2.5%.'],['Highest EV in the grid ($m)',R(mx.ev),'WACC 8%, growth 3%.'],['Lowest EV in the grid ($m)',R(mn.ev),'WACC 10%, growth 2%.'],['Range: highest minus lowest ($m)',R(mx.ev-mn.ev),'Highest EV − lowest EV.'],['Change in EV if WACC rises one point to 10% (%)',P(rUp),'EV at 10% ÷ base − 1.'],['Change in EV if growth rises to 3% (%)',P(gUp),'EV at 3% ÷ base − 1.'],['Terminal value share at the base case (%)',P(base.tvShare),'PV of TV ÷ EV.'],['Terminal value share at WACC 8% and growth 3% (%)',P(mx.tvShare),'PV of TV ÷ EV in the optimistic corner.']],
  w:['In 100 words or fewer: how would you present the sensitivity grid to the client and what would you tell them to focus on?',[['range',2,'Presents the range and the base case.'],['driver',2,'Identifies WACC as the more sensitive driver.'],['caution',2,'Notes terminal value dependence.']]]},
 x:{brief:'Build a DCF sensitivity grid in Excel. Put the five free cash flows in blue inputs. Write the EV formula directly in each cell of a 3 × 3 grid for WACC (8%, 9%, 10%) and growth (2%, 2.5%, 3%). Check that the center equals the base case. Add the range, the percentage change per point of WACC and the terminal value share at the base case. Then change the base WACC to 9.5% and note the center cell; restore 9%.',
   acc:`Base EV is ${R(base.ev)} ($m) and the grid range is ${R(mx.ev-mn.ev)} ($m).`,key:{sheet:'Model',cells:[{cell:'C14',label:'Base-case EV (grid center)',expected:base.ev,tolerance:{abs:0.5}},{cell:'B20',label:'Range of the grid',expected:mx.ev-mn.ev,tolerance:{abs:0.5}}]},scenario:{baseWacc:.095,expectedCenter:ev(.095,.025).ev}},
 exam:{title:'Sensitivity arithmetic',items:[
  ['EV is $1,000 at 9% and $890 at 10%. Change (%)?',-11,'$890 ÷ $1,000 − 1.'],
  ['EV at 9% and 3% growth is $1,060. Change versus base (%)?',6,'$1,060 ÷ $1,000 − 1.'],
  ['Range if the highest EV is $1,150 and the lowest $800 ($)?',350,'$1,150 − $800.'],
  ['Range as a share of the base $1,000 (%)?',35,'$350 ÷ $1,000.']],
  w:['In 75 words or fewer: why is a DCF presented as a range rather than a single number?',[['uncertainty',2,'Explains inputs are uncertain.'],['decision',2,'Notes a range supports better decisions.']]]}});
}

// ---------- Day 129 (consulting) ----------
{ const fcfs=[100,110,120,130,140], ebitda5=260; const c=f.dcf({fcfs,r:.07,g:.045}); const k=f.dcf({fcfs,r:.09,g:.025}); const over=c.ev/k.ev-1;
add(129,'Reviewing someone else\'s DCF',{kind:'C',skills:['con.dcf_review'],
 obj:['Spot the assumptions that drive an inflated DCF.','Quantify the effect of correcting them.','Report findings in order of impact with a corrected range.'],
 teach:[
  'Clients, lenders and buyers often hand you a DCF built by someone else and ask whether it is reasonable. A review starts with the assumptions that drive most of the value: WACC, terminal growth, terminal value share and the margin path.',
  'Check each against a benchmark. WACC should be built from a defensible beta, risk-free rate and equity premium, not picked to hit a price. Terminal growth should not exceed long-run nominal growth (about 2 to 3%). A TV that is more than 80% of EV deserves an explicit comment.',
  'Then recompute with corrected assumptions and show the effect. A model using 7% WACC and 4.5% terminal growth values the business far above the same cash flows at 9% and 2.5%: here the EV is about $4,659 million versus $1,895 million, nearly two and a half times as much.',
  'Look for internal inconsistency too: growth in the terminal year with no reinvestment, margins expanding beyond best-in-class peers, capex below D&A forever, or working capital falling as revenue grows. Each flatters free cash flow.',
  'Report in order of impact. For each finding give the location, what is wrong, the corrected assumption and the effect on EV. Separate errors from judgments, and end with a corrected range so the reader has a usable answer, not just criticism.',
  `Worked example: client's DCF uses WACC 8% and g 4% giving EV $1,000. At WACC 9% and g 2.5% the same flows give EV $520. The assumptions overstate EV by 92%.`],
 kc:[
  ['A DCF review should start with:','The assumptions that drive most of the value',['The font','The sheet names','The date'],'Focus on impact.'],
  ['Terminal growth should be:','At or below long-run nominal growth',['Above the discount rate','10%','Random'],'It cannot beat the economy forever.'],
  ['WACC should be:','Built from defensible inputs',['Chosen to hit a price','Always 7%','Zero'],'Not reverse-engineered.'],
  ['Capex below D&A forever is:','An internal inconsistency that flatters cash flow',['Normal','A tax strategy','Required'],'Assets would shrink.'],
  ['Findings should be reported in order of:','Impact',['Alphabet','Location','Author'],'Fix the largest first.'],
  ['A review should end with:','A corrected range',['An apology','Only criticism','Nothing'],'Give a usable answer.']],
 case:{title:'Reviewing the Alderman Partners DCF (fictional)',scenario:'A seller\'s DCF uses free cash flows of $100, $110, $120, $130 and $140 ($m), WACC of 7% and terminal growth of 4.5%. Year 5 EBITDA is $260. Your corrected assumptions: WACC 9%, growth 2.5%. Round to 2 decimals.',
  items:[['Seller\'s enterprise value ($m)',R(c.ev),'WACC 7%, growth 4.5%.'],['Corrected enterprise value ($m)',R(k.ev),'WACC 9%, growth 2.5%.'],['Overstatement of the seller\'s EV (%)',P(over),'Seller EV ÷ corrected EV − 1.'],['Overstatement in dollars ($m)',R(c.ev-k.ev),'Difference in EV.'],['Terminal value share in the seller\'s model (%)',P(c.tvShare),'PV of TV ÷ EV.'],['Terminal value share in the corrected model (%)',P(k.tvShare),'PV of TV ÷ EV.'],['Implied TV/EBITDA in the seller\'s model (x)',R(f.impliedMultiple(c.tv,ebitda5)),'Seller TV ÷ $260.'],['Implied TV/EBITDA in the corrected model (x)',R(f.impliedMultiple(k.tv,ebitda5)),'Corrected TV ÷ $260.']],
  w:['In 100 words or fewer: write the headline finding and two supporting points for the buyer\'s investment committee.',[['headline',2,'States the overstatement with numbers.'],['support',2,'Names the WACC and growth issues.'],['range',2,'Offers a corrected value or range.']]]},
 x:{brief:'Build a DCF review sheet in Excel. Put the five free cash flows and year 5 EBITDA in blue inputs, with two sets of assumptions (seller and corrected) for WACC and growth. Calculate the EV, TV share and implied TV/EBITDA under each and the overstatement in percent and dollars. Then set the corrected growth to 3% and note the corrected EV; restore 2.5%.',
   acc:`Seller EV is ${R(c.ev)} against a corrected ${R(k.ev)} ($m); overstatement ${P(over)}%.`,key:{sheet:'Model',cells:[{cell:'B14',label:'Seller EV',expected:c.ev,tolerance:{abs:0.5}},{cell:'C14',label:'Corrected EV',expected:k.ev,tolerance:{abs:0.5}}]},scenario:{correctedGrowth:.03,expectedCorrectedEv:f.dcf({fcfs,r:.09,g:.03}).ev}},
 exam:{title:'Review arithmetic',items:[
  ['Seller EV $1,000; corrected EV $520. Overstatement (%)?',R((1000/520-1)*100),'$1,000 ÷ $520 − 1.'],
  ['Overstatement in dollars ($)?',480,'$1,000 − $520.'],
  ['Seller TV share 85% of $1,000. TV PV ($)?',850,'85% × $1,000.'],
  ['Corrected TV share 70% of $520. TV PV ($)?',364,'70% × $520.']],
  w:['In 75 words or fewer: why report errors in order of impact?',[['priority',2,'Explains it focuses on what matters most.'],['usefulness',2,'Notes it helps the reader act.']]]}});
}

// ---------- Day 130 ----------
{ const peers=[['A',1500,200,1100,95],['B',2700,300,2300,160],['C',820,100,600,45],['D',2300,200,1900,110],['E',1760,200,1400,85]]; const evm=peers.map(p=>p[1]/p[2]); const pe=peers.map(p=>p[3]/p[4]); const med=f.median(evm), mn=f.mean(evm), mpe=f.median(pe); const ebitda=120, nd=150, sh=20, ni=55; const ev=med*ebitda; const eq=ev-nd; const ps=eq/sh; const eqPe=mpe*ni; const psPe=eqPe/sh;
add(130,'Trading comparables: building the peer multiples',{kind:'F',skills:['val.comps'],
 obj:['Calculate EV/EBITDA and P/E for a peer group.','Use the median to avoid distortion from outliers.','Apply multiples to a target and bridge to value per share.'],
 teach:[
  'Trading comparables (comps) value a company by what the market pays for similar listed companies. The method is quick and reflects current sentiment, but only as good as the peer group.',
  'For each peer, calculate EV/EBITDA (EV from market cap, debt and cash) and P/E (market cap ÷ earnings). List them in a table. With five peers, EV/EBITDA runs from 7.5× to 11.5×; the mean is 9.0× and the median 8.8×.',
  'Prefer the median to the mean. One expensive outlier (a peer with unusually fast growth, or a takeover rumor) drags the mean up; the median is steadier. Report the range (low, median, high) and say how you chose the peers.',
  'Apply the multiple to the target\'s matching metric: EV/EBITDA × target EBITDA gives enterprise value; subtract net debt for equity value; divide by diluted shares. For P/E, multiply target earnings by the multiple to reach equity value directly.',
  'The two methods give different answers because they embed different capital structures and tax. Present both and look for overlap. Always use consistent metrics: LTM for LTM, forward for forward, and adjusted for one-offs on both sides.',
  `Worked example: peer EV/EBITDA multiples 6×, 8×, 10×; median 8×. Target EBITDA $50 gives EV $400; net debt $100 gives equity $300; 30 shares give $10 a share.`],
 kc:[
  ['Comps value a company by:','What the market pays for similar companies',['Its own cash flows only','Book value only','Tax paid'],'Relative valuation.'],
  ['The median is preferred because it:','Is less distorted by outliers',['Is always higher','Ignores data','Equals the mean'],'One extreme peer does not move it.'],
  ['EV/EBITDA × EBITDA gives:','Enterprise value',['Equity value','Net income','Revenue'],'Multiply matching metrics.'],
  ['From EV to value per share you:','Subtract net debt and divide by diluted shares',['Add net debt','Divide by revenue','Multiply by P/E'],'Bridge to equity.'],
  ['P/E multiplied by earnings gives:','Equity value',['Enterprise value','Debt','Revenue'],'Both are equity measures.'],
  ['Consistency requires:','Same period and adjustments on both sides',['Mixing LTM and forward','Ignoring one-offs','Using any peer'],'Compare like with like.']],
 case:{title:'Trading comps for Wexford Controls (fictional)',scenario:'Five peers (EV, EBITDA, market cap, net income, all $m): A 1,500, 200, 1,100, 95; B 2,700, 300, 2,300, 160; C 820, 100, 600, 45; D 2,300, 200, 1,900, 110; E 1,760, 200, 1,400, 85. Wexford has EBITDA of $120 million, net income of $55 million, net debt of $150 million and 20 million shares. Round to 2 decimals.',
  items:[['Median peer EV/EBITDA (x)',R(med),'Middle of 7.5, 8.2, 8.8, 9.0, 11.5.'],['Mean peer EV/EBITDA (x)',R(mn),'Average of the five multiples.'],['Wexford EV at the median multiple ($m)',R(ev),'8.8 × $120.'],['Equity value at the median multiple ($m)',R(eq),'EV − $150.'],['Value per share via EV/EBITDA ($)',R(ps),'Equity ÷ 20 million shares.'],['Median peer P/E (x)',R(mpe),'Median of the five P/E ratios.'],['Equity value via P/E ($m)',R(eqPe),'Median P/E × $55.'],['Value per share via P/E ($)',R(psPe),'Equity ÷ 20 million shares.']],
  w:['In 100 words or fewer: the two methods give different values per share. Explain why and how you present them.',[['reason',2,'Explains capital structure or growth differences.'],['presentation',2,'Presents both as a range.'],['numbers',2,'Uses the per-share values correctly.']]]},
 x:{brief:'Build a comps table in Excel. List five peers with EV, EBITDA, market cap and net income in blue inputs. Calculate EV/EBITDA and P/E for each with the median, mean, low and high using MEDIAN, AVERAGE, MIN and MAX. Apply the median multiples to Wexford to get EV, equity value and value per share by both methods. Then change peer C\'s EV to 1,000 and note the median and mean; restore 820.',
   acc:`Median EV/EBITDA is ${R(med)}x and value per share is $${R(ps)}.`,key:{sheet:'Model',cells:[{cell:'F10',label:'Median EV/EBITDA',expected:med,tolerance:{abs:0.01}},{cell:'B20',label:'Value per share via EV/EBITDA',expected:ps,tolerance:{abs:0.01}}]},scenario:{peerCEv:1000,expectedMedian:f.median([7.5,9,10,11.5,8.8])}},
 exam:{title:'Comps arithmetic',items:[
  ['Multiples 6×, 8×, 10×. Median (x)?',8,'Middle value.'],
  ['Target EBITDA $50. EV ($)?',400,'8 × $50.'],
  ['Net debt $100. Equity value ($)?',300,'$400 − $100.'],
  ['30 shares. Value per share ($)?',10,'$300 ÷ 30.']],
  w:['In 75 words or fewer: why prefer the median to the mean for peer multiples?',[['outliers',2,'Explains outliers distort the mean.'],['stability',2,'Notes the median is steadier.']]]}});
}

// ---------- Day 131 ----------
{ const rep=150, adj=12-8+5; const adjE=rep+adj; const ltm=140+80-65; const evAdj=9*adjE, evRep=9*rep; const cy=0.75*200+0.25*240; const ev=1900;
add(131,'Normalizing earnings: LTM, one-offs and calendarization',{kind:'F',skills:['val.normalize'],
 obj:['Adjust EBITDA for one-off items.','Calculate last-twelve-months (LTM) figures.','Calendarize fiscal years to compare companies with different year ends.'],
 teach:[
  'A multiple is only meaningful if the earnings it is applied to are comparable. Reported figures contain one-offs, odd timing and different fiscal years, so we normalize before comparing.',
  'Adjusted EBITDA removes items that are not part of normal operations: add back restructuring charges and unusual losses, deduct one-off gains such as a profit on an asset sale, and normalize costs that will not continue (for example an owner\'s excess pay). Reported $150 with +$12, −$8 and +$5 becomes $159.',
  'Document every adjustment and be skeptical of repeated "one-offs". A company that adds back restructuring every year has an ongoing cost. Apply the same rules to the target and every peer.',
  'LTM brings figures up to date: LTM = last fiscal year + current year-to-date − prior-year year-to-date. With a full year of $140, current half of $80 and prior half of $65, LTM EBITDA is $155. It avoids valuing on stale numbers.',
  'Calendarization puts companies with different year-ends on the same calendar. For a September year-end, calendar 2025 = 75% of fiscal 2025 + 25% of fiscal 2026 (Jan to Sep is nine months of FY25, Oct to Dec is three months of FY26). With FY25 at $200 and FY26 at $240, CY25 is $210.',
  `Worked example: reported EBITDA $80; add back $6 of restructuring; remove a $4 gain. Adjusted EBITDA = $82. At 8× that is EV $656 compared with $640 on reported figures, a $16 difference.`],
 kc:[
  ['Adjusted EBITDA removes:','One-off and non-operating items',['All costs','Revenue','Tax'],'It shows the underlying run rate.'],
  ['A one-off gain on an asset sale is:','Deducted from adjusted EBITDA',['Added','Ignored','Doubled'],'It will not recur.'],
  ['LTM equals:','Last year + current YTD − prior YTD',['Last year only','Current YTD only','Next year'],'It updates to the latest twelve months.'],
  ['Calendarization is used to:','Compare companies with different year-ends',['Raise value','Cut tax','Measure debt'],'Same calendar basis.'],
  ['Repeated "one-off" add-backs suggest:','An ongoing cost',['A true one-off','No cost','A gain'],'Be skeptical.'],
  ['Adjustments should be:','Documented and applied consistently',['Hidden','Applied to the target only','Random'],'Comparability depends on it.']],
 case:{title:'Normalizing Fenwick Packaging (fictional)',scenario:'Fenwick\'s reported EBITDA is $150 ($m). Adjustments: add back restructuring of $12 and excess owner costs of $5; deduct a gain on an asset sale of $8. Fiscal year EBITDA was $140; current half-year $80; prior half-year $65. For calendarization, a September year-end has FY25 EBITDA of $200 and FY26 of $240. Peers trade at 9× EBITDA. Round to 2 decimals.',
  items:[['Net adjustments to EBITDA ($m)',adj,'+12 + 5 − 8.'],['Adjusted EBITDA ($m)',adjE,'$150 + $9.'],['LTM EBITDA ($m)',ltm,'$140 + $80 − $65.'],['EV at 9× adjusted EBITDA ($m)',evAdj,'9 × $159.'],['EV at 9× reported EBITDA ($m)',evRep,'9 × $150.'],['Difference in EV from the adjustments ($m)',evAdj-evRep,'9 × $9.'],['Calendar 2025 EBITDA ($m)',cy,'75% × $200 + 25% × $240.'],['EV/CY25 EBITDA if EV is $1,900 (x)',R(ev/cy),'$1,900 ÷ $210.']],
  w:['In 100 words or fewer: a buyer challenges your add-back of restructuring costs. Explain how you would defend or concede it.',[['evidence',2,'Asks for evidence that the cost is non-recurring.'],['consistency',2,'Notes the same rule applies to peers.'],['effect',2,'Shows the value effect of the add-back.']]]},
 x:{brief:'Build a normalization sheet in Excel. Put reported EBITDA and three adjustments (with signs) in blue inputs, last-year, current YTD and prior YTD EBITDA, FY25 and FY26 EBITDA with the months-in-year weight, and a multiple. Calculate adjusted EBITDA, LTM, calendarized EBITDA, and EV on adjusted and reported EBITDA. Then change the restructuring add-back to 0 and note the adjusted EBITDA; restore 12.',
   acc:`Adjusted EBITDA is ${adjE} and LTM EBITDA is ${ltm} ($m).`,key:{sheet:'Model',cells:[{cell:'B10',label:'Adjusted EBITDA',expected:adjE},{cell:'B14',label:'LTM EBITDA',expected:ltm}]},scenario:{restructuring:0,expectedAdjusted:rep-8+5}},
 exam:{title:'Normalization arithmetic',items:[
  ['Reported EBITDA $80, +$6 restructuring, −$4 gain. Adjusted ($)?',82,'$80 + $6 − $4.'],
  ['EV at 8× adjusted ($)?',656,'8 × $82.'],
  ['EV at 8× reported ($)?',640,'8 × $80.'],
  ['LTM: year $100, YTD $55, prior YTD $45 ($)?',110,'$100 + $55 − $45.']],
  w:['In 75 words or fewer: why calendarize before comparing companies?',[['timing',2,'Explains year-ends differ.'],['comparability',2,'Notes it puts earnings on the same period.']]]}});
}

// ---------- Day 132 ----------
{ const px=40, offer=52, sh=50, nd=400, ebitda=250; const prem=offer/px-1; const eq=offer*sh; const ev=eq+nd; const med=f.median([25,32,28,35,22])/100; const offMed=px*(1+med); const evMed=offMed*sh+nd; const evU=px*sh+nd; const syn=(offer-px)*sh;
add(132,'Precedent transactions and control premiums',{kind:'F',skills:['val.precedents'],
 obj:['Calculate a takeover premium and the transaction multiple.','Use precedent premiums and multiples to bracket an offer.','Relate the premium to the value of synergies.'],
 teach:[
  'Precedent transactions value a company by what buyers have paid for similar companies. Unlike trading comps, the prices include a control premium: the extra paid to acquire the whole business and direct it, over the price of a minority stake.',
  'The takeover premium = offer price ÷ undisturbed share price − 1, where the undisturbed price is the market price before news of the deal. An offer of $52 for a share trading at $40 is a 30% premium. Premiums typically run 20 to 40%.',
  'The transaction multiple is the EV paid divided by the target\'s EBITDA. At $52 on 50 million shares plus $400 million of net debt, EV is $3,000 million, 12.0× EBITDA of $250 million. The undisturbed EV was $2,400 million, 9.6×.',
  'Use precedents as a range: take the median premium and multiple from comparable deals (for example, a median premium of 28% implies $51.20). Adjust for deal conditions: the market at the time, deal size, and whether it was friendly or contested.',
  'The premium must be justified by value the buyer can create. Total premium paid = ($52 − $40) × 50 million = $600 million. If expected synergies are worth less than that, the buyer is giving away more than it gets. This link to synergies is the core of M&A discipline.',
  `Worked example: shares trade at $10; offer $13; 20 million shares. Premium 30%; premium paid $60 million. If synergies are worth $80 million, the buyer keeps $20 million and the seller receives most of the benefit.`],
 kc:[
  ['A control premium is:','The extra paid to acquire control',['A tax','A dividend','An interest rate'],'Over the minority price.'],
  ['The undisturbed price is:','The price before news of the deal',['The offer price','The book value','The price after the deal'],'The reference for the premium.'],
  ['Transaction multiple equals:','EV paid ÷ target EBITDA',['Price ÷ book','Debt ÷ equity','Revenue ÷ EV'],'The multiple the buyer paid.'],
  ['Premiums commonly run:','20 to 40%',['0 to 1%','200%','Negative'],'Typical range.'],
  ['The premium paid should be compared with:','The value of expected synergies',['The tax rate','Last year\'s sales','Headcount'],'Pay no more than you can get back.'],
  ['Precedent multiples are usually higher than trading multiples because they include:','A control premium',['Less debt','Lower growth','No earnings'],'Control has value.']],
 case:{title:'Precedents for the Calloway Steel offer (fictional)',scenario:'Calloway Steel trades at an undisturbed $40 with 50 million shares, net debt of $400 million and EBITDA of $250 million. A bidder offers $52. Five precedent premiums were 25%, 32%, 28%, 35% and 22%. Round to 2 decimals.',
  items:[['Premium of the offer (%)',P(prem),'$52 ÷ $40 − 1.'],['Equity value at the offer ($m)',eq,'$52 × 50 million.'],['Enterprise value at the offer ($m)',ev,'$2,600 + $400.'],['Transaction EV/EBITDA (x)',R(ev/ebitda),'$3,000 ÷ $250.'],['Undisturbed EV/EBITDA (x)',R(evU/ebitda),'$2,400 ÷ $250.'],['Median precedent premium (%)',P(med),'Middle of 22, 25, 28, 32, 35.'],['Offer price at the median premium ($)',R(offMed),'$40 × 1.28.'],['Total premium paid at $52 ($m)',syn,'($52 − $40) × 50 million.']],
  w:['In 100 words or fewer: the bidder asks if a 30% premium is reasonable. Use the precedents and the synergy value in your answer.',[['benchmark',2,'Compares with the median premium.'],['synergies',2,'Links the premium paid to synergy value.'],['recommendation',2,'Gives a clear view with a number.']]]},
 x:{brief:'Build a premium analysis in Excel. Put undisturbed price, offer price, shares, net debt and EBITDA in blue inputs and five precedent premiums. Calculate the premium, equity value, EV, transaction multiple, undisturbed multiple, median premium, the offer at the median premium and total premium paid. Then change the offer to $55 and note the transaction multiple; restore $52.',
   acc:`Premium is ${P(prem)}% and the transaction multiple is ${R(ev/ebitda)}x.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Premium (decimal)',expected:prem,tolerance:{abs:0.0005}},{cell:'B13',label:'Transaction EV/EBITDA',expected:ev/ebitda,tolerance:{abs:0.01}}]},scenario:{offer:55,expectedMultiple:(55*sh+nd)/ebitda}},
 exam:{title:'Premium arithmetic',items:[
  ['Price $10, offer $13. Premium (%)?',30,'$13 ÷ $10 − 1.'],
  ['20 million shares. Premium paid ($m)?',60,'$3 × 20.'],
  ['Synergies worth $80m. Buyer keeps ($m)?',20,'$80 − $60.'],
  ['Equity value at the offer ($m)?',260,'$13 × 20.']],
  w:['In 75 words or fewer: why do acquirers pay a control premium?',[['control',2,'Explains control allows the business to be directed.'],['synergies',2,'Notes expected synergies can justify it.']]]}});
}

// ---------- Day 133 (consulting) ----------
{ const ebitda=600, mult=8, nd=400, size=.20, dlom=.25, ask=4200; const pub=ebitda*mult; const sz=pub*(1-size); const eqPre=sz-nd; const eqPost=eqPre*(1-dlom); const evPost=eqPost+nd; const impl=evPost/ebitda; const gap=ask-eqPost; const askPct=ask/eqPost-1;
add(133,'Valuing a small private business for its owner',{kind:'C',skills:['con.private_val'],
 obj:['Apply size and marketability discounts to a public-company multiple.','Bridge to an equity value for the owner.','Explain the gap between the owner\'s expectation and the value in a way the owner can accept.'],
 teach:[
  'Owners of small businesses often believe their company is worth what a listed competitor is worth, or what a friend sold for. A good adviser starts with public multiples but adjusts them for the differences between a listed company and a small private one.',
  'Two common adjustments: a size (or company-specific risk) discount, because small firms are riskier, less diversified and more reliant on the owner; and a discount for lack of marketability (DLOM), because private shares cannot be sold quickly. Typical ranges are 10 to 30% for size and 15 to 35% for marketability.',
  'Work it through. Public peers at 8× EBITDA give $4.8 million on EBITDA of $600,000. A 20% size discount gives EV of $3.84 million. Subtract net debt of $400,000 to reach equity of $3.44 million, then apply a 25% marketability discount: $2.58 million.',
  'Compare with the owner\'s asking price. If the owner wants $4.2 million for the equity, that is 63% above the estimate. The gap needs to be explained with evidence, not asserted: show the peer multiples, the discounts and the buyer\'s view of the risks.',
  'Be open about what could narrow the gap: reducing dependence on the owner, diversifying customers, improving reporting, or securing contracts. Then agree a range: the owner learns what to fix and what to expect. A good valuation conversation ends with actions.',
  `Worked example: EBITDA $100; public multiple 7×; size discount 20%; net debt $50; DLOM 20%. EV after size = $560; equity $510; after DLOM $408. Owner\'s ask $600 is 47% above that.`],
 kc:[
  ['A size discount reflects that small firms are:','Riskier and less diversified',['Safer','Tax-free','Larger'],'Higher risk.'],
  ['DLOM stands for:','Discount for lack of marketability',['Debt level of margin','Dividend loss on market','Direct labor operating margin'],'Private shares are illiquid.'],
  ['The adjusted valuation starts from:','Public company multiples',['Zero','Revenue only','Tax paid'],'Then discounts apply.'],
  ['Net debt is deducted:','To go from EV to equity value',['To go to EV','Never','From revenue'],'Equity is what is left.'],
  ['To narrow a valuation gap, an owner could:','Reduce dependence on themselves and diversify customers',['Raise prices only','Hide data','Wait'],'Lower risk raises value.'],
  ['A good valuation conversation ends with:','Actions and a range',['An argument','A secret','No decision'],'Give the owner something to do.']],
 case:{title:'Valuing Birchwood Millwork for its owner (fictional)',scenario:'Birchwood has EBITDA of $600 (in $000). Listed peers trade at 8× EBITDA. You apply a 20% size discount and a 25% marketability discount to equity. Net debt is $400. The owner hopes for $4,200 for the equity. Round to whole $000.',
  items:[['EV at the public multiple ($000)',pub,'8 × $600.'],['EV after the 20% size discount ($000)',sz,'$4,800 × 80%.'],['Equity value before the marketability discount ($000)',eqPre,'$3,840 − $400.'],['Equity value after a 25% marketability discount ($000)',eqPost,'$3,440 × 75%.'],['Implied EV after both discounts ($000)',evPost,'$2,580 + $400.'],['Implied EV/EBITDA after discounts (x)',R(impl),'$2,980 ÷ $600.'],['Gap between the owner\'s ask and the estimate ($000)',gap,'$4,200 − $2,580.'],['Owner\'s ask above the estimate (%)',P(askPct),'$4,200 ÷ $2,580 − 1.']],
  w:['In 100 words or fewer: explain the valuation to the owner and name two things that could raise it.',[['explanation',2,'Explains peer multiples and the two discounts.'],['gap',2,'States the gap with numbers.'],['actions',2,'Names two actions that reduce risk.']]]},
 x:{brief:'Build a private-company valuation in Excel. Put EBITDA, the public multiple, size discount, DLOM, net debt and the owner\'s ask in blue inputs. Calculate EV at the public multiple, after size discount, equity before and after DLOM, implied EV, implied multiple, the gap and the ask as a percentage above the estimate. Then change the DLOM to 15% and note the equity value; restore 25%.',
   acc:`Equity value after discounts is ${$(eqPost*1000)} against an ask of ${$(ask*1000)}.`,key:{sheet:'Model',cells:[{cell:'B14',label:'Equity after DLOM ($000)',expected:eqPost},{cell:'B18',label:'Gap to the ask ($000)',expected:gap}]},scenario:{dlom:.15,expectedEquity:eqPre*(1-.15)}},
 exam:{title:'Private valuation arithmetic',items:[
  ['EBITDA $100, multiple 7×, size discount 20%. EV ($)?',560,'7 × $100 × 80%.'],
  ['Net debt $50. Equity ($)?',510,'$560 − $50.'],
  ['DLOM 20%. Equity after DLOM ($)?',408,'$510 × 80%.'],
  ['Owner asks $600. Ask above the estimate (%)?',R((600/408-1)*100),'$600 ÷ $408 − 1.']],
  w:['In 75 words or fewer: why does a private company usually sell for less than an identical listed one?',[['liquidity',2,'Explains illiquidity of private shares.'],['risk',2,'Notes size and concentration risk.']]]}});
}

// ---------- Day 134 ----------
{ const ev=2000, debt=700, lease=100, mi=50, pref=100, pen=60, cash=200, basic=100, nOpt=10, K=8; const claims=debt+lease+mi+pref+pen-cash; const eq=ev-claims; const pb=eq/basic; const pd=(eq+nOpt*K)/(basic+nOpt); const dilSh=f.dilutedShares({basic,options:[{n:nOpt,strike:K}],price:pd}); const dil=1-pd/pb; const optVal=nOpt*(pd-K);
add(134,'The equity bridge: debt-like claims and dilution',{kind:'F',skills:['val.bridge'],
 obj:['Identify the claims that rank ahead of common equity.','Bridge from enterprise value to equity value.','Solve for value per share with in-the-money options.'],
 teach:[
  'Enterprise value belongs to everyone who funds the business. To reach the value for common shareholders we subtract everyone else\'s claim and add back surplus cash. Missing a claim overstates the equity value.',
  'The claims include financial debt, lease liabilities (when treated as debt), minority interests, preferred shares, and debt-like items such as underfunded pensions (after tax) and some provisions. Cash and cash-like investments are added back.',
  'With EV of $2,000, debt of $700, leases $100, minority interest $50, preferred shares $100, a pension deficit of $60 after tax and cash of $200, net claims are $810 and equity value is $1,190. Dividing by 100 million shares gives $11.90.',
  'Options complicate the per-share value because they depend on the price. If 10 million options are struck at $8 they are in the money, so total equity value plus the option proceeds is spread across 110 million shares: ($1,190 + $80) ÷ 110 = $11.55. Solving this way avoids circularity.',
  'Check that options are in the money at the solved price (here $11.55 > $8). Equivalent view: the treasury stock method adds 10 − 10 × 8 ÷ 11.55 = 3.07 million net shares, giving 103.07 million diluted shares and the same price. Include restricted stock and convertibles too.',
  `Worked example: EV $500; debt $120; cash $20; preferred $30; 40 million shares and no options. Equity value = 500 − 120 − 30 + 20 = $370; value per share = $9.25.`],
 kc:[
  ['Preferred shares are subtracted because they:','Rank ahead of common equity',['Rank behind common','Are tax free','Are cash'],'They have a prior claim.'],
  ['Underfunded pension deficits are treated as:','Debt-like claims',['Cash','Revenue','Equity'],'The company owes them.'],
  ['Cash is:','Added back in the bridge',['Subtracted','Ignored','Doubled'],'It belongs to shareholders after debt.'],
  ['In-the-money options are exercised when:','Share price exceeds strike',['Price is below strike','Never','At random'],'They have intrinsic value.'],
  ['The price with options can be solved as:','(Equity value + option proceeds) ÷ (basic shares + options)',['Equity ÷ basic only','Equity × shares','Proceeds ÷ options'],'Avoids circularity.'],
  ['Missing a debt-like claim:','Overstates equity value',['Understates it','Has no effect','Lowers EV'],'Equity is the residual.']],
 case:{title:'Equity bridge for Tamarack Foods (fictional)',scenario:'Tamarack has EV of $2,000 ($m), debt $700, lease liabilities $100, minority interest $50, preferred shares $100, a pension deficit of $60 after tax, and cash $200. There are 100 million basic shares and 10 million options struck at $8. Round to 2 decimals.',
  items:[['Net claims ahead of common equity ($m)',claims,'$700 + $100 + $50 + $100 + $60 − $200.'],['Equity value ($m)',eq,'$2,000 − $810.'],['Value per basic share ($)',R(pb),'$1,190 ÷ 100.'],['Value per diluted share ($)',R(pd),'($1,190 + $80) ÷ 110.'],['Diluted shares by the treasury method (millions)',R(dilSh,2),'100 + 10 − 10 × $8 ÷ $11.55.'],['Dilution of value per share (%)',P(dil),'1 − diluted price ÷ basic price.'],['Intrinsic value of the options ($m)',R(optVal),'10 × ($11.55 − $8).'],['Check: equity value plus net claims equals EV ($m)',R(eq+claims),'$1,190 + $810.']],
  w:['In 100 words or fewer: a client says their equity value is simply EV minus bank debt. List what else you would subtract and why.',[['claims',2,'Lists leases, preferred, minority interest and pension.'],['reason',2,'Explains they rank ahead of common equity.'],['impact',2,'Quantifies the overstatement.']]]},
 x:{brief:'Build an equity bridge in Excel. Put EV, debt, leases, minority interest, preferred shares, pension deficit, cash, basic shares, options and strike in blue inputs. Calculate net claims, equity value, value per basic share, value per diluted share by the formula, diluted shares by the treasury method, dilution and the intrinsic value of the options. Then change the strike to $12 and note the diluted price (check that the options are in the money); restore $8.',
   acc:`Equity value is ${$(eq)} million and value per diluted share is $${R(pd)}.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Equity value',expected:eq},{cell:'B15',label:'Value per diluted share',expected:pd,tolerance:{abs:0.01}}]},scenario:{strike:12,expectedPrice:(eq+nOpt*12)/(basic+nOpt)}},
 exam:{title:'Bridge arithmetic',items:[
  ['EV $500, debt $120, preferred $30, cash $20. Equity value ($)?',370,'$500 − $120 − $30 + $20.'],
  ['40 million shares. Value per share ($)?',9.25,'$370 ÷ 40.'],
  ['Net claims ($)?',130,'$120 + $30 − $20.'],
  ['EV check: equity plus net claims ($)?',500,'$370 + $130.']],
  w:['In 75 words or fewer: why does the order of claims matter in the bridge?',[['priority',2,'Explains senior claims are paid first.'],['residual',2,'Notes common equity is the residual.']]]}});
}

// ---------- Day 135 ----------
{ const segs=[[120,9],[80,6],[40,12]]; const sum=segs.reduce((a,s)=>a+s[0]*s[1],0); const tot=segs.reduce((a,s)=>a+s[0],0); const blended=sum/tot; const corp=30*blended; const evC=sum-corp; const evD=evC*.9; const nd=500, sh=50, px=19; const eq=evD-nd; const ps=eq/sh; const prem=ps/px-1;
add(135,'Sum-of-the-parts valuation',{kind:'F',skills:['val.sotp'],
 obj:['Value each segment at its own multiple and add them up.','Deduct capitalized corporate costs and apply a conglomerate discount.','Compare the result with the market price.'],
 teach:[
  'A company with several unlike businesses may be mispriced if the market applies one multiple to the whole. A sum-of-the-parts (SOTP) valuation values each segment on its own merits, using the multiple of comparable pure-play companies.',
  'For each segment, take its EBITDA and multiply by the multiple of its closest peers. A slow-growing distribution arm might merit 6×, a software segment 12×. Add the segment values to get a gross enterprise value.',
  'Corporate costs are real. Head-office expenses are not allocated to segments, so capitalize them (cost × a multiple, usually the blended average) and deduct. A $30 million annual head-office cost at a blended 8.5× subtracts $255 million.',
  'A conglomerate discount of 5 to 15% is often applied because holding companies tend to trade below the sum of their parts (complexity, capital misallocation). If the SOTP value is well above the market price, ask whether a break-up or spin-off would unlock it, and what it would cost in tax and dis-synergies.',
  'Then bridge to equity: subtract net debt (and other claims) and divide by shares. Test the multiples: a SOTP is only as good as the peer sets, and a modest change in one segment multiple can swing the answer.',
  `Worked example: segment A $50 EBITDA at 8× = $400; segment B $30 at 6× = $180; total $580, blended 7.25×. Corporate costs $10 capitalized at 7.25× = $72.5. EV = $507.5.`],
 kc:[
  ['SOTP values each segment:','At the multiple of comparable pure-play peers',['At book value','At one group multiple','At zero'],'Each business has its own multiple.'],
  ['Corporate costs are:','Capitalized and deducted',['Ignored','Added','Doubled'],'They reduce value.'],
  ['A conglomerate discount reflects:','Complexity and capital misallocation',['Higher growth','Tax benefits','Lower debt'],'Holding companies trade at a discount.'],
  ['A SOTP value well above the market price suggests:','A possible break-up opportunity',['A certain profit','No opportunity','A tax error'],'Test the costs of a break-up.'],
  ['The blended multiple equals:','Sum of segment values ÷ sum of segment EBITDA',['Average of the multiples','The highest multiple','The lowest'],'Weighted by EBITDA.'],
  ['SOTP is sensitive to:','The multiples chosen for each segment',['The font','Sheet names','Dates'],'Peer sets matter.']],
 case:{title:'Sum-of-the-parts for Larkspur Holdings (fictional)',scenario:'Larkspur has three segments: A with EBITDA of $120 ($m) at 9×; B $80 at 6×; C $40 at 12×. Head-office costs are $30 a year, capitalized at the blended multiple. A 10% conglomerate discount is applied to EV. Net debt is $500 million and there are 50 million shares trading at $19. Round to 2 decimals.',
  items:[['Sum of the segment values ($m)',sum,'1,080 + 480 + 480.'],['Blended multiple (x)',R(blended),'$2,040 ÷ $240.'],['Capitalized corporate costs ($m)',R(corp),'$30 × 8.5.'],['EV after corporate costs ($m)',R(evC),'$2,040 − $255.'],['EV after the 10% discount ($m)',R(evD),'$1,785 × 90%.'],['Equity value ($m)',R(eq),'$1,606.5 − $500.'],['Value per share ($)',R(ps),'Equity ÷ 50 million shares.'],['Premium of SOTP value to the $19 market price (%)',P(prem),'Value per share ÷ $19 − 1.']],
  w:['In 100 words or fewer: the SOTP value is above the share price. Would you recommend a break-up? What else would you need to know?',[['view',2,'Gives a balanced view with the premium.'],['costs',2,'Mentions tax, separation and dis-synergy costs.'],['evidence',2,'Asks for peer evidence on the multiples.']]]},
 x:{brief:'Build a sum-of-the-parts model in Excel. List three segments with EBITDA and multiples in blue inputs, with head-office costs, the conglomerate discount, net debt, shares and price. Calculate segment values, total, blended multiple, capitalized corporate costs, EV, discounted EV, equity value, value per share and premium to market. Then change segment B\'s multiple to 8 and note the value per share; restore 6.',
   acc:`Sum of the parts is ${$(sum)} million and value per share is $${R(ps)}.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Sum of segment values',expected:sum},{cell:'B20',label:'Value per share',expected:ps,tolerance:{abs:0.02}}]},scenario:{segmentBMultiple:8,expectedPerShare:(()=>{ const s=120*9+80*8+40*12; const bl=s/240; const e=(s-30*bl)*.9-nd; return e/sh; })()}},
 exam:{title:'SOTP arithmetic',items:[
  ['Segment A $50 at 8×, B $30 at 6×. Total ($)?',580,'$400 + $180.'],
  ['Blended multiple (x)?',7.25,'$580 ÷ $80.'],
  ['Corporate costs $10 capitalized ($)?',72.5,'$10 × 7.25.'],
  ['EV after corporate costs ($)?',507.5,'$580 − $72.5.']],
  w:['In 75 words or fewer: why capitalize corporate costs in a SOTP?',[['unallocated',2,'Explains head-office costs belong to no segment.'],['value',2,'Notes ignoring them overstates value.']]]}});
}

// ---------- Day 136 ----------
{ const ke=.09; const D1=2.10, g=.04; const gor=D1/(ke-g); const yld=D1/gor; const gImp=ke-D1/45; const D0=1.50; const d1=D0*1.10, d2=d1*1.10, d3=d2*1.10; const P3=d3*1.04/(ke-.04); const two=d1/1.09+d2/Math.pow(1.09,2)+(d3+P3)/Math.pow(1.09,3); const gs=.12*.40; const pS=D1/(ke-gs);
add(136,'The dividend discount model',{kind:'F',skills:['val.ddm'],
 obj:['Value a share from expected dividends.','Use a two-stage model for a changing growth rate.','Link growth to ROE and retention.'],
 teach:[
  'The dividend discount model (DDM) values a share as the present value of the dividends the holder will receive. It suits mature, dividend-paying companies such as utilities and banks, where dividends are a good proxy for cash returned.',
  'With dividends growing at a constant rate g, the Gordon formula gives price = next year\'s dividend ÷ (cost of equity − g). For D1 of $2.10, cost of equity of 9% and growth of 4%, price is 2.10 ÷ 0.05 = $42.00, a dividend yield of 5%.',
  'You can also solve for the growth the market is pricing: g = cost of equity − D1 ÷ price. At a price of $45, implied growth is 9% − 2.10 ÷ 45 = 4.33%. Compare with what you believe is achievable.',
  'When growth will change, use two stages. Suppose D0 is $1.50, growing 10% for three years and then 4% forever. Dividends are $1.65, $1.815 and $1.9965; the year-3 terminal price is 1.9965 × 1.04 ÷ 0.05 = $41.53. Discounting everything at 9% gives about $36.65.',
  'Growth must be earned: g = ROE × retention ratio. A firm with an ROE of 12% that retains 40% of earnings grows at 4.8%. The formula is very sensitive: at 4.8% the Gordon price rises to $50. Use it with care, and cross-check with other methods.',
  `Worked example: D1 $1, cost of equity 8%, growth 3%. Price = 1 ÷ 0.05 = $20. At a market price of $25, implied growth = 8% − 1 ÷ 25 = 4%.`],
 kc:[
  ['The DDM values a share as:','The present value of expected dividends',['Book value','Revenue ÷ shares','Debt ÷ shares'],'Cash returned to shareholders.'],
  ['The Gordon growth formula is:','D1 ÷ (cost of equity − g)',['D1 × (ke + g)','D1 ÷ g','D0 × ke'],'Constant-growth model.'],
  ['Implied growth equals:','Cost of equity − D1 ÷ price',['Cost of equity + yield','Price ÷ D1','D1 − price'],'Solve the Gordon formula for g.'],
  ['A two-stage DDM is used when:','Growth will change after some years',['Dividends are zero','Growth is constant','There is no equity'],'Different growth phases.'],
  ['Sustainable growth equals:','ROE × retention ratio',['ROE ÷ retention','Payout × price','Yield × ROE'],'Retained earnings earn the ROE.'],
  ['The DDM fits best:','Mature dividend-paying firms',['Early-stage startups','Private firms with no dividends','Shell companies'],'Dividends proxy cash returns.']],
 case:{title:'DDM for Stonehaven Utilities (fictional)',scenario:'Stonehaven\'s next dividend is $2.10, cost of equity 9% and long-run dividend growth 4%. The share trades at $45. A scenario has D0 of $1.50 growing 10% for three years then 4%. ROE is 12% with 40% of earnings retained. Round to 2 decimals.',
  items:[['Gordon model price ($)',R(gor),'$2.10 ÷ (9% − 4%).'],['Dividend yield at the Gordon price (%)',P(yld),'$2.10 ÷ $42.'],['Growth implied by the $45 market price (%)',P(gImp),'9% − $2.10 ÷ $45.'],['Year 3 dividend in the scenario ($)',R(d3,4),'$1.50 × 1.10³.'],['Terminal price at year 3 ($)',R(P3),'$1.9965 × 1.04 ÷ 0.05.'],['Two-stage value per share ($)',R(two),'PV of three dividends plus PV of the terminal price.'],['Sustainable growth rate (%)',P(gs),'12% × 40%.'],['Gordon price at the sustainable growth rate ($)',R(pS),'$2.10 ÷ (9% − 4.8%).']],
  w:['In 100 words or fewer: explain to an income investor what growth the $45 price implies and whether it looks reasonable.',[['implied growth',2,'States the implied growth rate.'],['benchmark',2,'Compares with sustainable growth.'],['conclusion',2,'Gives a view on whether $45 is reasonable.']]]},
 x:{brief:'Build a DDM in Excel. Put D1, cost of equity, growth, market price, D0, high-growth rate and years, terminal growth, ROE and retention in blue inputs. Calculate the Gordon price, yield, implied growth, a three-year dividend row, terminal price, two-stage value and sustainable growth. Then change the cost of equity to 10% and note the Gordon price; restore 9%.',
   acc:`Gordon price is $${R(gor)} and the two-stage value is $${R(two)}.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Gordon price',expected:gor,tolerance:{abs:0.01}},{cell:'B18',label:'Two-stage value',expected:two,tolerance:{abs:0.02}}]},scenario:{costOfEquity:.10,expectedGordon:D1/(.10-.04)}},
 exam:{title:'DDM arithmetic',items:[
  ['D1 $1, cost of equity 8%, growth 3%. Price ($)?',20,'$1 ÷ 5%.'],
  ['Dividend yield (%)?',5,'$1 ÷ $20.'],
  ['Implied growth at a $25 price (%)?',4,'8% − $1 ÷ $25.'],
  ['ROE 10%, retention 50%. Growth (%)?',5,'10% × 50%.']],
  w:['In 75 words or fewer: why is the DDM sensitive to the growth assumption?',[['denominator',2,'Explains the denominator ke − g can become small.'],['impact',2,'Notes small changes in g swing value.']]]}});
}

// ---------- Day 137 ----------
{ const BV=500, ke=.10, roe=.14; const ri=(roe-ke)*BV; const v0=BV+ri/ke; const v3=BV+ri/(ke-.03); const v9=BV+(.09-ke)*BV/ke; const v12=BV+(.12-ke)*BV/ke;
add(137,'Residual income and economic profit valuation',{kind:'F',skills:['val.residual_income'],
 obj:['Value equity as book value plus the present value of residual income.','Interpret price-to-book in terms of ROE and cost of equity.','Test how value changes with ROE.'],
 teach:[
  'Residual income (RI) valuation starts from the idea that a firm creates value only if it earns more than the cost of the equity capital it uses. RI = net income − cost of equity × opening book value, or equivalently (ROE − cost of equity) × book value.',
  'Equity value = book value + the present value of expected future residual income. If ROE equals the cost of equity, RI is zero and the firm is worth exactly its book value. Value above book comes only from earning excess returns.',
  'With book value of $500, ROE of 14% and a cost of equity of 10%, RI is 4% × $500 = $20. If that persists without growth, its value is $20 ÷ 0.10 = $200 and equity is worth $700, a price-to-book ratio of 1.4. If RI grows at 3%, value is 500 + 20 ÷ 0.07 = $785.7.',
  'The model is useful for banks, insurers and firms whose cash flows are hard to forecast, because it rests on accounting values that already exist. Most of the value is in the book value, which makes the estimate less sensitive to terminal assumptions than a DCF.',
  'It depends on clean accounting: if book value is distorted by write-downs or buybacks, adjust it. Compare with P/B: a P/B well above one needs a persistent ROE well above the cost of equity, which competition tends to erode.',
  `Worked example: book value $100, ROE 12%, cost of equity 8%. RI = $4; value without growth = 100 + 4 ÷ 0.08 = $150, a P/B of 1.5. If ROE falls to 8%, value is $100.`],
 kc:[
  ['Residual income equals:','(ROE − cost of equity) × book value',['ROE × book value','Net income × tax','Revenue − cost'],'Excess return on equity.'],
  ['If ROE equals the cost of equity, value equals:','Book value',['Zero','Twice book value','Revenue'],'No excess return.'],
  ['A P/B above 1 implies:','ROE above the cost of equity',['ROE below the cost of equity','No earnings','Losses'],'Excess returns are expected.'],
  ['The RI model is useful when:','Cash flows are hard to forecast, as with banks',['No accounting exists','Cash is perfectly forecast','There is no equity'],'It uses accounting values.'],
  ['Competition tends to:','Erode excess returns over time',['Raise them forever','Fix them','Remove costs'],'High returns attract entrants.'],
  ['Book value should be adjusted when:','Accounting distorts it',['It is exact','Never','It rises'],'Clean inputs matter.']],
 case:{title:'Residual income at Cobalt Bank (fictional)',scenario:'Cobalt has book equity of $500 ($m), an ROE of 14% and a cost of equity of 10%. Assume the residual income persists without growth, then grows at 3%. Round to 2 decimals.',
  items:[['Residual income in year 1 ($m)',ri,'(14% − 10%) × $500.'],['Value of equity, no growth in RI ($m)',v0,'$500 + $20 ÷ 0.10.'],['Price-to-book, no growth (x)',R(v0/BV),'$700 ÷ $500.'],['Value of equity, RI growing 3% ($m)',R(v3),'$500 + $20 ÷ 0.07.'],['Price-to-book, RI growing 3% (x)',R(v3/BV),'$785.71 ÷ $500.'],['Value of equity if ROE is 12% ($m)',v12,'$500 + (12% − 10%) × $500 ÷ 10%.'],['Value of equity if ROE falls to 9% ($m)',v9,'$500 + (9% − 10%) × $500 ÷ 10%.'],['ROE needed for value to equal book value (%)',10,'Equal to the cost of equity.']],
  w:['In 100 words or fewer: explain to a bank director what drives the P/B ratio in the residual income model.',[['driver',2,'Explains the spread between ROE and the cost of equity.'],['persistence',2,'Mentions how long the spread lasts.'],['numbers',2,'Uses P/B or values correctly.']]]},
 x:{brief:'Build a residual income model in Excel. Put book value, ROE, cost of equity and growth in RI in blue inputs. Calculate RI, value with no growth, P/B, value with growth, and a small table of value at ROE of 8%, 9%, 10%, 12% and 14%. Then change the cost of equity to 11% and note the value with no growth; restore 10%.',
   acc:`Value with no growth in RI is ${v0} and with 3% growth is ${R(v3)} ($m).`,key:{sheet:'Model',cells:[{cell:'B10',label:'Value, no growth',expected:v0},{cell:'B12',label:'Value, RI growth 3%',expected:v3,tolerance:{abs:0.05}}]},scenario:{costOfEquity:.11,expectedValue:BV+(roe-.11)*BV/.11}},
 exam:{title:'Residual income arithmetic',items:[
  ['Book value $100, ROE 12%, cost of equity 8%. RI ($)?',4,'(12% − 8%) × $100.'],
  ['Value without growth ($)?',150,'$100 + $4 ÷ 0.08.'],
  ['P/B (x)?',1.5,'$150 ÷ $100.'],
  ['Value if ROE falls to 8% ($)?',100,'RI is zero.']],
  w:['In 75 words or fewer: when is a firm worth exactly its book value in the RI model?',[['zero RI',2,'Explains when ROE equals the cost of equity.'],['meaning',2,'Notes no value is created beyond capital.']]]}});
}

// ---------- Day 138 ----------
function hg(){ const g=[.40,.30,.25,.20,.15], m=[-.05,.02,.08,.14,.22]; const t=.25, r=.10, gT=.03, roic=.12, s2c=2; let rev=100; const rows=[]; for(let i=0;i<5;i++){ const r0=rev; rev*=1+g[i]; const ebit=rev*m[i]; const nopat=ebit>0?ebit*(1-t):ebit; const reinv=(rev-r0)/s2c; rows.push({rev,ebit,nopat,reinv,fcf:nopat-reinv}); } const tv=rows[4].nopat*(1+gT)*(1-gT/roic)/(r-gT); const pv=rows.map((x,i)=>x.fcf/Math.pow(1+r,i+1)); const sum=pv.reduce((a,b)=>a+b,0); const pvTv=tv/Math.pow(1+r,5); return {rows,tv,sum,pvTv,ev:sum+pvTv,tvShare:pvTv/(sum+pvTv)}; }
{ const h=hg();
add(138,'Valuing a high-growth company',{kind:'F',skills:['val.high_growth'],
 obj:['Forecast a company with negative early cash flows and rising margins.','Link reinvestment to growth with a sales-to-capital ratio.','Compute a terminal value that is consistent with reinvestment.'],
 teach:[
  'A fast-growing company can have negative earnings and negative free cash flow for years, yet be valuable because of what it becomes. Standard multiples on current earnings give nonsense, so the forecast must tell the story of growth, margin and investment.',
  'Build it in three drivers: revenue growth that fades (40%, 30%, 25%, 20%, 15%), an operating margin that rises from negative to a target level (−5% up to 22%), and a sales-to-capital ratio linking growth to investment. At a ratio of 2, each $2 of new revenue needs $1 of new capital.',
  'Tax is paid only when EBIT is positive (losses carry forward in practice, shown in the simplified approach as zero tax). FCFF = NOPAT − reinvestment, where reinvestment = change in revenue ÷ sales-to-capital. Early years are negative because investment exceeds profit.',
  'The terminal value must respect the economics: growth requires reinvestment. FCFF in the terminal year = NOPAT × (1 + g) × (1 − g ÷ ROIC). With g of 3% and a terminal ROIC of 12% (near the cost of capital), reinvestment takes a quarter of NOPAT. Ignoring this overstates value substantially.',
  'Expect all of the value, and sometimes more than all of it, to sit in the terminal value (early negative cash flows pull the other part below zero), and expect wide ranges. Test the margin target and the speed of fade: a one-year delay in reaching target margin, or a lower ultimate margin, can remove a large share of value. Present scenarios, not a single estimate.',
  `Worked example: revenue $100 growing 30% to $130. Sales-to-capital 2 means reinvestment of $15. If EBIT margin is 10% (EBIT $13, NOPAT $9.75), FCFF = 9.75 − 15 = −$5.25: profitable but still absorbing cash.`],
 kc:[
  ['High-growth firms often have:','Negative early free cash flow',['No revenue','No value','Positive FCFF always'],'Investment exceeds profit.'],
  ['The sales-to-capital ratio links:','Revenue growth to required investment',['Tax to debt','Margin to price','Cash to equity'],'Growth needs capital.'],
  ['Reinvestment equals:','Change in revenue ÷ sales-to-capital',['Revenue × tax','EBIT ÷ margin','Debt × rate'],'Capital needed for growth.'],
  ['In the terminal year FCFF equals:','NOPAT × (1 + g) × (1 − g ÷ ROIC)',['NOPAT only','EBITDA','Revenue'],'Growth requires reinvestment.'],
  ['Ignoring terminal reinvestment:','Overstates value',['Understates value','Has no effect','Reduces tax'],'Free growth does not exist.'],
  ['Valuations of such firms should be shown as:','Scenarios with wide ranges',['One precise number','Nothing','Revenue only'],'Uncertainty is high.']],
 case:{title:'Valuing Nimbus Analytics (fictional)',scenario:'Nimbus has revenue of $100 ($m) growing 40%, 30%, 25%, 20% and 15%. EBIT margin rises −5%, 2%, 8%, 14%, 22%. Tax is 25% on positive EBIT; sales-to-capital is 2; WACC 10%; terminal growth 3% and terminal ROIC 12%. Round to 2 decimals.',
  items:[['Year 5 revenue ($m)',R(h.rows[4].rev),'$100 compounded through five years.'],['Year 1 EBIT ($m)',R(h.rows[0].ebit),'$140 × −5%.'],['Year 1 FCFF ($m)',R(h.rows[0].fcf),'NOPAT − reinvestment of $20.'],['Year 5 FCFF ($m)',R(h.rows[4].fcf),'NOPAT − reinvestment.'],['Terminal value at year 5 ($m)',R(h.tv),'NOPAT × 1.03 × (1 − 3% ÷ 12%) ÷ 7%.'],['PV of the terminal value ($m)',R(h.pvTv),'TV ÷ 1.10⁵.'],['Enterprise value ($m)',R(h.ev),'PV of flows + PV of TV.'],['Terminal value share of EV (%)',P(h.tvShare),'PV of TV ÷ EV; above 100% because the early cash flows are negative.']],
  w:['In 100 words or fewer: an investor asks whether Nimbus is worth its high valuation. Explain what must be true for the value to hold.',[['drivers',2,'Names margin, growth and reinvestment.'],['dependency',2,'Notes the dependence on the terminal value.'],['risk',2,'Offers scenarios or a range.']]]},
 x:{brief:'Build a high-growth DCF in Excel. Put growth and margin by year, tax, sales-to-capital, WACC, terminal growth and terminal ROIC in blue inputs. Calculate revenue, EBIT, NOPAT (tax only if EBIT is positive), reinvestment and FCFF for five years, the TV, PV of flows, PV of TV, EV and TV share. Then change the year 5 margin to 18% and note the EV; restore 22%.',
   acc:`Enterprise value is ${R(h.ev)} ($m) with ${P(h.tvShare)}% in the terminal value.`,key:{sheet:'Model',cells:[{cell:'B20',label:'Enterprise value',expected:h.ev,tolerance:{abs:0.5}},{cell:'B21',label:'TV share (decimal)',expected:h.tvShare,tolerance:{abs:0.002}}]},scenario:{year5Margin:.18,expectedEv:(()=>{ const g=[.40,.30,.25,.20,.15], m=[-.05,.02,.08,.14,.18]; let rev=100,sum=0,n5=0; for(let i=0;i<5;i++){ const r0=rev; rev*=1+g[i]; const e=rev*m[i]; const np=e>0?e*.75:e; const fc=np-(rev-r0)/2; sum+=fc/Math.pow(1.1,i+1); n5=np; } return sum+n5*1.03*(1-.03/.12)/.07/Math.pow(1.1,5); })()}},
 exam:{title:'High-growth arithmetic',items:[
  ['Revenue $100 grows 30% to $130. Reinvestment at sales-to-capital 2 ($)?',15,'$30 ÷ 2.'],
  ['EBIT margin 10%. NOPAT at 25% tax ($)?',9.75,'$13 × 75%.'],
  ['FCFF ($)?',-5.25,'$9.75 − $15.'],
  ['Terminal reinvestment rate with g 3% and ROIC 12% (%)?',25,'3% ÷ 12%.']],
  w:['In 75 words or fewer: why must terminal FCFF include reinvestment for growth?',[['growth',2,'Explains growth requires capital.'],['overstatement',2,'Notes ignoring it inflates value.']]]}});
}

// ---------- Day 139 (consulting) ----------
{ const rng={DCF:[28,36],Comps:[26,32],Precedents:[32,42],Range52:[22,34]}; const w={DCF:.40,Comps:.30,Precedents:.20,Range52:.10}; const mid=k=>(rng[k][0]+rng[k][1])/2; const lo=Object.keys(rng).reduce((a,k)=>a+w[k]*rng[k][0],0), hi=Object.keys(rng).reduce((a,k)=>a+w[k]*rng[k][1],0); const bm=(lo+hi)/2; const offer=33, px=27; const prem=offer/px-1; const vs=offer/bm-1;
add(139,'Reconciling methods: the football field',{kind:'C',skills:['con.football_field'],
 obj:['Summarize several valuation methods in one chart of ranges.','Weight the methods and derive a recommended range.','Test an offer price against the range and the market price.'],
 teach:[
  'A client usually receives several valuations from different methods. A football field chart shows each method as a horizontal bar from low to high value per share, with the current share price and any offer as vertical lines. It lets the reader see at a glance where the methods agree.',
  'Build the ranges with discipline. DCF: low to high from the sensitivity grid. Trading comps: the interquartile range of peer multiples applied to the target. Precedents: the range of deal multiples. 52-week trading range: low to high. Each bar should have a stated basis.',
  'Find the overlap. Where several bars coincide, confidence is higher. Here the DCF ($28 to $36), comps ($26 to $32) and precedents ($32 to $42) touch only at $32, which tells you the methods barely agree. That is information in itself: it signals the key judgment is how much to credit control value.',
  'Weight the methods if a single range is needed. With weights of 40% DCF, 30% comps, 20% precedents and 10% 52-week range, the blended low is $27.6 and the high $35.8, a mid-point of $31.7. Explain the weights: DCF carries most weight because it reflects the specific cash flows.',
  'Then test the offer. An offer of $33 is 22% above a $27 market price and 4.1% above the blended mid-point, within the range but above the middle. Say what the client should do: a seller might push for the top of the range; a buyer might anchor on comps and the market price.',
  `Worked example: DCF $20 to $26, comps $18 to $24, weights 60% and 40%. Blended low = 0.6 × 20 + 0.4 × 18 = $19.2; high = 0.6 × 26 + 0.4 × 24 = $25.2; mid $22.2. An offer of $24 is 8.1% above the mid-point.`],
 kc:[
  ['A football field chart shows:','Valuation ranges by method',['Cash flows','Debt maturities','Tax rates'],'It compares methods side by side.'],
  ['Where bars overlap, confidence is:','Higher',['Lower','Zero','Unchanged'],'Methods agree.'],
  ['Weights on methods should be:','Explained',['Hidden','Random','Equal always'],'Judgment must be transparent.'],
  ['The current share price on the chart provides:','A reference line',['A tax','A discount','A dividend'],'To compare against.'],
  ['An offer above the mid-point but inside the range is:','A matter of negotiating position',['Impossible','Illegal','Meaningless'],'Where in the range matters.'],
  ['Each bar on the chart should have:','A stated basis',['No source','A secret','An opinion'],'Reproducible ranges.']],
 case:{title:'Football field for the Wickham Marine sale (fictional)',scenario:'Value per share ranges ($): DCF 28 to 36; trading comps 26 to 32; precedents 32 to 42; 52-week range 22 to 34. Weights: DCF 40%, comps 30%, precedents 20%, 52-week 10%. The market price is $27 and a bidder offers $33. Round to 2 decimals.',
  items:[['DCF midpoint ($)',mid('DCF'),'(28 + 36) ÷ 2.'],['Comps midpoint ($)',mid('Comps'),'(26 + 32) ÷ 2.'],['Precedents midpoint ($)',mid('Precedents'),'(32 + 42) ÷ 2.'],['Blended low ($)',R(lo),'Weighted average of the lows.'],['Blended high ($)',R(hi),'Weighted average of the highs.'],['Blended midpoint ($)',R(bm),'(Blended low + high) ÷ 2.'],['Premium of the $33 offer to the $27 market price (%)',P(prem),'$33 ÷ $27 − 1.'],['Offer versus the blended midpoint (%)',P(vs),'$33 ÷ blended midpoint − 1.']],
  w:['In 100 words or fewer: advise the seller\'s board whether to accept $33, using the football field.',[['position',2,'Places the offer within the range and versus the midpoint.'],['premium',2,'Uses the premium to the market price.'],['advice',2,'Gives a clear stance with a condition.']]]},
 x:{brief:'Build a football field table in Excel. Put the low and high per-share values and weights for four methods in blue inputs, with the market price and the offer. Calculate midpoints, the blended low, high and midpoint with SUMPRODUCT, the premium to market and the offer versus the blended midpoint. Add a stacked bar chart showing each range. Then change the DCF high to 40 and note the blended high; restore 36.',
   acc:`Blended range is $${R(lo)} to $${R(hi)} with a midpoint of $${R(bm)}.`,key:{sheet:'Model',cells:[{cell:'B14',label:'Blended midpoint',expected:bm,tolerance:{abs:0.01}},{cell:'B16',label:'Offer premium to market (decimal)',expected:prem,tolerance:{abs:0.0005}}]},scenario:{dcfHigh:40,expectedBlendedHigh:hi+.4*4}},
 exam:{title:'Football field arithmetic',items:[
  ['DCF $20 to $26 (60%), comps $18 to $24 (40%). Blended low ($)?',19.2,'0.6 × 20 + 0.4 × 18.'],
  ['Blended high ($)?',25.2,'0.6 × 26 + 0.4 × 24.'],
  ['Blended midpoint ($)?',22.2,'($19.2 + $25.2) ÷ 2.'],
  ['Offer of $24 versus the midpoint (%)?',R((24/22.2-1)*100),'$24 ÷ $22.2 − 1.']],
  w:['In 75 words or fewer: what does it mean when valuation methods barely overlap?',[['disagreement',2,'Explains the methods give different answers.'],['judgment',2,'Notes the key judgment is which to trust.']]]}});
}

// ---------- Day 140 (communication) ----------
{ const ev=3200, nd=700, sh=100, ebitda=400, px=22; const evLo=ev*.9, evHi=ev*1.1; const psL=(evLo-nd)/sh, psM=(ev-nd)/sh, psH=(evHi-nd)/sh; const mid=ev/ebitda; const prem=psM/px-1;
add(140,'Presenting a valuation range to a client',{kind:'M',skills:['com.valuation_range'],
 obj:['State a valuation as a range with a clear basis.','Translate enterprise value into value per share and multiples the client understands.','Say what would move the number.'],
 teach:[
  'Clients want a number; honest valuation produces a range. The skill is to give a range that is narrow enough to be useful and wide enough to be honest, and to explain it in the client\'s language.',
  'State the conclusion first: "We value the company at $25 a share, within a range of $22 to $28." Then the basis in one line: "This reflects a DCF cross-checked against peer multiples." Avoid starting with methodology.',
  'Translate. Enterprise value of $3,200 million is 8.0× EBITDA of $400 million. Less net debt of $700 million and divided by 100 million shares, it is $25.00 a share. A range of EV ±10% runs from $2,880 million to $3,520 million, or $21.80 to $28.20 a share. Use the units the client thinks in: per share for an investor, a multiple of profit for an owner.',
  'Say what would move the number. "A one-point rise in the discount rate would cut value by about 14%; losing our largest customer would cut EBITDA by 15%." Two or three drivers are enough, each with a size.',
  'Close with the implication: the middle of the range is 13.6% above the current price of $22, so the shares look undervalued unless the downside drivers occur. Be clear about what is judgment. Do not claim precision you do not have.',
  `Worked example: EV $500, net debt $100, 40 shares. Mid value per share = $10; ±10% on EV gives $8.75 to $11.25. Statement: "We value the shares at about $10, within $8.75 to $11.25, based mainly on a DCF."`],
 kc:[
  ['A valuation statement should start with:','The conclusion and range',['The method','The history','An apology'],'Lead with the answer.'],
  ['A range should be:','Narrow enough to be useful and wide enough to be honest',['As narrow as possible','Hidden','Infinite'],'Balance precision and honesty.'],
  ['To translate EV to value per share you:','Subtract net debt and divide by shares',['Add net debt','Multiply by shares','Divide by revenue'],'The equity bridge.'],
  ['Naming what would move the value helps the client:','Understand the key risks',['Ignore risks','Skip decisions','Avoid numbers'],'Give a size to each driver.'],
  ['Claiming false precision:','Damages credibility',['Builds trust','Is required','Is harmless'],'Be honest about judgment.'],
  ['Use units the client thinks in, such as:','Per share or multiples of profit',['Cell references','Matrix terms','Percent of nothing'],'Speak their language.']],
 case:{title:'Presenting the Dunmore Systems valuation (fictional)',scenario:'Dunmore\'s DCF gives EV of $3,200 ($m); the range allows ±10% on EV. Net debt is $700 million, there are 100 million shares, EBITDA is $400 million, and the market price is $22. Round to 2 decimals.',
  items:[['Low EV ($m)',evLo,'$3,200 × 90%.'],['High EV ($m)',evHi,'$3,200 × 110%.'],['Value per share at low EV ($)',R(psL),'($2,880 − $700) ÷ 100.'],['Value per share at the midpoint ($)',R(psM),'($3,200 − $700) ÷ 100.'],['Value per share at high EV ($)',R(psH),'($3,520 − $700) ÷ 100.'],['EV/EBITDA at the midpoint (x)',mid,'$3,200 ÷ $400.'],['Premium of the midpoint value to the $22 price (%)',P(prem),'$25 ÷ $22 − 1.'],['Width of the per-share range ($)',R(psH-psL),'$28.20 − $21.80.']],
  w:['Write the three-sentence valuation statement (conclusion and range, basis, what would move it) for the Dunmore board pack.',[['conclusion',2,'States the value and range per share.'],['basis',2,'Names the method and cross-check.'],['drivers',2,'Names what would move it with sizes.']]]},
 x:{brief:'Build a valuation summary in Excel. Put EV, net debt, shares, EBITDA, price and the range percentage in blue inputs. Calculate low, mid and high EV, value per share for each, EV/EBITDA, premium to market and range width. Add a sentence cell that builds the statement text with TEXT. Then change the range to ±15% and note the per-share range; restore ±10%.',
   acc:`Value per share is $${R(psM)} (range $${R(psL)} to $${R(psH)}).`,key:{sheet:'Model',cells:[{cell:'B12',label:'Value per share, midpoint',expected:psM,tolerance:{abs:0.01}},{cell:'B14',label:'Value per share, high',expected:psH,tolerance:{abs:0.01}}]},scenario:{rangePct:.15,expectedLow:(ev*.85-nd)/sh}},
 exam:{title:'Range arithmetic',items:[
  ['EV $500, net debt $100, 40 shares. Midpoint per share ($)?',10,'$400 ÷ 40.'],
  ['EV −10%: per share ($)?',8.75,'($450 − $100) ÷ 40.'],
  ['EV +10%: per share ($)?',11.25,'($550 − $100) ÷ 40.'],
  ['Range width ($)?',2.5,'$11.25 − $8.75.']],
  w:['In 75 words or fewer: why lead a valuation presentation with the conclusion?',[['attention',2,'Explains the client wants the answer first.'],['support',2,'Notes the method then supports it.']]]}});
}

// ---------- Day 141 ----------
{ const bs=f.blackScholes({S:50,K:55,r:.04,T:1,sigma:.30}); const bs40=f.blackScholes({S:50,K:55,r:.04,T:1,sigma:.40}); const bs60=f.blackScholes({S:60,K:55,r:.04,T:1,sigma:.30}); const par=bs.call-bs.put-(50-55*Math.exp(-.04));
add(141,'Option pricing basics: Black–Scholes and warrants',{kind:'F',skills:['val.options'],
 obj:['Price a European call and put with the Black–Scholes formula.','Explain what drives option value (price, strike, time, volatility, rates).','Check results with put-call parity.'],
 teach:[
  'Many valuation problems involve options: employee stock options, warrants, convertible bonds and equity itself (equity is a call option on a levered firm\'s assets). The Black–Scholes formula gives a price for a European option from five inputs.',
  `The inputs are the current price S, strike K, risk-free rate r, time to expiry T (years) and volatility σ. First compute d1 = [ln(S ÷ K) + (r + σ²/2) T] ÷ (σ√T) and d2 = d1 − σ√T. Then call = S × N(d1) − K × e^(−rT) × N(d2), where N is the standard normal cumulative distribution. With S = 50, K = 55, r = 4%, T = 1 and σ = 30%, d1 = ${R(bs.d1,4)}, d2 = ${R(bs.d2,4)} and the call is worth $${R(bs.call)}.`,
  `The put is K × e^(−rT) × N(−d2) − S × N(−d1) = $${R(bs.put)}. Put-call parity links them: call − put = S − K × e^(−rT). Here the difference is $${R(bs.call-bs.put)}, equal to 50 − 55 × e^(−0.04); if your numbers fail this check, something is wrong.`,
  `Value rises with the share price, falls with the strike, rises with time and with volatility (more uncertainty helps an option holder, who gains from upside and is protected from downside). Raising σ to 40% lifts the call to $${R(bs40.call)}; raising S to 60 lifts it to $${R(bs60.call)}.`,
  'N(d1) is the call\'s delta, the sensitivity of the option price to the share price: about 0.49 here, meaning a $1 rise in the share lifts the call by roughly 49 cents. Use delta to hedge or to approximate small changes.',
  'For employee options and warrants, remember dilution: exercising creates new shares, so Black–Scholes on the pre-dilution price overstates value. Adjust for dilution, and for expected life rather than contractual life if early exercise is likely. In an exam or interview you may be asked to explain the intuition rather than compute N(d).'],
 kc:[
  ['Black–Scholes prices:','A European option',['A bond','A loan','A dividend'],'It can only be exercised at expiry.'],
  ['A call option\'s value rises with:','Volatility',['A lower share price','A higher strike','Less time'],'Uncertainty helps the holder.'],
  ['Put-call parity says:','Call − put = S − K × e^(−rT)',['Call = put','Call + put = S','Call × put = K'],'A no-arbitrage relationship.'],
  ['Delta of a call is:','N(d1)',['N(d2)','1 − N(d1)','r'],'Sensitivity to the share price.'],
  ['Employee options should be adjusted for:','Dilution',['Inflation only','Nothing','Dividends only'],'New shares are created.'],
  ['Equity of a levered firm can be viewed as:','A call option on the firm\'s assets',['A bond','A put','A swap'],'Limited liability gives option-like payoffs.']],
 case:{title:'Pricing options on Sorrel Pharma (fictional)',scenario:'Sorrel\'s shares trade at $50. A call and a put expire in one year with a strike of $55. The risk-free rate is 4% and volatility 30%. Round to 4 decimals for d1, d2 and delta; 2 decimals for prices.',
  items:[['d1',R(bs.d1,4),'[ln(50/55) + (4% + 0.045) × 1] ÷ 0.30.'],['d2',R(bs.d2,4),'d1 − 0.30.'],['Call value ($)',R(bs.call),'S × N(d1) − K × e^(−rT) × N(d2).'],['Put value ($)',R(bs.put),'K × e^(−rT) × N(−d2) − S × N(−d1).'],['Call delta',R(bs.deltaCall,4),'N(d1).'],['Call value if volatility is 40% ($)',R(bs40.call),'Recompute with σ = 40%.'],['Call value if the share price is $60 ($)',R(bs60.call),'Recompute with S = 60.'],['Put-call parity check: call − put − (S − K e^(−rT)) ($)',R(par,4),'Should equal zero.']],
  w:['In 100 words or fewer: explain to a non-specialist why a more volatile share makes an option worth more.',[['asymmetry',2,'Explains the holder gains from upside but loses little on downside.'],['example',2,'Gives an intuitive example or numbers.'],['clarity',2,'Plain language.']]]},
 x:{brief:'Build a Black–Scholes calculator in Excel. Put S, K, r, T and volatility in blue inputs. Calculate d1, d2 with LN and SQRT, the call and put with NORM.S.DIST, the call delta, and a put-call parity check. Add a small table of call values at volatilities of 20%, 30% and 40%. Then change the volatility to 40% and note the call value; restore 30%.',
   acc:`The call is worth $${R(bs.call)} and the put $${R(bs.put)}.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Call value',expected:bs.call,tolerance:{abs:0.02}},{cell:'B13',label:'Put value',expected:bs.put,tolerance:{abs:0.02}}]},scenario:{volatility:.40,expectedCall:bs40.call}},
 exam:{title:'Option intuition and parity',items:[
  ['Call $5.00, put $3.00, S $50, K e^(−rT) $48. Parity: call − put ($)?',2,'$5 − $3.'],
  ['S − K e^(−rT) ($)?',2,'$50 − $48.'],
  ['Does parity hold (1 = yes, 0 = no)?',1,'Both sides equal $2.'],
  ['A call has delta 0.5 and the share rises $2. Approximate call change ($)?',1,'0.5 × $2.']],
  w:['In 75 words or fewer: name three inputs that raise a call option\'s value and say why.',[['inputs',2,'Names three inputs such as price, time and volatility.'],['reasons',2,'Gives a brief reason for each.']]]}});
}

// ---------- Day 142 (consulting) ----------
{ const sc=[[.25,3000],[.50,2400],[.25,1500]]; const ev=f.expectedValue(sc); const sd=Math.sqrt(sc.reduce((a,[p,v])=>a+p*(v-ev)**2,0)); const fixed=2000, earn=600, pE=.5, r=.10; const pvEarn=earn*pE/Math.pow(1+r,2); const total=fixed+pvEarn; const gap=ev-total; const pBelow=sc.filter(([p,v])=>v<fixed).reduce((a,[p])=>a+p,0);
add(142,'Scenario-weighted valuation and earn-outs',{kind:'C',skills:['con.scenario_val'],
 obj:['Build a probability-weighted value from valuation scenarios.','Value an earn-out as an expected, discounted payment.','Advise a seller on what price structure is fair given the spread of outcomes.'],
 teach:[
  'When a business\'s future is uncertain, a single DCF hides the spread. A scenario-weighted valuation builds a case for strong, base and weak outcomes, values each, and weights them by probability. The expected value is the center; the standard deviation shows how uncertain it is.',
  'With enterprise values of $3,000 (25%), $2,400 (50%) and $1,500 (25%), the expected value is $2,325 and the standard deviation about $536. The spread is large relative to the average, which is why buyer and seller disagree.',
  'Earn-outs bridge disagreement. The buyer pays a fixed price at closing plus an extra amount if targets are met. They let the seller share in upside they believe in and protect the buyer if it does not happen.',
  'Value the earn-out as an expected payment, discounted: face value × probability of hitting the target ÷ (1 + r)^years. A $600 earn-out with a 50% chance in two years at 10% is worth $247.93 today. Add the fixed price of $2,000 for a total expected value of $2,247.93.',
  'Compare with the expected value of the business: $2,325 versus $2,248, a gap of about $77. A seller who believes the strong case is likely will be dissatisfied; one who fears the weak case (25% chance of $1,500, below the $2,000 fixed price) may accept. Advise on the structure: a higher fixed price, a higher earn-out, or milestone design that the seller can influence.',
  `Worked example: fixed $100 plus an earn-out of $40 with 50% probability in one year at 10%. Earn-out value = 40 × 0.5 ÷ 1.10 = $18.18; total expected value $118.18.`],
 kc:[
  ['A scenario-weighted value is:','Sum of probability × value',['The highest case','The lowest case','The median only'],'An expected value.'],
  ['The standard deviation of scenarios shows:','How uncertain the value is',['The tax rate','The debt','The price'],'A wider spread means more uncertainty.'],
  ['An earn-out bridges:','Differences in expectations between buyer and seller',['Tax rates','Interest rates','Inflation'],'It shares upside and risk.'],
  ['Earn-out value today equals:','Face × probability ÷ (1 + r)^years',['Face × years','Face ÷ probability','Face only'],'Expected and discounted.'],
  ['Milestones in an earn-out should be:','Clear and, where possible, within the seller\'s influence',['Vague','Controlled by the buyer only','Hidden'],'Avoid disputes.'],
  ['A seller who fears the weak case may prefer:','A higher fixed price',['A higher earn-out','No price','A loan'],'Certainty has value.']],
 case:{title:'Structuring the sale of Rutland Controls (fictional)',scenario:'Rutland\'s EV scenarios ($000): strong 3,000 (25%), base 2,400 (50%), weak 1,500 (25%). A bidder offers a fixed $2,000 at closing plus an earn-out of $600 payable in two years if EBITDA targets are met (probability 50%). Discount rate 10%. Round to 2 decimals.',
  items:[['Probability-weighted EV ($000)',ev,'0.25 × 3,000 + 0.50 × 2,400 + 0.25 × 1,500.'],['Standard deviation of EV ($000)',R(sd),'Square root of probability-weighted squared deviations.'],['Probability that EV is below the fixed price of $2,000 (%)',P(pBelow),'Only the weak case is below $2,000.'],['Present value of the expected earn-out ($000)',R(pvEarn),'$600 × 0.5 ÷ 1.10².'],['Total expected value of the offer ($000)',R(total),'$2,000 + earn-out value.'],['Expected EV minus the offer\'s expected value ($000)',R(gap),'$2,325 − $2,247.93.'],['Earn-out face value needed for the offer to equal the expected EV ($000)',R((ev-fixed)*Math.pow(1+r,2)/pE),'($325 × 1.21) ÷ 0.5.'],['Offer value if the earn-out probability is 70% ($000)',R(fixed+earn*.7/Math.pow(1+r,2)),'$2,000 + $600 × 0.7 ÷ 1.21.']],
  w:['In 100 words or fewer: advise the seller whether to accept the offer and what you would negotiate.',[['assessment',2,'Compares the offer with expected value.'],['negotiation',2,'Suggests a change such as a higher fixed price or clearer milestones.'],['risk',2,'Mentions the weak-case risk or earn-out disputes.']]]},
 x:{brief:'Build a scenario and earn-out model in Excel. Put the three scenario values and probabilities, the fixed price, earn-out face value, probability, years and discount rate in blue inputs. Calculate the expected EV with SUMPRODUCT, the standard deviation, probability below the fixed price, earn-out PV, total offer value and the gap. Then change the earn-out probability to 70% and note the total; restore 50%.',
   acc:`Expected EV is ${$(ev)} thousand and the offer is worth ${$(total)} thousand.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Expected EV',expected:ev},{cell:'B16',label:'Total expected value of the offer',expected:total,tolerance:{abs:0.5}}]},scenario:{earnoutProbability:.70,expectedTotal:fixed+earn*.7/Math.pow(1+r,2)}},
 exam:{title:'Earn-out arithmetic',items:[
  ['Fixed $100; earn-out $40 at 50%, one year, 10%. Earn-out value ($)?',R(40*.5/1.1),'$40 × 0.5 ÷ 1.10.'],
  ['Total expected value ($)?',R(100+40*.5/1.1),'$100 + $18.18.'],
  ['Scenarios $150 (50%) and $90 (50%). Expected value ($)?',120,'0.5 × 150 + 0.5 × 90.'],
  ['Standard deviation ($)?',30,'Each case is $30 from the mean.']],
  w:['In 75 words or fewer: why can an earn-out help when buyer and seller disagree on value?',[['disagreement',2,'Explains it ties price to results.'],['risk sharing',2,'Notes it shares upside and downside.']]]}});
}

// ---------- Day 143 (consulting) ----------
{ const A=120, B=100, E=30, pE=.5, r=.10, y=2; const pvE=E*pE/Math.pow(1+r,y); const vB=B+pvE; const diff=A-vB; const be=(A-B)*Math.pow(1+r,y)/E; const faceNeeded=(A-B)*Math.pow(1+r,y)/pE; const vB80=B+E*.8/Math.pow(1+r,y); const vB15=B+E*pE/Math.pow(1.15,y);
add(143,'Advising a seller: comparing offers',{kind:'C',skills:['con.compare_offers'],
 obj:['Compare offers that differ in timing and certainty by present value.','Find the break-even probability of a contingent payment.','Recommend an offer with conditions beyond price.'],
 teach:[
  'A seller has two offers and asks which is better. A headline price comparison is misleading when one offer pays everything at closing and the other pays part later or only if conditions are met. Compare them on a like-for-like present value basis.',
  'Offer A: $120 million cash at closing. Offer B: $100 million at closing plus an earn-out of up to $30 million after two years if targets are met. B\'s headline of $130 million overstates what it is worth.',
  'Value the contingent piece: face × probability ÷ (1 + r)^years. At a 50% chance and a 10% discount rate, the earn-out is worth 30 × 0.5 ÷ 1.21 = $12.40 million. Offer B is therefore worth about $112.4 million, $7.6 million less than offer A.',
  'Find the break-even probability, the chance of hitting the target at which the offers are equal: (120 − 100) × 1.21 ÷ 30 = 80.7%. Unless the seller is more than 80% confident, A is better. Ask who controls the outcome: if the buyer runs the business, targets may be missed for reasons beyond the seller\'s influence.',
  'Go beyond price. Look at certainty of closing, conditions, escrows and holdbacks, the buyer\'s financing, tax treatment, the seller\'s ongoing role, and the risk of earn-out disputes. A somewhat lower certain price is often worth more than a higher uncertain one.',
  `Worked example: offer A $50 now; offer B $40 now plus $20 in one year with 60% probability at 10%. B = 40 + 20 × 0.6 ÷ 1.10 = $50.91, slightly above A. Break-even probability = (50 − 40) × 1.10 ÷ 20 = 55%.`],
 kc:[
  ['Offers with different timing should be compared by:','Present value',['Headline price','Number of pages','Buyer size'],'Time and risk matter.'],
  ['An earn-out is worth:','Face × probability, discounted',['Face value','Zero','Double'],'Expected and discounted.'],
  ['Break-even probability is the chance at which:','The two offers have equal value',['The deal fails','Tax is zero','Price is zero'],'It is the decision threshold.'],
  ['Who controls the earn-out targets matters because:','The seller may not influence the outcome',['It is irrelevant','Tax changes','The price changes'],'Control affects the real probability.'],
  ['Non-price factors include:','Certainty of closing, escrows and financing',['Font choice','Brand colors','Office decor'],'They affect real value.'],
  ['A lower certain price can be better than a higher uncertain one when:','Risk is high',['Never','The earn-out is certain','Tax is zero'],'Certainty has value.']],
 case:{title:'Comparing offers for Larchmont Dairy (fictional)',scenario:'Offer A is $120 million in cash at closing. Offer B is $100 million at closing plus an earn-out of $30 million paid in two years if targets are met, which you judge at a 50% probability. The seller\'s discount rate is 10%. Round to 2 decimals ($ million).',
  items:[['PV of the expected earn-out ($m)',R(pvE),'$30 × 0.5 ÷ 1.10².'],['Expected value of Offer B ($m)',R(vB),'$100 + $12.40.'],['Offer A minus Offer B ($m)',R(diff),'$120 − $112.40.'],['Break-even probability of the earn-out (%)',P(be/1),'($120 − $100) × 1.21 ÷ $30.'],['Earn-out face value needed for B to equal A at 50% ($m)',R(faceNeeded),'($20 × 1.21) ÷ 0.5.'],['Offer B value if the probability is 80% ($m)',R(vB80),'$100 + $30 × 0.8 ÷ 1.21.'],['Offer B value at a 15% discount rate ($m)',R(vB15),'$100 + $30 × 0.5 ÷ 1.15².'],['Headline value of Offer B ($m)',B+E,'$100 + $30.']],
  w:['In 100 words or fewer: advise the seller which offer to take and what you would ask the bidders to change.',[['comparison',2,'Compares the present values.'],['break-even',2,'Uses the break-even probability.'],['negotiation',2,'Suggests changes such as a higher closing payment or clearer targets.']]]},
 x:{brief:'Build an offer comparison in Excel. Put the cash at closing for each offer, the earn-out face, probability, years and discount rate in blue inputs. Calculate the earn-out PV, the expected value of each offer, the difference, the break-even probability and the face value needed. Then change the probability to 80% and note which offer wins; restore 50%.',
   acc:`Offer B is worth ${R(vB)} million against $120 million; the break-even probability is ${P(be)}%.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Expected value of Offer B',expected:vB,tolerance:{abs:0.05}},{cell:'B14',label:'Break-even probability (decimal)',expected:be,tolerance:{abs:0.001}}]},scenario:{probability:.80,expectedValueB:vB80}},
 exam:{title:'Offer comparison arithmetic',items:[
  ['Offer B: $40 now plus $20 in one year at 60%, 10%. Earn-out PV ($)?',R(20*.6/1.1),'$20 × 0.6 ÷ 1.10.'],
  ['Offer B total value ($)?',R(40+20*.6/1.1),'$40 + $10.91.'],
  ['Offer A is $50. Break-even probability (%)?',55,'($10 × 1.10) ÷ $20.'],
  ['B minus A ($)?',R(40+20*.6/1.1-50),'$50.91 − $50.']],
  w:['In 75 words or fewer: why can the headline price of an earn-out offer be misleading?',[['contingency',2,'Explains part may never be paid.'],['timing',2,'Notes later payments are worth less today.']]]}});
}

// ---------- Day 144 (communication) ----------
{ const m={DCF:31,Comps:29,Prec:36}; const w={DCF:.5,Comps:.3,Prec:.2}; const mid=Object.keys(m).reduce((a,k)=>a+w[k]*m[k],0); const lo=mid*.95, hi=mid*1.05; const sh=100, nd=700, ebitda=450, px=27; const impl=(mid*sh+nd)/ebitda; const prem=mid/px-1; const spread=Math.max(...Object.values(m))-Math.min(...Object.values(m));
add(144,'Writing the valuation conclusion',{kind:'M',skills:['com.valuation_conclusion'],
 obj:['Combine method results into one reasoned conclusion.','Write the conclusion paragraph with a number, a range and the reasoning.','Choose a precision that matches the evidence.'],
 teach:[
  'After the analysis comes the part most readers read first and sometimes only: the conclusion. It must state the value, the range, the weight given to each method, and what the value implies, in a paragraph that stands on its own.',
  'Decide the weights before you write. If the DCF gives $31, trading comps $29 and precedents $36, and you weight them 50%, 30% and 20%, the conclusion is 0.5 × 31 + 0.3 × 29 + 0.2 × 36 = $31.40. Say why DCF carries most weight (it captures the company\'s own cash flows) and why precedents carry least (older, less comparable deals).',
  'Choose precision to fit the evidence. A value of $31.40 with a range of ±5% is $29.83 to $32.97; round the range to $30 to $33 and say "approximately $31". Quoting $31.4023 implies a certainty that does not exist.',
  'Translate the conclusion into a metric the reader knows: at $31.40 per share, equity value is $3,140 million and EV (with net debt of $700 million) $3,840 million, 8.5× EBITDA of $450 million. Compare with the market price of $27: the conclusion is 16.3% higher.',
  'Mention the spread across methods: $7 between the highest and lowest. A wide spread is a signal to the reader that the judgment matters. Finish with the implication and the main caveat. Write in short sentences and avoid hedging words that say nothing.',
  `Worked example: DCF $20, comps $18, weights 60% and 40%. Value = $19.20; range ±5% = $18.24 to $20.16, quoted as "about $19, in a range of $18 to $20".`],
 kc:[
  ['A valuation conclusion should state:','Value, range, weights and implication',['Only the method','Only a chart','Nothing'],'Make it self-contained.'],
  ['Weights should be decided:','Before writing the conclusion',['After the report','Never','At random'],'Judgment first.'],
  ['Quoting excessive precision implies:','Certainty that does not exist',['Honesty','Care','Clarity'],'Round to the evidence.'],
  ['The conclusion should be translated into:','A metric the reader knows, such as a multiple',['A formula','A matrix','A cell address'],'Help them judge it.'],
  ['A wide spread across methods should be:','Mentioned to signal judgment',['Hidden','Averaged away','Ignored'],'It affects confidence.'],
  ['Good conclusion writing uses:','Short, specific sentences',['Long hedges','Jargon','Passive voice'],'Clarity first.']],
 case:{title:'Concluding the Havelock Retail valuation (fictional)',scenario:'Method results per share: DCF $31, trading comps $29, precedents $36, weighted 50%, 30% and 20%. The range is ±5%. There are 100 million shares, net debt is $700 million, EBITDA $450 million and the market price $27. Round to 2 decimals.',
  items:[['Weighted value per share ($)',R(mid),'0.5 × 31 + 0.3 × 29 + 0.2 × 36.'],['Low end of the range ($)',R(lo),'$31.40 × 95%.'],['High end of the range ($)',R(hi),'$31.40 × 105%.'],['Equity value at the weighted value ($m)',mid*sh,'$31.40 × 100 million.'],['Enterprise value ($m)',mid*sh+nd,'$3,140 + $700.'],['Implied EV/EBITDA (x)',R(impl),'$3,840 ÷ $450.'],['Premium of the conclusion to the $27 market price (%)',P(prem),'$31.40 ÷ $27 − 1.'],['Spread between the highest and lowest method ($)',spread,'$36 − $29.']],
  w:['Write the conclusion paragraph (100 words or fewer) for the valuation report: value, rounded range, weights and why, implied multiple and one caveat.',[['numbers',2,'States the value and rounded range correctly.'],['reasoning',2,'Explains the weights.'],['caveat',2,'Gives an honest caveat such as the spread across methods.']]]},
 x:{brief:'Build a conclusion sheet in Excel. Put the three method values and weights in blue inputs with the range percentage, shares, net debt, EBITDA and market price. Calculate the weighted value with SUMPRODUCT, the range, equity value, EV, implied multiple, premium to market and spread. Add a sentence cell that builds the conclusion text using TEXT and ROUND. Then change the weights to 40%, 40% and 20% and note the value; restore.',
   acc:`Weighted value is $${R(mid)} per share, ${R(impl)}x EBITDA.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Weighted value per share',expected:mid,tolerance:{abs:0.01}},{cell:'B14',label:'Implied EV/EBITDA',expected:impl,tolerance:{abs:0.01}}]},scenario:{weights:'40/40/20',expectedValue:.4*31+.4*29+.2*36}},
 exam:{title:'Conclusion arithmetic',items:[
  ['DCF $20, comps $18, weights 60% and 40%. Value ($)?',19.2,'0.6 × 20 + 0.4 × 18.'],
  ['Low end at −5% ($)?',18.24,'$19.20 × 95%.'],
  ['High end at +5% ($)?',20.16,'$19.20 × 105%.'],
  ['Spread between the two methods ($)?',2,'$20 − $18.']],
  w:['In 75 words or fewer: why round a valuation range instead of quoting many decimals?',[['precision',2,'Explains false precision misleads.'],['evidence',2,'Notes precision should match evidence quality.']]]}});
}

// ---------- Day 145 (communication) ----------
{ const nb=500000, mult=7, c=400000; const nPrice=nb*mult; const cAt7=c*mult; const cAt6=c*6; const gap=nPrice-cAt6; const oneTurn=c; const need=nPrice/6; const inc=need/c-1; const ratio=nb/c;
add(145,'Answering a client\'s valuation questions',{kind:'M',skills:['com.valuation_qa'],
 obj:['Answer "why is my business worth less than my neighbor\'s?" with numbers.','Explain a multiple in terms of risk and growth.','Show the client what would raise the value and by how much.'],
 teach:[
  'Valuation conversations are emotional. An owner compares their business with a neighbor\'s sale, a competitor\'s price in the news, or an advisor\'s promise. The best answers are concrete: here is the comparison, here is the reason, here is what you can change.',
  'Start with the facts of the comparison. The neighbor sold for $3.5 million: 7× EBITDA of $500,000. If your EBITDA is $400,000 at the same multiple, your business is worth $2.8 million. Much of the gap is simply size of earnings, a fact the owner can verify.',
  'Then explain the multiple. Multiples reflect risk and growth. If one customer provides 40% of your revenue, a buyer will pay one turn less: 6× gives $2.4 million. Each turn of multiple is worth your EBITDA, $400,000 here, so risk reduction has a dollar value the owner can see.',
  'Offer routes to a higher value. Reach $3.5 million at 6× by lifting EBITDA to $583,000 (up 46%), or reach 7× by diversifying customers, which is worth $400,000. Present both so the owner can choose between growth and de-risking, and be honest about how long each takes.',
  'Keep the language simple and the numbers few. Avoid jargon such as "DLOM" without explanation. Answer the question asked first, then add one useful idea. Do not promise a price; promise a method and a range.',
  `Worked example: neighbor sold at 6× EBITDA of $200 ($1,200). Your EBITDA is $150: at 6× you are worth $900, $300 less. Cutting customer concentration might earn half a turn ($75).`],
 kc:[
  ['A good answer to a valuation question is:','Concrete, with the comparison and the reason',['Vague','Technical only','A promise of price'],'Use numbers the owner can verify.'],
  ['Multiples reflect:','Risk and growth',['Color','Location only','Age of owner'],'Higher risk lowers the multiple.'],
  ['One turn of multiple is worth:','EBITDA × 1',['Revenue','Tax','Debt'],'Each turn multiplies EBITDA.'],
  ['To raise value an owner can:','Lift earnings or reduce risk',['Hide information','Wait','Cut prices only'],'Both have dollar values.'],
  ['You should promise:','A method and a range',['A price','Nothing','A guarantee'],'Be honest about uncertainty.'],
  ['Jargon should be:','Avoided or explained',['Used freely','Required','Hidden'],'Plain language.']],
 case:{title:'Explaining the Marlow Landscaping valuation (fictional)',scenario:'A neighbor\'s business sold for 7× its EBITDA of $500,000. Your client\'s EBITDA is $400,000. Because one customer is 40% of revenue, buyers would pay 6×. Round to whole dollars.',
  items:[['Neighbor\'s sale price ($)',nPrice,'7 × $500,000.'],['Client\'s value at the neighbor\'s 7× ($)',cAt7,'7 × $400,000.'],['Client\'s value at 6× ($)',cAt6,'6 × $400,000.'],['Gap to the neighbor\'s price at 6× ($)',gap,'$3,500,000 − $2,400,000.'],['Value of one turn of multiple ($)',oneTurn,'1 × $400,000.'],['EBITDA needed to reach $3.5 million at 6× ($)',Math.round(need),'$3,500,000 ÷ 6.'],['Required increase in EBITDA (%)',P(inc),'$583,333 ÷ $400,000 − 1.'],['Neighbor\'s EBITDA relative to the client\'s (x)',R(ratio),'$500,000 ÷ $400,000.']],
  w:['In 100 words or fewer: answer the owner\'s question "why is my business worth less than my neighbor\'s?" in plain language with numbers.',[['facts',2,'States the comparison with numbers.'],['reason',2,'Explains the multiple difference through risk.'],['action',2,'Offers a route to a higher value.']]]},
 x:{brief:'Build a client answer sheet in Excel. Put the neighbor\'s EBITDA and multiple, the client\'s EBITDA and the discounted multiple in blue inputs. Calculate the neighbor\'s price, the client\'s value at both multiples, the gap, the value of one turn, the EBITDA needed and the increase required. Then change the discounted multiple to 6.5 and note the client\'s value; restore 6.',
   acc:`Client value at 6x is ${$(cAt6)} and the value of one turn is ${$(oneTurn)}.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Client value at the discounted multiple',expected:cAt6},{cell:'B15',label:'EBITDA needed',expected:need,tolerance:{abs:5}}]},scenario:{discountedMultiple:6.5,expectedValue:c*6.5}},
 exam:{title:'Client answer arithmetic',items:[
  ['Neighbor sold at 6× EBITDA of $200. Price ($)?',1200,'6 × $200.'],
  ['Your EBITDA $150 at 6× ($)?',900,'6 × $150.'],
  ['Gap ($)?',300,'$1,200 − $900.'],
  ['Value of half a turn ($)?',75,'0.5 × $150.']],
  w:['In 75 words or fewer: why should you explain a valuation gap with numbers the owner can check?',[['trust',2,'Explains verifiable numbers build trust.'],['action',2,'Notes it points to what can change.']]]}});
}

// ---------- Day 146 (consulting) ----------
{ const nopat5=250, fcfClient=200, g=.04, r=.09, roic=.10; const tvC=fcfClient*(1+g)/(r-g); const reinv=g/roic; const fcfCorr=nopat5*(1+g)*(1-reinv); const tvK=fcfCorr/(r-g); const over=tvC/tvK-1; const df=1/Math.pow(1+r,5); const pvDiff=(tvC-tvK)*df; const clientReinv=1-fcfClient/nopat5;
add(146,'Valuation red flags: the hidden assumptions',{kind:'C',skills:['con.val_red_flags'],
 obj:['Test terminal value for consistency between growth, reinvestment and return on capital.','Quantify the value created by "free growth".','List red flags and rank them by effect on value.'],
 teach:[
  'Some of the most expensive valuation errors are not wrong inputs but inconsistent ones. The classic: a terminal value that assumes strong growth but does not reinvest enough to produce it. Growth requires capital, and capital has a cost.',
  'The link is: reinvestment rate = g ÷ ROIC (growth divided by the return on new capital). If terminal growth is 4% and the return on new investment is 10%, the company must reinvest 40% of NOPAT. A model that reinvests only 20% (as in the explicit period) gets 4% growth for free.',
  'Test it. NOPAT in year 5 is $250. The client uses FCFF of $200 (reinvestment 20%) growing at 4% with WACC 9%: TV = 200 × 1.04 ÷ 0.05 = $4,160. The consistent version reinvests 40%: FCFF in year 6 = 250 × 1.04 × 0.60 = $156 and TV = 156 ÷ 0.05 = $3,120. The client\'s TV is 33% too high.',
  'In present value that is (4,160 − 3,120) ÷ 1.09⁵ = $676 million of value that does not exist. The more growth in the terminal period, the larger the error; if ROIC equals WACC, growth adds nothing at all and TV is simply NOPAT ÷ WACC.',
  'Other red flags: terminal growth above long-run nominal growth; a WACC below the risk-free rate plus a sensible premium; margins above best-in-class peers forever; working capital shrinking while revenue grows; and a terminal value share above 80%. Rank by value effect and report the largest first.',
  `Worked example: NOPAT $100, g 3%, ROIC 12%, WACC 9%. Reinvestment rate 25%; FCFF = 100 × 1.03 × 0.75 = $77.25; TV = 77.25 ÷ 0.06 = $1,287.5. With ROIC = WACC = 9% the reinvestment is 33% and TV = $103 × 0.667 ÷ 0.06 = $1,144.`],
 kc:[
  ['Reinvestment rate in the terminal period should equal:','g ÷ ROIC',['g × ROIC','ROIC ÷ g','WACC ÷ g'],'Growth requires capital.'],
  ['Growth without reinvestment is:','Free growth, which overstates value',['Realistic','Required','Tax-free'],'It does not exist.'],
  ['If ROIC equals WACC, growth:','Adds no value',['Adds a lot','Destroys all value','Doubles value'],'New capital earns only its cost.'],
  ['A terminal value share above 80% suggests:','Heavy reliance on distant assumptions',['A precise valuation','No risk','Short horizon'],'Scrutinize it.'],
  ['Red flags should be reported:','In order of value effect',['Alphabetically','Randomly','Last'],'Largest first.'],
  ['Terminal growth above long-run nominal growth implies:','The firm outgrows the economy forever',['Realism','Zero tax','Lower risk'],'Not sustainable.']],
 case:{title:'Red flags in the Fairhaven Brands valuation (fictional)',scenario:'Year 5 NOPAT is $250 ($m). The client\'s terminal FCFF is $200 (20% reinvestment), terminal growth 4%, WACC 9%. A consistent version reinvests g ÷ ROIC, with a ROIC on new capital of 10%. Discount five years at 9%. Round to 2 decimals.',
  items:[['Client\'s terminal reinvestment rate (%)',P(clientReinv),'1 − $200 ÷ $250.'],['Client\'s terminal value ($m)',R(tvC),'$200 × 1.04 ÷ 0.05.'],['Consistent reinvestment rate (%)',P(reinv),'4% ÷ 10%.'],['Consistent FCFF in year 6 ($m)',R(fcfCorr),'$250 × 1.04 × (1 − 0.40).'],['Consistent terminal value ($m)',R(tvK),'$156 ÷ 0.05.'],['Overstatement of the terminal value (%)',P(over),'Client TV ÷ consistent TV − 1.'],['Present value of the overstatement ($m)',R(pvDiff),'($4,160 − $3,120) ÷ 1.09⁵.'],['Terminal value if ROIC equals WACC at 9% ($m)',R(nopat5*(1+g)*(1-g/.09)/(r-g)),'$250 × 1.04 × (1 − 4% ÷ 9%) ÷ 0.05.']],
  w:['In 100 words or fewer: explain to the buyer why the client\'s terminal value is too high and what it is worth in today\'s money.',[['mechanism',2,'Explains growth needs reinvestment.'],['numbers',2,'Quantifies the overstatement.'],['implication',2,'Says what the buyer should adjust.']]]},
 x:{brief:'Build a terminal consistency test in Excel. Put NOPAT, client FCFF, growth, WACC, ROIC on new capital and years in blue inputs. Calculate the client reinvestment rate, TV, the consistent reinvestment rate, consistent FCFF, consistent TV, the overstatement, its present value and the TV if ROIC equals WACC. Then change ROIC to 12% and note the consistent TV; restore 10%.',
   acc:`The client\'s TV is overstated by ${P(over)}% (${$(pvDiff)} million in present value).`,key:{sheet:'Model',cells:[{cell:'B14',label:'Consistent terminal value',expected:tvK,tolerance:{abs:0.5}},{cell:'B17',label:'PV of the overstatement',expected:pvDiff,tolerance:{abs:0.5}}]},scenario:{roic:.12,expectedTv:nopat5*(1+g)*(1-g/.12)/(r-g)}},
 exam:{title:'Terminal consistency arithmetic',items:[
  ['NOPAT $100, g 3%, ROIC 12%. Reinvestment rate (%)?',25,'3% ÷ 12%.'],
  ['FCFF in the next year ($)?',77.25,'$100 × 1.03 × 0.75.'],
  ['TV at WACC 9% ($)?',R(77.25/.06),'$77.25 ÷ 0.06.'],
  ['Reinvestment rate if ROIC equals WACC 9% (%)?',R(.03/.09*100),'3% ÷ 9%.']],
  w:['In 75 words or fewer: why does growth add no value when ROIC equals WACC?',[['return',2,'Explains new capital only earns its cost.'],['value',2,'Notes value created needs excess returns.']]]}});
}

// ---------- Day 147 project: Harborline Logistics valuation ----------
export function valueCo(o={}){
  const r=o.r??.09, g=o.g??.025, exitMult=o.exit??8, tax=.25, shares=100, netDebt=600, price=o.price??16;
  const rev0=1000, gr=[.10,.09,.08,.07,.06], margin=.18, daPct=.04, capexPct=.05, nwcPct=.10;
  let rev=rev0; const rows=[];
  for(let i=0;i<5;i++){ const prev=rev; rev*=1+gr[i]; const ebitda=rev*margin, da=rev*daPct, ebit=ebitda-da, nopat=ebit*(1-tax), capex=rev*capexPct, dN=(rev-prev)*nwcPct; rows.push({rev,ebitda,nopat,fcf:nopat+da-capex-dN}); }
  const fcfs=rows.map(x=>x.fcf); const ebitda5=rows[4].ebitda;
  const gord=f.dcf({fcfs,r,g}); const ex=f.dcf({fcfs,r,exitMultiple:exitMult,terminalMetric:ebitda5});
  const ltm=rev0*margin; const peers=[7.5,8.2,8.8,9.4,10.0]; const compMult=f.median(peers); const deals=[8.5,9.5,10.5]; const precMult=f.median(deals);
  const ps=ev=>(ev-netDebt)/shares;
  const dcfEv=(gord.ev+ex.ev)/2; const compsEv=compMult*ltm; const precEv=precMult*ltm;
  const blendEv=.5*dcfEv+.3*compsEv+.2*precEv;
  return {rows,fcfs,gordEv:gord.ev,exitEv:ex.ev,gordTvShare:gord.tvShare,dcfEv,ltm,compMult,compsEv,precMult,precEv,blendEv,dcfPs:ps(dcfEv),compsPs:ps(compsEv),precPs:ps(precEv),blendPs:ps(blendEv),premium:ps(blendEv)/price-1,impliedMult:blendEv/ltm,price};
}
{ const v=valueCo(), hi=valueCo({r:.10}), lo=valueCo({r:.08});
add(147,'Module 5 project: valuing Harborline Logistics',{kind:'F',skills:['val.project'],
 obj:['Build a five-year FCFF forecast and value it by perpetuity growth and exit multiple.','Cross-check with trading comps and precedent transactions.','Blend the methods into a per-share range and compare with the market price.'],
 teach:[
  'This project brings Module 5 together. You will value a fictional freight company, Harborline Logistics, by every method in the module and then reconcile them into one recommended value per share.',
  'Forecast five years of free cash flow. Revenue starts at $1,000 million and grows 10%, 9%, 8%, 7% and 6%. EBITDA margin is 18%, depreciation 4% of revenue, capital spending 5% of revenue, working capital 10% of the change in revenue, and tax 25%. Compute NOPAT, add back depreciation, and subtract capital spending and the working capital investment.',
  'Value the cash flows at a 9% WACC. Terminal value two ways: perpetuity growth at 2.5%, and an exit multiple of 8× year 5 EBITDA. Compare the two enterprise values and the share of value in the terminal value; if they are far apart, one assumption is inconsistent with the other.',
  'Cross-check with markets. Apply the peer median EV/EBITDA (peers at 7.5×, 8.2×, 8.8×, 9.4× and 10.0×) and the precedent median (8.5×, 9.5×, 10.5×) to last twelve months EBITDA of $180 million. Precedents should come out higher because they include a control premium.',
  'Reconcile. Average the two DCF values, then weight DCF 50%, comps 30% and precedents 20%. Subtract net debt of $600 million and divide by 100 million shares. Compare with the market price of $16, and test how value moves when WACC changes by one point either way.',
  `Worked example of the bridge: blended EV $2,000 less net debt $600 is equity value $1,400; over 100 million shares that is $14.00 a share.`],
 kc:[
  ['FCFF equals:','NOPAT + depreciation − capex − change in working capital',['EBITDA − tax','Net income only','Revenue − cost'],'Cash available to all capital providers.'],
  ['Two terminal value methods should:','Give broadly consistent answers',['Always match exactly','Be unrelated','Be averaged blindly'],'A big gap signals an inconsistent assumption.'],
  ['Precedent multiples are usually higher because:','They include a control premium',['They use revenue','They ignore debt','They are older'],'Buyers pay for control.'],
  ['Equity value per share equals:','(EV − net debt) ÷ shares',['EV ÷ shares','EV + net debt','EBITDA ÷ shares'],'The equity bridge.'],
  ['Weights across methods should be:','Stated and justified',['Hidden','Equal always','Random'],'Judgment must be visible.'],
  ['A sensitivity test on WACC shows:','How much value depends on the discount rate',['Tax rates','The share count','Nothing'],'Report a range.']],
 case:{title:'Valuing Harborline Logistics (fictional)',scenario:'Harborline has revenue of $1,000 ($m) growing 10%, 9%, 8%, 7%, 6%. EBITDA margin 18%; depreciation 4% and capex 5% of revenue; working capital 10% of the change in revenue; tax 25%; WACC 9%; terminal growth 2.5%; exit multiple 8×. Peer median EV/EBITDA applies to LTM EBITDA of $180; precedent median 9.5×. Weights: DCF 50% (average of the two methods), comps 30%, precedents 20%. Net debt $600; 100 million shares; price $16. Round to 2 decimals.',
  items:[['Year 5 revenue ($m)',R(v.rows[4].rev),'$1,000 compounded through five years.'],['Year 1 FCFF ($m)',R(v.fcfs[0]),'NOPAT + depreciation − capex − working capital.'],['EV by perpetuity growth ($m)',R(v.gordEv),'PV of flows plus PV of Gordon terminal value.'],['EV by exit multiple ($m)',R(v.exitEv),'PV of flows plus PV of 8× year 5 EBITDA.'],['EV by trading comps ($m)',R(v.compsEv),'Peer median 8.8× × $180.'],['EV by precedents ($m)',R(v.precEv),'9.5× × $180.'],['Blended enterprise value ($m)',R(v.blendEv),'50% DCF average, 30% comps, 20% precedents.'],['Blended value per share ($)',R(v.blendPs),'(Blended EV − $600) ÷ 100.'],['Blended value versus the $16 price (%; negative means below the price)',P(v.premium),'Value per share ÷ $16 − 1.'],['Value per share if WACC is 10% (DCF only) ($)',R((hi.dcfEv-600)/100),'Recompute the DCF at 10%.']],
  w:['In 100 words or fewer: write the valuation conclusion for the Harborline board: value per share, range, weights and one caveat.',[['numbers',2,'States the value and a range consistent with the model.'],['weights',2,'Explains the method weights.'],['caveat',2,'Names a caveat such as terminal value share or the gap between methods.']]]},
 x:{brief:'Build the Harborline valuation in Excel. Put the forecast drivers, WACC, terminal growth, exit multiple, peer and deal multiples, weights, net debt, shares and price in blue inputs. Build a five-year FCFF table, both terminal values, both EVs, the comps and precedent EVs, the blended EV and value per share, the premium to market, and a WACC sensitivity for 8%, 9% and 10%. Then change WACC to 10% and note the blended per-share value; restore 9%.',
   acc:`Blended EV is ${R(v.blendEv)} ($m), or $${R(v.blendPs)} a share.`,key:{sheet:'Model',cells:[{cell:'B30',label:'Blended enterprise value',expected:v.blendEv,tolerance:{abs:1}},{cell:'B31',label:'Blended value per share',expected:v.blendPs,tolerance:{abs:0.02}}]},scenario:{wacc:.10,expectedBlendedPerShare:hi.blendPs}},
 exam:{title:'Project bridge arithmetic',items:[
  ['Blended EV $2,000, net debt $600. Equity value ($m)?',1400,'$2,000 − $600.'],
  ['Per share with 100 million shares ($)?',14,'$1,400 ÷ 100.'],
  ['Market price $12. Premium of value (%)?',R((14/12-1)*100),'$14 ÷ $12 − 1.'],
  ['EBITDA $180 at 9.5×. EV ($m)?',1710,'9.5 × $180.']],
  w:['In 75 words or fewer: why report a range rather than one number?',[['uncertainty',2,'Explains inputs are uncertain.'],['sensitivity',2,'Notes discount rate and terminal assumptions move value.']]]}});
}
