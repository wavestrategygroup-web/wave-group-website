// Module 4: Corporate finance (days 91-120). Days 91-117 authored here; 118-120 are generated review/exam days. All companies are fictional. Keys computed from academy/engine/fin.mjs.
import {L} from './dsl.mjs';
import * as f from '../../academy/engine/fin.mjs';
const R=(x,d=2)=>f.round(x,d), P=(x,d=2)=>f.round(x*100,d), $=n=>'$'+Math.round(n).toLocaleString('en-US');
export const lessons=[];
const add=(...a)=>lessons.push(L(...a));

// ---------- Day 91 ----------
{ const A=1000,D=400,E=600,ebit=100,kd=.06,t=.25; const int=D*kd; const ni=(ebit-int)*(1-t); const roeL=ni/E; const roeU=ebit*(1-t)/A; const cover=ebit/int; const niLow=(50-int)*(1-t); const roeLow=niLow/E; const roeULow=50*(1-t)/A;
add(91,'Capital structure: debt, equity and leverage',{kind:'F',skills:['cf.capital_structure'],
 obj:['Describe how a firm splits funding between debt and equity.','Calculate return on equity with and without debt.','Show how leverage magnifies gains and losses.'],
 teach:[
  'Every company funds its assets with a mix of debt and equity. That mix is its capital structure. Debt is cheaper because lenders take less risk and interest is usually tax deductible, but it must be paid whatever happens. Equity costs more but demands nothing fixed.',
  'Measure the mix with the debt ratio (debt ÷ total capital) and debt to equity (D/E). A company with $400 of debt and $600 of equity has a debt ratio of 40% and D/E of 0.67. Use market values where available because that is what investors would pay today.',
  'Leverage raises return on equity when the business earns more on its assets than debt costs after tax. With $1,000 of assets earning EBIT of $100, a 25% tax rate and $400 of debt at 6%, interest is $24, net income $57 and ROE 9.5%. All-equity, ROE would be 7.5%.',
  'Leverage cuts both ways. If EBIT halves to $50, levered net income is $19.50 and ROE 3.25%, while the all-equity firm earns 3.75%. Fixed interest takes a larger share of a smaller profit. The more debt, the more variable the return to shareholders.',
  'Interest cover (EBIT ÷ interest) shows the cushion. Cover of 4.2 times means EBIT can fall by about three quarters before interest is unpaid. Lenders set limits on cover and on debt to EBITDA for exactly this reason.',
  `Worked example: assets $100 funded by $60 equity and $40 debt at 5%; EBIT $10; tax 25%. Interest $2; net income (10 − 2) × 75% = $6; ROE 10%. With no debt, net income is $7.50 and ROE 7.5% on $100.`],
 kc:[
  ['Capital structure is:','The mix of debt and equity funding',['The office layout','The tax code','The product range'],'It describes how assets are funded.'],
  ['A debt ratio of 40% means:','Debt is 40% of total capital',['Equity is 40% of debt','Profit is 40%','Tax is 40%'],'Debt divided by debt plus equity.'],
  ['Leverage raises ROE when:','The return on assets exceeds the after-tax cost of debt',['Interest is zero','Tax is high','Assets fall'],'Extra return flows to shareholders.'],
  ['When profits fall, higher leverage:','Makes ROE fall further',['Protects ROE','Has no effect','Raises ROE'],'Fixed interest takes a larger share.'],
  ['Interest cover equals:','EBIT ÷ interest',['Interest ÷ EBIT','Debt ÷ equity','Revenue ÷ cost'],'It shows the cushion for interest.'],
  ['Debt is usually cheaper than equity because:','Lenders take less risk and interest is tax deductible',['Lenders ignore risk','Equity is guaranteed','Debt has no cost'],'Both effects lower the cost.']],
 case:{title:'Capital structure at Ridgeway Components (fictional)',scenario:'Ridgeway has assets of $1,000 ($000) funded by debt of $400 and equity of $600. EBIT is $100, debt costs 6% and the tax rate is 25%. Compare it with an all-equity firm of the same size. Then test a bad year with EBIT of $50. Round to 2 decimals.',
  items:[['Debt ratio (%)',P(D/A),'$400 ÷ $1,000.'],['Debt to equity (x)',R(D/E),'$400 ÷ $600.'],['Interest expense ($000)',int,'$400 × 6%.'],['Net income ($000)',ni,'($100 − $24) × 75%.'],['Return on equity (%)',P(roeL),'$57 ÷ $600.'],['Return on equity if all equity-funded (%)',P(roeU),'$100 × 75% ÷ $1,000.'],['Interest cover (x)',R(cover),'$100 ÷ $24.'],['Return on equity if EBIT falls to $50 (%)',P(roeLow),'($50 − $24) × 75% ÷ $600.']],
  w:['In 100 words or fewer: the owner wants to borrow more to boost ROE. Explain the benefit and the risk using these numbers.',[['benefit',2,'Explains leverage lifts ROE in a normal year with a number.'],['risk',2,'Explains the bad-year result where levered ROE falls below all-equity ROE.'],['judgment',2,'Mentions interest cover or a prudent limit.']]]},
 x:{brief:'Build a leverage model in Excel. Put assets, debt, EBIT, interest rate and tax rate in blue inputs, with equity as assets minus debt. Calculate debt ratio, D/E, interest, net income, ROE, ROE if all equity and interest cover. Add a second column for a bad year with EBIT of 50. Then change debt to 600 and note the ROE in the normal year; restore 400.',
   acc:`ROE is ${P(roeL)}% levered and ${P(roeU)}% unlevered.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Levered ROE (decimal)',expected:roeL,tolerance:{abs:0.0005}},{cell:'B13',label:'Unlevered ROE (decimal)',expected:roeU,tolerance:{abs:0.0005}}]},scenario:{debt:600,expectedRoe:((100-600*.06)*.75)/400}},
 exam:{title:'Leverage arithmetic',items:[
  ['Assets $100: equity $60, debt $40 at 5%. Interest ($)?',2,'$40 × 5%.'],
  ['EBIT $10, tax 25%. Net income ($)?',6,'($10 − $2) × 75%.'],
  ['Return on equity (%)?',10,'$6 ÷ $60.'],
  ['Return on equity if all equity (%)?',7.5,'$10 × 75% ÷ $100.']],
  w:['In 75 words or fewer: why does leverage make shareholder returns more volatile?',[['fixed cost',2,'Explains interest is fixed regardless of profit.'],['magnify',2,'Notes gains and losses are magnified for equity holders.']]]}});
}

// ---------- Day 92 ----------
{ const rf=.04, erp=.055; const ke=b=>f.capm(rf,b,erp); const alpha=.11-ke(1.2); const pb=.5*1.2+.5*.6;
add(92,'Cost of equity and the CAPM',{kind:'F',skills:['cf.capm'],
 obj:['Calculate the required return on equity with the CAPM.','Explain risk-free rate, equity risk premium and beta.','Adjust for size premium and changes in rates.'],
 teach:[
  'Shareholders do not lend at a stated rate, but they still demand a return for the risk they take. The cost of equity is that required return. If the company cannot earn it, value is destroyed even when accounts show a profit.',
  'The capital asset pricing model (CAPM) says required return = risk-free rate + beta × equity risk premium. The risk-free rate is the yield on a government bond of matching term. The equity risk premium (ERP) is the extra return investors expect from the market over that rate. Beta measures how strongly the stock moves with the market.',
  'A beta of 1 moves with the market; above 1 amplifies it; below 1 dampens it. With a risk-free rate of 4%, an ERP of 5.5% and a beta of 1.2, the cost of equity is 4% + 1.2 × 5.5% = 10.6%. A beta of 0.8 gives 8.4%.',
  'Practitioners often add a size or company-specific premium for small firms, which investors treat as riskier than their beta suggests. An extra 2% takes 10.6% to 12.6%. Be open that this is judgment, and show the build-up so the client can challenge it.',
  'The model has weaknesses: beta is estimated from history, the ERP is debated and the risk-free rate moves. Use it as a disciplined starting point and test the answer with a range, not as a precise measurement.',
  `Worked example: risk-free rate 3%, ERP 5%, beta 1.4. Cost of equity = 3% + 1.4 × 5% = 10%. If the risk-free rate rises to 4%, the cost of equity becomes 11%.`],
 kc:[
  ['The CAPM cost of equity equals:','Risk-free rate + beta × equity risk premium',['Beta ÷ risk-free rate','Rate × premium','Dividend ÷ price only'],'The standard formula.'],
  ['A beta above 1 means the stock:','Moves more than the market',['Moves less','Never moves','Has no risk'],'It amplifies market moves.'],
  ['The equity risk premium is:','Expected market return above the risk-free rate',['The tax rate','The bond coupon','Company profit'],'Compensation for market risk.'],
  ['A size premium is added because:','Small firms are often riskier than beta suggests',['Large firms pay no tax','Beta is exact','Rates never change'],'It reflects extra risk.'],
  ['If the risk-free rate rises, the cost of equity:','Rises',['Falls','Stays the same always','Becomes zero'],'It is the base of the build-up.'],
  ['The CAPM should be treated as:','A disciplined starting point to be tested',['An exact law','Irrelevant','A guarantee'],'Inputs are estimates.']],
 case:{title:'Cost of equity for Fernhill Retail (fictional)',scenario:'The risk-free rate is 4% and the equity risk premium is 5.5%. Fernhill\'s beta is 1.2. Its shares are expected to return 11%. A half-and-half portfolio holds Fernhill with a utility of beta 0.6. Round to 2 decimals.',
  items:[['Cost of equity at beta 1.2 (%)',P(ke(1.2)),'4% + 1.2 × 5.5%.'],['Cost of equity at beta 0.8 (%)',P(ke(.8)),'4% + 0.8 × 5.5%.'],['Cost of equity at beta 1.5 (%)',P(ke(1.5)),'4% + 1.5 × 5.5%.'],['Expected return minus required return for Fernhill (percentage points)',P(alpha),'11% − 10.6%.'],['Cost of equity with a 2% size premium (%)',P(ke(1.2)+.02),'10.6% + 2%.'],['Cost of equity if the risk-free rate rises to 5% (%)',P(f.capm(.05,1.2,erp)),'5% + 1.2 × 5.5%.'],['Portfolio beta',pb,'0.5 × 1.2 + 0.5 × 0.6.'],['Portfolio required return (%)',P(ke(pb)),'4% + 0.9 × 5.5%.']],
  w:['In 100 words or fewer: a client asks why you used 10.6% rather than the 8% their bank charges them. Explain.',[['difference',2,'Explains equity holders are paid after lenders and need a higher return.'],['model',2,'Describes the CAPM build-up with numbers.'],['judgment',2,'Notes the inputs are estimates to be tested.']]]},
 x:{brief:'Build a CAPM calculator in Excel. Put the risk-free rate, equity risk premium, beta and optional size premium in blue inputs. Calculate the cost of equity, then a small table of cost of equity for betas of 0.8, 1.0, 1.2 and 1.5. Add expected return and the difference from the required return, and a portfolio beta from two weights and betas. Then change the risk-free rate to 5% and note the cost of equity; restore 4%.',
   acc:`Cost of equity at beta 1.2 is ${P(ke(1.2))}% and portfolio beta is ${pb}.`,key:{sheet:'Model',cells:[{cell:'B8',label:'Cost of equity (decimal)',expected:ke(1.2),tolerance:{abs:0.0001}},{cell:'B16',label:'Portfolio beta',expected:pb,tolerance:{abs:0.001}}]},scenario:{riskFree:.05,expectedKe:f.capm(.05,1.2,erp)}},
 exam:{title:'CAPM arithmetic',items:[
  ['Risk-free 3%, ERP 5%, beta 1.4. Cost of equity (%)?',10,'3% + 1.4 × 5%.'],
  ['Same inputs with beta 0.6. Cost of equity (%)?',6,'3% + 0.6 × 5%.'],
  ['Risk-free rises to 4%, beta 1.4. Cost of equity (%)?',11,'4% + 1.4 × 5%.'],
  ['Portfolio of 50% beta 1.4 and 50% beta 0.6. Beta?',1,'0.5 × 1.4 + 0.5 × 0.6.']],
  w:['In 75 words or fewer: why does a higher beta lead to a higher required return?',[['risk',2,'Explains higher beta means more market risk.'],['compensation',2,'Notes investors demand extra return for it.']]]}});
}

// ---------- Day 93 ----------
{ const t=.25, comps=[[1.4,.5],[1.1,.2],[1.6,.8]]; const bu=comps.map(([b,de])=>f.unlever(b,de,1,t)); const avg=bu.reduce((a,b)=>a+b,0)/3; const target=f.relever(avg,.4,1,t); const ke=b=>f.capm(.04,b,.055); const b1=f.relever(avg,1,1,t);
add(93,'Beta: unlevering and relevering',{kind:'F',skills:['cf.beta'],
 obj:['Remove the effect of leverage from an observed beta.','Average comparable betas and relever to a target structure.','Convert the result to a cost of equity.'],
 teach:[
  'A company\'s observed (levered) beta reflects two risks: the risk of its business and the extra risk added by its debt. To estimate beta for a private company, a division or a target capital structure, we strip out leverage and rebuild it.',
  'Unlevered beta (asset beta) = levered beta ÷ [1 + (1 − tax) × D/E]. A levered beta of 1.4 with D/E of 0.5 and tax of 25% gives 1.4 ÷ 1.375 = 1.02. It measures business risk alone.',
  'Take comparable listed companies, unlever each at its own D/E, and average the results. Averages of unlevered betas are meaningful because the leverage differences have been removed. Medians reduce the effect of one odd comparable.',
  'Relever at the target D/E: levered beta = unlevered beta × [1 + (1 − tax) × D/E]. With an average unlevered beta of 0.99 and a target D/E of 0.4, the relevered beta is 0.99 × 1.30 = 1.29. Higher target debt raises beta, and the cost of equity with it.',
  'Then apply the CAPM. At a risk-free rate of 4% and an ERP of 5.5%, a beta of 1.29 gives a cost of equity of 11.1%. Show the sequence clearly: comparables, unlevered betas, average, target D/E, relevered beta, cost of equity.',
  `Worked example: levered beta 1.2, D/E 0.5, tax 20%. Unlevered = 1.2 ÷ (1 + 0.8 × 0.5) = 1.2 ÷ 1.4 = 0.857. Relever at D/E 1.0: 0.857 × (1 + 0.8) = 1.543.`],
 kc:[
  ['Unlevered beta measures:','Business risk without the effect of debt',['Debt only','Tax risk','Market size'],'It is the asset beta.'],
  ['Unlevered beta equals levered beta divided by:','1 + (1 − tax) × D/E',['1 − D/E','Tax rate','D/E alone'],'Standard formula.'],
  ['Why unlever comparables before averaging?','Their debt levels differ',['Their names differ','They are all equal','Tax is zero'],'Removing leverage makes them comparable.'],
  ['Relevering uses:','The target debt to equity ratio',['The current share price','Revenue','The comparables\' D/E'],'It matches the planned structure.'],
  ['A higher target D/E leads to:','A higher levered beta and cost of equity',['A lower beta','No change','A lower tax rate'],'More financial risk.'],
  ['The final step after relevering is:','Applying the CAPM',['Deleting the beta','Dividing by tax','Ignoring debt'],'Beta feeds the cost of equity.']],
 case:{title:'Beta for Westfield Packaging (fictional)',scenario:'Westfield is private. Three listed comparables have levered betas and debt to equity ratios of: A 1.4 and 0.5; B 1.1 and 0.2; C 1.6 and 0.8. Tax is 25%. Westfield\'s target D/E is 0.4. The risk-free rate is 4% and the ERP is 5.5%. Round to 2 decimals.',
  items:[['Unlevered beta of comparable A',R(bu[0]),'1.4 ÷ (1 + 0.75 × 0.5).'],['Unlevered beta of comparable B',R(bu[1]),'1.1 ÷ (1 + 0.75 × 0.2).'],['Unlevered beta of comparable C',R(bu[2]),'1.6 ÷ (1 + 0.75 × 0.8).'],['Average unlevered beta',R(avg),'Mean of the three unlevered betas.'],['Relevered beta at D/E of 0.4',R(target),'Average × (1 + 0.75 × 0.4).'],['Cost of equity at the target structure (%)',P(ke(target)),'4% + relevered beta × 5.5%.'],['Cost of equity with no debt (%)',P(ke(avg)),'4% + average unlevered beta × 5.5%.'],['Cost of equity at D/E of 1.0 (%)',P(ke(b1)),'Relever at 1.0 then apply the CAPM.']],
  w:['In 100 words or fewer: explain to a private-company owner why you borrowed betas from listed companies and then adjusted them.',[['reason',2,'Explains the owner\'s company has no traded beta.'],['adjustment',2,'Describes unlevering and relevering for debt differences.'],['result',2,'States the resulting cost of equity.']]]},
 x:{brief:'Build a beta bridge in Excel. List three comparables with levered beta and D/E in blue inputs, with the tax rate. Calculate each unlevered beta, the average, the relevered beta at the target D/E and the cost of equity with a risk-free rate and ERP. Add the cost of equity at D/E of 0 and 1.0. Then change the target D/E to 0.8 and note the cost of equity; restore 0.4.',
   acc:`Average unlevered beta is ${R(avg)} and relevered cost of equity is ${P(ke(target))}%.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Average unlevered beta',expected:avg,tolerance:{abs:0.005}},{cell:'B15',label:'Cost of equity (decimal)',expected:ke(target),tolerance:{abs:0.0005}}]},scenario:{targetDe:.8,expectedKe:ke(f.relever(avg,.8,1,t))}},
 exam:{title:'Beta arithmetic',items:[
  ['Levered beta 1.2, D/E 0.5, tax 20%. Unlevered beta?',R(1.2/1.4),'1.2 ÷ 1.4.'],
  ['Relevered at D/E 1.0?',R(1.2/1.4*1.8),'0.857 × 1.8.'],
  ['Cost of equity at risk-free 3%, ERP 5%, using the relevered beta (%)?',R(3+1.2/1.4*1.8*5),'3% + 1.543 × 5%.'],
  ['Cost of equity using the unlevered beta (%)?',R(3+1.2/1.4*5),'3% + 0.857 × 5%.']],
  w:['In 75 words or fewer: why average unlevered betas rather than levered ones?',[['comparability',2,'Explains debt levels differ across comparables.'],['business risk',2,'Notes unlevering isolates business risk.']]]}});
}

// ---------- Day 94 ----------
{ const D=2000000, kd=.04+.025, t=.25; const int=D*kd; const sh=int*t; const kat=kd*(1-t); const pvPerp=D*t; const pv5=sh*f.pvAnnuity(1,kd,5); const sh30=int*.30; const kat30=kd*.7; const atInt=int*(1-t);
add(94,'Cost of debt and the interest tax shield',{kind:'F',skills:['cf.cost_debt'],
 obj:['Estimate a pre-tax cost of debt from a risk-free rate and a credit spread.','Calculate the after-tax cost of debt and the interest tax shield.','Value the shield as a perpetuity or a fixed-term annuity.'],
 teach:[
  'The cost of debt is the return lenders require today, not the coupon on old loans. The best estimate is the yield the company would pay on new borrowing of similar term: risk-free rate plus a credit spread for its risk. A rate of 4% plus a spread of 2.5% gives 6.5%.',
  'Interest is normally tax deductible, so the company\'s true cost is lower. After-tax cost of debt = pre-tax cost × (1 − tax rate). At 25% tax, 6.5% becomes 4.875%. This is the figure used in the WACC.',
  'The interest tax shield is the tax saved by deducting interest: interest × tax rate. On $2,000,000 of debt at 6.5% interest is $130,000, so the shield is $32,500 a year. The company pays $97,500 after tax.',
  'If a company keeps debt outstanding permanently, the present value of the shield is simply debt × tax rate, here $500,000, using the cost of debt as the discount rate. For a debt that will be repaid in five years, discount only five years of shields as an annuity.',
  'The shield is only valuable if the company has taxable profit to deduct it against, and its value falls if tax rates fall. Do not assume tax savings if the company is loss-making; use the NOL schedule from Module 3 instead.',
  `Worked example: debt $100 at 6%, tax 25%. Interest $6; shield $1.50; after-tax cost 4.5%. If debt is permanent, the shield is worth $100 × 25% = $25.`],
 kc:[
  ['The best estimate of the cost of debt is:','The yield on new borrowing of similar risk and term',['The old coupon','The dividend yield','The tax rate'],'It reflects today\'s conditions.'],
  ['After-tax cost of debt equals:','Pre-tax cost × (1 − tax rate)',['Pre-tax cost × tax rate','Pre-tax cost + tax','Tax ÷ debt'],'Interest is tax deductible.'],
  ['The annual interest tax shield equals:','Interest × tax rate',['Debt × tax rate','Interest ÷ tax rate','Debt ÷ interest'],'The tax saved on interest.'],
  ['The PV of a permanent shield equals:','Debt × tax rate',['Debt ÷ tax rate','Interest × 5','Debt − interest'],'The shield stream is a perpetuity at the debt rate.'],
  ['A loss-making company:','May not benefit from the shield now',['Always benefits','Pays more tax','Has no debt'],'It has no taxable profit to shelter.'],
  ['A credit spread reflects:','The borrower\'s default risk',['The tax rate','The inflation rate only','The share price'],'Riskier borrowers pay more.']],
 case:{title:'Debt at Marlow Distribution (fictional)',scenario:'Marlow has $2,000,000 of debt. The risk-free rate is 4% and the credit spread for its rating is 2.5%. The tax rate is 25%. Assume the debt is rolled over indefinitely, and compare with a five-year fixed-term version. Round to whole dollars; percentages to 2 decimals.',
  items:[['Annual interest ($)',int,'$2,000,000 × 6.5%.'],['Annual interest tax shield ($)',sh,'$130,000 × 25%.'],['After-tax cost of debt (%)',P(kat),'6.5% × 75%.'],['PV of the shield if debt is permanent ($)',pvPerp,'$2,000,000 × 25%.'],['PV of five years of shields at 6.5% ($)',Math.round(pv5),'$32,500 × annuity factor of 4.1557.'],['Interest cost after tax ($)',atInt,'$130,000 × 75%.'],['Annual shield if the tax rate is 30% ($)',sh30,'$130,000 × 30%.'],['After-tax cost of debt at 30% tax (%)',P(kat30),'6.5% × 70%.']],
  w:['In 100 words or fewer: the owner says debt is "free money" because of the tax shield. Correct this with numbers.',[['cost',2,'Explains debt still costs the after-tax rate of 4.875%.'],['shield',2,'Explains the shield only offsets part of the interest.'],['risk',2,'Mentions fixed obligations and the need for taxable profit.']]]},
 x:{brief:'Build a cost of debt model in Excel. Put the debt amount, risk-free rate, credit spread, tax rate and term in blue inputs. Calculate the pre-tax cost, interest, shield, after-tax cost and after-tax interest, the PV of a permanent shield and the PV of a fixed-term shield (use PV). Then change the tax rate to 30% and note the annual shield; restore 25%.',
   acc:`After-tax cost of debt is ${P(kat)}% and the five-year shield is worth ${$(pv5)}.`,key:{sheet:'Model',cells:[{cell:'B12',label:'After-tax cost of debt (decimal)',expected:kat,tolerance:{abs:0.0001}},{cell:'B15',label:'PV of five years of shields',expected:pv5,tolerance:{abs:5}}]},scenario:{taxRate:.30,expectedShield:sh30}},
 exam:{title:'Cost of debt arithmetic',items:[
  ['Debt $100 at 6%. Annual interest ($)?',6,'$100 × 6%.'],
  ['Tax 25%. Annual shield ($)?',1.5,'$6 × 25%.'],
  ['After-tax cost of debt (%)?',4.5,'6% × 75%.'],
  ['PV of a permanent shield ($)?',25,'$100 × 25%.']],
  w:['In 75 words or fewer: why use the cost of new debt rather than the coupon on existing debt?',[['current',2,'Explains lenders require today\'s rate.'],['opportunity',2,'Notes this is the cost of raising the next dollar.']]]}});
}

// ---------- Day 95 ----------
{ const E=600,D=400,ke=.106,kd=.065,t=.25; const w=f.wacc({E,D,ke,kd,tax:t}); const w0=f.wacc({E,D,ke,kd,tax:0}); const wHi=f.wacc({E:400,D:600,ke,kd,tax:t}); const cfs=[-1000,250,250,250,250,250,250]; const npv0=f.npv(w,cfs); const npv2=f.npv(w+.02,cfs); const irr=f.irr(cfs);
add(95,'WACC: the blended cost of capital',{kind:'F',skills:['cf.wacc'],
 obj:['Calculate the weighted average cost of capital.','Use market-value weights and after-tax cost of debt.','Test how WACC changes with tax and structure and how it affects NPV.'],
 teach:[
  'The weighted average cost of capital (WACC) blends the cost of equity and the after-tax cost of debt in proportion to how the firm is funded. It is the hurdle rate for projects that have the same risk as the company as a whole.',
  'WACC = E/(D+E) × cost of equity + D/(D+E) × cost of debt × (1 − tax). Weights use market values: share price times shares for equity and the market or face value of debt. Using book equity understates the weight on equity for most healthy firms.',
  'With equity $600 at 10.6% and debt $400 at 6.5% before tax at 25%, equity contributes 6.36%, debt 1.95%, and WACC is 8.31%. Without tax relief WACC would be 8.96%, so the shield is worth about 0.65 percentage points.',
  'Do not assume more debt always lowers WACC. Simply shifting weights toward cheaper debt while holding the costs fixed gives a lower number, but real costs rise as debt rises because equity becomes riskier and lenders charge more. Recompute the cost of equity at each structure.',
  'Use WACC to discount project cash flows. A project returning an IRR above WACC creates value; below, it destroys value. Always compare using the same risk class: a risky venture needs a higher rate than the company\'s average.',
  `Worked example: equity $70 at 12%, debt $30 at 6% pre-tax, tax 25%. Equity part 0.7 × 12% = 8.4%; debt part 0.3 × 6% × 0.75 = 1.35%. WACC = 9.75%.`],
 kc:[
  ['WACC blends:','Cost of equity and after-tax cost of debt by weight',['Revenue and cost','Tax and dividend','Beta and spread'],'Weighted by funding mix.'],
  ['The weights should use:','Market values',['Historical cost','Revenue','Tax paid'],'Market values show the funding actually used.'],
  ['The tax shield lowers WACC through:','The after-tax cost of debt',['The cost of equity','The weights only','Beta'],'Interest is deductible.'],
  ['A project with IRR above WACC:','Creates value',['Destroys value','Has no value','Is risk-free'],'It earns more than the hurdle rate.'],
  ['Shifting weights to debt without changing costs:','Overstates the WACC benefit',['Is exact','Raises WACC','Has no effect'],'Costs rise with leverage.'],
  ['A riskier project than the company average needs:','A higher discount rate',['A lower rate','No rate','The same rate'],'Match the risk.']],
 case:{title:'WACC for Bramwell Industries (fictional)',scenario:'Bramwell\'s equity is worth $600 and debt $400 ($000). Cost of equity is 10.6%, pre-tax cost of debt 6.5% and the tax rate 25%. A project costs $1,000 and returns $250 a year for six years. Round to 2 decimals.',
  items:[['Equity weight (%)',P(E/(D+E)),'$600 ÷ $1,000.'],['Debt weight (%)',P(D/(D+E)),'$400 ÷ $1,000.'],['WACC (%)',P(w),'0.6 × 10.6% + 0.4 × 6.5% × 0.75.'],['WACC with no tax relief (%)',P(w0),'0.6 × 10.6% + 0.4 × 6.5%.'],['Naive WACC if debt weight rises to 60% with costs unchanged (%)',P(wHi),'0.4 × 10.6% + 0.6 × 6.5% × 0.75.'],['Project NPV at WACC ($000)',R(npv0),'Discount $250 for six years at WACC less $1,000.'],['Project NPV at WACC plus 2 points ($000)',R(npv2),'Same cash flows at a higher rate.'],['Project IRR minus WACC (percentage points)',P(irr-w),'IRR is the rate where NPV is zero.']],
  w:['In 100 words or fewer: the CFO proposes raising the debt weight to 60% to cut WACC. Explain what the simple calculation misses.',[['calculation',2,'Notes the naive WACC falls with higher debt weight.'],['cost rise',2,'Explains cost of equity and debt would rise.'],['conclusion',2,'Recommends recomputing at each structure.']]]},
 x:{brief:'Build a WACC model in Excel. Put equity value, debt value, cost of equity, pre-tax cost of debt and tax rate in blue inputs. Calculate the weights, WACC, WACC with no tax and the project NPV with a six-year cash flow row, plus the IRR and the spread to WACC. Then change the cost of equity to 12% and note the WACC; restore 10.6%.',
   acc:`WACC is ${P(w)}% and the project NPV is ${R(npv0)} ($000).`,key:{sheet:'Model',cells:[{cell:'B10',label:'WACC (decimal)',expected:w,tolerance:{abs:0.0001}},{cell:'B16',label:'Project NPV',expected:npv0,tolerance:{abs:0.05}}]},scenario:{costOfEquity:.12,expectedWacc:f.wacc({E,D,ke:.12,kd,tax:t})}},
 exam:{title:'WACC arithmetic',items:[
  ['Equity $70 at 12%, debt $30 at 6%, tax 25%. Equity part (%)?',8.4,'0.7 × 12%.'],
  ['Debt part (%)?',1.35,'0.3 × 6% × 0.75.'],
  ['WACC (%)?',9.75,'8.4% + 1.35%.'],
  ['WACC with no tax relief (%)?',10.2,'8.4% + 0.3 × 6%.']],
  w:['In 75 words or fewer: when is it wrong to use the company WACC for a project?',[['risk',2,'Explains projects with different risk need a different rate.'],['example',2,'Gives an example such as a riskier new venture.']]]}});
}

// ---------- Day 96 ----------
{ const r=.10; const cA=[-1000,500,500,500], cB=[-1500,480,480,480,480,480]; const nA=f.npv(r,cA), nB=f.npv(r,cB); const eA=f.equivalentAnnualAnnuity(r,nA,3), eB=f.equivalentAnnualAnnuity(r,nB,5); const iA=f.irr(cA), iB=f.irr(cB);
add(96,'Mutually exclusive projects and the equivalent annual annuity',{kind:'F',skills:['cf.exclusive'],
 obj:['Choose between mutually exclusive projects using NPV.','Compare projects with unequal lives using the equivalent annual annuity.','Explain why the highest IRR is not always the best choice.'],
 teach:[
  'Sometimes a company can do only one of several projects: one machine, one site, one system. These are mutually exclusive. The rule is to pick the project with the highest NPV, because NPV measures the value added in dollars, not a percentage.',
  'IRR can mislead. A small project can show a high IRR and add little value, while a larger project with a lower IRR adds more. When NPV and IRR disagree, follow NPV, provided the discount rate is right.',
  'Unequal lives create a second problem. A three-year project and a five-year project cannot be compared by NPV alone, because the shorter project could be repeated. The equivalent annual annuity (EAA) converts each NPV into a level yearly amount: EAA = NPV ÷ annuity factor for the project\'s life.',
  'Pick the highest EAA if the projects can be repeated. For Project A with NPV $243 over three years at 10%, EAA = 243 ÷ 2.4869 = $97.9 a year. For Project B with NPV $320 over five years, EAA = 320 ÷ 3.7908 = $84.3. A looks better, even though B has the larger NPV.',
  'The EAA comparison assumes the project can be repeated on the same terms. If it cannot, if the alternative is genuinely a one-off, compare the NPV of the whole chain of decisions and say what you assumed.',
  `Worked example: X has NPV $100 over 2 years, Y has NPV $150 over 4 years, rate 10%. EAA X = 100 ÷ 1.7355 = $57.62; EAA Y = 150 ÷ 3.1699 = $47.32. X creates more value per year.`],
 kc:[
  ['Mutually exclusive projects means:','Only one can be chosen',['All can be chosen','None can be chosen','They share a name'],'The choice is either or.'],
  ['When NPV and IRR disagree, follow:','NPV',['IRR','Payback','The largest project'],'NPV measures dollars of value.'],
  ['EAA stands for:','Equivalent annual annuity',['Estimated annual accrual','Equity asset allocation','Expected annual average'],'It converts NPV to a yearly amount.'],
  ['EAA equals:','NPV ÷ annuity factor for the project life',['NPV × years','IRR ÷ years','Revenue ÷ life'],'It spreads NPV evenly.'],
  ['EAA is used when projects have:','Unequal lives',['Equal lives','No cost','No tax'],'It puts them on a yearly basis.'],
  ['The EAA method assumes:','Projects can be repeated on the same terms',['Projects are never repeated','Rates fall','Tax is zero'],'Repeatability matters.']],
 case:{title:'Choosing a line at Oakmont Bakery (fictional)',scenario:'Oakmont can install one of two lines. Project A costs $1,000 ($000) and returns $500 a year for three years. Project B costs $1,500 and returns $480 a year for five years. The discount rate is 10%. Round to 2 decimals.',
  items:[['NPV of Project A ($000)',R(nA),'$500 × 2.4869 − $1,000.'],['NPV of Project B ($000)',R(nB),'$480 × 3.7908 − $1,500.'],['IRR of Project A (%)',P(iA),'Rate at which NPV is zero.'],['IRR of Project B (%)',P(iB),'Rate at which NPV is zero.'],['EAA of Project A ($000 a year)',R(eA),'NPV ÷ 2.4869.'],['EAA of Project B ($000 a year)',R(eB),'NPV ÷ 3.7908.'],['NPV of repeating A forever ($000)',R(eA/r),'EAA ÷ 10%.'],['NPV of repeating B forever ($000)',R(eB/r),'EAA ÷ 10%.']],
  w:['In 100 words or fewer: B has the bigger NPV but you recommend A. Explain why to the owner.',[['EAA',2,'Explains the lives differ and EAA puts them on a yearly basis.'],['numbers',2,'Uses the EAAs correctly.'],['assumption',2,'States the assumption that projects can be repeated.']]]},
 x:{brief:'Build a project comparison in Excel. Put the cash flows of A and B in rows with the discount rate in a blue input. Calculate NPV, IRR, annuity factor, EAA and the perpetual-chain NPV (EAA divided by the rate) for each. Add a cell that picks the better project by EAA with IF. Then change the discount rate to 14% and note which project wins; restore 10%.',
   acc:`EAA of A is ${R(eA)} and EAA of B is ${R(eB)} ($000 a year).`,key:{sheet:'Model',cells:[{cell:'B12',label:'EAA of A',expected:eA,tolerance:{abs:0.05}},{cell:'C12',label:'EAA of B',expected:eB,tolerance:{abs:0.05}}]},scenario:{rate:.14,expectedEaaA:f.equivalentAnnualAnnuity(.14,f.npv(.14,cA),3)}},
 exam:{title:'EAA arithmetic',items:[
  ['Annuity factor for 2 years at 10%?',R(f.pvAnnuity(1,.1,2),4),'(1 − 1.1⁻²) ÷ 0.1.'],
  ['X has NPV $100 over 2 years. EAA ($)?',R(100/f.pvAnnuity(1,.1,2)),'$100 ÷ 1.7355.'],
  ['Y has NPV $150 over 4 years. EAA ($)?',R(150/f.pvAnnuity(1,.1,4)),'$150 ÷ 3.1699.'],
  ['EAA of X minus EAA of Y ($)?',R(100/f.pvAnnuity(1,.1,2)-150/f.pvAnnuity(1,.1,4)),'$57.62 − $47.32.']],
  w:['In 75 words or fewer: why can you not compare NPVs directly when project lives differ?',[['lives',2,'Explains a shorter project could be repeated.'],['EAA',2,'Describes converting to a yearly amount.']]]}});
}

// ---------- Day 97 ----------
{ const cv=[-1000,300,400,500,600]; const irrC=f.irr(cv); const mirrC=f.mirr(cv,.08,.10); const npvC=f.npv(.10,cv); const nc=[-100,230,-132]; const n0=f.npv(0,nc), n15=f.npv(.15,nc), n30=f.npv(.30,nc);
add(97,'IRR pitfalls and the modified IRR',{kind:'F',skills:['cf.irr_mirr'],
 obj:['Explain why unconventional cash flows can give multiple IRRs.','Calculate the modified IRR (MIRR) with finance and reinvestment rates.','Decide when to rely on NPV instead of IRR.'],
 teach:[
  'IRR is popular because it is a single percentage, easy to compare with a hurdle rate. But it has traps. It assumes interim cash flows are reinvested at the IRR itself, which is often unrealistic, and it can fail altogether when cash flows change sign more than once.',
  'Take cash flows of −$100, +$230, −$132 (an investment, a profit, then a clean-up cost). The NPV is zero at both 10% and 20%, positive between them and negative outside. There is no single IRR. The decision depends on the discount rate, so use NPV.',
  'The modified IRR fixes the reinvestment assumption. Compound all positive flows forward to the end at a reinvestment rate, discount all negative flows back to the start at a finance rate, and find the single rate linking the two: MIRR = (FV of inflows ÷ PV of outflows)^(1/n) − 1.',
  'For −$1,000 then $300, $400, $500 and $600, with a finance rate of 8% and reinvestment rate of 10%, the IRR is about 24.9% while the MIRR is about 19.4%. The MIRR is lower because it assumes reinvestment at 10%, not 24.9%.',
  'MIRR gives one answer and is more realistic, but it depends on the rates you choose. In practice, report NPV as the decision measure and use IRR or MIRR as a communication aid. Never rank mutually exclusive projects by IRR alone.',
  `Worked example: flows −$100, +$230, −$132. NPV at 0% is −2; at 15% it is +0.19; at 10% and 20% it is 0. Because the sign changes twice, two rates solve the equation and the IRR rule gives no clear answer.`],
 kc:[
  ['IRR assumes interim cash flows are reinvested at:','The IRR itself',['Zero','The risk-free rate','The tax rate'],'That can be unrealistic.'],
  ['Multiple IRRs can occur when:','Cash flows change sign more than once',['All cash flows are positive','Tax is zero','Rates are low'],'Several rates solve the equation.'],
  ['MIRR uses:','A finance rate and a reinvestment rate',['Only the IRR','No rates','The tax rate'],'It sets realistic rates.'],
  ['MIRR is usually lower than IRR for a profitable project because:','Reinvestment is assumed at a lower rate',['Tax is added','Costs fall','Time stops'],'The IRR assumption is optimistic.'],
  ['For decisions the best primary measure is:','NPV',['IRR','Payback','Profit margin'],'It measures value in dollars.'],
  ['Ranking exclusive projects by IRR alone can:','Pick the wrong project',['Never fail','Pick the best','Ignore size'],'Scale is ignored.']],
 case:{title:'IRR traps at Highland Mining (fictional)',scenario:'Highland has two projects. Project 1 has cash flows of −$1,000, $300, $400, $500 and $600 ($000); finance rate 8%, reinvestment rate 10%, hurdle rate 10%. Project 2 is a mine with an end-of-life clean-up: −$100, +$230, −$132. Round to 2 decimals.',
  items:[['Project 1 IRR (%)',P(irrC),'The rate at which NPV is zero.'],['Project 1 MIRR (%)',P(mirrC),'(FV of inflows ÷ PV of outflows)^(1/4) − 1.'],['Project 1 NPV at 10% ($000)',R(npvC),'Discounted cash flows less $1,000.'],['IRR minus MIRR for Project 1 (percentage points)',P(irrC-mirrC),'24.89% less 19.41%.'],['Project 2 NPV at 0% ($000)',R(n0),'−100 + 230 − 132.'],['Project 2 NPV at 15% ($000)',R(n15),'−100 + 230 ÷ 1.15 − 132 ÷ 1.15².'],['Project 2 NPV at 30% ($000)',R(n30),'−100 + 230 ÷ 1.3 − 132 ÷ 1.3².'],['Lower of the two IRRs for Project 2 (%)',10,'Solve −100x² + 230x − 132 = 0, where x = 1 + r.']],
  w:['In 100 words or fewer: the board asks if Project 2 passes the 15% hurdle. Explain why IRR cannot answer and what you would use.',[['multiple IRR',2,'Explains two IRRs arise from two sign changes.'],['NPV',2,'Recommends NPV at the required rate.'],['result',2,'States the NPV at 15% and its meaning.']]]},
 x:{brief:'Build an IRR and MIRR model in Excel. Put the Project 1 cash flows, finance rate and reinvestment rate in blue inputs. Calculate IRR with IRR, MIRR with MIRR, and NPV. Then build an NPV profile for Project 2 across discount rates from 0% to 30% in steps of 5% and note the rates at which NPV crosses zero. Change the reinvestment rate to 12% and note the MIRR; restore 10%.',
   acc:`Project 1 IRR is ${P(irrC)}% and MIRR is ${P(mirrC)}%.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Project 1 IRR (decimal)',expected:irrC,tolerance:{abs:0.0005}},{cell:'B11',label:'Project 1 MIRR (decimal)',expected:mirrC,tolerance:{abs:0.0005}}]},scenario:{reinvestRate:.12,expectedMirr:f.mirr(cv,.08,.12)}},
 exam:{title:'IRR traps',items:[
  ['Flows −$100, +$230, −$132. NPV at 0% ($)?',-2,'−100 + 230 − 132.'],
  ['NPV at 10% ($)?',0,'−100 + 209.09 − 109.09.'],
  ['Number of sign changes in these cash flows?',2,'Minus, plus, minus.'],
  ['Maximum number of IRRs possible with two sign changes?',2,'One per sign change.']],
  w:['In 75 words or fewer: why can IRR overstate returns?',[['reinvestment',2,'Explains the reinvestment-at-IRR assumption.'],['realism',2,'Notes interim cash is rarely reinvested at such a high rate.']]]}});
}

// ---------- Day 98 ----------
{ const projs={A:[400,120],B:[500,130],C:[300,75],D:[600,150]}; const keys=Object.keys(projs); let best=0,bestK='',second=0; const combos=[]; for(let m=1;m<16;m++){ let c=0,n=0,k=''; keys.forEach((x,i)=>{ if(m>>i&1){c+=projs[x][0];n+=projs[x][1];k+=x;} }); if(c<=1000) combos.push([k,n]); } combos.sort((a,b)=>b[1]-a[1]); best=combos[0][1]; bestK=combos[0][0]; second=combos[1][1]; const pi=k=>1+projs[k][1]/projs[k][0]; const cfs=[-1000,300,400,500,200]; const pb=f.payback(cfs); const dpb=f.discountedPayback(.10,cfs); const bc=combos.find(c=>c[0]==='BC')[1];
add(98,'Payback, profitability index and capital rationing',{kind:'F',skills:['cf.rationing'],
 obj:['Calculate payback and discounted payback and state their limits.','Use the profitability index to rank projects under a budget limit.','Choose the best combination when capital is rationed.'],
 teach:[
  'Payback is the time to recover the initial outlay from cash flows. It is simple and shows liquidity risk, but it ignores cash flows after the payback date and ignores the time value of money. A project with fast payback can still destroy value.',
  'Discounted payback fixes the second problem by discounting cash flows first. It is always longer than simple payback. It still ignores flows beyond the cut-off, so treat both measures as supporting evidence, not the decision rule.',
  'The profitability index (PI) = PV of future cash flows ÷ initial investment = 1 + NPV ÷ investment. It measures value created per dollar invested. A PI above 1 means a positive NPV.',
  'Capital rationing arises when a firm has more good projects than money. Ranking by NPV is not enough, because a big project can use the whole budget. Rank by PI, then check combinations: the best set is the one with the largest total NPV that fits the budget.',
  'Projects are usually indivisible, so ranking can leave unused budget. Compare combinations directly. And ask why capital is rationed: often it is a management limit, and raising extra funds for positive-NPV projects may be the better answer.',
  `Worked example: budget $100. Project P costs $60 with NPV $18 (PI 1.30); Q costs $50 with NPV $14 (PI 1.28); R costs $40 with NPV $10 (PI 1.25). P and R use $100 for NPV $28; Q and R use $90 for NPV $24. Choose P and R.`],
 kc:[
  ['Payback measures:','Time to recover the initial outlay',['Total profit','Tax paid','Return on equity'],'It is a liquidity-style measure.'],
  ['A drawback of payback is that it:','Ignores cash flows after the payback date',['Includes all flows','Discounts flows','Is too accurate'],'It stops counting.'],
  ['The profitability index equals:','PV of future cash flows ÷ investment',['NPV × investment','Investment ÷ NPV','IRR ÷ rate'],'Value per dollar invested.'],
  ['Capital rationing means:','Funds are limited for projects',['Funds are unlimited','No projects exist','Taxes are zero'],'More projects than money.'],
  ['Under rationing the best choice is:','The combination with the highest total NPV within the budget',['The highest NPV project alone','The shortest payback','The lowest cost project'],'Compare combinations.'],
  ['Discounted payback is:','Always longer than simple payback',['Always shorter','Equal','Unrelated'],'Discounting reduces cash flows.']],
 case:{title:'Capital rationing at Summit Hardware (fictional)',scenario:'Summit has a budget of $1,000 ($000). Projects: A costs $400 with NPV $120; B costs $500 with NPV $130; C costs $300 with NPV $75; D costs $600 with NPV $150. A separate project has cash flows −$1,000, $300, $400, $500, $200 and a 10% rate. Round to 2 decimals.',
  items:[['Profitability index of A',R(pi('A')),'1 + $120 ÷ $400.'],['Profitability index of B',R(pi('B')),'1 + $130 ÷ $500.'],['Profitability index of C',R(pi('C')),'1 + $75 ÷ $300.'],['Profitability index of D',R(pi('D')),'1 + $150 ÷ $600.'],['Total NPV of the best combination within the $1,000 budget ($000)',best,'A and D cost $1,000 with NPV $120 + $150.'],['Total NPV of the second-best combination ($000)',second,'The next highest affordable total.'],['Simple payback of the separate project (years)',R(pb),'2 years plus $300 ÷ $500.'],['Discounted payback of the separate project (years)',R(dpb),'Cumulative discounted flows reach zero.']],
  w:['In 100 words or fewer: the owner wants the single highest NPV project, D. Explain why you choose a combination, and name it.',[['combination',2,'Names A and D with the total NPV.'],['reasoning',2,'Explains the budget is shared across projects.'],['alternative',2,'Mentions seeking extra funding for positive-NPV projects.']]]},
 x:{brief:'Build a rationing model in Excel. List four projects with cost and NPV in blue inputs and the budget. Calculate PI for each, and test all affordable combinations with include flags (1 or 0) and SUMPRODUCT for cost and NPV. Show the best combination. Add payback and discounted payback for a separate cash flow row. Then raise the budget to $1,500 and note the best NPV; restore $1,000.',
   acc:`Best combination NPV is ${best} ($000) and simple payback is ${R(pb)} years.`,key:{sheet:'Model',cells:[{cell:'B20',label:'Best combination NPV',expected:best},{cell:'B22',label:'Simple payback (years)',expected:pb,tolerance:{abs:0.01}}]},scenario:{budget:1500,expectedBest:(()=>{let b=0; for(let m=1;m<16;m++){let c=0,n=0; keys.forEach((x,i)=>{ if(m>>i&1){c+=projs[x][0];n+=projs[x][1];} }); if(c<=1500&&n>b)b=n;} return b; })()}},
 exam:{title:'Rationing arithmetic',items:[
  ['P costs $60 with NPV $18. PI?',1.3,'1 + $18 ÷ $60.'],
  ['Q costs $50 with NPV $14. PI?',1.28,'1 + $14 ÷ $50.'],
  ['P and R (R costs $40, NPV $10): total NPV ($)?',28,'$18 + $10.'],
  ['Q and R total NPV ($)?',24,'$14 + $10.']],
  w:['In 75 words or fewer: why is ranking by NPV alone not enough under rationing?',[['budget',2,'Explains a large project can use the whole budget.'],['combination',2,'Notes you must compare combinations.']]]}});
}

// ---------- Day 99 ----------
{ const r=.10,t=.25; const rev=500,cost=300,cann=80,dep=400/5,wc=50,sunk=100; const ebitda=rev-cost-cann; const ebit=ebitda-dep; const tax=ebit*t; const cf=ebit-tax+dep; const out=400+wc; const pvWc=wc/Math.pow(1+r,5); const npv=-out+cf*f.pvAnnuity(1,r,5)+pvWc; const npvSunk=npv-sunk; const cf2=(rev-cost-dep)*(1-t)+dep; const npv2=-out+cf2*f.pvAnnuity(1,r,5)+pvWc;
add(99,'Incremental cash flows: sunk costs, cannibalization and working capital',{kind:'F',skills:['cf.incremental'],
 obj:['Include only incremental cash flows in a project appraisal.','Exclude sunk costs and include cannibalization and working capital.','Build annual after-tax cash flows and an NPV.'],
 teach:[
  'A project should be judged only on what changes if the company goes ahead: its incremental cash flows. Anything that is the same with or without the project is irrelevant to the decision, however large it looks.',
  'Sunk costs have already been spent and cannot be recovered whichever way you decide, so they are excluded. The $100 already spent on research does not belong in the NPV. The money that is still to be spent does.',
  'Cannibalization and side effects count. If the new product takes $80 a year of contribution from an existing product, that loss is a cost of the project. Likewise, opportunity costs count: if the project uses a building the firm could rent out, the rent forgone is a cost.',
  'Working capital is an investment. Extra receivables and inventory tie up cash at the start and are released at the end. Include the outlay in year 0 and the recovery in the final year. Depreciation is not a cash flow but reduces tax; add it back after computing tax.',
  'Build it in a table: incremental revenue, costs and lost contribution give EBITDA; subtract depreciation for EBIT; deduct tax; add depreciation back; then deduct capex and working capital. Discount at a rate matching the project\'s risk.',
  `Worked example: revenue $100, costs $60, lost contribution $10, depreciation $20, tax 25%. EBITDA $30; EBIT $10; tax $2.50; operating cash flow = 10 − 2.50 + 20 = $27.50 a year.`],
 kc:[
  ['Incremental cash flows are:','Those that change if the project goes ahead',['All company cash flows','Past spending','Allocated overhead only'],'Only the difference counts.'],
  ['Sunk costs should be:','Excluded',['Included','Doubled','Discounted twice'],'They are unaffected by the decision.'],
  ['Cannibalization is:','A cost of the project',['A benefit','Irrelevant','Tax-free'],'The lost sales are real.'],
  ['Working capital investment is:','Recovered at the end',['Never recovered','Expensed in year 1','A tax deduction'],'It is released when the project ends.'],
  ['Depreciation enters the cash flow through:','The tax shield (added back after tax)',['Being a cash cost','Revenue','Interest'],'It is non-cash.'],
  ['An opportunity cost is:','The value of the best alternative use of an asset',['A past cost','A tax','An allocation'],'It is forgone income.']],
 case:{title:'New product at Eastbrook Foods (fictional)',scenario:'Eastbrook launches a product with revenue of $500 and cash costs of $300 a year for five years ($000). It cannibalizes $80 a year of contribution from an existing product. Equipment costs $400, depreciated straight-line over five years to zero. Working capital of $50 is invested at the start and recovered at the end. $100 of research has already been spent. Tax is 25%; the discount rate is 10%. Round to 2 decimals.',
  items:[['Incremental EBITDA ($000 a year)',ebitda,'$500 − $300 − $80.'],['Annual depreciation ($000)',dep,'$400 ÷ 5.'],['Annual tax ($000)',tax,'($120 − $80) × 25%.'],['Annual operating cash flow ($000)',cf,'$40 − $10 + $80.'],['Initial outlay including working capital ($000)',out,'$400 + $50.'],['PV of the working capital recovery ($000)',R(pvWc),'$50 ÷ 1.10⁵.'],['Project NPV ($000)',R(npv),'−$450 + annual cash flow × annuity factor + PV of recovery.'],['NPV if cannibalization is wrongly ignored ($000)',R(npv2),'Recompute with EBITDA of $200.']],
  w:['In 100 words or fewer: a manager says the $100 of research already spent should be added to the project cost. Respond, and give your recommendation.',[['sunk',2,'Explains sunk costs are excluded.'],['NPV',2,'States the NPV and its meaning.'],['recommendation',2,'Gives a clear stance given a small negative NPV.']]]},
 x:{brief:'Build an incremental cash flow model in Excel. Put revenue, costs, cannibalization, equipment, life, working capital, tax rate and discount rate in blue inputs. Build year 0 to year 5 rows for EBITDA, depreciation, tax, operating cash flow, working capital and net cash flow. Calculate NPV. Show a separate line for the sunk research cost that is deliberately excluded. Then set cannibalization to zero and note the NPV; restore 80.',
   acc:`Annual operating cash flow is ${cf} and NPV is ${R(npv)} ($000).`,key:{sheet:'Model',cells:[{cell:'B15',label:'Annual operating cash flow',expected:cf},{cell:'B20',label:'Project NPV',expected:npv,tolerance:{abs:0.05}}]},scenario:{cannibalization:0,expectedNpv:npv2}},
 exam:{title:'Incremental arithmetic',items:[
  ['Revenue $100, costs $60, lost contribution $10. EBITDA ($)?',30,'$100 − $60 − $10.'],
  ['Depreciation $20. EBIT ($)?',10,'$30 − $20.'],
  ['Tax at 25% ($)?',2.5,'$10 × 25%.'],
  ['Operating cash flow ($)?',27.5,'$10 − $2.50 + $20.']],
  w:['In 75 words or fewer: why exclude sunk costs?',[['unaffected',2,'Explains the cost is the same either way.'],['future',2,'Notes decisions look at future cash flows.']]]}});
}

// ---------- Day 100 (consulting) ----------
{ const r=.09; const nA=-900+220*f.pvAnnuity(1,r,8)+100/Math.pow(1+r,8); const nB=-300+110*f.pvAnnuity(1,r,4); const piA=1+(nA+900)/900-1+0; const piA2=(nA+900)/900; const piB=(nB+300)/300; const eA=nA/f.pvAnnuity(1,r,8), eB=nB/f.pvAnnuity(1,r,4); const pbA=900/220; const nALow=-900+176*f.pvAnnuity(1,r,8)+100/Math.pow(1+r,8);
add(100,'Advising on a capital expenditure decision',{kind:'C',skills:['con.capex_advice'],
 obj:['Frame a capex choice with clear options and a decision rule.','Compare options of different size and life.','Test the recommendation against a downside and state conditions.'],
 teach:[
  'A client asks, "Should we buy the new machine?" The useful reply starts by framing the choice: what are the real options (buy new, refurbish, do nothing), what does each cost, what does each save, and for how long?',
  'Put every option on the same basis: same discount rate, same horizon assumptions, same tax treatment. Calculate NPV, profitability index and payback for each. Where lives differ, add the equivalent annual annuity so the comparison is fair.',
  'Resist the pull of the biggest number. The new machine may have the larger NPV, but if it also needs more capital, relies on a long-lived saving, or faces a risk of obsolescence, the cheaper refurbishment may be the wiser choice. Say what you would need to believe for each option to win.',
  'Test the downside. If savings are 20% lower, does the NPV stay positive? Find the break-even saving. A recommendation that survives a plausible downside is robust; one that needs everything to go right should be flagged.',
  'Close with a clear recommendation, the conditions attached, and the next step, for example confirming the savings estimate with the plant manager. Put the decision and the key numbers in the first paragraph. Detail goes below.',
  `Worked example: option X costs $100 and saves $30 a year for 5 years at 9%, NPV = 30 × 3.8897 − 100 = $16.69, payback 3.3 years. If savings fall 20% to $24, NPV = 24 × 3.8897 − 100 = −$6.65, so the case depends on the savings estimate.`],
 kc:[
  ['The first step in advising on capex is to:','Frame the real options and decision rule',['Buy the machine','Wait for the audit','Ask for a discount'],'Clarity first.'],
  ['Options with different lives should be compared using:','Equivalent annual annuity as well as NPV',['Revenue','Headcount','Color'],'It puts them on a yearly basis.'],
  ['The biggest NPV is not always best when:','It needs more capital or carries more risk',['It is large','It is positive','It is first'],'Capital and risk matter.'],
  ['A downside test asks:','Whether the NPV stays positive if benefits fall',['Who built it','What color','Where it is'],'It tests robustness.'],
  ['A recommendation should include:','Conditions and a next step',['Only a number','Only a chart','Nothing'],'The client needs to act.'],
  ['The decision and key numbers belong:','In the first paragraph',['In the appendix only','At the end','Nowhere'],'Busy readers start there.']],
 case:{title:'Equipment decision at Cliffside Plastics (fictional)',scenario:'Cliffside can buy a new machine for $900 ($000) saving $220 a year for eight years with a $100 salvage value, or refurbish the old one for $300 saving $110 a year for four years. The discount rate is 9% and tax is ignored. Round to 2 decimals.',
  items:[['NPV of the new machine ($000)',R(nA),'−$900 + $220 × 5.5348 + $100 ÷ 1.09⁸.'],['NPV of refurbishing ($000)',R(nB),'−$300 + $110 × 3.2397.'],['Profitability index of the new machine',R(piA2),'(NPV + $900) ÷ $900.'],['Profitability index of refurbishing',R(piB),'(NPV + $300) ÷ $300.'],['EAA of the new machine ($000 a year)',R(eA),'NPV ÷ 5.5348.'],['EAA of refurbishing ($000 a year)',R(eB),'NPV ÷ 3.2397.'],['Simple payback of the new machine (years)',R(pbA),'$900 ÷ $220.'],['NPV of the new machine if savings are 20% lower ($000)',R(nALow),'Recompute with savings of $176.']],
  w:['In 100 words or fewer: write the recommendation paragraph for Cliffside\'s CFO with the key numbers and one condition.',[['recommendation',2,'States a clear choice and why.'],['numbers',2,'Uses NPV or EAA correctly.'],['condition',2,'Gives a condition or next step such as verifying savings.']]]},
 x:{brief:'Build a capex comparison in Excel. Put cost, annual saving, life, salvage and discount rate for each option in blue inputs. Calculate NPV (with PV), PI, EAA and payback for each, and a downside input reducing savings by a percentage. Add a cell that names the preferred option by EAA. Then set the downside to 20% and note the NPV of the new machine; restore 0%.',
   acc:`NPV of the new machine is ${R(nA)} and of refurbishing is ${R(nB)} ($000).`,key:{sheet:'Model',cells:[{cell:'B12',label:'NPV of the new machine',expected:nA,tolerance:{abs:0.05}},{cell:'C12',label:'NPV of refurbishing',expected:nB,tolerance:{abs:0.05}}]},scenario:{savingsReduction:.2,expectedNpv:nALow}},
 exam:{title:'Capex arithmetic',items:[
  ['Option X costs $100 and saves $30 a year for 5 years at 9%. Annuity factor?',R(f.pvAnnuity(1,.09,5),4),'(1 − 1.09⁻⁵) ÷ 0.09.'],
  ['NPV ($)?',R(30*f.pvAnnuity(1,.09,5)-100),'$30 × 3.8897 − $100.'],
  ['Payback (years)?',R(100/30),'$100 ÷ $30.'],
  ['NPV if savings fall 20% ($)?',R(24*f.pvAnnuity(1,.09,5)-100),'$24 × 3.8897 − $100.']],
  w:['In 75 words or fewer: why run a downside test before recommending?',[['robustness',2,'Explains it checks the case survives lower benefits.'],['conditions',2,'Notes it identifies what must hold true.']]]}});
}

// ---------- Day 101 ----------
{ const r=.10; const base=-1000+f.pvAnnuity(300,r,5); const upC=[.5,500], dnC=[.5,100]; const exp0=500*0, expandCost=600; const valueExpand=(.5*f.pvAnnuity(600,r,5)+.5*f.pvAnnuity(200,r,5))-600*1; const nowNpv=-1000+(.5*f.pvAnnuity(350,r,5)+.5*f.pvAnnuity(250,r,5)); const pvHi=f.pvAnnuity(350,r,5), pvLo=f.pvAnnuity(250,r,5); const aband=400; const withAband=-1000+.5*pvHi+.5*Math.max(pvLo,aband+0); const optValue=withAband-nowNpv;
add(101,'Real options: the value of flexibility',{kind:'F',skills:['cf.real_options'],
 obj:['Recognize options to expand, delay or abandon inside a project.','Value a simple option using a two-outcome decision tree.','Explain why flexibility adds value that plain NPV misses.'],
 teach:[
  'Plain NPV assumes a project is a fixed plan. In practice managers can respond: expand if demand is strong, shut down if it is weak, or wait for more information. This flexibility is worth something, and ignoring it can reject good projects.',
  'The main real options are the option to expand, the option to abandon (sell the assets and stop), the option to delay and the option to switch inputs or outputs. They are valuable because they let you gain from good outcomes while limiting losses from bad ones.',
  'A simple way to value one is a decision tree. List the possible outcomes and their probabilities, work out the best decision in each outcome, and take the probability-weighted average. Then compare with the value without flexibility.',
  'Take a project costing $1,000 with a 50% chance of $350 a year and a 50% chance of $250 a year for five years at 10%. Present values are $1,326.78 and $947.70, so NPV = 0.5 × 1,326.77 + 0.5 × 947.70 − 1,000 = $137.24. If the assets can be sold for $1,000 after year 1 in the weak case, the weak outcome is worth more than $947.70, and the option adds value.',
  'Keep estimates modest. The value of an option rises with uncertainty and with time, and it is easy to inflate. Use options reasoning to justify why a project with a small negative or marginal NPV deserves a closer look, not to rescue weak projects.',
  `Worked example: a project has outcome values of $120 (50%) and $40 (50%) before cost $70. NPV = 80 − 70 = $10. If in the weak case we can abandon and recover $60, the weak case becomes $60. Expected value = 0.5 × 120 + 0.5 × 60 = $90, so NPV = $20 and the option adds $10.`],
 kc:[
  ['A real option is:','The right to adapt a project as conditions change',['A stock option','A loan','A tax credit'],'Management flexibility has value.'],
  ['An option to abandon:','Limits losses in a bad outcome',['Raises costs','Removes upside','Has no value'],'You recover some value and stop.'],
  ['Real options are worth more when:','Uncertainty is higher',['Uncertainty is zero','The project is certain','Tax is zero'],'Flexibility matters most when outcomes vary.'],
  ['A decision tree values flexibility by:','Taking the best decision in each outcome and weighting by probability',['Ignoring outcomes','Adding costs only','Using the average input'],'It models responses.'],
  ['Plain NPV may undervalue a project because it:','Ignores management flexibility',['Is too complex','Uses tax','Counts debt'],'It assumes a fixed plan.'],
  ['Options reasoning should be used to:','Support closer analysis, not rescue weak projects',['Justify any project','Avoid analysis','Remove risk'],'Be disciplined.']],
 case:{title:'Flexibility at Quayside Marine (fictional)',scenario:'Quayside invests $1,000 ($000) in a five-year project at 10%. There is a 50% chance of $350 a year and a 50% chance of $250 a year. Without flexibility it runs for the full five years. With an abandon option, in the weak case it can sell its assets for $1,000 after year 1 and stop. Ignore tax. Round to 2 decimals.',
  items:[['PV of the strong outcome ($000)',R(pvHi),'$350 × 3.7908.'],['PV of the weak outcome ($000)',R(pvLo),'$250 × 3.7908.'],['NPV without flexibility ($000)',R(nowNpv),'0.5 × strong + 0.5 × weak − $1,000.'],['Value of the weak case if abandoned after year 1 ($000)',R(250/1.1+1000/1.1),'$250 ÷ 1.1 + $1,000 ÷ 1.1.'],['Best weak-case value with the option ($000)',R(Math.max(pvLo,250/1.1+1000/1.1)),'The higher of continuing and abandoning.'],['Expected PV of inflows with the option ($000)',R(.5*pvHi+.5*Math.max(pvLo,250/1.1+1000/1.1)),'0.5 × strong + 0.5 × best weak.'],['NPV with the option ($000)',R(.5*pvHi+.5*Math.max(pvLo,250/1.1+1000/1.1)-1000),'Expected PV less $1,000.'],['Value of the abandon option ($000)',R((.5*pvHi+.5*Math.max(pvLo,250/1.1+1000/1.1)-1000)-nowNpv),'NPV with the option minus NPV without.']],
  w:['In 100 words or fewer: explain to the owner why a project with a modest NPV may be better than it looks, and what you would not claim.',[['flexibility',2,'Explains the option to adapt adds value.'],['numbers',2,'Uses the option value correctly.'],['caution',2,'Warns against overstating option value.']]]},
 x:{brief:'Build a decision tree in Excel. Put the investment, discount rate, probabilities, annual cash flows for the strong and weak cases, life and abandonment value in blue inputs. Calculate PV of each case, NPV without the option, the weak-case value with the abandon option (using MAX), NPV with the option and the option value. Then change the abandonment value to $600 and note the option value; restore $1,000.',
   acc:`NPV without flexibility is ${R(nowNpv)} and with the option is ${R(.5*pvHi+.5*Math.max(pvLo,250/1.1+1000/1.1)-1000)} ($000).`,key:{sheet:'Model',cells:[{cell:'B14',label:'NPV without the option',expected:nowNpv,tolerance:{abs:0.05}},{cell:'B18',label:'Option value',expected:(.5*pvHi+.5*Math.max(pvLo,250/1.1+1000/1.1)-1000)-nowNpv,tolerance:{abs:0.05}}]},scenario:{abandonValue:600,expectedOptionValue:(.5*pvHi+.5*Math.max(pvLo,250/1.1+600/1.1)-1000)-nowNpv}},
 exam:{title:'Option arithmetic',items:[
  ['Outcomes $120 and $40 at 50% each. Expected value ($)?',80,'0.5 × 120 + 0.5 × 40.'],
  ['Cost is $70. NPV without the option ($)?',10,'$80 − $70.'],
  ['With abandonment the weak case is worth $60. Expected value ($)?',90,'0.5 × 120 + 0.5 × 60.'],
  ['Value of the option ($)?',10,'$90 − $80.']],
  w:['In 75 words or fewer: why is flexibility worth more when uncertainty is high?',[['range',2,'Explains outcomes vary more so choices matter.'],['asymmetry',2,'Notes options gain from upside and limit downside.']]]}});
}

// ---------- Day 102 ----------
{ const nom=.08, inf=.03; const real=f.realRate(nom,inf); const realCfs=[-1000,400,400,400]; const nomCfs=realCfs.map((c,t)=>t===0?c:c*Math.pow(1+inf,t)); const nReal=f.npv(real,realCfs); const nNom=f.npv(nom,nomCfs); const wrong=f.npv(nom,realCfs); const rApprox=nom-inf;
add(102,'Inflation: real versus nominal discounting',{kind:'F',skills:['cf.inflation'],
 obj:['Convert between nominal and real discount rates.','Match real cash flows to real rates and nominal to nominal.','Show the error from mixing the two.'],
 teach:[
  'Inflation changes prices, and cash flows are paid in money that buys less over time. A valuation must be consistent: either forecast cash flows in nominal terms (including inflation) and discount at a nominal rate, or forecast them in real terms and discount at a real rate.',
  'The Fisher relation links the rates: (1 + nominal) = (1 + real) × (1 + inflation). So real = (1 + nominal) ÷ (1 + inflation) − 1. With a nominal rate of 8% and inflation of 3%, the real rate is 1.08 ÷ 1.03 − 1 = 4.85%, a little less than the 5% given by simple subtraction.',
  'To convert real cash flows to nominal, multiply year t by (1 + inflation)^t. A real flow of $400 in year 3 becomes $400 × 1.03³ = $437.09 nominal. Both methods give the same NPV when applied consistently.',
  'The most common mistake is discounting real flows at a nominal rate. This understates value, because the rate includes inflation compensation while the cash flows do not grow with inflation. The error is larger for long projects.',
  'Check how inflation affects each line. Some items rise with general inflation, others (long-term contracts, fixed rents) do not. Taxes also bite on nominal profits, so inflation can reduce real after-tax returns. Be explicit about which prices you assume to grow.',
  `Worked example: nominal rate 10%, inflation 2%. Real rate = 1.10 ÷ 1.02 − 1 = 7.84%. A real cash flow of $100 in year 2 is $100 × 1.02² = $104.04 in nominal terms.`],
 kc:[
  ['The Fisher relation is:','(1 + nominal) = (1 + real) × (1 + inflation)',['nominal = real × inflation','real = nominal + inflation','nominal = inflation − real'],'Rates compound.'],
  ['Real cash flows should be discounted at:','The real rate',['The nominal rate','Zero','The tax rate'],'Keep them consistent.'],
  ['Discounting real flows at a nominal rate:','Understates value',['Overstates value','Is correct','Cancels'],'Inflation is penalized twice.'],
  ['To convert real flows to nominal in year t, multiply by:','(1 + inflation)^t',['inflation × t','1 − inflation','t ÷ inflation'],'Compound inflation.'],
  ['Real rate is slightly lower than nominal minus inflation because of:','Compounding',['Tax','Beta','Debt'],'The cross term matters.'],
  ['Both consistent methods give:','The same NPV',['Different NPVs','Zero','Negative values'],'They are equivalent.']],
 case:{title:'Inflation in the Ashford Wind project (fictional)',scenario:'Ashford\'s project costs $1,000 and produces real cash flows of $400 a year for three years ($000, in today\'s money). The nominal discount rate is 8% and expected inflation is 3%. Round to 2 decimals.',
  items:[['Real discount rate (%)',P(real),'1.08 ÷ 1.03 − 1.'],['Simple approximation of the real rate (%)',P(rApprox),'8% − 3%.'],['Year 3 cash flow in nominal terms ($000)',R(nomCfs[3]),'$400 × 1.03³.'],['NPV using real flows at the real rate ($000)',R(nReal),'Discount real flows at 4.85%.'],['NPV using nominal flows at the nominal rate ($000)',R(nNom),'Discount inflated flows at 8%.'],['NPV if real flows are wrongly discounted at 8% ($000)',R(wrong),'$400 × 2.5771 − $1,000.'],['Understatement of NPV from the mistake ($000)',R(nReal-wrong),'Correct NPV minus mistaken NPV.'],['Nominal year 1 cash flow ($000)',R(nomCfs[1]),'$400 × 1.03.']],
  w:['In 100 words or fewer: a junior analyst discounted real forecasts at the bank\'s nominal rate. Explain the error and its effect.',[['mismatch',2,'Explains real flows were discounted at a rate containing inflation.'],['effect',2,'Notes value is understated with a number.'],['fix',2,'Gives the fix: real rate or nominal flows.']]]},
 x:{brief:'Build an inflation model in Excel. Put the nominal rate, inflation, investment and three real cash flows in blue inputs. Calculate the real rate with the Fisher formula, nominal cash flows with the inflation factor, NPV by both methods and the NPV of the mistake. Add a check cell that confirms both correct methods agree. Then change inflation to 5% and note the NPV; restore 3%.',
   acc:`NPV is ${R(nReal)} by both methods; the mistake gives ${R(wrong)} ($000).`,key:{sheet:'Model',cells:[{cell:'B12',label:'NPV, real method',expected:nReal,tolerance:{abs:0.05}},{cell:'B14',label:'NPV, mistaken method',expected:wrong,tolerance:{abs:0.05}}]},scenario:{inflation:.05,expectedNpv:f.npv(f.realRate(.08,.05),realCfs)}},
 exam:{title:'Inflation arithmetic',items:[
  ['Nominal 10%, inflation 2%. Real rate (%)?',R(f.realRate(.10,.02)*100),'1.10 ÷ 1.02 − 1.'],
  ['Real cash flow $100 in year 2. Nominal ($)?',104.04,'$100 × 1.02².'],
  ['Nominal rate 8%, inflation 3%. Real rate (%)?',R(f.realRate(.08,.03)*100),'1.08 ÷ 1.03 − 1.'],
  ['Simple subtraction gives (%)?',5,'8% − 3%.']],
  w:['In 75 words or fewer: why must the rate and cash flows be consistent?',[['inflation',2,'Explains inflation must be in both or neither.'],['error',2,'Notes mixing them distorts value.']]]}});
}

// ---------- Day 103 ----------
{ const rev=3650000, cogs=2190000; const ar=300000, inv=360000, ap=180000; const d1=f.dso(ar,rev), d2=f.dio(inv,cogs), d3=f.dpo(ap,cogs); const c=f.cashConversionCycle(d1,d2,d3); const dsoT=40; const cashFromAr=(d1-dsoT)*rev/365; const dioT=50; const cashInv=(d2-dioT)*cogs/365; const dpoT=45; const cashAp=(dpoT-d3)*cogs/365; const total=cashFromAr+cashInv+cashAp; const cT=dsoT+dioT-dpoT;
add(103,'Working capital management and the cash conversion cycle',{kind:'F',skills:['cf.wc'],
 obj:['Calculate DSO, DIO, DPO and the cash conversion cycle.','Convert changes in days into cash released.','Identify which lever offers the most cash for the least harm.'],
 teach:[
  'Working capital is the cash tied up in running the business day to day: receivables and inventory, less payables. Every extra day that cash is stuck costs money, and for growing firms it is a common reason for cash shortages despite profit.',
  'The cash conversion cycle (CCC) measures the delay between paying suppliers and collecting from customers: CCC = days sales outstanding (DSO) + days inventory outstanding (DIO) − days payables outstanding (DPO). Shorter is better.',
  'DSO = receivables ÷ revenue × 365; DIO = inventory ÷ COGS × 365; DPO = payables ÷ COGS × 365. With revenue $3,650,000, COGS $2,190,000, receivables $300,000, inventory $360,000 and payables $180,000, DSO is 30 days, DIO 60 days, DPO 30 days and CCC 60 days.',
  'To size an opportunity, convert days into dollars. One day of revenue is revenue ÷ 365 ($10,000 here), one day of COGS is $6,000. Cutting inventory by 10 days frees about $60,000; stretching payables by 10 days frees the same. Collections are worth more per day because revenue is larger than COGS.',
  'Weigh the cost. Pressing customers to pay faster may lose sales; stretching suppliers can lose discounts or goodwill; running leaner inventory can cause stock-outs. Recommend the lever with the best cash release for the least commercial risk.',
  `Worked example: revenue $730, COGS $438, receivables $60, inventory $72, payables $36. DSO = 60 ÷ 730 × 365 = 30; DIO = 72 ÷ 438 × 365 = 60; DPO = 36 ÷ 438 × 365 = 30; CCC = 60 days. One day of COGS is $1.20, so cutting inventory 10 days frees $12.`],
 kc:[
  ['The cash conversion cycle equals:','DSO + DIO − DPO',['DSO − DIO + DPO','DIO × DPO','DSO ÷ DPO'],'Collect, hold, pay.'],
  ['DSO is calculated as:','Receivables ÷ revenue × 365',['Inventory ÷ COGS × 365','Payables ÷ COGS × 365','Revenue ÷ receivables'],'Days to collect.'],
  ['A shorter cycle generally:','Releases cash',['Absorbs cash','Raises tax','Cuts revenue always'],'Less cash tied up.'],
  ['One day of revenue equals:','Revenue ÷ 365',['Revenue × 365','COGS ÷ 365','Profit ÷ 365'],'Daily sales.'],
  ['Stretching payables too far can:','Cost discounts and supplier goodwill',['Raise sales','Eliminate tax','Reduce debt'],'There is a commercial price.'],
  ['The best lever is the one with:','High cash release and low commercial risk',['The highest effort','The most days','The lowest cost only'],'Balance cash and risk.']],
 case:{title:'Working capital at Rockport Wholesale (fictional)',scenario:'Rockport has revenue of $3,650,000 and COGS of $2,190,000. Receivables are $300,000, inventory $360,000 and payables $180,000. Targets: DSO 20 days, DIO 50 days, DPO 45 days (currently DSO 30, DIO 60, DPO 30). Round to whole dollars; days to 2 decimals.',
  items:[['DSO (days)',R(d1),'$300,000 ÷ $3,650,000 × 365.'],['DIO (days)',R(d2),'$360,000 ÷ $2,190,000 × 365.'],['DPO (days)',R(d3),'$180,000 ÷ $2,190,000 × 365.'],['Cash conversion cycle (days)',R(c),'30 + 60 − 30.'],['Cash released by cutting DSO to 20 days ($)',Math.round((d1-20)*rev/365),'10 days × $10,000.'],['Cash released by cutting DIO to 50 days ($)',Math.round(cashInv),'10 days × $6,000.'],['Cash released by raising DPO to 45 days ($)',Math.round(cashAp),'15 days × $6,000.'],['Total cash released if all three targets are met ($)',Math.round((d1-20)*rev/365+cashInv+cashAp),'$100,000 + $60,000 + $90,000.']],
  w:['In 100 words or fewer: recommend which lever Rockport should pull first and name one risk.',[['lever',2,'Chooses a lever with a reason such as cash release per day.'],['numbers',2,'Uses the cash figures correctly.'],['risk',2,'Names a commercial risk such as lost sales or supplier friction.']]]},
 x:{brief:'Build a working capital model in Excel. Put revenue, COGS, receivables, inventory and payables in blue inputs with target days. Calculate DSO, DIO, DPO and the cash conversion cycle, and the cash released by each target using revenue or COGS divided by 365. Add a total and a CCC after targets. Then change the DIO target to 45 days and note the total cash released; restore 50.',
   acc:`CCC is ${R(c)} days and meeting all targets releases ${$((d1-20)*rev/365+cashInv+cashAp)}.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Cash conversion cycle (days)',expected:c,tolerance:{abs:0.01}},{cell:'B20',label:'Total cash released',expected:(d1-20)*rev/365+cashInv+cashAp,tolerance:{abs:10}}]},scenario:{dioTarget:45,expectedTotal:(d1-20)*rev/365+(d2-45)*cogs/365+cashAp}},
 exam:{title:'Working capital arithmetic',items:[
  ['Revenue $730, receivables $60. DSO (days)?',30,'$60 ÷ $730 × 365.'],
  ['COGS $438, inventory $72. DIO (days)?',60,'$72 ÷ $438 × 365.'],
  ['COGS $438, payables $36. DPO (days)?',30,'$36 ÷ $438 × 365.'],
  ['Cash conversion cycle (days)?',60,'30 + 60 − 30.']],
  w:['In 75 words or fewer: why can a profitable growing firm run out of cash?',[['working capital',2,'Explains growth ties up cash in receivables and inventory.'],['timing',2,'Notes profit is not the same as cash.']]]}});
}

// ---------- Day 104 ----------
{ const D=12000, S=100, H=4; const eoq=Math.sqrt(2*D*S/H); const orders=D/eoq; const oc=orders*S; const hc=eoq/2*H; const tot=oc+hc; const q2=2000; const tot2=D/q2*S+q2/2*H; const ex=tot2-tot; const rop=D/365*7;
add(104,'Inventory management: economic order quantity',{kind:'F',skills:['cf.eoq'],
 obj:['Calculate the economic order quantity.','Compute ordering, holding and total cost at a given order size.','Find the reorder point from lead time.'],
 teach:[
  'Ordering in large lots lowers ordering cost per unit but raises the cost of holding stock (capital tied up, storage, spoilage, insurance). Ordering often keeps stock lean but costs more in orders. The economic order quantity (EOQ) balances the two.',
  'EOQ = √(2 × annual demand × cost per order ÷ holding cost per unit per year). With demand of 12,000 units, $100 per order and $4 holding cost, EOQ = √(2 × 12,000 × 100 ÷ 4) = √600,000 = 775 units.',
  'At the EOQ, ordering cost equals holding cost. Orders per year = demand ÷ order size = 15.5, costing $1,549 a year; average stock is half the order, so holding cost is 387 × $4 = $1,549. Total cost is $3,098.',
  'The cost curve is flat near the EOQ, so small errors in inputs cost little. Ordering 2,000 units at a time costs $600 + $4,000 = $4,600 a year, about 48% more than the minimum.',
  'The reorder point is demand during the lead time (plus safety stock for variability). With demand of 12,000 a year (about 33 a day) and a 7-day lead time, reorder when stock falls to about 230 units. EOQ assumes steady demand and no quantity discounts; adjust for either.',
  `Worked example: demand 2,000, order cost $50, holding cost $5. EOQ = √(2 × 2,000 × 50 ÷ 5) = √40,000 = 200 units. Orders per year = 10, ordering cost $500, holding cost 100 × $5 = $500, total $1,000.`],
 kc:[
  ['EOQ balances:','Ordering cost and holding cost',['Revenue and profit','Tax and interest','Price and volume'],'The two opposing costs.'],
  ['At the EOQ:','Ordering cost equals holding cost',['Ordering cost is zero','Holding cost is zero','Total cost is highest'],'A property of the formula.'],
  ['Average inventory under steady demand is:','Half the order quantity',['The full order','Zero','Double the order'],'Stock runs down to zero.'],
  ['The total cost curve near the EOQ is:','Fairly flat',['Very steep','Vertical','Negative'],'Small errors cost little.'],
  ['The reorder point equals:','Daily demand × lead time (plus safety stock)',['Order size ÷ price','Holding cost × 4','Annual cost'],'Demand during delivery.'],
  ['EOQ assumes:','Steady demand and no quantity discounts',['Random demand','Unlimited discounts','No holding cost'],'Adjust if not true.']],
 case:{title:'Ordering at Brightwater Supplies (fictional)',scenario:'Brightwater sells 12,000 units a year. Each order costs $100 to place and holding a unit costs $4 a year. Lead time is 7 days and the year has 365 days. Round to 2 decimals.',
  items:[['EOQ (units)',R(eoq),'√(2 × 12,000 × 100 ÷ 4).'],['Orders per year at the EOQ',R(orders),'12,000 ÷ 774.6.'],['Annual ordering cost at the EOQ ($)',R(oc),'15.49 × $100.'],['Annual holding cost at the EOQ ($)',R(hc),'Average stock 387.3 × $4.'],['Total annual cost at the EOQ ($)',R(tot),'Ordering plus holding.'],['Total annual cost if ordering 2,000 units each time ($)',R(tot2),'6 × $100 + 1,000 × $4.'],['Extra annual cost of ordering 2,000 units ($)',R(ex),'$4,600 − $3,098.'],['Reorder point (units)',R(rop),'12,000 ÷ 365 × 7.']],
  w:['In 100 words or fewer: the buyer likes big orders for the supplier discount. Explain how to judge it using EOQ costs.',[['trade-off',2,'Explains larger orders raise holding cost.'],['method',2,'Describes comparing total cost with and without the discount.'],['numbers',2,'Uses the cost gap correctly.']]]},
 x:{brief:'Build an EOQ model in Excel. Put annual demand, order cost, holding cost, lead time and days in blue inputs. Calculate EOQ with SQRT, orders per year, ordering cost, holding cost, total cost and reorder point. Add a data row for total cost at order sizes of 400, 775, 1,200 and 2,000. Then change the order cost to $200 and note the EOQ; restore $100.',
   acc:`EOQ is ${R(eoq)} units and total cost at the EOQ is ${$(tot)}.`,key:{sheet:'Model',cells:[{cell:'B10',label:'EOQ (units)',expected:eoq,tolerance:{abs:0.05}},{cell:'B14',label:'Total annual cost at the EOQ',expected:tot,tolerance:{abs:0.5}}]},scenario:{orderCost:200,expectedEoq:Math.sqrt(2*D*200/H)}},
 exam:{title:'EOQ arithmetic',items:[
  ['Demand 2,000, order cost $50, holding cost $5. EOQ (units)?',200,'√(2 × 2,000 × 50 ÷ 5).'],
  ['Orders per year?',10,'2,000 ÷ 200.'],
  ['Ordering cost ($)?',500,'10 × $50.'],
  ['Holding cost ($)?',500,'100 × $5.']],
  w:['In 75 words or fewer: why is the total cost curve flat near the EOQ?',[['balance',2,'Explains ordering and holding costs offset each other.'],['implication',2,'Notes small input errors matter little.']]]}});
}

// ---------- Day 105 (communication) ----------
{ const disc=.02, days=10, net=30; const cost=Math.pow(1+disc/(1-disc),365/(net-days))-1; const simple=disc/(1-disc)*365/(net-days); const inv=500000; const takeDisc=inv*disc; const borrow=.09; const costOfBorrowing=inv*(1-disc)*borrow*(net-days)/365; const net1=takeDisc-costOfBorrowing;
add(105,'Negotiating payment terms',{kind:'M',skills:['com.payment_terms'],
 obj:['Calculate the annualized cost of skipping an early-payment discount.','Compare the discount with the cost of borrowing.','Frame a payment-terms proposal for a supplier or customer.'],
 teach:[
  'Payment terms such as "2/10 net 30" mean a 2% discount if you pay within 10 days, otherwise the full amount is due in 30 days. Passing up the discount is a loan from the supplier, and that loan can be very expensive.',
  'Skipping the discount costs 2 ÷ 98 = 2.04% for an extra 20 days. Over a year there are about 18.25 such periods, so the annualized cost is 2.04% × 18.25 = 37.2% simple, or 44.6% compounded: (1 + 0.0204)^18.25 − 1.',
  'Compare that with your alternative financing. If you can borrow at 9%, taking the discount and borrowing to pay it is far cheaper. On a $500,000 invoice, the discount saves $10,000 and borrowing $490,000 for 20 days at 9% costs about $2,416, a net gain of roughly $7,584.',
  'The same arithmetic works from the seller\'s side. A 2% discount costs the seller about 44.6% a year for the faster cash; that is only sensible if the seller\'s own financing is expensive or the customer is a credit risk. Offering the discount to everyone can be costly.',
  'When negotiating, lead with a benefit the other side values. To a supplier: "We can pay in 10 days for 2%, which improves your cash flow." To a customer: "Net 45 would help our planning; here is what we can offer in return." Bring the numbers, make a specific proposal, and be ready to trade terms for price or volume.',
  `Worked example: terms 1/10 net 40 on a $100 invoice. Skipping costs 1 ÷ 99 = 1.01% for 30 days. Annualized simple cost = 1.01% × 365 ÷ 30 = 12.3%. If you borrow at 8%, take the discount.`],
 kc:[
  ['"2/10 net 30" means:','2% discount if paid within 10 days, otherwise due in 30',['2% interest after 10 days','Pay in 2 days','10% discount'],'Standard trade credit terms.'],
  ['Skipping a discount is:','An expensive loan from the supplier',['Free credit','A tax benefit','A gift'],'The implied rate is high.'],
  ['Compare the discount to:','Your cost of alternative financing',['The invoice number','Sales growth','Headcount'],'Borrowing may be cheaper.'],
  ['In negotiating, lead with:','A benefit the other side values',['A threat','Your cost only','Silence'],'Frame it as mutual gain.'],
  ['Offering discounts to everyone can be costly because:','The implied annual cost is high',['They are free','Customers pay twice','Tax rises'],'Fast cash costs a lot.'],
  ['A good proposal is:','Specific and backed by numbers',['Vague','Emotional only','Secret'],'Make it concrete.']],
 case:{title:'Terms with Granger Steel (fictional)',scenario:'Granger Steel offers 2/10 net 30 on a $500,000 invoice. Your bank lends at 9% a year. A customer asks for net 45 instead of net 30. Use 365 days. Round to 2 decimals.',
  items:[['Discount if paid early ($)',takeDisc,'$500,000 × 2%.'],['Cost of skipping the discount for the extra 20 days (%)',P(disc/(1-disc)),'2 ÷ 98.'],['Annualized simple cost of skipping (%)',P(simple),'2.04% × 365 ÷ 20.'],['Annualized compounded cost of skipping (%)',P(cost),'(1.0204)^(365/20) − 1.'],['Cost to borrow $490,000 for 20 days at 9% ($)',R(costOfBorrowing),'$490,000 × 9% × 20 ÷ 365.'],['Net gain from taking the discount and borrowing ($)',R(net1),'$10,000 − $2,416.'],['Amount paid if the discount is taken ($)',inv*(1-disc),'$500,000 × 98%.'],['Amount paid if the discount is not taken ($)',inv,'The full invoice.']],
  w:['Write a short email (100 words or fewer) proposing that your firm pays Granger within 10 days to take the 2% discount. Make it a gain for both sides.',[['proposal',2,'States a specific proposal with the terms.'],['benefit',2,'Frames a benefit for the supplier such as faster cash.'],['tone',2,'Professional and brief.']]]},
 x:{brief:'Build a payment terms calculator in Excel. Put the invoice, discount percentage, discount days, net days and borrowing rate in blue inputs. Calculate the discount, the period cost, the annualized simple and compounded cost of skipping, the interest to borrow to take the discount and the net gain. Then change the borrowing rate to 45% and note whether taking the discount still pays; restore 9%.',
   acc:`Annualized compounded cost of skipping the discount is ${P(cost)}% and the net gain from borrowing is ${$(net1)}.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Annualized compounded cost (decimal)',expected:cost,tolerance:{abs:0.001}},{cell:'B16',label:'Net gain from taking the discount',expected:net1,tolerance:{abs:5}}]},scenario:{borrowRate:.45,expectedNetGain:takeDisc-inv*(1-disc)*.45*20/365}},
 exam:{title:'Payment terms arithmetic',items:[
  ['Terms 1/10 net 40 on $100. Cost of skipping for 30 days (%)?',R(1/99*100),'$1 ÷ $99.'],
  ['Annualized simple cost (%)?',R(1/99*365/30*100),'1.01% × 365 ÷ 30.'],
  ['Discount amount on $100 ($)?',1,'1% × $100.'],
  ['Amount paid if the discount is taken ($)?',99,'$100 − $1.']],
  w:['In 75 words or fewer: why is skipping an early-payment discount costly?',[['loan',2,'Explains it is an expensive implied loan.'],['rate',2,'Notes the annualized rate is high.']]]}});
}

// ---------- Day 106 (consulting) ----------
{ const rev=8000000, cogs=5200000, i=.08; const c0=52+70-37; const rDso=7*rev/365, rDio=10*cogs/365, rDpo=8*cogs/365; const tot=rDso+rDio+rDpo; const sav=tot*i; const discCost=rev*.40*.015; const dsoSav=rDso*i; const netDisc=dsoSav-discCost;
add(106,'Improving cash conversion for a client',{kind:'C',skills:['con.cash_conversion'],
 obj:['Diagnose which working capital lever offers the most cash.','Price the financing saving and the cost of each lever.','Recommend a sequence of actions with owners and numbers.'],
 teach:[
  'A client with cash pressure and a cash conversion cycle of 85 days has three levers: collect faster, hold less stock and pay suppliers later. Your job is to size each lever, price what it costs, and recommend a sequence the client can actually deliver.',
  'Start from diagnosis. Compare each metric (DSO, DIO, DPO) with the client\'s own history, its competitors and its terms. Look at the aging of receivables and the stock list: often a small share of customers or items accounts for most of the excess days.',
  'Size each lever in dollars: days × daily revenue for receivables, days × daily COGS for inventory and payables. Multiply the total by the cost of funds to show the annual financing saving. A 7-day cut in collections on $8,000,000 of revenue releases about $153,000.',
  'Price the cost of each action. Offering customers an early-payment discount of 1.5% on 40% of sales costs $48,000 a year, far more than the $12,000 of interest saved on the cash it releases, so it fails. Cutting stock is cheaper if the risk of stock-outs is managed.',
  'Recommend a plan: owners, actions, targets and dates, ordered by cash released per unit of effort and commercial risk. Start with housekeeping (invoicing on time, chasing overdue accounts, clearing slow stock), then renegotiate terms. Track progress weekly with the three metrics.',
  `Worked example: revenue $730 a year, COGS $438. A 10-day cut in receivables releases 10 × $2 = $20; a 10-day cut in inventory releases 10 × $1.20 = $12. At 8% the annual saving is $2.56. An early-payment discount costing $5 a year to release the $20 would not pay.`],
 kc:[
  ['The first step in a cash conversion review is:','Diagnosis against history and peers',['Cutting staff','Raising prices','Taking a loan'],'Find where the excess days are.'],
  ['Cash released by a receivables cut equals:','Days saved × daily revenue',['Days saved × daily COGS','Days × tax','Revenue × days'],'Receivables are tied to sales.'],
  ['Cash released by an inventory cut equals:','Days saved × daily COGS',['Days saved × daily revenue','Days × margin','COGS × tax'],'Inventory is valued at cost.'],
  ['An early-payment discount is worthwhile if:','Interest saved exceeds the discount cost',['Customers like it','It is cheap','It is common'],'Compare the numbers.'],
  ['Plans should be sequenced by:','Cash released per effort and risk',['Alphabet','Department size','Seniority'],'Prioritize.'],
  ['Progress is best tracked with:','DSO, DIO and DPO weekly',['Nothing','Annual surveys','Headcount'],'Frequent, simple measures.']],
 case:{title:'Cash conversion at Millbrook Fabrication (fictional)',scenario:'Millbrook has revenue of $8,000,000 and COGS of $5,200,000. DSO is 52 days, DIO 70 and DPO 37, so the cycle is 85 days. Targets: DSO 45, DIO 60, DPO 45. The cost of funds is 8%. A proposed 1.5% early-payment discount would apply to 40% of sales. Use 365 days. Round to whole dollars.',
  items:[['Current cash conversion cycle (days)',c0,'52 + 70 − 37.'],['Cash released by cutting DSO to 45 days ($)',Math.round(rDso),'7 days × $8,000,000 ÷ 365.'],['Cash released by cutting DIO to 60 days ($)',Math.round(rDio),'10 days × $5,200,000 ÷ 365.'],['Cash released by raising DPO to 45 days ($)',Math.round(rDpo),'8 days × $5,200,000 ÷ 365.'],['Total cash released ($)',Math.round(tot),'Sum of the three levers.'],['Annual financing saving on the total at 8% ($)',Math.round(sav),'Total × 8%.'],['Annual cost of the 1.5% early-payment discount ($)',discCost,'$8,000,000 × 40% × 1.5%.'],['Net annual benefit of the discount scheme ($)',Math.round(netDisc),'Interest saved on the DSO release minus the discount cost.']],
  w:['In 100 words or fewer: write the recommendation for Millbrook\'s CFO. State the plan order and whether to offer the discount.',[['plan',2,'Orders the levers with reasons.'],['discount',2,'Rejects the discount using the net benefit.'],['numbers',2,'Uses the cash released and saving correctly.']]]},
 x:{brief:'Build a cash conversion plan in Excel. Put revenue, COGS, current and target DSO, DIO and DPO, the cost of funds and the discount scheme (percentage and share of sales) in blue inputs. Calculate the cycle now and after targets, cash released by each lever, the total, the annual financing saving, the cost of the discount and its net benefit. Then change the DSO target to 40 and note the total cash released; restore 45.',
   acc:`Total cash released is ${$(tot)} and the discount scheme nets ${$(netDisc)} a year.`,key:{sheet:'Model',cells:[{cell:'B15',label:'Total cash released',expected:tot,tolerance:{abs:5}},{cell:'B19',label:'Net benefit of the discount scheme',expected:netDisc,tolerance:{abs:5}}]},scenario:{dsoTarget:40,expectedTotal:12*rev/365+rDio+rDpo}},
 exam:{title:'Cash conversion arithmetic',items:[
  ['Revenue $730 a year. Daily revenue ($)?',2,'$730 ÷ 365.'],
  ['A 10-day receivables cut releases ($)?',20,'10 × $2.'],
  ['COGS $438. A 10-day inventory cut releases ($)?',12,'10 × $1.20.'],
  ['Annual saving on $32 at 8% ($)?',2.56,'$32 × 8%.']],
  w:['In 75 words or fewer: why compare the discount cost with the interest saved?',[['trade-off',2,'Explains the discount costs more than it earns if interest is small.'],['decision',2,'Notes only pay for speed if it is worth it.']]]}});
}

// ---------- Day 107 (consulting) ----------
{ const NI=1200000, sh=1000000, price=18; const eps=NI/sh; const payout=.40; const div=NI*payout; const dps=div/sh; const yld=dps/price; const rep=div/price; const sh2=sh-rep; const eps2=NI/sh2; const acc=eps2/eps-1; const roe=.15, ret=1-payout; const g=roe*ret;
add(107,'Advising on dividend and buyback policy',{kind:'C',skills:['con.payout'],
 obj:['Compare dividends and share repurchases using EPS, yield and retained earnings.','Compute sustainable growth from ROE and retention.','Advise on payout policy based on investment needs and signaling.'],
 teach:[
  'A profitable company with cash that it cannot reinvest at attractive returns should return it to shareholders. The two ways are dividends and share repurchases. A client will ask which is better, and the honest answer is that it depends on the firm\'s needs, shareholders and taxes.',
  'A dividend pays cash per share and is expected to continue; cutting it is read as bad news. A buyback is flexible: the firm can do more in good years and none in bad ones. Repurchasing shares reduces the share count, raising earnings per share.',
  'Compare the two with numbers. Net income $1,200,000 on 1,000,000 shares gives EPS of $1.20. A 40% payout is $480,000, or $0.48 a share, a 2.7% yield at $18. Using the same $480,000 to buy back stock at $18 retires 26,667 shares and lifts EPS to $1.233, 2.7% higher.',
  'The cash is the same. A buyback does not create value by itself: the share price should fall by the cash leaving the firm, and EPS rises because the share count falls. What matters is whether the cash would earn more than its cost inside the business, and whether the share price is fair.',
  'Retention drives growth. Sustainable growth = ROE × retention ratio. With ROE of 15% and 40% paid out, 60% is retained and growth is 9%. If the firm has projects beyond that, retain more; if not, pay out. Consider debt capacity, lender limits and the owners\' tax position when advising.',
  `Worked example: net income $100, 50 shares, payout 40%. EPS = $2.00; dividends $40; DPS $0.80. If $40 buys back shares at $20, 2 shares are retired; EPS = 100 ÷ 48 = $2.083, up 4.2%. Retention 60% with ROE 10% gives growth of 6%.`],
 kc:[
  ['A buyback reduces:','The number of shares outstanding',['Net income','Revenue','Debt'],'Shares are retired.'],
  ['Compared with dividends, buybacks are:','More flexible',['Mandatory','Fixed','Tax-free always'],'They can be varied.'],
  ['Sustainable growth equals:','ROE × retention ratio',['ROE ÷ retention','Payout × price','Dividend ÷ price'],'Retained earnings fund growth.'],
  ['EPS after a buyback rises mainly because:','The share count falls',['Profit rises','Tax falls','Revenue rises'],'Same profit, fewer shares.'],
  ['A firm with strong investment opportunities should:','Retain more earnings',['Pay everything out','Borrow only','Stop investing'],'Reinvest at attractive returns.'],
  ['Cutting a regular dividend is often read as:','Bad news',['Good news','Neutral','Irrelevant'],'Signaling effect.']],
 case:{title:'Payout policy at Heron Hill Foods (fictional)',scenario:'Heron Hill earns net income of $1,200,000 with 1,000,000 shares at a price of $18. ROE is 15%. The board will pay out 40% of earnings, either as a dividend or a share buyback at $18. Round to 2 decimals (EPS to 3).',
  items:[['EPS ($)',eps,'$1,200,000 ÷ 1,000,000.'],['Total payout ($)',div,'$1,200,000 × 40%.'],['Dividend per share ($)',dps,'$480,000 ÷ 1,000,000.'],['Dividend yield (%)',P(yld),'$0.48 ÷ $18.'],['Shares repurchased if the payout is used for a buyback',Math.round(rep),'$480,000 ÷ $18.'],['EPS after the buyback ($)',R(eps2,3),'$1,200,000 ÷ shares remaining.'],['EPS increase from the buyback (%)',P(acc),'New EPS ÷ old EPS − 1.'],['Sustainable growth rate (%)',P(g),'15% × 60%.']],
  w:['In 100 words or fewer: the owners ask whether to pay a dividend or buy back shares. Give a recommendation with one condition.',[['recommendation',2,'Gives a clear recommendation.'],['reasoning',2,'Uses EPS, flexibility or investment needs.'],['condition',2,'States a condition such as share price or tax position.']]]},
 x:{brief:'Build a payout model in Excel. Put net income, shares, price, payout percentage and ROE in blue inputs. Calculate EPS, total payout, DPS, yield, shares repurchased, EPS after buyback, EPS increase, retention ratio and sustainable growth. Then change the payout ratio to 60% and note the sustainable growth; restore 40%.',
   acc:`EPS after a buyback is ${R(eps2,3)} and sustainable growth is ${P(g)}%.`,key:{sheet:'Model',cells:[{cell:'B14',label:'EPS after buyback',expected:eps2,tolerance:{abs:0.001}},{cell:'B18',label:'Sustainable growth (decimal)',expected:g,tolerance:{abs:0.0005}}]},scenario:{payout:.60,expectedGrowth:.15*.40}},
 exam:{title:'Payout arithmetic',items:[
  ['Net income $100, 50 shares. EPS ($)?',2,'$100 ÷ 50.'],
  ['Payout 40%. Dividends ($)?',40,'$100 × 40%.'],
  ['Price $20. Shares retired by a $40 buyback?',2,'$40 ÷ $20.'],
  ['EPS after the buyback ($)?',R(100/48,3),'$100 ÷ 48.']],
  w:['In 75 words or fewer: when should a company retain rather than pay out earnings?',[['returns',2,'Explains when projects earn more than the cost of capital.'],['growth',2,'Notes retention funds growth.']]]}});
}

// ---------- Day 108 ----------
{ const ku=.10, kd=.06; const keNo=de=>ku+(ku-kd)*de; const Vu=1000, D=400, t=.25; const VL=Vu+t*D; const E=VL-D; const de=D/E; const keT=ku+(ku-kd)*(1-t)*de; const w=f.wacc({E,D,ke:keT,kd,tax:t}); const wU=ku*(1-t*D/VL);
add(108,'Modigliani–Miller and the effect of leverage',{kind:'F',skills:['cf.mm'],
 obj:['State the Modigliani–Miller propositions with and without tax.','Calculate the cost of equity as leverage rises.','Show why WACC is constant without tax and falls with tax.'],
 teach:[
  'Modigliani and Miller asked a fundamental question: in a perfect world, does how a firm is financed change its value? Their answer is no: value comes from the assets and their cash flows, not from how the claims are sliced between debt and equity.',
  'Proposition I (no taxes): firm value does not depend on capital structure. Proposition II: the cost of equity rises with leverage to exactly offset the cheaper debt: ke = ku + (ku − kd) × D/E. With ku = 10%, kd = 6% and D/E = 0.5, ke = 12%.',
  'As a result WACC is unchanged. At D/E 0.5, equity weight is 2/3 and debt weight 1/3: 0.667 × 12% + 0.333 × 6% = 10%. At D/E 1.0, ke = 14% and WACC = 0.5 × 14% + 0.5 × 6% = 10%. More cheap debt is offset by riskier equity.',
  'With corporate tax, the picture changes. Interest is deductible, so the firm is worth more with debt: V(levered) = V(unlevered) + tax rate × debt. With V(unlevered) $1,000, debt $400 and tax 25%, the levered firm is worth $1,100.',
  'The cost of equity under tax is ke = ku + (ku − kd) × (1 − t) × D/E. The shield lowers WACC as leverage rises, which would suggest all-debt financing. The real world holds back that conclusion: bankruptcy costs, agency costs and lost flexibility, covered next.',
  `Worked example: ku 10%, kd 5%, D/E 1.0, no tax. ke = 10% + 5% × 1 = 15%. WACC = 0.5 × 15% + 0.5 × 5% = 10%, the same as the all-equity cost.`],
 kc:[
  ['Proposition I (no tax) says value:','Does not depend on capital structure',['Rises with debt','Falls with debt','Depends on dividends only'],'Assets create value.'],
  ['Proposition II says the cost of equity:','Rises with leverage',['Falls with leverage','Is constant','Equals the debt cost'],'Equity becomes riskier.'],
  ['Without tax, WACC as debt rises:','Stays constant',['Falls','Rises','Becomes zero'],'Offsetting effects.'],
  ['With tax, levered value equals:','Unlevered value + tax rate × debt',['Unlevered value − debt','Debt × equity','Debt ÷ tax'],'The tax shield adds value.'],
  ['The tax shield suggests firms should:','Use more debt, but costs limit it',['Use no debt','Pay no tax','Ignore interest'],'Trade-off with distress.'],
  ['The cost of equity formula without tax is:','ku + (ku − kd) × D/E',['kd + ku × D/E','ku − kd','ku × D/E'],'Proposition II.']],
 case:{title:'MM at Fairhaven Logistics (fictional)',scenario:'Fairhaven\'s unlevered cost of capital (ku) is 10% and its cost of debt (kd) is 6%. First assume no tax. Then assume a 25% tax rate with an unlevered firm value of $1,000 ($000) and debt of $400. Round to 2 decimals.',
  items:[['Cost of equity at D/E of 0.5, no tax (%)',P(keNo(.5)),'10% + 4% × 0.5.'],['Cost of equity at D/E of 1.0, no tax (%)',P(keNo(1)),'10% + 4% × 1.'],['WACC at D/E of 1.0, no tax (%)',P(.5*keNo(1)+.5*kd),'0.5 × 14% + 0.5 × 6%.'],['Levered firm value with tax ($000)',VL,'$1,000 + 25% × $400.'],['Equity value with tax ($000)',E,'$1,100 − $400.'],['Debt to equity with tax (x)',R(de,4),'$400 ÷ $700.'],['Cost of equity with tax (%)',P(keT),'10% + 4% × 0.75 × 0.5714.'],['WACC with tax (%)',P(w),'Equity weight × ke + debt weight × kd × 0.75.']],
  w:['In 100 words or fewer: the owner asks why not borrow as much as possible given the tax shield. Use the MM results and name what the theory leaves out.',[['shield',2,'Explains debt adds value through the tax shield.'],['cost of equity',2,'Explains equity cost rises with leverage.'],['limits',2,'Names distress or agency costs.']]]},
 x:{brief:'Build an MM model in Excel. Put ku, kd, unlevered value, debt and tax rate in blue inputs. Calculate cost of equity under no tax for D/E of 0.5 and 1.0 and the WACC, then levered value, equity value, D/E, cost of equity and WACC with tax. Then change debt to $600 and note the levered value; restore $400.',
   acc:`Levered value is ${VL} ($000) and WACC with tax is ${P(w)}%.`,key:{sheet:'Model',cells:[{cell:'B14',label:'Levered firm value',expected:VL},{cell:'B18',label:'WACC with tax (decimal)',expected:w,tolerance:{abs:0.0005}}]},scenario:{debt:600,expectedValue:1000+.25*600}},
 exam:{title:'MM arithmetic',items:[
  ['ku 10%, kd 5%, D/E 1.0, no tax. Cost of equity (%)?',15,'10% + 5% × 1.'],
  ['Equity weight?',0.5,'D/E of 1 gives equal weights.'],
  ['WACC (%)?',10,'0.5 × 15% + 0.5 × 5%.'],
  ['Levered value with tax 25%, unlevered $100, debt $40 ($)?',110,'$100 + 25% × $40.']],
  w:['In 75 words or fewer: why does WACC not fall with debt in a no-tax world?',[['offset',2,'Explains equity cost rises to offset cheaper debt.'],['assets',2,'Notes value comes from assets, not financing.']]]}});
}

// ---------- Day 109 ----------
{ const bu=.9,t=.25,rf=.04,erp=.055; const lv=[[0,.015],[.2,.02],[.4,.035],[.6,.06]]; const rows=lv.map(([dv,sp])=>{ const de=dv/(1-dv); const b=f.relever(bu,de,1,t); const ke=f.capm(rf,b,erp); const kd=rf+sp; const w=(1-dv)*ke+dv*kd*(1-t); return {dv,w,ke,kd,b}; }); let best=rows[0]; for(const r of rows) if(r.w<best.w) best=r; const val=w=>100/(w-.02); const gain=val(best.w)-val(rows[0].w);
add(109,'Optimal capital structure: tax shield versus distress',{kind:'F',skills:['cf.optimal_structure'],
 obj:['Build a WACC table across debt levels with rising debt costs.','Identify the debt level that minimizes WACC.','Value the firm at different structures.'],
 teach:[
  'Modigliani and Miller show debt adds value through the tax shield. Real firms stop short of all-debt because debt brings costs: the risk of financial distress, lost customers and suppliers, lenders\' restrictions and conflicts between owners and creditors. The trade-off theory balances shield against these costs.',
  'To find the best structure numerically, build a table with several debt ratios. At each, relever beta to get the cost of equity (CAPM), set the cost of debt from a credit spread that rises with leverage, and compute WACC.',
  'As debt rises from zero, WACC first falls because debt is cheaper and tax-deductible. Then the cost of equity climbs and credit spreads widen, and eventually WACC rises again. The lowest WACC identifies the target structure.',
  'With an unlevered beta of 0.9, tax 25%, risk-free 4%, ERP 5.5% and spreads of 1.5%, 2%, 3.5% and 6% at 0%, 20%, 40% and 60% debt, WACC is 8.95%, 8.80%, 9.11% and 10.31%. The minimum is at about 20% debt.',
  'The curve is flat near its minimum, so a sensible target range is wide. Value moves with WACC: for a firm with free cash flow of $100 growing at 2%, a 0.3 point cut in WACC adds meaningfully to value. Keep a margin below the maximum debt capacity so the firm can borrow in a downturn.',
  `Worked example: at 0% debt WACC is 9.0%; at 30% it is 8.4%; at 60% it is 9.2%. The best structure is nearer 30%. For FCF $10 growing 2%, value = 10 ÷ (9.0% − 2%) = $142.9 at 0% debt and 10 ÷ (8.4% − 2%) = $156.3 at 30%.`],
 kc:[
  ['The trade-off theory balances:','Tax shield against distress costs',['Revenue and cost','Cash and debt','Price and volume'],'Benefits versus costs.'],
  ['Credit spreads as leverage rises:','Widen',['Narrow','Stay equal','Vanish'],'Lenders demand more.'],
  ['The optimal structure is where:','WACC is lowest',['Debt is highest','Equity is highest','Tax is zero'],'Lowest cost of capital maximizes value.'],
  ['The WACC curve near the minimum is:','Fairly flat',['Very steep','Vertical','Negative'],'A range is acceptable.'],
  ['Beta is relevered at each debt level to:','Reflect rising financial risk in the cost of equity',['Reduce tax','Raise revenue','Lower inflation'],'Equity becomes riskier.'],
  ['A firm should keep a margin below its maximum debt to:','Retain flexibility in downturns',['Pay more tax','Lower profit','Avoid growth'],'Borrowing capacity is valuable.']],
 case:{title:'Target structure for Pinecone Software (fictional)',scenario:'Pinecone has an unlevered beta of 0.9. Tax is 25%, the risk-free rate 4% and the ERP 5.5%. Credit spreads are 1.5%, 2.0%, 3.5% and 6.0% at debt ratios (debt ÷ total capital) of 0%, 20%, 40% and 60%. Free cash flow is $100 growing at 2% a year. Round to 2 decimals.',
  items:[...rows.map(r=>[`WACC at ${r.dv*100}% debt (%)`,P(r.w),`${(1-r.dv)*100}% × cost of equity + ${r.dv*100}% × after-tax cost of debt.`]),['Debt ratio with the lowest WACC (%)',best.dv*100,'The minimum of the four WACCs.'],['Firm value at 0% debt ($)',R(val(rows[0].w)),'$100 ÷ (WACC − 2%).'],['Firm value at the lowest-WACC structure ($)',R(val(best.w)),'$100 ÷ (WACC − 2%).'],['Value gain over no debt ($)',R(gain),'Difference in values.']],
  w:['In 100 words or fewer: recommend a target debt range for Pinecone and say what you would keep in reserve.',[['range',2,'Recommends a range around the lowest WACC.'],['reason',2,'Explains the trade-off with the WACC figures.'],['reserve',2,'Mentions debt capacity held back for downturns.']]]},
 x:{brief:'Build a capital structure table in Excel. Put unlevered beta, tax, risk-free rate, ERP, free cash flow and growth in blue inputs, with four debt ratios and credit spreads in a table. For each row calculate D/E, relevered beta, cost of equity, cost of debt, after-tax cost of debt and WACC, and firm value. Find the lowest WACC with MIN and INDEX/MATCH. Then change the 40% spread to 5% and note the lowest-WACC ratio; restore 3.5%.',
   acc:`Lowest WACC is ${P(best.w)}% at ${best.dv*100}% debt.`,key:{sheet:'Model',cells:[{cell:'F14',label:'Lowest WACC (decimal)',expected:best.w,tolerance:{abs:0.0002}},{cell:'F15',label:'Debt ratio at the lowest WACC',expected:best.dv,tolerance:{abs:0.001}}]},scenario:{spread40:.05,expectedBestRatio:(()=>{ const l2=[[0,.015],[.2,.02],[.4,.05],[.6,.06]].map(([dv,sp])=>{const de=dv/(1-dv); const b=f.relever(bu,de,1,t); const ke=f.capm(rf,b,erp); return {dv,w:(1-dv)*ke+dv*(rf+sp)*(1-t)};}); let b=l2[0]; for(const r of l2) if(r.w<b.w) b=r; return b.dv; })()}},
 exam:{title:'Structure arithmetic',items:[
  ['WACC at 0% debt is 9.0% and at 30% is 8.4%. Fall in WACC (percentage points)?',0.6,'9.0% − 8.4%.'],
  ['FCF $10 growing 2%. Value at 9.0% WACC ($)?',R(10/.07),'$10 ÷ 7%.'],
  ['Value at 8.4% ($)?',R(10/.064),'$10 ÷ 6.4%.'],
  ['Value gain ($)?',R(10/.064-10/.07),'$156.25 − $142.86.']],
  w:['In 75 words or fewer: why does WACC eventually rise as debt increases?',[['equity cost',2,'Explains equity becomes riskier.'],['credit spread',2,'Notes lenders charge more.']]]}});
}

// ---------- Day 110 (consulting) ----------
{ const ebitda=2000, ebit=1500, D=5000, r=.07; const intNow=D*r; const covNow=ebit/intNow; const levNow=D/ebitda; const D2=6500, r2=.075; const int2=D2*r2; const cov2=ebit/int2; const lev2=D2/ebitda; const maxD=3.0*ebitda; const head=maxD-D; const covMax=ebit/(maxD*r2);
add(110,'Recommending a capital structure',{kind:'C',skills:['con.cap_structure'],
 obj:['Test a financing proposal against leverage and coverage covenants.','Calculate debt headroom.','Recommend a structure with conditions.'],
 teach:[
  'A client proposes to borrow more to fund a share buyback or an acquisition. Theory says debt is cheaper, but a practical recommendation tests the proposal against what lenders will allow and what the business can survive.',
  'Lenders set covenants: maximum net debt to EBITDA (for example 3.0 times) and minimum interest cover (EBIT ÷ interest, for example 3.0 times). Check the current position, the proposed position and the headroom under each. A proposal that breaches a covenant on day one is not a proposal.',
  'Compute the facts. With EBITDA $2,000 and debt $5,000, leverage is 2.5 times. Interest at 7% is $350, so cover is 1,500 ÷ 350 = 4.3 times. Adding $1,500 of debt takes leverage to 3.25 times, above the limit, and interest at the higher rate of 7.5% gives cover of 3.1 times.',
  'Stress the numbers. If EBITDA falls 20%, how do leverage and cover look? A structure that only works at forecast earnings is fragile. Show the maximum debt consistent with the covenant and recommend staying below it, leaving headroom for a downturn.',
  'Make the recommendation specific: how much to borrow, from whom, on what terms, and what condition would change the advice. State the trade-off plainly: more debt improves returns to shareholders in good years and increases the risk of distress in bad ones.',
  `Worked example: EBITDA $100, debt $200, covenant 3.0×. Leverage 2.0×. Maximum debt = 3.0 × $100 = $300; headroom $100. A proposal to add $150 would breach: new leverage 3.5×.`],
 kc:[
  ['A leverage covenant typically limits:','Net debt to EBITDA',['Revenue growth','Staff','Tax'],'It caps debt relative to earnings.'],
  ['Interest cover equals:','EBIT ÷ interest',['Interest ÷ EBIT','Debt ÷ equity','Revenue ÷ interest'],'The earnings cushion.'],
  ['Debt headroom equals:','Maximum debt − current debt',['Current debt − maximum','EBITDA × 2','Interest × 3'],'Room to borrow.'],
  ['A structure that works only at forecast earnings is:','Fragile',['Robust','Ideal','Required'],'It needs a stress test.'],
  ['A recommendation should include:','Amount, terms and a condition that would change it',['Only a number','Only theory','Nothing'],'Be specific and conditional.'],
  ['More debt raises shareholder returns:','In good years, at the cost of more risk in bad years',['Never','Always','Only in bad years'],'The trade-off.']],
 case:{title:'Financing proposal at Stonebridge Brewing (fictional)',scenario:'Stonebridge has EBITDA of $2,000 and EBIT of $1,500 ($000). Debt is $5,000 at 7%. The owners propose raising debt to $6,500 to fund a buyback; all debt would then cost 7.5%. The lender\'s covenants are maximum debt to EBITDA of 3.0 times and minimum interest cover of 3.0 times. Round to 2 decimals.',
  items:[['Current debt to EBITDA (x)',R(levNow),'$5,000 ÷ $2,000.'],['Current interest cover (x)',R(covNow),'$1,500 ÷ $350.'],['Proposed debt to EBITDA (x)',R(lev2),'$6,500 ÷ $2,000.'],['Proposed annual interest ($000)',int2,'$6,500 × 7.5%.'],['Proposed interest cover (x)',R(cov2),'$1,500 ÷ $487.5.'],['Maximum debt under the leverage covenant ($000)',maxD,'3.0 × $2,000.'],['Current headroom ($000)',head,'$6,000 − $5,000.'],['Interest cover at maximum debt and 7.5% (x)',R(covMax),'$1,500 ÷ ($6,000 × 7.5%).']],
  w:['In 100 words or fewer: write the recommendation to the owners on the proposed $1,500 borrowing.',[['decision',2,'States clearly that the proposal breaches the leverage covenant.'],['alternative',2,'Offers a smaller amount or other structure with the headroom number.'],['risk',2,'Mentions fragility if earnings fall.']]]},
 x:{brief:'Build a covenant tester in Excel. Put EBITDA, EBIT, current debt and rate, proposed debt and rate and the two covenant limits in blue inputs. Calculate leverage and cover now and proposed, pass or fail flags with IF, maximum debt under the leverage covenant and headroom. Add a stress row with EBITDA and EBIT down 20%. Then change proposed debt to $5,800 and note the flags; restore $6,500.',
   acc:`Proposed leverage is ${R(lev2)} times against a 3.0 limit; headroom today is ${head} ($000).`,key:{sheet:'Model',cells:[{cell:'B16',label:'Proposed leverage (x)',expected:lev2,tolerance:{abs:0.005}},{cell:'B20',label:'Headroom',expected:head}]},scenario:{proposedDebt:5800,expectedLeverage:5800/ebitda}},
 exam:{title:'Covenant arithmetic',items:[
  ['EBITDA $100, debt $200. Leverage (x)?',2,'$200 ÷ $100.'],
  ['Maximum debt at 3.0× ($)?',300,'3.0 × $100.'],
  ['Headroom ($)?',100,'$300 − $200.'],
  ['Leverage if $150 more is borrowed (x)?',3.5,'$350 ÷ $100.']],
  w:['In 75 words or fewer: why recommend staying below the covenant limit?',[['downturn',2,'Explains earnings can fall and cause a breach.'],['flexibility',2,'Notes headroom preserves options.']]]}});
}

// ---------- Day 111 (consulting) ----------
{ const cost=500000, pay=125000, t=.25, kd=.07, n=5, salv=40000; const kat=kd*(1-t); const af=f.pvAnnuity(1,kat,n); const dep=cost/n; const shield=dep*t; const pvSh=shield*af; const pvSalv=salv*(1-t)/Math.pow(1+kat,n); const netBuy=cost-pvSh-pvSalv; const atPay=pay*(1-t); const pvLease=atPay*af; const adv=netBuy-pvLease;
add(111,'Lease or buy: advising on an equipment decision',{kind:'C',skills:['con.lease_buy'],
 obj:['Compare the after-tax cost of leasing with buying.','Discount at the after-tax cost of debt.','Recommend with conditions that are not in the numbers.'],
 teach:[
  'A client can buy equipment (using cash or a loan) or lease it. The question is which costs less in present value terms after tax. The answer depends on tax shields, the residual value of the asset, and the borrowing rate.',
  'Compare after-tax costs, discounted at the after-tax cost of debt, because lease payments are as certain as debt payments. Here that is 7% × 75% = 5.25%.',
  'Buying costs the purchase price, less the PV of the depreciation tax shield, less the PV of the after-tax salvage. With a $500,000 machine depreciated over five years, the shield is $100,000 × 25% = $25,000 a year, worth about $107,000. Salvage of $40,000 after tax is $30,000 in year 5, worth about $23,000. The net cost of buying is about $370,000.',
  'Leasing costs the after-tax lease payments. Payments of $125,000 a year have an after-tax cost of $93,750, worth about $400,000 over five years. Leasing then costs about $34,000 more than buying, so buy unless other factors favor leasing.',
  'Numbers are not the whole advice. Leasing may avoid obsolescence risk, include maintenance, preserve borrowing capacity or suit a firm that cannot use the tax shield. Ask who bears the residual value risk and whether the firm is paying taxes. Make the recommendation conditional on those answers.',
  `Worked example: machine $100, lease $24 a year for 5 years, tax 25%, after-tax rate 6%, annuity factor 4.2124. Shield = $20 × 25% = $5 a year, PV $21.06; net cost of buying $78.94 (no salvage). After-tax lease $18, PV $75.82. Leasing is cheaper by $3.12.`],
 kc:[
  ['Lease versus buy should be compared:','On after-tax present values',['On sticker price','On payback only','On revenue'],'Tax matters.'],
  ['The discount rate is usually:','The after-tax cost of debt',['The cost of equity','Zero','The tax rate'],'Lease payments are debt-like.'],
  ['The depreciation tax shield belongs to:','The buyer',['The lessor only','Nobody','The bank'],'Owners claim depreciation.'],
  ['Residual value risk is borne by:','The owner (the lessor in a lease)',['The lessee always','Nobody','The bank'],'Whoever owns it.'],
  ['A firm that pays no tax:','May prefer leasing, since it cannot use the shield',['Must buy','Cannot lease','Gains nothing'],'The lessor can use the shield.'],
  ['Qualitative factors include:','Obsolescence risk and flexibility',['Font choice','Logo','Office color'],'Not in the numbers.']],
 case:{title:'Lease or buy at Marsh Valley Dairy (fictional)',scenario:'Marsh Valley can buy a machine for $500,000 (five-year straight-line depreciation, salvage $40,000 pre-tax) or lease it for $125,000 a year for five years paid at year end. Tax is 25% and borrowing costs 7%. Round to whole dollars.',
  items:[['After-tax cost of debt (%)',P(kat),'7% × 75%.'],['Annual depreciation tax shield ($)',shield,'$100,000 × 25%.'],['PV of the depreciation tax shields ($)',Math.round(pvSh),'$25,000 × annuity factor at 5.25%.'],['PV of after-tax salvage ($)',Math.round(pvSalv),'$30,000 ÷ 1.0525⁵.'],['Net present cost of buying ($)',Math.round(netBuy),'$500,000 − shields − salvage.'],['After-tax annual lease payment ($)',atPay,'$125,000 × 75%.'],['PV of the after-tax lease payments ($)',Math.round(pvLease),'$93,750 × annuity factor.'],['Advantage of leasing: cost of buying minus cost of leasing ($; negative favors buying)',Math.round(adv),'PV cost of buying minus PV cost of leasing.']],
  w:['In 100 words or fewer: recommend lease or buy for Marsh Valley and name one factor beyond the numbers that could change your advice.',[['recommendation',2,'Gives a clear recommendation based on the PV cost.'],['numbers',2,'Uses the cost gap correctly.'],['factor',2,'Names a qualitative factor such as obsolescence or maintenance.']]]},
 x:{brief:'Build a lease versus buy model in Excel. Put cost, life, salvage, tax rate, borrowing rate and lease payment in blue inputs. Calculate the after-tax rate, annual shield, PV of shields and salvage (using PV), net cost of buying, after-tax lease payment, PV of lease and the advantage of leasing. Then change the lease payment to $105,000 and note the advantage; restore $125,000.',
   acc:`Net cost of buying is ${$(netBuy)} against ${$(pvLease)} for leasing.`,key:{sheet:'Model',cells:[{cell:'B14',label:'Net present cost of buying',expected:netBuy,tolerance:{abs:5}},{cell:'B18',label:'PV of after-tax lease payments',expected:pvLease,tolerance:{abs:5}}]},scenario:{leasePayment:105000,expectedAdvantage:netBuy-105000*(1-t)*af}},
 exam:{title:'Lease arithmetic',items:[
  ['Machine $100, 5 years, tax 25%. Annual depreciation ($)?',20,'$100 ÷ 5.'],
  ['Annual tax shield ($)?',5,'$20 × 25%.'],
  ['PV of shields at 6% (annuity factor 4.2124) ($)?',R(5*4.2124),'$5 × 4.2124.'],
  ['After-tax lease payment of $24 ($)?',18,'$24 × 75%.']],
  w:['In 75 words or fewer: why discount lease payments at the after-tax cost of debt?',[['certainty',2,'Explains lease payments are fixed like debt.'],['tax',2,'Notes interest is deductible so the after-tax rate applies.']]]}});
}

// ---------- Day 112 ----------
{ const spot=1.35, rd=.045, rfx=.05, usd=500000; const fwd=spot*(1+rd)/(1+rfx); const hedged=usd*fwd; const lo=usd*1.30, hi=usd*1.40; const pts=(fwd-spot)*10000; const pct=fwd/spot-1; const gl=lo-hedged; const range=hi-lo;
add(112,'Hedging foreign exchange risk with forwards',{kind:'F',skills:['cf.fx_forward'],
 obj:['Price a forward exchange rate from interest rates (covered interest parity).','Compare hedged and unhedged outcomes.','Explain what a hedge does and does not do.'],
 teach:[
  'A Canadian exporter that sells in US dollars is paid in a currency whose value against the Canadian dollar can move before the cash arrives. A forward contract fixes the exchange rate today for a conversion on a future date, removing that uncertainty.',
  'The forward rate comes from interest rates, not from forecasts. Covered interest parity says: forward = spot × (1 + domestic rate) ÷ (1 + foreign rate), with rates for the same term and the rate quoted as domestic per foreign. With spot 1.3500 CAD per USD, a CAD rate of 4.5% and a USD rate of 5.0%, the one-year forward is 1.3500 × 1.045 ÷ 1.050 = 1.3436.',
  'The forward is lower than spot because the USD earns a higher interest rate, so it trades at a forward discount. The difference, 64 points (0.0064), is the forward points. It is not a prediction that the USD will fall; it is the price that makes the two currencies\' returns equal.',
  'Compare outcomes. A US$500,000 receivable hedged at 1.3436 locks in C$671,786. Unhedged, it is worth C$650,000 if the spot moves to 1.30 and C$700,000 at 1.40. The hedge removes the C$50,000 range of outcomes, and also the gain if the rate moves in your favor.',
  'A hedge is insurance for the budget, not a source of profit. Decide what to hedge (committed flows first, forecast flows with caution), how much, and who approves. Document the policy, and be clear that the forward still carries counterparty credit risk and loses the benefit of favorable moves.',
  `Worked example: spot 1.40, domestic rate 3%, foreign rate 5%, one year. Forward = 1.40 × 1.03 ÷ 1.05 = 1.3733. A US$100,000 receivable hedged locks in 137,333 domestic units regardless of the future spot.`],
 kc:[
  ['A forward contract:','Fixes an exchange rate today for a future date',['Predicts the rate','Pays interest','Removes all risk'],'It locks the rate.'],
  ['The forward rate is derived from:','Spot and the interest rate difference',['A forecast','Inflation only','The tax rate'],'Covered interest parity.'],
  ['A currency with higher interest rates trades at:','A forward discount',['A forward premium','Par always','No forward'],'Parity requires it.'],
  ['A hedge also removes:','The gain from favorable moves',['All costs','Tax','Interest'],'It locks both sides.'],
  ['The first flows to hedge are usually:','Committed, certain flows',['Wild guesses','Nothing','Distant forecasts'],'Hedge what you know.'],
  ['A forward still carries:','Counterparty credit risk',['No risk','Inflation risk only','Tax risk only'],'The other side may default.']],
 case:{title:'Hedging at Northern Lights Timber (fictional)',scenario:'Northern Lights will receive US$500,000 in one year. Spot is 1.3500 CAD per USD. One-year interest rates are 4.5% in Canada and 5.0% in the US. Round to 4 decimals for rates; whole dollars for amounts.',
  items:[['One-year forward rate (CAD per USD)',R(fwd,4),'1.35 × 1.045 ÷ 1.05.'],['Forward points (in 0.0001 units)',Math.round(pts),'(Forward − spot) × 10,000.'],['Forward discount (%)',P(pct),'Forward ÷ spot − 1.'],['CAD received if hedged ($)',Math.round(hedged),'US$500,000 × forward.'],['CAD received unhedged if spot is 1.30 ($)',lo,'US$500,000 × 1.30.'],['CAD received unhedged if spot is 1.40 ($)',hi,'US$500,000 × 1.40.'],['Range of unhedged outcomes ($)',range,'$700,000 − $650,000.'],['Gain from hedging if spot falls to 1.30 ($)',Math.round(hedged-lo),'Hedged proceeds minus unhedged.']],
  w:['In 100 words or fewer: the owner says the forward below spot shows the bank expects the US dollar to fall. Correct this and explain what the hedge does.',[['parity',2,'Explains the forward reflects the interest rate difference.'],['hedge',2,'Explains the hedge locks the rate and removes the range.'],['trade-off',2,'Notes it also removes upside.']]]},
 x:{brief:'Build an FX forward calculator in Excel. Put spot, domestic and foreign interest rates, the foreign currency amount and a test spot rate in blue inputs. Calculate the forward rate, forward points, discount percentage, hedged proceeds, unhedged proceeds at the test rate, and the gain or loss from hedging. Then change the foreign rate to 4.0% and note the forward rate; restore 5.0%.',
   acc:`The forward rate is ${R(fwd,4)} and hedged proceeds are ${$(hedged)}.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Forward rate',expected:fwd,tolerance:{abs:0.00005}},{cell:'B13',label:'Hedged proceeds',expected:hedged,tolerance:{abs:5}}]},scenario:{foreignRate:.04,expectedForward:spot*1.045/1.04}},
 exam:{title:'Forward arithmetic',items:[
  ['Spot 1.40, domestic 3%, foreign 5%. Forward rate?',R(1.4*1.03/1.05,4),'1.40 × 1.03 ÷ 1.05.'],
  ['Hedged proceeds on 100,000 foreign units?',Math.round(100000*1.4*1.03/1.05),'100,000 × forward.'],
  ['Unhedged at spot 1.35 on 100,000 units?',135000,'100,000 × 1.35.'],
  ['Gain from hedging versus that unhedged outcome?',Math.round(100000*1.4*1.03/1.05-135000),'Hedged minus unhedged.']],
  w:['In 75 words or fewer: why does a hedge not make money on average?',[['price',2,'Explains the forward is priced from interest rates.'],['insurance',2,'Notes it is protection, not speculation.']]]}});
}

// ---------- Day 113 ----------
{ const sh=10e6, px=20, ratio=4, rp=16, NI=20e6; const newSh=sh/ratio; const raised=newSh*rp; const terp=(ratio*px+rp)/(ratio+1); const right=px-terp; const eps0=NI/sh; const eps1=NI/(sh+newSh); const eps2=(NI+raised*.12)/(sh+newSh); const cap=terp*(sh+newSh);
add(113,'Raising equity: rights issues and dilution',{kind:'F',skills:['cf.rights_issue'],
 obj:['Calculate new shares and funds raised in a rights issue.','Compute the theoretical ex-rights price and the value of a right.','Measure EPS dilution and the effect of investing the proceeds.'],
 teach:[
  'When a company needs equity, it can sell new shares to the public or offer them first to existing shareholders in a rights issue. Each holder gets the right to buy new shares at a discount, in proportion to their holding, so ownership is not diluted if they take it up.',
  'A "1 for 4 at $16" issue lets holders buy one new share for every four held. With 10,000,000 shares, 2,500,000 new shares are issued, raising $40,000,000.',
  'The share price falls after the issue because new shares are sold below the market price. The theoretical ex-rights price (TERP) is the weighted average: (4 × $20 + 1 × $16) ÷ 5 = $19.20. The value of one right is the market price less TERP: $0.80 per new share entitled.',
  'Earnings per share fall because there are more shares. With net income $20,000,000, EPS drops from $2.00 to $1.60 if the cash earns nothing yet. If the proceeds are invested at a 12% after-tax return, extra profit is $4,800,000 and EPS becomes $1.984.',
  'A discount does not harm shareholders who take up their rights; the wealth moves from the share price to the right. It does harm those who ignore the rights. A rights issue suits a firm that wants to keep ownership stable and raise capital cheaply; compare it with debt and with an open offering.',
  `Worked example: 100 shares at $10, rights 1 for 2 at $8. New shares 50; raised $400; TERP = (2 × 10 + 8) ÷ 3 = $9.33; value of a right $0.67. Holders who sell their rights keep the same wealth: shares lose $0.67 each.`],
 kc:[
  ['In a rights issue, new shares are offered first to:','Existing shareholders',['The public only','Employees only','Lenders'],'They keep their proportion.'],
  ['TERP is:','The weighted average of the old price and the issue price',['The issue price','The old price','The right\'s price'],'It is the expected price after the issue.'],
  ['The value of a right equals:','Market price − TERP',['TERP − market price','Issue price','Zero'],'The price drop per share.'],
  ['EPS falls after the issue because:','There are more shares',['Profit falls','Tax rises','Costs rise'],'Same earnings spread wider.'],
  ['Shareholders who ignore their rights:','Lose value as the price falls',['Gain value','Are unaffected','Receive dividends'],'The discount goes to those who participate.'],
  ['A rights issue is useful because it:','Preserves ownership proportions',['Eliminates debt','Raises tax','Avoids all costs'],'Existing holders are favored.']],
 case:{title:'Rights issue at Stanhope Engineering (fictional)',scenario:'Stanhope has 10,000,000 shares at $20 and net income of $20,000,000. It offers a 1 for 4 rights issue at $16. Proceeds will be invested at a 12% after-tax return. Round to 3 decimals for EPS; 2 for prices.',
  items:[['New shares issued',newSh,'10,000,000 ÷ 4.'],['Funds raised ($)',raised,'2,500,000 × $16.'],['Theoretical ex-rights price ($)',R(terp),'(4 × $20 + $16) ÷ 5.'],['Value of one right ($)',R(right),'$20 − $19.20.'],['EPS before the issue ($)',eps0,'$20,000,000 ÷ 10,000,000.'],['EPS after the issue with no return yet ($)',R(eps1,3),'$20,000,000 ÷ 12,500,000.'],['EPS after the issue with proceeds earning 12% ($)',R(eps2,3),'($20,000,000 + $4,800,000) ÷ 12,500,000.'],['Market value of equity after the issue at TERP ($)',cap,'$19.20 × 12,500,000.']],
  w:['In 100 words or fewer: a small shareholder asks whether the rights issue harms them. Explain what happens and what they should do.',[['explain',2,'Explains the price falls to TERP and the right has value.'],['action',2,'Advises taking up or selling the rights.'],['numbers',2,'Uses TERP or the value of a right.']]]},
 x:{brief:'Build a rights issue model in Excel. Put existing shares, price, ratio (new shares per old), issue price, net income and the return on proceeds in blue inputs. Calculate new shares, funds raised, TERP, value of a right, EPS before and after (with and without a return on proceeds) and market value after. Then change the issue price to $14 and note the TERP; restore $16.',
   acc:`TERP is $${R(terp)} and EPS with a return on proceeds is $${R(eps2,3)}.`,key:{sheet:'Model',cells:[{cell:'B12',label:'TERP',expected:terp,tolerance:{abs:0.005}},{cell:'B17',label:'EPS with a return on proceeds',expected:eps2,tolerance:{abs:0.001}}]},scenario:{issuePrice:14,expectedTerp:(4*20+14)/5}},
 exam:{title:'Rights issue arithmetic',items:[
  ['100 shares, 1 for 2 rights. New shares?',50,'100 ÷ 2.'],
  ['Issue price $8: funds raised ($)?',400,'50 × $8.'],
  ['TERP at $10 market price ($)?',R(28/3),'(2 × $10 + $8) ÷ 3.'],
  ['Value of a right ($)?',R(10-28/3),'$10 − $9.33.']],
  w:['In 75 words or fewer: why does the share price fall after a rights issue?',[['discount',2,'Explains new shares are sold below market price.'],['average',2,'Notes the price becomes a weighted average.']]]}});
}

// ---------- Day 114 (communication) ----------
{ const E=55,D=45,ke=.11,kd=.07,t=.25; const w=f.wacc({E,D,ke,kd,tax:t}); const hurdle=w+.02; const cfs=[-500,140,140,140,140,140]; const nW=f.npv(w,cfs), nH=f.npv(hurdle,cfs); const irr=f.irr(cfs); const nW1=f.npv(w+.01,cfs); const per=nW-nW1; const gap=irr-w;
add(114,'Explaining WACC and the hurdle rate to a board',{kind:'M',skills:['com.hurdle_rate'],
 obj:['Explain WACC and the hurdle rate in plain language.','Show how the hurdle rate changes a decision with numbers the board can follow.','Choose the one or two figures a board needs.'],
 teach:[
  'Directors are not asked to calculate WACC, but they approve the hurdle rate that determines which projects get funded. Your job is to explain what the rate is, why it is what it is, and what happens to decisions when it moves.',
  'Say it plainly: "Our funders, lenders and shareholders, expect an average return of about 8.4% on money we invest. A project must beat that to add value. For riskier work we ask for 2 points more, so 10.4%." That is the idea, with no formulas.',
  'Show the effect, not the build-up. Present one project: costs $500, returns $140 a year for five years, an IRR of 12.4%. At 8.4% it adds value (NPV about $53); at the 10.4% risk-adjusted hurdle the NPV is about $25; at 12.4% it adds nothing. The rate decides whether it passes.',
  'Give a rule of thumb for sensitivity: each 1-point rise in the hurdle rate takes about $14 off this project\'s value. Directors remember "a point on the rate is worth $14 on this project" more than a table of discount factors.',
  'Keep the build-up in an appendix for the director who asks. Anticipate three questions: why not use the loan rate (it ignores the risk to shareholders), why differ by project (risk differs), and how often is it reviewed (annually, or when rates move materially). Answer each in a sentence.',
  `Worked example: WACC 8%, risky hurdle 10%. Project costs $100 and returns $30 for 5 years, IRR 15.2%. The spread over the hurdle is 5.2 points. One more point on the hurdle trims about $3 of value. Board message: "This project clears our 10% bar with room to spare."`],
 kc:[
  ['A board needs to understand about the hurdle rate:','What it means and how it affects decisions',['The derivation of beta','Excel tricks','Every formula'],'Focus on decisions.'],
  ['A plain definition of WACC is:','The average return our funders expect',['Our profit','Our tax rate','Our interest cost'],'In everyday words.'],
  ['A riskier project is held to:','A higher hurdle',['A lower hurdle','No hurdle','The same hurdle'],'Risk-adjusted.'],
  ['A useful sensitivity statement is:','What a one-point change does to value',['A table of all rates','A list of betas','Nothing'],'Simple and memorable.'],
  ['The build-up of WACC belongs:','In an appendix for those who ask',['On the first slide','Nowhere','In every paragraph'],'Detail on demand.'],
  ['Using the loan rate as the hurdle would:','Ignore the return shareholders require',['Be exact','Raise profit','Lower tax'],'Equity costs more.']],
 case:{title:'Board briefing at Alder Creek Foods (fictional)',scenario:'Alder Creek\'s funding is 55% equity at 11% and 45% debt at 7% before tax (tax 25%). The board uses a risk-adjusted hurdle of WACC plus 2 points for new ventures. A venture costs $500 ($000) and returns $140 a year for five years. Round to 2 decimals.',
  items:[['WACC (%)',P(w),'0.55 × 11% + 0.45 × 7% × 0.75.'],['Hurdle rate for the new venture (%)',P(hurdle),'WACC plus 2 points.'],['Venture IRR (%)',P(irr),'Rate at which NPV is zero.'],['NPV at WACC ($000)',R(nW),'Discount $140 for five years less $500.'],['NPV at the hurdle rate ($000)',R(nH),'Same flows at the hurdle rate.'],['Value lost for each 1-point rise in the discount rate, near WACC ($000)',R(per),'NPV at WACC minus NPV at WACC + 1 point.'],['IRR minus hurdle (percentage points)',P(irr-hurdle),'IRR less the hurdle.'],['IRR minus WACC (percentage points)',P(gap),'IRR less WACC.']],
  w:['Write the three-sentence explanation of the hurdle rate and this decision for the board pack. No jargon.',[['plain',2,'Explains the hurdle rate in everyday words.'],['decision',2,'States the result for the venture with a number.'],['sensitivity',2,'Gives a one-point sensitivity.']]]},
 x:{brief:'Build a board summary in Excel. Put equity and debt weights, costs, tax, risk premium and the project cash flows in blue inputs. Calculate WACC, the hurdle, IRR, NPV at both rates, the value lost per point on the rate and a sentence cell built from the numbers using TEXT. Then change the risk premium to 3 points and note the NPV at the hurdle; restore 2.',
   acc:`WACC is ${P(w)}%, the hurdle ${P(hurdle)}% and NPV at the hurdle is ${R(nH)} ($000).`,key:{sheet:'Model',cells:[{cell:'B10',label:'WACC (decimal)',expected:w,tolerance:{abs:0.0002}},{cell:'B16',label:'NPV at the hurdle rate',expected:nH,tolerance:{abs:0.05}}]},scenario:{riskPremium:.03,expectedNpv:f.npv(w+.03,cfs)}},
 exam:{title:'Hurdle arithmetic',items:[
  ['WACC 8%, risk premium 2 points. Hurdle (%)?',10,'8% + 2%.'],
  ['IRR 15.2% against the hurdle. Spread (percentage points)?',5.2,'15.2% − 10%.'],
  ['Project NPV at 8% is $24 and at 9% $20. Value lost per point ($)?',4,'$24 − $20.'],
  ['Hurdle if the premium rises to 3 points (%)?',11,'8% + 3%.']],
  w:['In 75 words or fewer: how would you answer a director who asks "why not just use our bank loan rate?"',[['equity',2,'Explains shareholders require a higher return.'],['risk',2,'Notes the loan rate ignores their risk.']]]}});
}

// ---------- Day 115 (consulting) ----------
{ const reqs=[['P1',400,90],['P2',700,150],['P3',300,30],['P4',500,120],['P5',350,45],['P6',600,80]]; const budget=1800; let best={npv:0,cost:0,set:''}; for(let m=1;m<64;m++){ let c=0,n=0,k=[]; reqs.forEach((r,i)=>{ if(m>>i&1){c+=r[1];n+=r[2];k.push(r[0]);} }); if(c<=budget&&n>best.npv) best={npv:n,cost:c,set:k.join(',')}; } const pi=r=>1+r[2]/r[1]; const ranked=[...reqs].sort((a,b)=>pi(b)-pi(a)); let g=0,gc=0,gn=0; const gset=[]; for(const r of ranked){ if(gc+r[1]<=budget){ gc+=r[1]; gn+=r[2]; gset.push(r[0]); } } const all=reqs.reduce((a,r)=>a+r[2],0); const forgone=all-best.npv; const count=best.set.split(',').length; const unused=budget-best.cost;
add(115,'A capital allocation framework for a client',{kind:'C',skills:['con.capital_allocation'],
 obj:['Rank competing investment requests by value per dollar and test combinations within a budget.','Quantify the value of the projects that cannot be funded.','Recommend a process, not only a list.'],
 teach:[
  'A client has more requests for capital than money. Divisions each argue their case, and the loudest often wins. A capital allocation framework replaces advocacy with a common method: the same assumptions, the same discount rate and the same tests for every request.',
  'Step one: standardize. Every request supplies cost, expected cash flows, risks and the decision it supports, on one template. Step two: calculate NPV and profitability index (PI) for each. Step three: reject any with NPV below zero unless there is a documented strategic or regulatory reason.',
  'Step four: fit the budget. Rank by PI, but also check combinations because projects are lumpy. With a $1,800 budget and requests costing $400, $700, $300, $500, $350 and $600, the best combination is the one with the highest total NPV, which can differ from simply funding the highest PI first.',
  'Quantify what is left out: the NPV of positive projects that are unfunded is the price of the budget limit. If it is large, the board should ask whether to raise more capital; if small, the limit is not binding.',
  'Recommend the process too: a single hurdle rate with risk adjustments, a post-investment review of actual versus forecast, and a rule that forecasts are signed off by finance. Track results so that optimistic forecasters are noticed and calibrated.',
  `Worked example: budget $100. Requests: A costs $60 with NPV $20 (PI 1.33); B costs $50 with NPV $15 (PI 1.30); C costs $40 with NPV $10 (PI 1.25). Best combination within $100 is A + C with NPV $30, not A + B ($110, too costly) or B + C (NPV $25). Unfunded value: B at $15.`],
 kc:[
  ['A common template for requests ensures:','Consistent assumptions and comparability',['Longer reports','More meetings','Higher costs'],'Same method for all.'],
  ['Projects with negative NPV should:','Be rejected unless there is a documented reason',['Always be funded','Be doubled','Be hidden'],'They destroy value.'],
  ['Under a budget limit, the best choice is:','The combination with the highest total NPV',['The highest PI only','The cheapest','The first request'],'Check combinations.'],
  ['The NPV of unfunded positive projects shows:','The price of the budget limit',['Nothing','Profit','Tax'],'It is value forgone.'],
  ['Post-investment reviews help:','Calibrate forecasts over time',['Slow decisions','Hide results','Avoid accountability'],'Learn from actuals.'],
  ['A framework should include:','A process as well as a ranking',['Only a list','Only a chart','Nothing'],'Governance matters.']],
 case:{title:'Capital allocation at Timberline Group (fictional)',scenario:'Timberline has a $1,800 ($000) budget and six requests: P1 costs $400 with NPV $90; P2 $700 with NPV $150; P3 $300 with NPV $30; P4 $500 with NPV $120; P5 $350 with NPV $45; P6 $600 with NPV $80. Round to 2 decimals.',
  items:[['Profitability index of P1',R(pi(reqs[0])),'1 + $90 ÷ $400.'],['Profitability index of P4',R(pi(reqs[3])),'1 + $120 ÷ $500.'],['Profitability index of P3',R(pi(reqs[2])),'1 + $30 ÷ $300.'],['Total NPV of the best combination within the budget ($000)',best.npv,'The affordable set with the highest NPV.'],['Cost of the best combination ($000)',best.cost,'Sum of the costs in the best set.'],['Unused budget ($000)',unused,'$1,800 minus the cost.'],['Total NPV if projects are funded in order of PI until the budget runs out ($000)',gn,'Greedy by PI.'],['NPV of positive projects left unfunded in the best combination ($000)',forgone,'Sum of all NPVs minus the best combination.']],
  w:['In 100 words or fewer: tell the board how you chose the portfolio and what you would do about the unfunded projects.',[['method',2,'Explains the method: PI ranking and testing combinations.'],['result',2,'Gives the portfolio value and cost.'],['unfunded',2,'Suggests more capital or deferral of the best unfunded project.']]]},
 x:{brief:'Build a capital allocation tool in Excel. List the six requests with cost and NPV in blue inputs and the budget. Calculate PI for each, rank them with RANK, and test the best combination using include flags (1 or 0) and SUMPRODUCT for cost and NPV; show the unused budget and forgone NPV. Then raise the budget to $2,200 and note the best NPV; restore $1,800.',
   acc:`Best portfolio NPV is ${best.npv} ($000) using ${best.cost} of the budget.`,key:{sheet:'Model',cells:[{cell:'B18',label:'Best portfolio NPV',expected:best.npv},{cell:'B20',label:'Unused budget',expected:unused}]},scenario:{budget:2200,expectedBest:(()=>{let b=0; for(let m=1;m<64;m++){let c=0,n=0; reqs.forEach((r,i)=>{ if(m>>i&1){c+=r[1];n+=r[2];} }); if(c<=2200&&n>b)b=n;} return b; })()}},
 exam:{title:'Allocation arithmetic',items:[
  ['A costs $60 with NPV $20. PI?',R(1+20/60),'1 + $20 ÷ $60.'],
  ['A and C (C costs $40, NPV $10): total NPV ($)?',30,'$20 + $10.'],
  ['B and C total NPV ($)?',25,'$15 + $10.'],
  ['Unfunded value if A and C are chosen ($)?',15,'The NPV of B.']],
  w:['In 75 words or fewer: why track actual results against forecasts after an investment?',[['calibration',2,'Explains it improves future forecasts.'],['accountability',2,'Notes it discourages optimistic bias.']]]}});
}

// ---------- Day 116 (communication) ----------
{ const cost=2000000, sav=520000, n=6, r=.09; const npv=-cost+sav*f.pvAnnuity(1,r,n); const cfs=[-cost,...Array(n).fill(sav)]; const irr=f.irr(cfs); const pb=cost/sav; const pi=1+npv/cost; const low=-cost+sav*.8*f.pvAnnuity(1,r,n); const be=cost/f.pvAnnuity(1,r,n); const head=1-be/sav;
add(116,'Writing an investment memo',{kind:'M',skills:['com.investment_memo'],
 obj:['Structure a one-page investment memo with recommendation first.','Choose the key numbers and the main risk.','Write the recommendation in plain, specific language.'],
 teach:[
  'An investment memo is a decision document. The reader, an investment committee or a CFO, wants to know what you recommend, how much, why, and what could go wrong. Put the recommendation in the first two lines and keep the whole memo to a page or two.',
  'A reliable structure is: recommendation and ask; the opportunity in two or three sentences; the financial case (investment, annual benefit, NPV, IRR, payback); the main risks and what you did about them; and next steps with an owner and date.',
  'Choose numbers carefully. For a $2,000,000 project saving $520,000 a year for six years at 9%, give the NPV ($330,000 or so), the IRR (14.4%), the payback (3.8 years) and the downside. Four numbers and one sentence on each is enough. Put the build-up in an appendix.',
  'State the downside and the break-even honestly. If savings are 20% lower, the NPV is about −$134,000. The project breaks even at annual savings of about $446,000, so there is 14% headroom. A committee trusts a memo that shows where the case fails.',
  'Write plainly. Prefer short sentences, active verbs and specific numbers: "We recommend approving $2.0 million for the packing line; it earns 14.4% against our 9% hurdle." Avoid hedges such as "it may be possible". End with the decision requested and the next step.',
  `Worked example: "We recommend approving $100 for the new press. It saves $30 a year for five years, an NPV of $13.72 at 10% and an IRR of 15.2%. Savings 20% lower still leave NPV near −$9, so we will confirm the savings estimate before ordering."`],
 kc:[
  ['An investment memo should start with:','The recommendation and ask',['The history of the firm','A glossary','The appendix'],'Decision first.'],
  ['Key numbers in a memo are:','A few: investment, NPV, IRR, payback and downside',['All outputs','None','Only revenue'],'Choose what matters.'],
  ['Showing the downside:','Increases trust',['Reduces credibility','Is optional always','Is forbidden'],'Honesty helps decisions.'],
  ['Break-even headroom is:','The fall in benefits before NPV is zero',['The tax rate','The loan size','The share price'],'It shows robustness.'],
  ['The memo should end with:','The decision requested and next steps',['An apology','A joke','Nothing'],'Make it actionable.'],
  ['Good memo writing is:','Short, specific and plain',['Long and vague','Technical only','Passive'],'Clarity first.']],
 case:{title:'Memo for the Oakridge Packaging line (fictional)',scenario:'Oakridge proposes to spend $2,000,000 on a new packing line saving $520,000 a year for six years. The hurdle rate is 9%. Ignore tax for the memo. Round to 2 decimals (money in whole dollars).',
  items:[['NPV at 9% ($)',Math.round(npv),'$520,000 × 4.4859 − $2,000,000.'],['IRR (%)',P(irr),'The rate at which NPV is zero.'],['Simple payback (years)',R(pb),'$2,000,000 ÷ $520,000.'],['Profitability index',R(pi),'1 + NPV ÷ $2,000,000.'],['NPV if savings are 20% lower ($)',Math.round(low),'Recompute with savings of $416,000.'],['Break-even annual saving ($)',Math.round(be),'$2,000,000 ÷ 4.4859.'],['Headroom: fall in savings before NPV is zero (%)',P(head),'1 − break-even ÷ $520,000.'],['IRR minus hurdle (percentage points)',P(irr-r),'IRR less 9%.']],
  w:['Write the first paragraph of the investment memo (100 words or fewer): recommendation, two key numbers and the main risk.',[['recommendation',2,'Opens with a clear recommendation and amount.'],['numbers',2,'Uses two correct figures.'],['risk',2,'Names the main risk and the downside result.']]]},
 x:{brief:'Build a memo numbers sheet in Excel. Put investment, annual saving, years, hurdle rate and a downside percentage in blue inputs. Calculate NPV (using PV), IRR with a cash flow row, payback, PI, downside NPV, break-even saving (with PMT) and headroom. Add a sentence cell that joins the numbers using TEXT. Then set the downside to 30% and note the NPV; restore 20%.',
   acc:`NPV is ${$(npv)} and the break-even saving is ${$(be)}.`,key:{sheet:'Model',cells:[{cell:'B10',label:'NPV',expected:npv,tolerance:{abs:5}},{cell:'B16',label:'Break-even annual saving',expected:be,tolerance:{abs:5}}]},scenario:{downside:.30,expectedNpv:-cost+sav*.7*f.pvAnnuity(1,r,n)}},
 exam:{title:'Memo arithmetic',items:[
  ['Cost $100, savings $30 a year for 5 years at 10%. Annuity factor?',R(f.pvAnnuity(1,.1,5),4),'(1 − 1.1⁻⁵) ÷ 0.1.'],
  ['NPV ($)?',R(30*f.pvAnnuity(1,.1,5)-100),'$30 × 3.7908 − $100.'],
  ['Break-even annual saving ($)?',R(100/f.pvAnnuity(1,.1,5)),'$100 ÷ 3.7908.'],
  ['Headroom (%)?',R((1-(100/f.pvAnnuity(1,.1,5))/30)*100),'1 − $26.38 ÷ $30.']],
  w:['In 75 words or fewer: why put the recommendation first in an investment memo?',[['reader',2,'Explains busy readers need the decision first.'],['support',2,'Notes the rest of the memo supports it.']]]}});
}

// ---------- Day 117 project: Evergreen plant appraisal ----------
export function appraise(mult=1,o={}){
  const bu=o.bu??.85, dv=o.dv??.35, t=o.t??.25, rf=o.rf??.04, erp=o.erp??.055, spread=o.spread??.025, prem=o.prem??.01;
  const de=dv/(1-dv); const beta=f.relever(bu,de,1,t); const ke=f.capm(rf,beta,erp); const kd=rf+spread; const wacc=(1-dv)*ke+dv*kd*(1-t); const hurdle=wacc+prem;
  const capex=3000, life=8, rev1=1800, g=.06, vc=.55, fixed=300, nwcPct=.12, salvage=400; const dep=capex/life;
  const cfs=[-capex]; let prevNwc=0; const rows=[];
  for(let y=1;y<=life;y++){ const rev=rev1*Math.pow(1+g,y-1)*mult; const ebitda=rev*(1-vc)-fixed; const ebit=ebitda-dep; const tax=Math.max(0,ebit)*t; const nwc=rev*nwcPct; const dN=nwc-prevNwc; prevNwc=nwc; let cf=ebitda-tax-dN; if(y===life) cf+=nwc+salvage*(1-t); cfs.push(cf); rows.push({y,rev,ebitda,ebit,tax,dN,cf}); }
  const npv=f.npv(hurdle,cfs), irr=f.irr(cfs), pb=f.payback(cfs), dpb=f.discountedPayback(hurdle,cfs), pi=1+npv/capex;
  return {wacc,hurdle,beta,ke,kd,cfs,rows,npv,irr,payback:pb,discountedPayback:dpb,pi};
}
{ const b=appraise(1), dn=appraise(.85), up=appraise(1.15); const be=f.goalSeek(m=>appraise(m).npv,.3,1.5,0); const ev=.5*b.npv+.25*up.npv+.25*dn.npv;
add(117,'Module 4 project: appraising a plant expansion',{kind:'F',skills:['cf.project'],
 obj:['Build a WACC and hurdle rate from first principles.','Forecast incremental after-tax cash flows for a capital project.','Report NPV, IRR, payback, scenarios and break-even.'],
 teach:[
  'This project brings Module 4 together. You will appraise a plant expansion for a fictional manufacturer, Evergreen Components: first build the cost of capital, then forecast the project\'s cash flows, then judge it with NPV, IRR and payback, and test how robust the answer is.',
  'Start with the cost of capital. Relever an unlevered beta of 0.85 to a target debt ratio of 35%, estimate the cost of equity with the CAPM (risk-free 4%, ERP 5.5%), set the cost of debt at the risk-free rate plus a 2.5% spread, and compute WACC. Add a 1-point premium for project risk to get the hurdle rate.',
  'Forecast cash flows. Capital spending of $3,000 in year 0, straight-line depreciation over eight years, revenue of $1,800 in year 1 growing 6% a year, variable costs of 55% of revenue, fixed costs of $300, working capital at 12% of revenue and salvage of $400 (taxed) at the end. Compute tax on EBIT, not EBITDA, and add back depreciation only through tax.',
  'Include working capital as an investment each year, with the full balance recovered in the final year. Do not include sunk costs or financing costs; interest is in the WACC, not in the cash flows.',
  'Judge the project. Calculate NPV at the hurdle rate, IRR, payback and discounted payback. Then run a revenue scenario switch (85%, 100% and 115% of base volume), compute the probability-weighted NPV, and find the break-even revenue level where NPV is zero.',
  `Worked example of the tax logic: EBITDA $400, depreciation $100, tax 25%. EBIT $300; tax $75; cash flow before working capital = 400 − 75 = $325. Adding back depreciation to net income instead gives the same $325.`],
 kc:[
  ['The hurdle rate in this project is:','WACC plus a project risk premium',['The loan rate','Zero','The tax rate'],'Matches the risk.'],
  ['Tax is computed on:','EBIT',['EBITDA','Revenue','Cash flow'],'Depreciation is deductible.'],
  ['Working capital is:','Invested as revenue grows and recovered at the end',['Expensed','Ignored','A tax shield'],'It ties up cash.'],
  ['Interest cost is reflected through:','The discount rate (WACC)',['The cash flows','Tax','Revenue'],'Do not double count.'],
  ['The break-even revenue level makes:','NPV zero',['IRR zero','Tax zero','Payback zero'],'It shows headroom.'],
  ['A probability-weighted NPV uses:','Scenario probabilities times NPVs',['The highest NPV','Revenue','Costs only'],'Expected value.']],
 case:{title:'Evergreen Components plant expansion (fictional)',scenario:'Evergreen\'s unlevered beta is 0.85; target debt ratio 35%; tax 25%; risk-free rate 4%; ERP 5.5%; credit spread 2.5%; project risk premium 1 point. The plant costs $3,000 ($000) with straight-line depreciation over eight years and salvage of $400 (taxed). Revenue is $1,800 in year 1, growing 6% a year; variable costs are 55% of revenue; fixed costs $300; working capital is 12% of revenue and recovered at the end. Scenarios scale revenue by 85%, 100% and 115% with probabilities 25%, 50% and 25%. Round to 2 decimals.',
  items:[['Relevered beta',R(b.beta),'0.85 × (1 + 0.75 × 0.5385).'],['WACC (%)',P(b.wacc),'Equity weight × cost of equity + debt weight × after-tax cost of debt.'],['Hurdle rate (%)',P(b.hurdle),'WACC plus 1 point.'],['Year 1 EBITDA ($000)',R(b.rows[0].ebitda),'$1,800 × 45% − $300.'],['Year 1 cash flow ($000)',R(b.cfs[1]),'EBITDA − tax − change in working capital.'],['Year 8 cash flow including recoveries ($000)',R(b.cfs[8]),'Operating cash flow + working capital release + after-tax salvage.'],['Base NPV at the hurdle rate ($000)',R(b.npv),'Discount all cash flows at the hurdle.'],['Base IRR (%)',P(b.irr),'Rate at which NPV is zero.'],['Downside NPV, revenue at 85% ($000)',R(dn.npv),'Rerun with revenue × 0.85.'],['Break-even revenue as a share of base (%)',P(be),'Revenue level at which NPV is zero.']],
  w:['In 100 words or fewer: write the recommendation to the investment committee with the NPV, IRR and the main risk.',[['recommendation',2,'Gives a clear recommendation.'],['numbers',2,'Uses NPV, IRR or break-even correctly.'],['risk',2,'Names revenue risk and the downside result.']]]},
 x:{brief:'Build the Evergreen appraisal in Excel. Put the cost of capital inputs and project assumptions in blue inputs, with a revenue scenario switch (1 = 85%, 2 = 100%, 3 = 115%). Calculate relevered beta, cost of equity, cost of debt, WACC and hurdle rate, then a year 0 to year 8 table of revenue, EBITDA, depreciation, EBIT, tax, working capital and net cash flow. Calculate NPV, IRR, payback, PI and the probability-weighted NPV. Then switch to the downside and note the NPV; restore the base case.',
   acc:`Base NPV is ${R(b.npv)} ($000) and IRR is ${P(b.irr)}%.`,key:{sheet:'Model',cells:[{cell:'B14',label:'WACC (decimal)',expected:b.wacc,tolerance:{abs:0.0002}},{cell:'B40',label:'Base NPV',expected:b.npv,tolerance:{abs:0.5}}]},scenario:{revenueMultiplier:.85,expectedNpv:dn.npv}},
 exam:{title:'Appraisal arithmetic',items:[
  ['EBITDA $400, depreciation $100, tax 25%. EBIT ($)?',300,'$400 − $100.'],
  ['Tax ($)?',75,'$300 × 25%.'],
  ['Cash flow before working capital ($)?',325,'$400 − $75.'],
  ['Hurdle with WACC 8.4% and a 1-point premium (%)?',9.4,'8.4% + 1%.']],
  w:['In 75 words or fewer: list three checks you would run on a project appraisal before sending it.',[['checks',2,'Names checks such as tax on EBIT, working capital recovery and rate consistency.'],['why',2,'Explains what each protects against.']]]}});
}
