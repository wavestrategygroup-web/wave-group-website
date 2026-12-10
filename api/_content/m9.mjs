// Module 9: Analyst preparation (days 241-270). Days 241-267 authored here; 268-270 are generated review/exam days. All companies are fictional. Keys computed from academy/engine/fin.mjs.
import {L} from './dsl.mjs';
import * as f from '../../academy/engine/fin.mjs';
import {lboCo} from './m8.mjs';
const R=(x,d=2)=>f.round(x,d), P=(x,d=2)=>f.round(x*100,d), $=n=>'$'+Math.round(n).toLocaleString('en-US');
export const lessons=[];
const add=(...a)=>lessons.push(L(...a));

// ---------- Day 241 ----------
{ const dep=40, tax=.25; const dEbt=-dep, dTax=dEbt*tax, dNi=dEbt-dTax; const dCfo=dNi+dep; const dPpe=-dep; const dAssets=dCfo+dPpe; const dEq=dNi; const chk=dAssets-dEq;
add(241,'Interview drill: how a change flows through the three statements',{kind:'F',skills:['prep.three_statements'],
 obj:['Answer "walk me through" questions on the three statements in a fixed order.','Trace a $40 depreciation increase through income statement, cash flow and balance sheet.','Prove the balance sheet still balances.'],
 teach:[
  'The classic technical question: "If depreciation rises by $40 million, walk me through the three statements." Interviewers want a fixed order and a check. Start with the income statement, then the cash flow statement, then the balance sheet, and finish by confirming the balance sheet balances.',
  `Income statement: depreciation rises $${dep} million, so pre-tax profit falls $${dep} million. At a 25% tax rate tax falls $${-dTax} million, so net income falls $${-dNi} million (${dep} × 0.75).`,
  `Cash flow statement: start from net income, down $${-dNi} million; add back depreciation, a non-cash charge, up $${dep} million; operating cash flow rises by $${dCfo} million. The company pays $${-dTax} million less tax and nothing else changes: that tax saving is the whole cash effect.`,
  `Balance sheet: cash rises $${dCfo} million; property, plant and equipment falls $${dep} million because accumulated depreciation increases. Total assets change by $${dAssets} million. On the other side, retained earnings fall by the net income change, $${-dNi} million. Both sides move by $${dAssets}: the balance sheet balances, difference ${chk}.`,
  'Practice the same drill with other changes (a write-down, a prepayment, a capex purchase). The method never changes: income statement, cash flow statement, balance sheet, check. If you finish by saying the balance sheet balances, the interviewer knows you tested your own answer.',
  `Worked example: depreciation rises $10 at 30% tax. Net income falls $7; cash rises $3; PP&E falls $10; retained earnings fall $7; assets fall $7 and equity falls $7.`],
 kc:[
  ['In a three-statement walk-through the usual order is:','Income statement, cash flow, balance sheet',['Balance sheet first','Cash flow first','Any order'],'Follows the flow of numbers.'],
  ['Higher depreciation raises cash because of:','The tax saving',['Lower sales','Lower debt','Higher inventory'],'Non-cash charge lowers tax.'],
  ['Depreciation on the cash flow statement is:','Added back',['Subtracted','Ignored','Doubled'],'Non-cash.'],
  ['PP&E changes by:','Minus the depreciation',['Plus depreciation','Nothing','Plus tax'],'Asset value falls.'],
  ['The final step of the answer is:','Check that the balance sheet balances',['Ask a question','Change the tax rate','Start again'],'Self-test.'],
  ['Retained earnings change by:','The change in net income',['The change in cash','Depreciation','Tax only'],'Closing equity link.']],
 case:{title:'A $40 million depreciation increase',scenario:'Depreciation rises by $40m; the tax rate is 25%; no other item changes. Give changes (negative for a fall), $ million.',
  items:[['Change in pre-tax profit ($m)',dEbt,'Depreciation reduces profit.'],['Change in tax expense ($m)',dTax,'25% of the pre-tax change.'],['Change in net income ($m)',dNi,'Pre-tax change less tax change.'],['Change in operating cash flow ($m)',dCfo,'Net income plus the depreciation add-back.'],['Change in cash ($m)',dCfo,'Only operating cash flow changes.'],['Change in PP&E ($m)',dPpe,'Minus the depreciation.'],['Change in total assets ($m)',dAssets,'Cash plus PP&E.'],['Change in retained earnings ($m)',dEq,'Equals the change in net income.']],
  w:['In 100 words or fewer: say your answer aloud as you would in an interview, in order, ending with the balance check.',[['order',2,'Income statement, cash flow, balance sheet.'],['numbers',2,'Uses the right figures.'],['check',2,'Confirms the balance sheet balances.']]]},
 x:{brief:'Build a three-statement change tracker in Excel. Put the depreciation change and the tax rate in blue inputs. Calculate the change in pre-tax profit, tax, net income, operating cash flow, cash, PP&E, total assets, retained earnings and a balance check that equals zero. Then change depreciation to $60 million and note the cash change; restore $40 million.',
   acc:`Net income falls ${-dNi} ($m); cash rises ${dCfo} ($m); the check is zero.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Change in net income',expected:dNi},{cell:'B14',label:'Balance check',expected:0,tolerance:{abs:0.001}}]},scenario:{depreciation:60,expectedCashChange:60*tax}},
 exam:{title:'Statement flow arithmetic',items:[
  ['Depreciation +$10, tax 30%. Change in net income ($)?',-7,'−$10 × 0.7.'],
  ['Change in cash ($)?',3,'$10 × 30% tax saving.'],
  ['Change in PP&E ($)?',-10,'Minus depreciation.'],
  ['Change in total assets ($)?',-7,'$3 − $10.']],
  w:['In 75 words or fewer: why does depreciation affect cash at all if it is non-cash?',[['tax',2,'Explains the tax shield.'],['non-cash',2,'Notes the charge itself is added back.']]]}});
}

// ---------- Day 242 ----------
{ const wd=20, tax=.25; const dNi=-wd*(1-tax); const dCash=-dNi-wd+wd*0; const cash=wd*tax; const prepay=120, months=12, rec=3; const rev=prepay/months*rec; const dr3=prepay-rev;
add(242,'Interview drill: write-downs and deferred revenue',{kind:'F',skills:['prep.accounting_drills'],
 obj:['Trace an inventory write-down through the statements.','Explain how prepayments create deferred revenue and unwind into revenue.','Know which items move cash and which move only profit.'],
 teach:[
  'Two favorite follow-ups: "What happens if inventory is written down by $20 million?" and "A customer pays $120 million upfront for a 12-month contract: what happens?" Both test the difference between cash and accounting profit.',
  `Write-down: the expense reduces pre-tax profit by $${wd} million and tax falls by $${wd*tax} million, so net income falls $${-dNi} million. On the cash flow statement net income is down $${-dNi} million but the write-down is added back as non-cash ($${wd} million): operating cash rises $${R(cash,0)} million, the tax saving. Inventory on the balance sheet falls $${wd} million and retained earnings fall $${-dNi} million; assets (+$${cash} cash, −$${wd} inventory) fall $${-dNi}: balanced.`,
  `Prepayment: the customer pays $${prepay} million on day one. Cash rises $${prepay} million. No revenue is earned yet, so net income does not change; instead a liability, deferred revenue, rises $${prepay} million. Assets and liabilities both rise by $${prepay}.`,
  `As the service is delivered the liability unwinds into revenue: $${prepay} ÷ ${months} = $${prepay/months} million a month. After ${rec} months revenue recognized is $${rev} million and deferred revenue is $${dr3} million. After ${months} months deferred revenue is zero and all $${prepay} million has become revenue; no further cash arrives.`,
  'The lesson: cash and profit move on different dates. Growing companies that bill upfront show operating cash flow ahead of profit; companies that deliver before billing show the reverse. Analysts check deferred revenue and receivables for exactly this reason.',
  `Worked example: a $60 prepayment for 6 months. Cash +$60 on day one; deferred revenue +$60; after 2 months revenue is $20 and deferred revenue is $40.`],
 kc:[
  ['An inventory write-down is:','A non-cash expense',['A cash expense','Revenue','A dividend'],'Added back in cash flow.'],
  ['The cash effect of a write-down comes from:','The tax saving',['Lower sales','Higher debt','Interest'],'Only tax is cash.'],
  ['A customer prepayment creates:','Deferred revenue, a liability',['Revenue immediately','An expense','Equity'],'Not yet earned.'],
  ['Deferred revenue falls as:','The service is delivered',['Cash is paid','Tax is paid','Debt is repaid'],'Revenue is recognized.'],
  ['Companies that bill upfront show cash flow:','Ahead of profit',['Behind profit','Equal','Negative'],'Timing.'],
  ['Analysts watch deferred revenue because it shows:','Future revenue already paid for',['Past tax','Debt','Cost'],'Visibility.']],
 case:{title:'A write-down and a prepayment',scenario:'Part 1: inventory is written down by $20m; tax rate 25%. Part 2: a customer prepays $120m for a 12-month contract. Give changes (negative for a fall) in $ million.',
  items:[['Change in net income from the write-down ($m)',dNi,'−$20 × 0.75.'],['Change in operating cash flow from the write-down ($m)',cash,'Net income plus the add-back.'],['Change in inventory ($m)',-wd,'Written down.'],['Change in retained earnings from the write-down ($m)',dNi,'Equals net income change.'],['Cash received from the prepayment ($m)',prepay,'Paid upfront.'],['Deferred revenue at signing ($m)',prepay,'Liability.'],['Revenue recognized after 3 months ($m)',rev,'$120 ÷ 12 × 3.'],['Deferred revenue after 3 months ($m)',dr3,'$120 less revenue recognized.']],
  w:['In 100 words or fewer: explain why a company can have strong cash flow and weak profit in the same quarter.',[['timing',2,'Explains cash and profit differ in timing.'],['example',2,'Uses prepayment or write-down.'],['analysis',2,'Notes what an analyst checks.']]]},
 x:{brief:'Build a deferred revenue schedule in Excel. Put the prepayment, the contract months and the months elapsed in blue inputs. Calculate monthly revenue, revenue recognized, deferred revenue remaining and a row for each month from 1 to 12. Then change the prepayment to $180 million and note the deferred revenue after 3 months; restore $120 million.',
   acc:`After 3 months deferred revenue is ${dr3} ($m).`,key:{sheet:'Model',cells:[{cell:'B10',label:'Revenue recognized after the elapsed months',expected:rev},{cell:'B11',label:'Deferred revenue remaining',expected:dr3}]},scenario:{prepayment:180,expectedDeferred:180-180/12*3}},
 exam:{title:'Prepayment arithmetic',items:[
  ['$60 prepaid for 6 months. Monthly revenue ($)?',10,'$60 ÷ 6.'],
  ['Revenue after 2 months ($)?',20,'2 × $10.'],
  ['Deferred revenue after 2 months ($)?',40,'$60 − $20.'],
  ['Cash received after day one ($)?',0,'No further cash.']],
  w:['In 75 words or fewer: why is deferred revenue a liability?',[['obligation',2,'Explains the service is owed.'],['not earned',2,'Notes revenue is not yet earned.']]]}});
}

// ---------- Day 243 ----------
{ const px=24, sh=50, debt=400, cash=150, pref=50, mi=30, ebitda=170, ni=80; const mc=px*sh; const ev=f.enterpriseValue({marketCap:mc,debt,cash,minority:mi,preferred:pref}); const evx=ev/ebitda; const ev2=1700; const eq=f.evToEquity({ev:ev2,debt,cash,minority:mi,preferred:pref}); const ps=eq/sh; const prem=ps/px-1; const pe=mc/ni; const nd=debt-cash;
add(243,'Interview drill: enterprise value to equity value, fast',{kind:'F',skills:['prep.ev_bridge'],
 obj:['Move between market cap, enterprise value and price per share without error.','Include preferred shares and minority interest in the bridge.','Match each multiple to the right numerator.'],
 teach:[
  'Interviewers love the bridge because it exposes careless thinking. Enterprise value is the value of the operating business to all capital providers: market cap + debt − cash + preferred shares + minority interest. Equity value is what is left for common shareholders: enterprise value − debt + cash − preferred − minority interest.',
  `A company has a share price of $${px}, ${sh} million shares, debt of $${debt} million, cash of $${cash} million, preferred shares of $${pref} million and minority interest of $${mi} million. Market cap is $${mc} million. Enterprise value is ${mc} + ${debt} − ${cash} + ${pref} + ${mi} = $${ev} million. Net debt is $${nd} million.`,
  `With EBITDA of $${ebitda} million, EV/EBITDA is ${R(evx,2)}×. With net income of $${ni} million, P/E is ${R(pe,1)}×. Match the numerator to the metric: EV goes with metrics before interest (EBITDA, EBIT, revenue); equity value or price goes with metrics after interest (net income, EPS).`,
  `Now go backwards. A bidder values the business at an enterprise value of $${ev2} million (${R(ev2/ebitda,1)}× EBITDA). Equity value is ${ev2} − ${debt} + ${cash} − ${pref} − ${mi} = $${eq} million, or $${R(ps,2)} a share, a premium of ${R(prem*100,1)}% to $${px}.`,
  'The common errors: forgetting preferred or minority interest, subtracting cash twice, using diluted shares in one place and basic in another, and dividing EV by net income. Say the formula aloud before using it and the errors disappear.',
  `Worked example: market cap $500, debt $200, cash $50. Enterprise value $650; with EBITDA $65 the multiple is 10.0×. At an EV of $780 equity value is $630.`],
 kc:[
  ['Enterprise value equals:','Market cap + debt − cash + preferred + minority',['Market cap only','Market cap − debt','Debt + cash'],'All capital providers.'],
  ['Preferred shares are:','Added to get EV',['Subtracted','Ignored','Cash'],'Claim ahead of common.'],
  ['EV/EBITDA uses:','Enterprise value',['Equity value','Price per share','Book value'],'Both before interest.'],
  ['P/E uses:','Equity value or price',['EV','Debt','Cash'],'Both after interest.'],
  ['Net debt equals:','Debt − cash',['Debt + cash','Cash − debt','Debt × cash'],'Net of liquid assets.'],
  ['A bid premium is measured against:','The undisturbed share price',['Book value','Debt','EBITDA'],'Price before the offer.']],
 case:{title:'From market cap to enterprise value and back',scenario:'Share price $24; 50m shares; debt $400m; cash $150m; preferred $50m; minority interest $30m; EBITDA $170m; net income $80m. A bidder values the business at an enterprise value of $1,700m. Round to 2 decimals ($ million unless stated).',
  items:[['Market capitalization ($m)',mc,'$24 × 50.'],['Net debt ($m)',nd,'$400 − $150.'],['Enterprise value ($m)',ev,'$1,200 + $400 − $150 + $50 + $30.'],['EV/EBITDA (x)',R(evx),'$1,530 ÷ $170.'],['P/E (x)',R(pe),'$1,200 ÷ $80.'],['Equity value at an EV of $1,700m ($m)',eq,'$1,700 − $400 + $150 − $50 − $30.'],['Value per share at that EV ($)',R(ps),'$1,370 ÷ 50.'],['Premium to the share price (%)',P(prem),'$27.40 ÷ $24 − 1.']],
  w:['In 100 words or fewer: explain to a colleague why EV/EBITDA and P/E must use different numerators.',[['consistency',2,'Explains matching claims with the metric.'],['interest',2,'Notes EBITDA is before interest, net income after.'],['example',2,'Gives an example or the error to avoid.']]]},
 x:{brief:'Build an EV bridge in Excel. Put the share price, shares, debt, cash, preferred, minority interest, EBITDA, net income and a target enterprise value in blue inputs. Calculate market cap, net debt, EV, EV/EBITDA, P/E, equity value at the target EV, value per share and the premium. Then change the target EV to $1,800 million and note the premium; restore $1,700 million.',
   acc:`EV is ${ev} ($m); value per share at the target EV is ${R(ps)} ($).`,key:{sheet:'Model',cells:[{cell:'B12',label:'Enterprise value',expected:ev},{cell:'B18',label:'Value per share at the target EV',expected:ps,tolerance:{abs:0.01}}]},scenario:{targetEv:1800,expectedPremium:(1800-400+150-50-30)/50/24-1}},
 exam:{title:'Bridge arithmetic',items:[
  ['Market cap $500, debt $200, cash $50. EV ($)?',650,'$500 + $200 − $50.'],
  ['EBITDA $65. EV/EBITDA (x)?',10,'$650 ÷ $65.'],
  ['At an EV of $780, equity value ($)?',630,'$780 − $200 + $50.'],
  ['Net debt ($)?',150,'$200 − $50.']],
  w:['In 75 words or fewer: why are preferred shares part of enterprise value?',[['claim',2,'Explains preferred is a senior claim.'],['capital',2,'Notes it is capital provided to the business.']]]}});
}

// ---------- Day 244 ----------
{ const fc=[100,105,110.25,115.76,121.55]; const d=f.dcf({fcfs:fc,r:.10,g:.02}); const dEx=f.dcf({fcfs:fc,r:.10,g:.02,exitMultiple:9,terminalMetric:160}); const d9=f.dcf({fcfs:fc,r:.09,g:.02}); const impl=f.impliedMultiple(d.tv,160);
add(244,'Interview drill: a quick DCF',{kind:'F',skills:['prep.dcf_drill'],
 obj:['Discount five years of cash flow and a terminal value at speed.','Compute the terminal value by perpetuity growth and by exit multiple.','State the share of value in the terminal value and its sensitivity.'],
 teach:[
  'A DCF discounts expected free cash flows and a terminal value to the present. In an interview you may be asked to do a short one with a calculator or on paper. Keep the steps in order: list the cash flows, discount each, compute terminal value, discount it, add.',
  `Take free cash flows of $100, $105, $110.25, $115.76 and $121.55 million, a discount rate of 10% and terminal growth of 2%. Present values are ${d.pvFcf.map(x=>R(x,1)).join(', ')}, summing to $${R(d.sumPvFcf,1)} million.`,
  `Terminal value by perpetuity growth: $121.55 × 1.02 ÷ (10% − 2%) = $${R(d.tv,1)} million at year 5, which discounts to $${R(d.pvTv,1)} million. Enterprise value is $${R(d.ev,1)} million. The terminal value is ${R(d.tvShare*100,1)}% of the total, which is typical.`,
  `Cross-check with an exit multiple. With year 5 EBITDA of $160 million and a 9× multiple, terminal value is $${R(dEx.tv,0)} million and enterprise value $${R(dEx.ev,1)} million. The perpetuity-growth terminal value of $${R(d.tv,0)} million implies an exit multiple of ${R(impl,2)}× EBITDA; if that looks too high or too low, challenge the growth or discount rate.`,
  `Sensitivity: at a discount rate of 9% the enterprise value rises to $${R(d9.ev,1)} million, ${R((d9.ev/d.ev-1)*100,1)}% higher. One point of discount rate moves value by far more than most operating assumptions, which is why the discount rate and terminal assumptions get the most scrutiny.`,
  `Worked example: cash flows $50 and $60, r = 10%, no terminal value. PV = 50 ÷ 1.1 + 60 ÷ 1.21 = 45.45 + 49.59 = $95.04.`],
 kc:[
  ['A DCF discounts:','Free cash flows and terminal value',['Revenue','Debt','Fees'],'Present value of cash.'],
  ['Terminal value by perpetuity growth uses:','FCF × (1 + g) ÷ (r − g)',['FCF ÷ r','FCF × g','FCF − g'],'Gordon growth.'],
  ['The terminal value is usually:','Over half of the total value',['Zero','Under 5%','Negative'],'Long-lived cash flows.'],
  ['A cross-check on terminal value is:','The implied exit multiple',['Tax rate','Debt level','Share count'],'Sense check.'],
  ['Lower discount rate gives:','Higher value',['Lower value','Same value','Zero value'],'Less discounting.'],
  ['The assumptions that get most scrutiny are:','Discount rate and terminal growth',['Fonts','Fees','Names'],'Drive the answer.']],
 case:{title:'A five-year DCF',scenario:'Free cash flows $100m, $105m, $110.25m, $115.76m and $121.55m; discount rate 10%; terminal growth 2%; alternative exit at 9× year 5 EBITDA of $160m. Round to 2 decimals ($ million unless stated).',
  items:[['Present value of year 1 cash flow ($m)',R(d.pvFcf[0]),'$100 ÷ 1.10.'],['Sum of the present values of the five cash flows ($m)',R(d.sumPvFcf),'Discounted cash flows.'],['Terminal value at year 5, perpetuity growth ($m)',R(d.tv),'$121.55 × 1.02 ÷ 8%.'],['Present value of the terminal value ($m)',R(d.pvTv),'Terminal value ÷ 1.10⁵.'],['Enterprise value ($m)',R(d.ev),'Sum plus terminal value.'],['Terminal value as a share of enterprise value (%)',P(d.tvShare),'PV of TV ÷ EV.'],['Enterprise value using the 9× exit multiple ($m)',R(dEx.ev),'Exit multiple terminal value.'],['Exit multiple implied by the perpetuity growth terminal value (x)',R(impl),'Terminal value ÷ $160.']],
  w:['In 100 words or fewer: tell an interviewer which terminal value method you trust more and why.',[['comparison',2,'Compares the two methods.'],['cross-check',2,'Uses the implied multiple as a check.'],['judgment',2,'Takes a position with a reason.']]]},
 x:{brief:'Build a five-year DCF in Excel. Put the five cash flows, the discount rate, terminal growth, the exit multiple and year 5 EBITDA in blue inputs. Calculate present values, terminal value both ways, enterprise value both ways, the terminal share and the implied exit multiple. Then change the discount rate to 9% and note the enterprise value; restore 10%.',
   acc:`Enterprise value is ${R(d.ev)} ($m); terminal share ${P(d.tvShare)}%.`,key:{sheet:'Model',cells:[{cell:'B16',label:'Enterprise value, perpetuity growth',expected:d.ev,tolerance:{abs:0.1}},{cell:'B18',label:'Implied exit multiple',expected:impl,tolerance:{abs:0.01}}]},scenario:{discountRate:.09,expectedEv:d9.ev}},
 exam:{title:'DCF arithmetic',items:[
  ['Cash flow $50 in year 1 at 10%. PV ($)?',45.45,'$50 ÷ 1.10.'],
  ['Cash flow $60 in year 2. PV ($)?',49.59,'$60 ÷ 1.21.'],
  ['Total PV ($)?',95.04,'$45.45 + $49.59.'],
  ['Terminal value of $100 growing 2% at r = 10% ($)?',1275,'$100 × 1.02 ÷ 8%.']],
  w:['In 75 words or fewer: why is a DCF so sensitive to the discount rate?',[['compounding',2,'Explains discounting compounds over time.'],['terminal',2,'Notes the terminal value dominates.']]]}});
}

// ---------- Day 245 ----------
{ const rf=.04, beta=1.2, erp=.055, kd=.06, tax=.25, E=700, D=300; const ke=f.capm(rf,beta,erp); const kdAt=f.afterTax(kd,tax); const w=f.wacc({E,D,ke,kd,tax}); const bu=f.unlever(beta,D,E,tax); const br=f.relever(bu,D,D,tax); const ke2=f.capm(rf,br,erp); const w2=f.wacc({E:1,D:1,ke:ke2,kd,tax});
add(245,'Interview drill: cost of capital',{kind:'F',skills:['prep.wacc_drill'],
 obj:['Compute cost of equity with CAPM and after-tax cost of debt.','Weight them into WACC.','Unlever and relever beta when the capital structure changes.'],
 teach:[
  'WACC questions test whether you know each piece and can combine them. Cost of equity from CAPM: risk-free rate + beta × equity risk premium. After-tax cost of debt: pre-tax rate × (1 − tax rate). WACC: the weighted average using market values of equity and debt.',
  `With a risk-free rate of ${R(rf*100,1)}%, a beta of ${beta} and an equity risk premium of ${R(erp*100,1)}%, the cost of equity is ${R(ke*100,1)}%. Debt costs ${R(kd*100,1)}% before tax, ${R(kdAt*100,2)}% after tax at 25%. Equity is $${E} million and debt $${D} million: weights ${R(E/(E+D)*100,0)}% and ${R(D/(E+D)*100,0)}%.`,
  `WACC = 0.70 × ${R(ke*100,1)}% + 0.30 × ${R(kdAt*100,2)}% = ${R(w*100,2)}%. Check: it lies between the two costs, closer to equity because equity has the larger weight.`,
  `What if the company raises debt to a D/E of 1.0? Beta rises, because equity becomes riskier. Unlever the current beta: ${beta} ÷ (1 + 0.75 × ${R(D/E,3)}) = ${R(bu,3)}. Relever at D/E of 1.0: ${R(bu,3)} × (1 + 0.75 × 1.0) = ${R(br,3)}. The new cost of equity is ${R(ke2*100,2)}%.`,
  `The point of the exercise: the cost of equity rises with leverage, but the cheaper, tax-deductible debt gets more weight. At a 50/50 structure WACC is ${R(w2*100,2)}%, against ${R(w*100,2)}% before: a fall of ${R((w-w2)*100,2)} points while the cost of equity moved ${R((ke2-ke)*100,2)} points. Use market values for weights, never book values, and say so when you answer.`,
  `Worked example: rf 3%, beta 1.0, ERP 5% gives ke = 8%. Debt 5% pre-tax at 20% tax gives 4%. Weights 60/40: WACC = 0.6 × 8% + 0.4 × 4% = 6.4%.`],
 kc:[
  ['CAPM gives:','The cost of equity',['The cost of debt','WACC','Beta'],'rf + beta × ERP.'],
  ['After-tax cost of debt equals:','Pre-tax rate × (1 − tax)',['Pre-tax rate × tax','Pre-tax + tax','Pre-tax ÷ tax'],'Interest is deductible.'],
  ['WACC weights should use:','Market values',['Book values','Revenues','Tax'],'Current claims.'],
  ['Higher leverage raises:','Beta and cost of equity',['Only EBITDA','Only tax','Nothing'],'Riskier equity.'],
  ['Unlevering beta removes:','The effect of debt',['Business risk','Tax law','Inflation'],'Isolates business risk.'],
  ['WACC lies between:','The costs of equity and after-tax debt',['0 and 1','Debt and tax','Beta and rf'],'A weighted average.']],
 case:{title:'Cost of capital drill',scenario:'Risk-free rate 4.0%; beta 1.2; equity risk premium 5.5%; debt 6.0% pre-tax; tax 25%; equity $700m, debt $300m. Then relever at debt to equity of 1.0. Round to 2 decimals.',
  items:[['Cost of equity (%)',P(ke),'4.0% + 1.2 × 5.5%.'],['After-tax cost of debt (%)',P(kdAt),'6.0% × 0.75.'],['Weight of equity (%)',70,'$700 ÷ $1,000.'],['WACC (%)',P(w),'0.7 × 10.6% + 0.3 × 4.5%.'],['Unlevered beta',R(bu,3),'1.2 ÷ (1 + 0.75 × 0.4286).'],['Relevered beta at D/E of 1.0',R(br,3),'Unlevered beta × 1.75.'],['Cost of equity at D/E of 1.0 (%)',P(ke2),'4.0% + relevered beta × 5.5%.'],['Increase in cost of equity (percentage points)',R(P(ke2)-P(ke)),'New cost less old cost.']],
  w:['In 100 words or fewer: explain why WACC rises less than the cost of equity when a company adds debt.',[['mechanism',2,'Explains debt is cheaper and tax-deductible.'],['weights',2,'Notes the weight shifts to cheaper debt.'],['limit',2,'Notes risk eventually raises both costs.']]]},
 x:{brief:'Build a WACC calculator in Excel. Put the risk-free rate, beta, equity risk premium, pre-tax cost of debt, tax rate, and equity and debt values in blue inputs. Calculate cost of equity, after-tax cost of debt, weights, WACC, unlevered beta, and the relevered beta and cost of equity at a target debt-to-equity ratio input. Then change beta to 1.5 and note WACC; restore 1.2.',
   acc:`WACC is ${P(w)}%; relevered cost of equity ${P(ke2)}%.`,key:{sheet:'Model',cells:[{cell:'B12',label:'WACC (decimal)',expected:w,tolerance:{abs:0.0002}},{cell:'B16',label:'Relevered cost of equity (decimal)',expected:ke2,tolerance:{abs:0.0005}}]},scenario:{beta:1.5,expectedWacc:f.wacc({E,D,ke:f.capm(rf,1.5,erp),kd,tax})}},
 exam:{title:'Cost of capital arithmetic',items:[
  ['rf 3%, beta 1.0, ERP 5%. Cost of equity (%)?',8,'3% + 1.0 × 5%.'],
  ['Debt 5% at 20% tax. After-tax cost (%)?',4,'5% × 0.8.'],
  ['Weights 60/40. WACC (%)?',6.4,'0.6 × 8% + 0.4 × 4%.'],
  ['Equity weight if equity is $600 and debt $400 (%)?',60,'$600 ÷ $1,000.']],
  w:['In 75 words or fewer: why use market values for WACC weights?',[['current',2,'Explains market values reflect current claims.'],['book',2,'Notes book values are historical.']]]}});
}

// ---------- Day 246 ----------
{ const ev=[8.0,9.0,9.5,10.0,10.5,14.0], pe=[14,15,16,17,18,30]; const mEv=f.median(ev), aEv=f.mean(ev), mPe=f.median(pe), aPe=f.mean(pe); const tE=80, nd=120, sh=20, tNi=40; const iEv=mEv*tE, iEq=iEv-nd, ps=iEq/sh; const iEvMean=aEv*tE; const diff=iEvMean-iEv; const peVal=mPe*tNi; const peDiff=peVal-iEq;
add(246,'Interview drill: comparable companies',{kind:'F',skills:['prep.comps_drill'],
 obj:['Compute median and mean multiples and explain which is better.','Derive a value per share from a comps multiple.','Cross-check an EV/EBITDA value with a P/E value.'],
 teach:[
  'Comparable company analysis values a target by applying the multiples of similar public companies. The interview questions are: which multiple, which statistic, and how do you get from the multiple to a share price?',
  `Six peers trade at EV/EBITDA of ${ev.join('×, ')}×. The median is ${R(mEv,2)}× and the mean ${R(aEv,2)}×. The 14× outlier drags the mean up by ${R(aEv-mEv,2)} turns; the median ignores it. Use the median unless there is a reason to include the outlier.`,
  `The target has EBITDA of $${tE} million, net debt of $${nd} million and ${sh} million shares. At the median, enterprise value is $${R(iEv,0)} million, equity value $${R(iEq,0)} million and value per share $${R(ps,2)}. At the mean the enterprise value would be $${R(iEvMean,1)} million, $${R(diff,1)} million higher, an overstatement caused by one outlier.`,
  `Cross-check with P/E. Peer P/E ratios are ${pe.join('×, ')}×: median ${R(mPe,1)}×, mean ${R(aPe,1)}×. The target\'s net income of $${tNi} million at ${R(mPe,1)}× gives equity value of $${R(peVal,0)} million, ${peDiff===0?'the same as the':'compared with'} $${R(iEq,0)} million from EV/EBITDA. Agreement between methods supports the range.`,
  'Choose multiples that fit the industry: EV/EBITDA for capital-intensive and levered businesses, P/E for banks and stable earners, EV/revenue for fast-growing loss-making companies. Say which multiple you would use and why, then state the range, not a single point.',
  `Worked example: peers at 6×, 7× and 20×. Median 7×; mean 11×. Target EBITDA $10 gives $70 at the median and $110 at the mean.`],
 kc:[
  ['The median is preferred when:','There are outliers',['There are none','The mean is smaller','Data is perfect'],'Robust to extremes.'],
  ['Value per share from comps equals:','(Implied EV − net debt) ÷ shares',['EV ÷ shares','EV × shares','Net debt ÷ shares'],'Bridge to equity.'],
  ['EV/EBITDA is useful for:','Levered or capital-intensive businesses',['Banks','Pre-revenue shells only','Nothing'],'Independent of capital structure.'],
  ['A P/E cross-check tests:','Consistency across methods',['Tax law','Fees','Shares only'],'Triangulation.'],
  ['A valuation conclusion should be:','A range',['A single number','Zero','Unstated'],'Uncertainty.'],
  ['An outlier peer should be:','Examined and usually excluded or noted',['Always kept','Ignored silently','Doubled'],'Judgment.']],
 case:{title:'A comps valuation',scenario:'Peer EV/EBITDA multiples: 8.0×, 9.0×, 9.5×, 10.0×, 10.5×, 14.0×. Peer P/E multiples: 14×, 15×, 16×, 17×, 18×, 30×. Target: EBITDA $80m, net debt $120m, 20m shares, net income $40m. Round to 2 decimals ($ million unless stated).',
  items:[['Median EV/EBITDA (x)',R(mEv),'Average of 9.5 and 10.0.'],['Mean EV/EBITDA (x)',R(aEv),'Sum ÷ 6.'],['Implied enterprise value at the median ($m)',R(iEv),'9.75 × $80.'],['Implied equity value at the median ($m)',R(iEq),'$780 − $120.'],['Value per share ($)',R(ps),'$660 ÷ 20.'],['Overstatement from using the mean ($m)',R(diff),'(Mean − median) × $80.'],['Median P/E (x)',R(mPe),'Average of 16 and 17.'],['Equity value from the median P/E ($m)',R(peVal),'16.5 × $40.']],
  w:['In 100 words or fewer: explain to a client why the valuation is a range and which multiple you would lead with.',[['range',2,'States the range from the methods.'],['multiple choice',2,'Justifies EV/EBITDA or P/E.'],['outlier',2,'Mentions the outlier treatment.']]]},
 x:{brief:'Build a comps sheet in Excel. Put the peer EV/EBITDA and P/E multiples, the target EBITDA, net debt, shares and net income in blue inputs. Calculate the median and mean of each multiple with MEDIAN and AVERAGE, the implied enterprise value, equity value and value per share from the median EV/EBITDA, the P/E equity value and the gap between them. Then change the 14× outlier to 11× and note the mean; restore 14×.',
   acc:`Median EV/EBITDA is ${R(mEv)}x; value per share ${R(ps)}.`,key:{sheet:'Model',cells:[{cell:'B14',label:'Median EV/EBITDA',expected:mEv},{cell:'B20',label:'Value per share',expected:ps,tolerance:{abs:0.01}}]},scenario:{outlier:11,expectedMean:f.mean([8,9,9.5,10,10.5,11])}},
 exam:{title:'Comps arithmetic',items:[
  ['Multiples 6×, 7×, 20×. Median (x)?',7,'Middle value.'],
  ['Mean (x)?',11,'(6 + 7 + 20) ÷ 3.'],
  ['Target EBITDA $10. EV at the median ($)?',70,'7 × $10.'],
  ['EV at the mean ($)?',110,'11 × $10.']],
  w:['In 75 words or fewer: why can the mean mislead in comparable company analysis?',[['outlier',2,'Explains outliers skew the mean.'],['median',2,'Notes the median is robust.']]]}});
}

// ---------- Day 247 ----------
{ const eps=3.00, sh=100, px=45, tNi=60, price=900, pStock=.5, kd=.06, tax=.25; const aNi=eps*sh; const newSh=price*pStock/px; const newDebt=price*(1-pStock); const intAt=newDebt*kd*(1-tax); const cNi=aNi+tNi-intAt; const cSh=sh+newSh; const pf=cNi/cSh; const acc=pf/eps-1; const tPe=price/tNi; const aPe=px/eps; const allStockEps=(aNi+tNi)/(sh+price/px); const eyT=tNi/price, kdAt=kd*(1-tax);
add(247,'Interview drill: accretion and dilution',{kind:'F',skills:['prep.accretion_drill'],
 obj:['Compute pro forma EPS for a cash-and-stock acquisition.','Use the P/E rule of thumb to judge accretion before calculating.','Explain why debt-funded deals are often accretive.'],
 teach:[
  'Accretion and dilution asks whether the acquirer\'s earnings per share rise or fall after the deal. The full calculation has five steps: new shares issued, new debt raised, after-tax interest cost, combined net income and combined shares. A faster check uses P/E ratios and earnings yields.',
  `Acquirer: EPS $${eps}, ${sh} million shares at $${px} (P/E ${R(aPe,1)}×), net income $${aNi} million. Target: net income $${tNi} million; the acquirer pays $${price} million (P/E paid ${R(tPe,1)}×), half in stock and half in debt at ${R(kd*100,1)}% pre-tax (${R(kdAt*100,2)}% after tax).`,
  `Stock: $${price*pStock} million ÷ $${px} = ${newSh} million new shares. Debt: $${newDebt} million; after-tax interest is ${newDebt} × ${R(kd*100,1)}% × 0.75 = $${R(intAt,2)} million. Combined net income is ${aNi} + ${tNi} − ${R(intAt,2)} = $${R(cNi,2)} million on ${cSh} million shares: pro forma EPS $${R(pf,3)}, accretion of ${R(acc*100,2)}%.`,
  `The shortcut: stock is neutral when the acquirer\'s P/E equals the P/E paid (here ${R(aPe,1)}× and ${R(tPe,1)}×, so an all-stock deal gives EPS of $${R(allStockEps,2)}, no change). Debt is accretive when the target\'s earnings yield (${R(eyT*100,2)}%) exceeds the after-tax cost of debt (${R(kdAt*100,2)}%). Half the deal is neutral, half is accretive, so the total is accretive.`,
  'State the limits when you answer: accretion says nothing about value. A deal can be accretive and destroy value (overpaying with cheap debt), or dilutive and create value. Add synergies, fees and purchase accounting effects (amortization of intangibles) if the question allows.',
  `Worked example: acquirer EPS $2 on 50 shares; target NI $20 bought for $200 with all debt at 5% pre-tax, 20% tax. Interest after tax $8; combined NI = 100 + 20 − 8 = $112 on 50 shares: EPS $2.24, accretion 12%.`],
 kc:[
  ['Accretion means:','Pro forma EPS exceeds standalone EPS',['EPS falls','EBITDA rises','Debt falls'],'EPS up.'],
  ['An all-stock deal is neutral when:','Acquirer P/E equals the P/E paid',['Tax is zero','Debt is zero','Fees are zero'],'Equal earnings yields.'],
  ['Debt-funded deals are accretive when:','Target earnings yield exceeds after-tax debt cost',['Debt is cheap always','Tax is zero','Shares fall'],'Yield test.'],
  ['After-tax interest equals:','Interest × (1 − tax)',['Interest × tax','Interest + tax','Interest ÷ tax'],'Deductible.'],
  ['Accretion tells you about:','EPS, not value',['Value','Strategy','Tax law'],'Different questions.'],
  ['New shares issued equal:','Stock consideration ÷ acquirer price',['Debt ÷ price','Price ÷ EPS','EPS × shares'],'Number of shares.']],
 case:{title:'An accretion and dilution drill',scenario:'Acquirer: EPS $3.00, 100m shares, price $45. Target: net income $60m, bought for $900m, 50% stock and 50% debt at 6% pre-tax; tax 25%; no synergies or fees. Round to 3 decimals for EPS and 2 decimals otherwise ($ million unless stated).',
  items:[['Acquirer net income ($m)',aNi,'$3.00 × 100.'],['P/E paid for the target (x)',R(tPe),'$900 ÷ $60.'],['New shares issued (millions)',newSh,'$450 ÷ $45.'],['New debt ($m)',newDebt,'50% × $900.'],['After-tax interest ($m)',R(intAt),'$450 × 6% × 0.75.'],['Combined net income ($m)',R(cNi),'$300 + $60 − $20.25.'],['Pro forma EPS ($)',R(pf,3),'$339.75 ÷ 110.'],['Accretion (%)',P(acc),'Pro forma ÷ standalone − 1.']],
  w:['In 100 words or fewer: explain the result to a client using the P/E and earnings yield shortcut.',[['shortcut',2,'Uses P/E or earnings yield.'],['result',2,'States accretive and by how much.'],['caveat',2,'Notes accretion is not value.']]]},
 x:{brief:'Build an accretion model in Excel. Put the acquirer EPS, shares, price, target net income, price paid, stock percentage, debt rate and tax in blue inputs. Calculate new shares, new debt, after-tax interest, combined net income and shares, pro forma EPS and accretion, then the all-stock case. Then change the stock percentage to 100% and note the accretion; restore 50%.',
   acc:`Pro forma EPS is ${R(pf,3)}; accretion ${P(acc)}%.`,key:{sheet:'Model',cells:[{cell:'B14',label:'Pro forma EPS',expected:pf,tolerance:{abs:0.002}},{cell:'B15',label:'Accretion (decimal)',expected:acc,tolerance:{abs:0.0005}}]},scenario:{pctStock:1,expectedAccretion:allStockEps/eps-1}},
 exam:{title:'Accretion arithmetic',items:[
  ['Acquirer EPS $2, 50 shares. Net income ($)?',100,'$2 × 50.'],
  ['Debt $200 at 5%, 20% tax. After-tax interest ($)?',8,'$200 × 5% × 0.8.'],
  ['Combined net income ($)?',112,'$100 + $20 − $8.'],
  ['Pro forma EPS ($)?',2.24,'$112 ÷ 50.']],
  w:['In 75 words or fewer: why can a dilutive deal still create value?',[['synergies',2,'Explains long-term value like synergies.'],['EPS limits',2,'Notes EPS is a short-term measure.']]]}});
}

// ---------- Day 248 ----------
{ const e0=100, mult=8, lev=5, fcf=60, yrs=5, g=.07; const ev=e0*mult, debt=e0*lev, eq=ev-debt; const eX=140, exitEv=eX*mult; const debtX=debt-fcf*yrs; const eqX=exitEv-debtX; const moic=eqX/eq; const irr=Math.pow(moic,1/yrs)-1;
add(248,'Interview drill: the paper LBO',{kind:'F',skills:['prep.paper_lbo'],
 obj:['Solve a simplified LBO by hand in five steps.','Compute MOIC and IRR using round numbers and the rule of thumb.','Say the answer and its main driver clearly.'],
 teach:[
  'The paper LBO is the most famous finance interview test. You get a few numbers, no spreadsheet and ten minutes. The task is to find the sponsor\'s return. Use round numbers, ignore fees and work through five steps: entry price, financing, cash generation, exit, returns.',
  `Entry: EBITDA $${e0} million at ${mult}× is an enterprise value of $${ev} million. Financing: ${lev}× debt is $${debt} million, so equity is $${eq} million. Cash generation: the business produces $${fcf} million a year after interest and tax and uses it all to repay debt. After ${yrs} years debt is $${debt} − $${fcf*yrs} = $${debtX} million.`,
  `Exit: EBITDA has grown to $${eX} million, and the exit multiple equals the entry multiple, ${mult}×, so exit enterprise value is $${exitEv} million. Exit equity is $${exitEv} − $${debtX} = $${eqX} million. MOIC is $${eqX} ÷ $${eq} = ${R(moic,2)}×.`,
  `IRR: use the rules of thumb: 2.0× in five years is about 15%, 2.5× is about 20%, 3.0× is about 25%. At ${R(moic,2)}× the IRR is a little above 25%; exactly, it is ${R(moic,3)}^(1/5) − 1 = ${R(irr*100,1)}%.`,
  'Close the answer with the story: "The return comes from three things: EBITDA growth adds $320 million of value at the exit multiple, debt repayment adds $300 million, and the multiple is unchanged." Then say the biggest risk and what you would test: the exit multiple and cash generation.',
  `Worked example: EBITDA $50, 6×, debt 4× ($200), equity $100, cash flow $25 a year for 4 years, exit EBITDA $60 at 6×. Exit EV $360, debt $100, equity $260: MOIC 2.6×; IRR 27.0%.`],
 kc:[
  ['A paper LBO ignores:','Fees and small details',['Debt','Equity','Exit'],'Round numbers.'],
  ['Equity at entry equals:','Enterprise value − debt',['Debt − EV','EBITDA','EV + debt'],'The check.'],
  ['Debt repayment equals:','Cash flow after interest × years',['EBITDA × years','Equity × years','Fees'],'Cash sweep.'],
  ['A MOIC of 2.5× over five years is about:','20% IRR',['5%','50%','2%'],'1.2^5 ≈ 2.5.'],
  ['The answer should end with:','The drivers and the main risk',['An apology','A joke','Nothing'],'Insight.'],
  ['Value creation sources are:','EBITDA growth, debt repayment and multiple change',['Tax and fees','Names and dates','Rent and rates'],'The bridge.']],
 case:{title:'A paper LBO',scenario:'EBITDA $100m bought at 8×; debt 5×; free cash flow after interest and tax $60m a year, all used to repay debt; after five years EBITDA is $140m and the exit multiple is 8×. Ignore fees. Round to 2 decimals ($ million unless stated).',
  items:[['Enterprise value at entry ($m)',ev,'8 × $100.'],['Debt at entry ($m)',debt,'5 × $100.'],['Equity at entry ($m)',eq,'$800 − $500.'],['Debt at exit ($m)',debtX,'$500 − 5 × $60.'],['Enterprise value at exit ($m)',exitEv,'8 × $140.'],['Equity at exit ($m)',eqX,'$1,120 − $200.'],['MOIC (x)',R(moic),'$920 ÷ $300.'],['IRR (%)',P(irr),'MOIC^(1/5) − 1.']],
  w:['In 100 words or fewer: give the spoken answer: the return, where it comes from, and the main risk.',[['return',2,'States MOIC and IRR.'],['drivers',2,'Names growth and debt repayment.'],['risk',2,'Names exit multiple or cash generation.']]]},
 x:{brief:'Build a paper LBO in Excel on one screen. Put EBITDA, entry multiple, leverage, annual debt paydown, years, exit EBITDA and exit multiple in blue inputs. Calculate entry EV, debt, equity, exit debt, exit EV, exit equity, MOIC and IRR. Then change the exit multiple to 7× and note the IRR; restore 8×.',
   acc:`MOIC is ${R(moic)}x; IRR ${P(irr)}%.`,key:{sheet:'Model',cells:[{cell:'B12',label:'MOIC',expected:moic,tolerance:{abs:0.01}},{cell:'B13',label:'IRR (decimal)',expected:irr,tolerance:{abs:0.0005}}]},scenario:{exitMultiple:7,expectedIrr:Math.pow((eX*7-debtX)/eq,1/yrs)-1}},
 exam:{title:'Paper LBO arithmetic',items:[
  ['EBITDA $50 at 6×, debt 4×. Equity ($)?',100,'$300 − $200.'],
  ['Debt after 4 years of $25 repayment ($)?',100,'$200 − $100.'],
  ['Exit EV at 6× on $60 ($)?',360,'6 × $60.'],
  ['MOIC (x)?',2.6,'$260 ÷ $100.']],
  w:['In 75 words or fewer: why do interviewers use the paper LBO?',[['skills',2,'Tests structure and arithmetic.'],['communication',2,'Tests clear explanation under pressure.']]]}});
}

// ---------- Day 249 ----------
{ const e0=100, mult=8, fcf=60, yrs=5; const base=(o={})=>{ const lev=o.lev??5, em=o.exitMult??8, eX=o.eX??140, y=o.years??5; const ev=e0*mult, debt=e0*lev, eq=ev-debt; const debtX=Math.max(0,debt-fcf*y); const eqX=eX*em-debtX; return {eq,debtX,eqX,moic:eqX/eq,irr:Math.pow(eqX/eq,1/y)-1}; };
const b=base(), a=base({exitMult:7}), l=base({lev:4}), ng=base({eX:100}), s3=base({years:3,eX:100*Math.pow(1.07,3)});
add(249,'Interview drill: paper LBO variations',{kind:'F',skills:['prep.paper_lbo_variations'],
 obj:['Adjust a paper LBO for changes in exit multiple, leverage, growth and hold period.','Predict the direction and rough size of each change before calculating.','Explain which assumption matters most.'],
 teach:[
  'After the base paper LBO the interviewer asks "what if". Each variation changes one input. The skill is to say the direction first, then the number. Keep the base case on the page: entry EV $800 million, debt $500 million, equity $300 million, cash flow $60 million a year, exit EBITDA $140 million at 8×. Base MOIC is ' + R(b.moic,2) + '× and IRR ' + R(b.irr*100,1) + '%.',
  `What if the exit multiple is 7×? Direction: lower. Exit EV $${140*7} million; exit equity $${R(a.eqX,0)} million; MOIC ${R(a.moic,2)}×; IRR ${R(a.irr*100,1)}%. One turn of multiple costs $140 million of equity, a ${R((b.moic-a.moic),2)}× fall in MOIC.`,
  `What if debt is 4× instead of 5× (same cash flow)? Equity at entry rises to $${l.eq} million; debt at exit falls to $${l.debtX} million; exit equity $${R(l.eqX,0)} million; MOIC ${R(l.moic,2)}×; IRR ${R(l.irr*100,1)}%. Less leverage lowers the return, as expected.`,
  `What if there is no EBITDA growth (exit EBITDA $100 million)? Exit EV $${100*8} million; equity $${R(ng.eqX,0)} million; MOIC ${R(ng.moic,2)}×; IRR ${R(ng.irr*100,1)}%. Debt repayment alone still earns a respectable return.`,
  `What if the exit is after 3 years, with EBITDA growing 7% a year? Exit EBITDA $${R(100*Math.pow(1.07,3),1)} million; debt after 3 years $${s3.debtX} million; exit equity $${R(s3.eqX,0)} million; MOIC ${R(s3.moic,2)}×; IRR ${R(s3.irr*100,1)}%. A shorter hold gives a lower MOIC but a higher IRR.`,
  `Worked example: with the exit at 9× instead of 8× on $140 EBITDA, exit EV is $1,260 and equity $1,060: MOIC 3.53×, a 0.47× rise.`],
 kc:[
  ['A lower exit multiple:','Lowers MOIC and IRR',['Raises them','Has no effect','Raises debt'],'Smaller proceeds.'],
  ['One turn of exit multiple changes exit equity by:','Exit EBITDA',['Debt','Equity','Fees'],'Multiple × EBITDA.'],
  ['Less leverage with the same cash flow:','Lowers IRR but also lowers risk',['Raises IRR','Has no effect','Raises tax'],'Bigger check.'],
  ['With no EBITDA growth the return still comes from:','Debt repayment',['Tax','Fees','Multiples'],'Cash sweep.'],
  ['A shorter hold typically gives:','Lower MOIC and higher IRR',['Higher MOIC and lower IRR','Both higher','Both lower'],'Time effect.'],
  ['In "what if" questions you should first state:','The direction of the change',['The answer to another question','An apology','Nothing'],'Shows understanding.']],
 case:{title:'Paper LBO: what if?',scenario:'Base: EBITDA $100m at 8×; debt 5×; cash flow $60m a year repays debt; five-year exit at 8× on EBITDA of $140m. Variations: exit at 7×; debt at 4× with the same cash flow; no EBITDA growth; exit after three years with EBITDA growing 7% a year. Round to 2 decimals ($ million unless stated).',
  items:[['Base MOIC (x)',R(b.moic),'$920 ÷ $300.'],['MOIC with a 7× exit (x)',R(a.moic),'(7 × $140 − $200) ÷ $300.'],['IRR with a 7× exit (%)',P(a.irr),'MOIC^(1/5) − 1.'],['MOIC with 4× debt (x)',R(l.moic),'$1,020 ÷ $400.'],['IRR with 4× debt (%)',P(l.irr),'MOIC^(1/5) − 1.'],['MOIC with no growth (x)',R(ng.moic),'(8 × $100 − $200) ÷ $300.'],['IRR with no growth (%)',P(ng.irr),'MOIC^(1/5) − 1.'],['IRR with a three-year exit (%)',P(s3.irr),'Three-year case.']],
  w:['In 100 words or fewer: tell an interviewer which of the variations hurts the return most and what that implies for the deal.',[['ranking',2,'Ranks the variations with numbers.'],['implication',2,'Draws a conclusion for the deal.'],['mitigation',2,'Suggests how to reduce the risk.']]]},
 x:{brief:'Build a paper LBO with variations in Excel. Put the base inputs in blue cells and write a small table that recalculates MOIC and IRR for four variations (7× exit, 4× debt, no growth, three-year hold). Then change the base exit multiple to 9× and note the base IRR; restore 8×.',
   acc:`Base MOIC ${R(b.moic)}x; 7x exit IRR ${P(a.irr)}%.`,key:{sheet:'Model',cells:[{cell:'C12',label:'MOIC with a 7x exit',expected:a.moic,tolerance:{abs:0.01}},{cell:'E12',label:'MOIC with no growth',expected:ng.moic,tolerance:{abs:0.01}}]},scenario:{exitMultiple:9,expectedIrr:base({exitMult:9}).irr}},
 exam:{title:'Variation arithmetic',items:[
  ['Exit at 9× on $140. Exit EV ($)?',1260,'9 × $140.'],
  ['Debt at exit $200. Equity ($)?',1060,'$1,260 − $200.'],
  ['MOIC on $300 (x)?',3.53,'$1,060 ÷ $300.'],
  ['Rise in MOIC versus the base 3.07× (x)?',0.47,'One turn of multiple on $140 of EBITDA is worth $140 of equity, which is 0.47× on a $300 check.']],
  w:['In 75 words or fewer: why does a shorter hold usually raise IRR?',[['time value',2,'Explains the compounding period.'],['MOIC',2,'Notes the multiple is lower.']]]}});
}

// ---------- Day 250 ----------
{ const rev0=1000, g=.10, em=.25, da=.05, cx=.06, nwc=.12, tax=.25; const yr=(n)=>{ const rev=rev0*Math.pow(1+g,n), prev=rev0*Math.pow(1+g,n-1); const ebitda=rev*em, d=rev*da, ebit=ebitda-d, t=ebit*tax, nopat=ebit-t, capex=rev*cx, dN=nwc*(rev-prev); const fcf=nopat+d-capex-dN; return {rev,ebitda,d,ebit,t,nopat,capex,dN,fcf}; }; const y1=yr(1), y2=yr(2); const cum=y1.fcf+y2.fcf; const cash2=100+cum; const ni2=y1.nopat+y2.nopat;
add(250,'Interview drill: building a model under time pressure',{kind:'F',skills:['prep.modeling_test'],
 obj:['Build a small operating model in a fixed order and check it.','Derive free cash flow from revenue assumptions.','Run integrity checks that catch errors fast.'],
 teach:[
  'A modeling test gives you a data file and 60 to 90 minutes. Graders look at three things: does it work, is it clear, and did you check it. Work in a fixed order so nothing is missed: assumptions, revenue, costs, taxes, cash flow, balance check, then presentation.',
  `Take a business with revenue of $${rev0} million, growing ${R(g*100,0)}% a year, an EBITDA margin of ${R(em*100,0)}%, depreciation of ${R(da*100,0)}% of revenue, capex of ${R(cx*100,0)}% of revenue, working capital of ${R(nwc*100,0)}% of revenue and a 25% tax rate, with no debt.`,
  `Year 1: revenue $${R(y1.rev,0)} million; EBITDA $${R(y1.ebitda,1)} million; depreciation $${R(y1.d,1)} million; EBIT $${R(y1.ebit,1)} million; tax $${R(y1.t,2)} million; NOPAT $${R(y1.nopat,2)} million. Working capital rises by 12% of the $${R(y1.rev-rev0,0)} million revenue increase: $${R(y1.dN,1)} million. Free cash flow = ${R(y1.nopat,2)} + ${R(y1.d,1)} − ${R(y1.capex,1)} − ${R(y1.dN,1)} = $${R(y1.fcf,2)} million.`,
  `Year 2: revenue $${R(y2.rev,0)} million; free cash flow $${R(y2.fcf,2)} million. Cumulative free cash flow is $${R(cum,2)} million. With opening cash of $100 million and no dividends, closing cash after two years is $${R(cash2,2)} million.`,
  'Checks to run before you submit: the balance sheet balances every year; cash on the balance sheet equals cash from the cash flow statement; signs of every adjustment are right; no hard-coded numbers inside formulas; inputs are blue and in one place. State your assumptions on the first sheet.',
  `Worked example: revenue $200 growing 10% with EBITDA 20%, depreciation 5%, capex 6%, NWC 10%, tax 25%. Year 1: revenue 220, EBITDA 44, EBIT 33, NOPAT 24.75, ΔNWC 2.0, FCF = 24.75 + 11 − 13.2 − 2.0 = 20.55.`],
 kc:[
  ['A modeling test is graded on:','Whether it works, is clear and is checked',['Length only','Colors only','Speed only'],'Three criteria.'],
  ['Free cash flow equals:','NOPAT + depreciation − capex − increase in NWC',['EBITDA − tax','Revenue − cost','NOPAT only'],'Unlevered cash.'],
  ['Working capital grows with:','The increase in revenue',['Profit','Tax','Debt'],'More sales tie up cash.'],
  ['The first check is:','The balance sheet balances',['Fonts','Printing','Titles'],'Integrity.'],
  ['Inputs should be:','In one place, in blue',['Inside formulas','Hidden','Random'],'Auditability.'],
  ['You should state:','Your assumptions',['Nothing','Only results','Only names'],'Transparency.']],
 case:{title:'A model-test mini model',scenario:'Revenue $1,000m growing 10%; EBITDA margin 25%; depreciation 5% and capex 6% of revenue; net working capital 12% of revenue; tax 25%; no debt; opening cash $100m. Round to 2 decimals ($ million unless stated).',
  items:[['Year 1 revenue ($m)',R(y1.rev),'$1,000 × 1.10.'],['Year 1 EBITDA ($m)',R(y1.ebitda),'25% × $1,100.'],['Year 1 EBIT ($m)',R(y1.ebit),'EBITDA less depreciation.'],['Year 1 NOPAT ($m)',R(y1.nopat),'EBIT × 0.75.'],['Year 1 increase in working capital ($m)',R(y1.dN),'12% × $100.'],['Year 1 free cash flow ($m)',R(y1.fcf),'NOPAT + D&A − capex − ΔNWC.'],['Year 2 free cash flow ($m)',R(y2.fcf),'Same steps on year 2.'],['Cash at the end of year 2 ($m)',R(cash2),'$100 + two years of free cash flow.']],
  w:['In 100 words or fewer: list the checks you would run before submitting a model test and why.',[['checks',2,'Names balance and cash checks.'],['hygiene',2,'Mentions inputs and hard-codes.'],['communication',2,'Mentions stating assumptions.']]]},
 x:{brief:'Build the mini model in Excel from revenue to free cash flow for three years. Put all assumptions in blue inputs on one block. Calculate revenue, EBITDA, depreciation, EBIT, tax, NOPAT, capex, working capital change, free cash flow and closing cash. Add a check row. Then change revenue growth to 5% and note year 1 free cash flow; restore 10%.',
   acc:`Year 1 free cash flow ${R(y1.fcf)} ($m); cash after year 2 ${R(cash2)} ($m).`,key:{sheet:'Model',cells:[{cell:'C20',label:'Year 1 free cash flow',expected:y1.fcf,tolerance:{abs:0.05}},{cell:'D24',label:'Cash at the end of year 2',expected:cash2,tolerance:{abs:0.1}}]},scenario:{growth:.05,expectedFcf:(()=>{const rev=1050,eb=rev*.25,d=rev*.05,ebit=eb-d,np=ebit*.75; return np+d-rev*.06-.12*50;})()}},
 exam:{title:'Model arithmetic',items:[
  ['Revenue $200 +10%. Year 1 revenue ($)?',220,'$200 × 1.1.'],
  ['EBITDA at 20% ($)?',44,'20% × $220.'],
  ['EBIT after depreciation of 5% ($)?',33,'$44 − $11.'],
  ['NOPAT at 25% tax ($)?',24.75,'$33 × 0.75.']],
  w:['In 75 words or fewer: why build checks into a model before presenting it?',[['errors',2,'Explains checks catch errors.'],['trust',2,'Notes it builds reader trust.']]]}});
}

// ---------- Day 251 (consulting) ----------
{ const hh=14.5, elig=.62, adopt=.18, price=240; const eh=hh*elig, adopters=eh*adopt, mkt=adopters*price; const firms=1200, per=1250; const bu=firms*per*price/1e6; const gap=bu/mkt-1; const target=20; const share=target/mkt; const lowAd=adopt-.04, hiAd=adopt+.04; const lo=eh*lowAd*price, hi=eh*hiAd*price;
add(251,'Case drill: sizing a market',{kind:'C',skills:['prep.market_sizing'],
 obj:['Size a market top-down with a clear chain of assumptions.','Cross-check with a bottom-up estimate.','Give a range and say which assumption matters most.'],
 teach:[
  'Market sizing questions test structure, not memory. State the approach, split the market into steps you can estimate, use round numbers, and check the answer from a second direction. The interviewer wants to see how you think and whether you notice when the result looks wrong.',
  `Question: how large is the annual market for home HVAC service contracts in a country? Top-down: ${hh} million households × ${R(elig*100,0)}% with central systems = ${R(eh,2)} million eligible households. × ${R(adopt*100,0)}% buying a service contract = ${R(adopters,2)} million contracts. × $${price} a year = $${R(mkt,0)} million.`,
  `Bottom-up check: ${firms.toLocaleString('en-US')} service firms, each with about ${per.toLocaleString('en-US')} contracts, at $${price} gives $${R(bu,0)} million. The two answers differ by ${R(Math.abs(gap)*100,1)}%. A gap this size is acceptable for a first estimate; a gap of 2× or more would mean an assumption is wrong and needs revisiting.`,
  `Sensitivity: the adoption rate is the least certain input. At ${R(lowAd*100,0)}% the market is $${R(lo,0)} million; at ${R(hiAd*100,0)}% it is $${R(hi,0)} million. A new entrant targeting $${target} million of revenue would need a ${R(share*100,1)}% share of the central estimate.`,
  `In the answer say the structure, the numbers and the range, then use the result: "The market is about $${R(mkt,0)} million, so a $${target} million business needs a ${R(share*100,1)}% share. That is realistic for a regional player." Always end with what the number means for the decision.`,
  `Worked example: 10 million households × 50% with a garden × 20% hiring a service × $300 = $300 million a year.`],
 kc:[
  ['Market sizing tests:','Structure and reasoning',['Memory of statistics','Typing speed','Vocabulary'],'Method counts.'],
  ['Top-down means:','Starting from a large population and narrowing',['Starting from firms','Starting from costs','Starting from profit'],'Funnel.'],
  ['A bottom-up check starts from:','Suppliers or customers and adds up',['Population only','The answer','Tax'],'Independent route.'],
  ['A large gap between methods means:','An assumption needs review',['The answer is exact','Ignore it','Tax is wrong'],'Investigate.'],
  ['The answer should be given as:','A range with a central estimate',['A single guess','Silence','A list of names'],'Uncertainty.'],
  ['The answer should end with:','What it means for the decision',['A summary of the question','An apology','Nothing'],'So what.']],
 case:{title:'Sizing HVAC service contracts',scenario:'14.5m households; 62% have central systems; 18% of those buy a service contract at $240 a year. Bottom-up: 1,200 firms with 1,250 contracts each. A new entrant wants revenue of $20m. Round to 2 decimals ($ million unless stated).',
  items:[['Eligible households (millions)',R(eh),'14.5 × 62%.'],['Contracts (millions)',R(adopters),'Eligible × 18%.'],['Top-down market ($m)',R(mkt),'Contracts × $240.'],['Bottom-up market ($m)',R(bu),'Firms times contracts times price, in millions.'],['Bottom-up gap versus top-down (%)',P(gap),'Bottom-up ÷ top-down − 1.'],['Market at a 14% adoption rate ($m)',R(lo),'Eligible × 14% × $240.'],['Market at a 22% adoption rate ($m)',R(hi),'Eligible × 22% × $240.'],['Share needed for $20m of revenue (%)',P(share),'$20 ÷ top-down market.']],
  w:['In 100 words or fewer: give your answer to the client: the market size, the check, the range and what it means.',[['size',2,'States the estimate and range.'],['check',2,'Mentions the cross-check.'],['so what',2,'Links to the client decision.']]]},
 x:{brief:'Build a market sizing sheet in Excel. Put households, eligibility, adoption rate, price, firm count and contracts per firm in blue inputs. Calculate eligible households, contracts, top-down and bottom-up size, the gap, a low and a high case (adoption ±4 points) and the share needed for a revenue target. Then change adoption to 22% and note the market; restore 18%.',
   acc:`Top-down market ${R(mkt,0)} ($m); bottom-up ${R(bu,0)} ($m).`,key:{sheet:'Model',cells:[{cell:'B12',label:'Top-down market',expected:mkt,tolerance:{abs:0.5}},{cell:'B14',label:'Bottom-up market',expected:bu,tolerance:{abs:0.5}}]},scenario:{adoption:.22,expectedMarket:eh*.22*price}},
 exam:{title:'Market sizing arithmetic',items:[
  ['10m households × 50% × 20% = contracts (millions)?',1,'10 × 0.5 × 0.2.'],
  ['At $300 a year, market ($m)?',300,'1 × $300.'],
  ['Share needed for $15m (%)?',5,'$15 ÷ $300.'],
  ['Market if adoption is 30% instead of 20% ($m)?',450,'10 × 0.5 × 0.3 × $300.']],
  w:['In 75 words or fewer: why cross-check a top-down estimate?',[['error',2,'Explains it catches bad assumptions.'],['confidence',2,'Notes it builds confidence in the range.']]]}});
}

// ---------- Day 252 (consulting) ----------
{ const p=25, uPrev=22, uNow=20, vPrev=14, vNow=15, fx=120; const profPrev=(p-vPrev)*uPrev-fx, profNow=(p-vNow)*uNow-fx; const ch=profNow-profPrev; const volEff=(uNow-uPrev)*(p-vPrev); const costEff=-(vNow-vPrev)*uNow; const be=fx/(p-vNow); const mos=1-be/uNow; const needP=-ch/uNow; const needPct=needP/p;
add(252,'Case drill: why did profit fall?',{kind:'C',skills:['prep.profitability_case'],
 obj:['Decompose a profit change into volume, price and cost effects.','Compute break-even volume and margin of safety.','Recommend actions sized to the gap.'],
 teach:[
  'The profitability case begins "profits are down; what happened?" The method is a profit tree: profit = (price − variable cost) × volume − fixed cost. Compare this year with last year and split the change into volume, price, variable cost and fixed cost effects. The effects add exactly to the change.',
  `Last year: price $${p}, variable cost $${vPrev}, volume ${uPrev} million units, fixed costs $${fx} million: profit (${p} − ${vPrev}) × ${uPrev} − ${fx} = $${profPrev} million. This year: volume ${uNow} million, variable cost $${vNow}, price and fixed costs unchanged: profit $${profNow} million. Profit fell $${-ch} million.`,
  `Volume effect: ${uNow - uPrev} million units × last year\'s unit margin of $${p - vPrev} = $${volEff} million. Cost effect: a $${vNow - vPrev} rise in unit variable cost × this year\'s ${uNow} million units = $${costEff} million. Price and fixed cost effects are zero. Total: ${volEff} + ${costEff} = $${volEff + costEff} million, equal to the change.`,
  `Break-even volume is fixed costs ÷ unit margin = $${fx} ÷ $${p - vNow} = ${R(be,1)} million units, so volume could fall ${R(mos*100,0)}% from ${uNow} million before the business loses money. To restore last year\'s profit at current volume would need a price rise of $${R(needP,2)}, ${R(needPct*100,1)}% of the price.`,
  'Then ask why: why did volume fall (competitor, price, quality, distribution)? Why did unit cost rise (inputs, mix, wages, waste)? Rank the causes by size, test the largest first with data, and recommend actions sized to the gap: price increases, cost reduction, volume recovery.',
  `Worked example: price $10, variable cost $6, volume 100, fixed $200 gives profit $200. If volume falls to 90 and cost rises to $6.50, profit is $115; volume effect −$40, cost effect −$45.`],
 kc:[
  ['Profit equals:','(Price − variable cost) × volume − fixed cost',['Revenue − tax','Price × cost','Volume ÷ price'],'Profit tree.'],
  ['Volume effect uses:','The change in volume × last year\'s unit margin',['Price × cost','Fixed cost','Tax'],'Isolated effect.'],
  ['The effects should:','Add up to the total change',['Be ignored','Exceed it','Be random'],'Reconciliation.'],
  ['Break-even volume equals:','Fixed cost ÷ unit margin',['Unit margin ÷ fixed cost','Revenue','Price'],'Units to cover fixed cost.'],
  ['After the numbers you should ask:','Why did each driver change?',['Who is to blame?','What is the date?','Nothing'],'Root causes.'],
  ['Recommendations should be:','Sized to the gap',['Vague','Unquantified','Random'],'Prioritized.']],
 case:{title:'Why did profit fall?',scenario:'Last year: price $25, variable cost $14, volume 22m units, fixed costs $120m. This year: volume 20m, variable cost $15; price and fixed costs unchanged. Round to 2 decimals ($ million unless stated).',
  items:[['Profit last year ($m)',profPrev,'($25 − $14) × 22 − $120.'],['Profit this year ($m)',profNow,'($25 − $15) × 20 − $120.'],['Change in profit ($m)',ch,'This year less last year.'],['Volume effect ($m)',volEff,'−2 × $11.'],['Cost effect ($m)',costEff,'−$1 × 20.'],['Break-even volume this year (millions of units)',R(be),'$120 ÷ $10.'],['Margin of safety on volume (%)',P(mos),'1 − 12 ÷ 20.'],['Price rise needed to restore last year\'s profit (%)',P(needPct),'$2.10 ÷ $25.']],
  w:['In 100 words or fewer: explain the cause of the profit fall and recommend actions in priority order.',[['diagnosis',2,'States the volume and cost effects.'],['priority',2,'Ranks the causes by size.'],['actions',2,'Recommends sized actions.']]]},
 x:{brief:'Build a profit bridge in Excel. Put price, variable cost, volume and fixed cost for both years in blue inputs. Calculate profit each year, the change, the volume, price, cost and fixed cost effects, a check that they sum to the change, break-even volume and margin of safety. Then change this year\'s variable cost to $14.50 and note the profit; restore $15.',
   acc:`Profit fell ${-ch} ($m); volume effect ${volEff}, cost effect ${costEff}.`,key:{sheet:'Model',cells:[{cell:'B14',label:'Change in profit',expected:ch},{cell:'B19',label:'Break-even volume',expected:be,tolerance:{abs:0.01}}]},scenario:{variableCost:14.5,expectedProfit:(p-14.5)*uNow-fx}},
 exam:{title:'Profit bridge arithmetic',items:[
  ['Price $10, cost $6, volume 100, fixed $200. Profit ($)?',200,'$4 × 100 − $200.'],
  ['Volume 90, cost $6.50. Profit ($)?',115,'$3.50 × 90 − $200.'],
  ['Volume effect ($)?',-40,'−10 × $4.'],
  ['Cost effect ($)?',-45,'−$0.50 × 90.']],
  w:['In 75 words or fewer: why do the effects in a profit bridge have to add up exactly?',[['accounting',2,'Explains it is an identity.'],['check',2,'Notes it checks the analysis.']]]}});
}

// ---------- Day 253 (communication) ----------
{ const words=120, wpm=140; const secs=words/wpm*60; const parts=[{n:'Opening: who you are',w:20},{n:'Education and finance experience',w:40},{n:'A result with a number',w:35},{n:'Why this role',w:25}]; const total=parts.reduce((a,x)=>a+x.w,0); const t=total/wpm*60;
add(253,'Telling your story: "walk me through your resume"',{kind:'M',skills:['com.interview_story'],
 obj:['Structure a two-minute answer in four parts.','Include one result with a number.','Fit the answer to the time available.'],
 teach:[
  '"Walk me through your resume" is the first question in most finance interviews and the one candidates prepare least. A good answer is a story with a direction: it explains how each step led to the next and ends at the role you are interviewing for. It lasts about a minute, not five.',
  `Use four parts. Opening: who you are in one sentence. Education and finance experience: what you studied and what you did, including your modeling or analysis work. A result with a number: one specific outcome. Why this role: how your path points to it. Word budget: ${parts.map(x=>`${x.n} ${x.w}`).join(', ')}: ${total} words. At a speaking pace of ${wpm} words a minute that is ${R(t,0)} seconds.`,
  'The result with a number is what the listener will remember. "I rebuilt the inventory audit process and cut the monthly reconciliation from five days to two" is stronger than "I improved processes". Use true numbers you can explain: if asked how you measured it, you must be able to answer.',
  'Connect the steps. Instead of a list ("I did X, then Y, then Z"), give the reason for each move ("Because I enjoyed the analysis in X, I took on Y, which led me to Z"). The interviewer should finish thinking: this person has a direction and the role is the next step.',
  'Practice aloud with a timer and record yourself. Cut anything that does not serve the direction. End with a handover: "That is why I am interested in this role; I would be glad to go into any part in more detail." Then stop talking.',
  `Worked example: a 100-word answer at 140 words a minute takes 43 seconds; a 280-word answer takes two minutes, too long for a first question.`],
 kc:[
  ['A resume walk-through should last about:','One to two minutes',['Ten minutes','Thirty seconds','Fifteen minutes'],'Concise.'],
  ['It should have:','A direction',['A list of dates only','No structure','A joke'],'Story.'],
  ['The most memorable part is usually:','A result with a number',['The address','The font','The list of tasks'],'Evidence.'],
  ['Numbers you quote must be:','True and explainable',['Rounded up','Estimated wildly','Secret'],'Follow-up.'],
  ['Each step should be linked by:','The reason for the move',['A date','A fee','A title'],'Narrative.'],
  ['You should end with:','A handover, then stop',['A question to yourself','A long summary','An apology'],'Clean finish.']],
 case:{title:'Timing and structuring the answer',scenario:'A candidate plans a four-part answer: opening 20 words, education and experience 40 words, a result 35 words, why the role 25 words. Speaking pace is 140 words a minute. The interviewer wants the answer under 90 seconds. Round to 2 decimals.',
  items:[['Total words',total,'20 + 40 + 35 + 25.'],['Speaking time in seconds',R(t,1),'120 ÷ 140 × 60.'],['Seconds under the 90-second limit',R(90-t,1),'90 less the speaking time.'],['Words that would fit in 90 seconds',210,'140 × 1.5.'],['Words available to add',210-total,'210 − 120.'],['Share of the answer given to the result (%)',P(35/total),'35 ÷ 120.'],['Speaking time in seconds for a 280-word answer',120,'280 ÷ 140 × 60.'],['Seconds that answer exceeds the limit',30,'120 − 90.']],
  w:['Write your own 120-word answer to "walk me through your resume" using the four parts, with one result and a number.',[['structure',2,'Four parts in order.'],['evidence',2,'Includes a specific result with a number.'],['direction',2,'Ends at the target role.']]]},
 x:{brief:'Build a timing sheet in Excel for the answer. Put the word count of each part and the speaking pace in blue inputs. Calculate total words, speaking time in seconds, words that fit in a time limit input, words remaining, and the share of the answer for each part. Then change the pace to 120 words a minute and note the time; restore 140.',
   acc:`The answer takes ${R(t,1)} seconds.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Total words',expected:total},{cell:'B11',label:'Speaking time in seconds',expected:t,tolerance:{abs:0.1}}]},scenario:{pace:120,expectedSeconds:total/120*60}},
 exam:{title:'Timing arithmetic',items:[
  ['100 words at 140 words a minute. Seconds?',42.86,'100 ÷ 140 × 60.'],
  ['280 words. Seconds?',120,'280 ÷ 140 × 60.'],
  ['Limit 90 seconds. Words that fit?',210,'140 × 1.5.'],
  ['Excess of the 280-word answer (words)?',70,'280 − 210.']],
  w:['In 75 words or fewer: why does a resume answer need a direction rather than a list?',[['story',2,'Explains the link between steps.'],['memorable',2,'Notes it is easier to remember.']]]}});
}

// ---------- Day 254 ----------
{ const ebitda=250, debt=1000, cash=100, int=70, capex=60, tax=45, dwc=15; const lev=debt/ebitda, net=(debt-cash)/ebitda, cov=ebitda/int, covCapex=(ebitda-capex)/int; const fccrN=(ebitda-capex-tax); const fcf=ebitda-capex-tax-dwc-int; const dscr=(ebitda-tax-dwc-capex)/(int+50); const covMax=5.0, cush=1-(debt/(covMax*ebitda)); const sec=600, secLev=sec/ebitda;
add(254,'Interview drill: credit statistics and leverage questions',{kind:'F',skills:['prep.credit_drill'],
 obj:['Compute leverage, net leverage and coverage from a short fact pattern.','Explain the difference between EBITDA cover and EBITDA-less-capex cover.','State how much EBITDA can fall before a covenant breaks.'],
 teach:[
  'Credit questions are quick and numeric: "Debt is $1,000 million and EBITDA is $250 million. Is that a lot?" The answer is a ratio, a comparison and a view. Know the standard statistics and what each measures.',
  `With debt of $${debt} million, cash of $${cash} million and EBITDA of $${ebitda} million: leverage is ${R(lev,1)}× and net leverage ${R(net,1)}×. Senior secured debt of $${sec} million is ${R(secLev,1)}× EBITDA, the figure senior lenders look at first.`,
  `Interest is $${int} million. EBITDA cover is ${R(cov,2)}×. Because capex of $${capex} million is a real cash need, EBITDA − capex cover is ${R(covCapex,2)}×, which is the tougher and more honest test for asset-heavy companies.`,
  `Cash view: after capex ($${capex} million), tax ($${tax} million), working capital ($${dwc} million) and interest ($${int} million) free cash flow is $${fcf} million. Debt service coverage with $50 million of scheduled principal is (${ebitda} − ${tax} − ${dwc} − ${capex}) ÷ (${int} + 50) = ${R(dscr,2)}×.`,
  `Covenant headroom: with a maximum leverage of ${covMax}×, EBITDA can fall to $${R(debt/covMax,0)} million, a drop of ${R(cush*100,0)}%. Whether leverage of ${R(lev,1)}× is a lot depends on the sector: high for a cyclical business, manageable for a stable one. Give the ratio, the benchmark and your view.`,
  `Worked example: debt $600, cash $60, EBITDA $120, interest $40. Leverage 5.0×, net leverage 4.5×, interest cover 3.0×.`],
 kc:[
  ['Net leverage equals:','(Debt − cash) ÷ EBITDA',['Debt ÷ cash','EBITDA ÷ debt','Cash ÷ debt'],'Net of liquid assets.'],
  ['Senior secured leverage matters because:','Senior lenders rank first',['It is smaller','It ignores debt','It is a tax'],'Priority claims.'],
  ['EBITDA − capex cover is:','A tougher test than EBITDA cover',['Easier','Equal','Not used'],'Capex is real cash.'],
  ['DSCR includes:','Interest and scheduled principal',['Interest only','Principal only','Dividends'],'Total debt service.'],
  ['EBITDA headroom to a covenant equals:','1 − debt ÷ (covenant × EBITDA)',['Debt ÷ EBITDA','Covenant × debt','Cash ÷ debt'],'Percent decline.'],
  ['A leverage figure should be judged against:','Sector benchmarks',['Nothing','The share price','The CEO\'s age'],'Context.']],
 case:{title:'Credit statistics from a fact pattern',scenario:'Debt $1,000m (of which senior secured $600m); cash $100m; EBITDA $250m; interest $70m; capex $60m; cash tax $45m; working capital increase $15m; scheduled principal $50m; maximum leverage covenant 5.0×. Round to 2 decimals ($ million unless stated).',
  items:[['Leverage (x)',R(lev),'$1,000 ÷ $250.'],['Net leverage (x)',R(net),'$900 ÷ $250.'],['Senior secured leverage (x)',R(secLev),'$600 ÷ $250.'],['EBITDA cover (x)',R(cov),'$250 ÷ $70.'],['EBITDA − capex cover (x)',R(covCapex),'$190 ÷ $70.'],['Free cash flow after interest ($m)',fcf,'$250 − $60 − $45 − $15 − $70.'],['DSCR (x)',R(dscr),'$130 ÷ $120.'],['EBITDA cushion to the 5.0× covenant (%)',P(cush),'1 − $1,000 ÷ (5.0 × $250).']],
  w:['In 100 words or fewer: answer "Is 4.0× leverage a lot?" for this company, with the ratio, a benchmark and your view.',[['ratio',2,'States the ratio and cover.'],['benchmark',2,'Compares with a sector benchmark.'],['view',2,'Takes a view with a reason.']]]},
 x:{brief:'Build a credit statistics sheet in Excel. Put debt, senior debt, cash, EBITDA, interest, capex, tax, working capital change, scheduled principal and the covenant in blue inputs. Calculate leverage, net leverage, senior leverage, both covers, free cash flow, DSCR and the EBITDA cushion. Then change EBITDA to $220 million and note the cushion; restore $250 million.',
   acc:`Leverage ${R(lev)}x; DSCR ${R(dscr)}x; cushion ${P(cush)}%.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Net leverage',expected:net,tolerance:{abs:0.01}},{cell:'B18',label:'EBITDA cushion (decimal)',expected:cush,tolerance:{abs:0.001}}]},scenario:{ebitda:220,expectedCushion:1-debt/(covMax*220)}},
 exam:{title:'Credit arithmetic',items:[
  ['Debt $600, EBITDA $120. Leverage (x)?',5,'$600 ÷ $120.'],
  ['Cash $60. Net leverage (x)?',4.5,'$540 ÷ $120.'],
  ['Interest $40. Cover (x)?',3,'$120 ÷ $40.'],
  ['Covenant 6.0×: EBITDA cushion (%)?',16.67,'1 − 5 ÷ 6.']],
  w:['In 75 words or fewer: why is EBITDA less capex a better cover measure for asset-heavy firms?',[['capex',2,'Explains capex is cash that cannot be spent on interest.'],['realism',2,'Notes EBITDA overstates cash.']]]}});
}

// ---------- Day 255 ----------
{ const cfs=[-100,30,40,50,60]; const n=cfs.slice(1).reduce((a,c,i)=>a+c/Math.pow(1.1,i+1),0)+cfs[0]; const xn=f.xnpv(.10,['2026-01-01','2027-01-01','2028-01-01','2029-01-01','2030-01-01'].map((d,i)=>({date:d,amt:cfs[i]}))); const irrV=f.irr(cfs); const npvXl=cfs.slice(1).reduce((a,c,i)=>a+c/Math.pow(1.1,i+1),0); const npvWrong=f.npv(.10,cfs)||0; const wrongNpv=cfs.reduce((a,c,i)=>a+c/Math.pow(1.1,i+1),0);
add(255,'Interview drill: Excel functions that catch people out',{kind:'F',skills:['prep.excel_drill'],
 obj:['Use NPV, XNPV and IRR correctly, including the timing trap in NPV.','Choose between INDEX/MATCH and lookup alternatives.','Spot the common formula errors a test is designed to catch.'],
 teach:[
  'Excel questions in interviews test whether you know the traps. The best known: Excel\'s NPV function assumes the first cash flow arrives one period from now, not today. To value a project with an initial outlay today, discount the later flows with NPV and add the day-zero flow separately.',
  `Take cash flows of −100 today and 30, 40, 50 and 60 at the end of years 1 to 4, discount rate 10%. Correct: NPV(10%, 30, 40, 50, 60) − 100 = $${R(n,2)}. The wrong way, NPV(10%, −100, 30, 40, 50, 60), treats −100 as a year-1 flow and returns $${R(wrongNpv,2)}: it discounts the outlay by a year.`,
  `IRR needs the whole series including the day-zero flow: ${R(irrV*100,2)}%. XNPV and XIRR use actual dates, so they handle uneven timing: with dates on each 1 January from 2026 to 2030 (365, 365, 366 and 365 days apart) XNPV gives $${R(xn,2)}, close to NPV because the timing is almost exactly annual.`,
  'Lookups: INDEX/MATCH is more robust than VLOOKUP because inserting a column does not break it and it can look left. Always use exact match (the zero argument) unless you want approximate. XLOOKUP is shorter but not available in every environment, so know both.',
  'Common errors tests are built to catch: mixed absolute and relative references when copying formulas, hard-coded numbers inside formulas, percentages typed as whole numbers, circular references, and ranges that miss the last row. A quick audit habit: select a formula cell, press F2 and look at the highlighted ranges.',
  `Worked example: flows −50 today and 30, 30 at the end of years 1 and 2 at 10%: NPV(10%, 30, 30) − 50 = 52.07 − 50 = $2.07; the wrong NPV(10%, −50, 30, 30) = −45.45 + 24.79 + 22.54 = $1.88, which is the correct answer divided by 1.10.`],
 kc:[
  ['Excel\'s NPV function assumes the first cash flow arrives:','One period from now',['Today','Never','At the end of the project'],'Common trap.'],
  ['For a day-zero outlay you should:','Add it outside the NPV function',['Include it inside','Ignore it','Divide it'],'Correct timing.'],
  ['XNPV differs from NPV because it uses:','Actual dates',['Tax','Rates only','Ranks'],'Uneven timing.'],
  ['INDEX/MATCH beats VLOOKUP because:','It survives inserted columns and can look left',['It is slower','It is shorter always','It ignores errors'],'Robust.'],
  ['A formula copied with the wrong reference type causes:','A drift in the cell reference',['A tax error','A date error','Nothing'],'Absolute versus relative.'],
  ['A quick audit habit is:','Check the highlighted ranges in each formula',['Ignore formulas','Delete rows','Hide columns'],'Verification.']],
 case:{title:'NPV timing trap',scenario:'Cash flows: −100 today, then 30, 40, 50 and 60 at the end of years 1 to 4; discount rate 10%. Round to 2 decimals.',
  items:[['Present value of the year 1 flow',R(30/1.1),'$30 ÷ 1.10.'],['Present value of years 1 to 4 flows',R(npvXl),'Sum of the four discounted flows.'],['Correct NPV including the day-zero flow',R(n),'PV of flows less $100.'],['NPV from the incorrect formula that includes −100 inside the function',R(wrongNpv),'Each flow discounted one year too many.'],['Error caused by the trap',R(n-wrongNpv),'Correct less incorrect.'],['IRR (%)',P(irrV),'Rate at which NPV is zero.'],['XNPV using actual day counts',R(xn),'Dates 1 January 2026 to 1 January 2030.'],['Profitability index (PV of inflows ÷ outlay)',R(npvXl/100),'Inflows ÷ $100.']],
  w:['In 100 words or fewer: explain the NPV timing trap and how you avoid it in a model.',[['trap',2,'States the first flow is treated as one period away.'],['fix',2,'Adds the day-zero flow outside the function.'],['check',2,'Suggests a check such as manual discounting.']]]},
 x:{brief:'Build an NPV demonstration in Excel. Put the cash flows by year and the discount rate in blue inputs. Calculate NPV the correct way (flows from year 1 with the day-zero flow added) and the incorrect way (all flows inside NPV), the difference, IRR, and XNPV with a dates row. Then change the discount rate to 12% and note the correct NPV; restore 10%.',
   acc:`Correct NPV ${R(n)}; wrong NPV ${R(wrongNpv)}; IRR ${P(irrV)}%.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Correct NPV',expected:n,tolerance:{abs:0.05}},{cell:'B14',label:'IRR (decimal)',expected:irrV,tolerance:{abs:0.0005}}]},scenario:{discountRate:.12,expectedNpv:cfs.reduce((a,c,i)=>a+c/Math.pow(1.12,i),0)}},
 exam:{title:'NPV arithmetic',items:[
  ['Flows −50, then 30 and 30 at 10%. PV of year 1 ($)?',27.27,'$30 ÷ 1.10.'],
  ['PV of year 2 ($)?',24.79,'$30 ÷ 1.21.'],
  ['Correct NPV ($)?',2.07,'$27.27 + $24.79 − $50.'],
  ['NPV from the incorrect formula ($)?',1.88,'Correct NPV ÷ 1.10.']],
  w:['In 75 words or fewer: why should you check a formula by discounting one flow by hand?',[['verification',2,'Explains a manual check catches errors.'],['confidence',2,'Notes it builds confidence.']]]}});
}

// ---------- Day 256 (consulting) ----------
{ const px=40, eps0=2.00; const sc=[{n:'Bear',eps:1.90,pe:14,p:.25},{n:'Base',eps:2.30,pe:16,p:.50},{n:'Bull',eps:2.60,pe:18,p:.25}]; const v=sc.map(s=>s.eps*s.pe); const ev=sc.reduce((a,s,i)=>a+s.p*v[i],0); const er=ev/px-1; const up=v[2]/px-1, dn=v[0]/px-1; const rr=(v[2]-px)/(px-v[0]); const grBase=sc[1].eps/eps0-1;
add(256,'Case drill: pitching a stock',{kind:'C',skills:['prep.stock_pitch'],
 obj:['Build bear, base and bull values from earnings and multiples.','Compute a probability-weighted value and expected return.','Make a recommendation and state what would change it.'],
 teach:[
  'A stock pitch has four parts: the recommendation, the thesis, the valuation and the risks. The valuation is where most pitches are weak. A clean method is three scenarios, each with an earnings estimate and a multiple, then a probability-weighted value compared with today\'s price.',
  `Orla Foods (fictional) trades at $${px}, with earnings per share of $${eps0.toFixed(2)} this year. Bear case: EPS $${sc[0].eps.toFixed(2)} at ${sc[0].pe}× = $${R(v[0],2)}. Base case: EPS $${sc[1].eps.toFixed(2)} (growth of ${R(grBase*100,0)}%) at ${sc[1].pe}× = $${R(v[1],2)}. Bull case: EPS $${sc[2].eps.toFixed(2)} at ${sc[2].pe}× = $${R(v[2],2)}.`,
  `With probabilities of 25%, 50% and 25% the expected value is $${R(ev,2)}, ${R(er*100,1)}% versus the current price. The bull case offers ${R(up*100,1)}% upside and the bear case ${R(dn*100,1)}% downside: upside is $${R(v[2]-px,2)} against downside of $${R(px-v[0],2)}, a reward-to-risk ratio of ${R(rr,2)}.`,
  `The recommendation follows from the numbers: expected return is negative and the downside is larger than the upside, so the pitch is to sell or avoid. A pitch should say what would change the view: for example, EPS growth above 20% or a multiple that holds at 18×.`,
  'State the thesis in one sentence ("the market pays 16× for growth the company is unlikely to deliver"), name the two or three drivers that decide the outcome, and give the risks to your own view. A pitch with no stated risks is not credible.',
  `Worked example: price $50; bear $35, base $55, bull $70 with probabilities 25/50/25. Expected value $53.75, +7.5%; upside 40%, downside 30%.`],
 kc:[
  ['A stock pitch includes:','Recommendation, thesis, valuation and risks',['Only price','Only history','Only charts'],'Four parts.'],
  ['Scenario value equals:','EPS × multiple',['EPS ÷ multiple','Price × EPS','EPS − price'],'Earnings times multiple.'],
  ['Expected value uses:','Probability weights',['Equal guesses','The highest case','The price'],'Weighted average.'],
  ['Reward-to-risk compares:','Upside with downside',['Price with EPS','Revenue with cost','Debt with equity'],'Asymmetry.'],
  ['A credible pitch states:','What would change the view',['Nothing','Only the bull case','The CEO\'s name'],'Intellectual honesty.'],
  ['A negative expected return suggests:','Selling or avoiding',['Buying','Ignoring','Doubling'],'Price too high.']],
 case:{title:'Pitching Orla Foods',scenario:'Price $40; EPS this year $2.00. Bear: EPS $1.90 at 14×; base: $2.30 at 16×; bull: $2.60 at 18×; probabilities 25%, 50%, 25%. Round to 2 decimals.',
  items:[['Bear value ($)',R(v[0]),'$1.90 × 14.'],['Base value ($)',R(v[1]),'$2.30 × 16.'],['Bull value ($)',R(v[2]),'$2.60 × 18.'],['Expected value ($)',R(ev),'0.25 × 26.60 + 0.5 × 36.80 + 0.25 × 46.80.'],['Expected return versus the price (%)',P(er),'Expected value ÷ $40 − 1.'],['Upside to the bull case (%)',P(up),'$46.80 ÷ $40 − 1.'],['Downside to the bear case (%)',P(dn),'$26.60 ÷ $40 − 1.'],['Reward-to-risk ratio',R(rr),'$6.80 ÷ $13.40.']],
  w:['In 100 words or fewer: give the pitch: recommendation, thesis, valuation and what would change your view.',[['recommendation',2,'States sell or avoid with the expected return.'],['valuation',2,'Uses scenario values.'],['risks',2,'States what would change the view.']]]},
 x:{brief:'Build a scenario valuation in Excel. Put the price and for each scenario the EPS, multiple and probability in blue inputs. Calculate each value, the expected value, expected return, upside, downside and reward-to-risk. Then change the base multiple to 18× and note the expected return; restore 16×.',
   acc:`Expected value is ${R(ev)}; expected return ${P(er)}%.`,key:{sheet:'Model',cells:[{cell:'B14',label:'Expected value',expected:ev,tolerance:{abs:0.01}},{cell:'B15',label:'Expected return (decimal)',expected:er,tolerance:{abs:0.0005}}]},scenario:{baseMultiple:18,expectedReturn:(.25*v[0]+.5*2.30*18+.25*v[2])/px-1}},
 exam:{title:'Pitch arithmetic',items:[
  ['Price $50; bear $35, base $55, bull $70; probabilities 25/50/25. Expected value ($)?',53.75,'0.25 × 35 + 0.5 × 55 + 0.25 × 70.'],
  ['Expected return (%)?',7.5,'$53.75 ÷ $50 − 1.'],
  ['Upside to the bull case (%)?',40,'$70 ÷ $50 − 1.'],
  ['Downside to the bear case (%)?',-30,'$35 ÷ $50 − 1.']],
  w:['In 75 words or fewer: why show scenarios rather than a single price target?',[['uncertainty',2,'Explains uncertainty in forecasts.'],['risk',2,'Shows downside as well as upside.']]]}});
}

// ---------- Day 257 ----------
{ const p5=f.bondPrice({couponRate:.06,ytm:.05,n:5}), p7=f.bondPrice({couponRate:.06,ytm:.07,n:5}), p6=f.bondPrice({couponRate:.06,ytm:.06,n:5}); const mac=f.macaulayDuration({couponRate:.06,ytm:.05,n:5}); const md=f.modifiedDuration(mac,.05); const chg=(p7-p5)/p5; const approx=-md*.02; const cr=20, sp=45, cv=cr*sp, px=1050, prem=px/cv-1, par=1000/cr; const floor=f.bondPrice({couponRate:.03,ytm:.06,n:5});
add(257,'Interview drill: bonds and convertibles',{kind:'F',skills:['prep.bond_drill'],
 obj:['Price a bond at different yields and explain the inverse relationship.','Estimate price changes with modified duration.','Compute conversion value, premium and bond floor for a convertible.'],
 teach:[
  'Bond questions come in three forms: price from yield, yield from price, and what happens when rates move. Know the shape of the answer: price is the present value of coupons and principal at the market yield; price and yield move in opposite directions; longer and lower-coupon bonds move more.',
  `A 5-year bond with a 6% annual coupon and a face value of $1,000. At a 6% yield it is worth $${R(p6,2)}, par. At 5% it is worth $${R(p5,2)}, a premium. At 7% it is worth $${R(p7,2)}, a discount. The price moves ${R((p7-p5)/(p5)*100,1)}% for a rise of 2 percentage points in yield.`,
  `Duration is the quick estimate. Macaulay duration at a 5% yield is ${R(mac,2)} years; modified duration is ${R(md,2)}. A 2-point rise in yield is estimated to cut the price by ${R(md,2)} × 2% = ${R(-approx*100,1)}%; the actual change from 5% to 7% is ${R(chg*100,1)}%. The estimate overstates the fall because the price-yield curve is convex.`,
  `Convertible bonds add an equity option. A $1,000 convertible converts into ${cr} shares, a conversion price of $${par}. With the shares at $${sp}, conversion value is ${cr} × ${sp} = $${cv}. The bond trades at $${px}, a conversion premium of ${R(prem*100,1)}%. Its bond floor, the value as a plain bond with a 3% coupon and a 6% yield, is $${R(floor,2)}.`,
  'The convertible is worth at least the higher of its bond floor and its conversion value, plus the value of the option. Investors accept a lower coupon in return for the equity upside; the issuer pays less interest but may dilute shareholders if the shares rise.',
  `Worked example: a 3-year 4% bond at a 5% yield: 40 ÷ 1.05 + 40 ÷ 1.1025 + 1,040 ÷ 1.157625 = $972.77.`],
 kc:[
  ['Bond price and yield move:','In opposite directions',['Together','Independently','Randomly'],'Present value effect.'],
  ['A bond with a coupon above the yield trades:','At a premium',['At a discount','At par always','At zero'],'Coupon exceeds the market rate.'],
  ['Modified duration estimates:','Price change for a small yield change',['Coupon','Tax','Maturity only'],'Sensitivity.'],
  ['Convexity means duration:','Overstates the price fall for a yield rise',['Understates it','Is exact','Is zero'],'Curved price-yield line.'],
  ['Conversion value equals:','Shares per bond × share price',['Face value','Coupon × shares','Yield × price'],'What it is worth as equity.'],
  ['The bond floor is:','The value as a plain bond',['The conversion value','The equity','The tax'],'Downside protection.']],
 case:{title:'A bond and a convertible',scenario:'Bond: 5-year, 6% annual coupon, $1,000 face. Convertible: $1,000 face converts into 20 shares; share price $45; trades at $1,050; plain-bond equivalent has a 3% coupon and a 6% yield over 5 years. Round to 2 decimals.',
  items:[['Bond price at a 5% yield ($)',R(p5),'PV of coupons and face at 5%.'],['Bond price at a 7% yield ($)',R(p7),'PV at 7%.'],['Price change from 5% to 7% (%)',P(chg),'$958.998 ÷ $1,043.295 − 1.'],['Modified duration at 5% (years)',R(md),'Macaulay ÷ 1.05.'],['Duration estimate of the price change (%)',P(approx),'−modified duration × 2%.'],['Conversion value ($)',cv,'20 × $45.'],['Conversion premium (%)',P(prem),'$1,050 ÷ $900 − 1.'],['Bond floor ($)',R(floor),'3% coupon discounted at 6%.']],
  w:['In 100 words or fewer: explain why investors buy a convertible and what the issuer gives up.',[['investor',2,'Explains downside protection and upside.'],['issuer',2,'Explains lower coupon but potential dilution.'],['numbers',2,'Uses the floor or the conversion value.']]]},
 x:{brief:'Build a bond and convertible sheet in Excel. Put the coupon, yield, years, face, conversion ratio, share price, convertible price and the plain-bond coupon and yield in blue inputs. Calculate bond prices at 5% and 7% with PV, the duration estimate, conversion value, premium and bond floor. Then change the yield to 4% and note the price; restore 5%.',
   acc:`Price at 5% is ${R(p5)}; conversion premium ${P(prem)}%.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Bond price at 5%',expected:p5,tolerance:{abs:0.05}},{cell:'B18',label:'Conversion premium (decimal)',expected:prem,tolerance:{abs:0.0005}}]},scenario:{yield:.04,expectedPrice:f.bondPrice({couponRate:.06,ytm:.04,n:5})}},
 exam:{title:'Bond arithmetic',items:[
  ['3-year 4% bond at a 5% yield. PV of year 1 coupon ($)?',38.1,'$40 ÷ 1.05.'],
  ['PV of year 2 coupon ($)?',36.28,'$40 ÷ 1.1025.'],
  ['PV of year 3 coupon and face ($)?',898.39,'$1,040 ÷ 1.157625.'],
  ['Bond price ($)?',972.77,'Sum of the present values.']],
  w:['In 75 words or fewer: why does a longer bond fall more when yields rise?',[['duration',2,'Explains longer duration.'],['cash flows',2,'Notes more cash flows are discounted further.']]]}});
}

// ---------- Day 258 (communication) ----------
{ const fc=[100,105,110.25,115.76,121.55]; const base=f.dcf({fcfs:fc,r:.10,g:.02}); const lo=f.dcf({fcfs:fc,r:.11,g:.02}), hi=f.dcf({fcfs:fc,r:.09,g:.02}); const g1=f.dcf({fcfs:fc,r:.10,g:.01}), g3=f.dcf({fcfs:fc,r:.10,g:.03}); const width=(hi.ev-lo.ev)/base.ev;
add(258,'Presenting a model to a senior banker',{kind:'M',skills:['com.model_walkthrough'],
 obj:['Present a model result as the number, the range and the drivers.','Choose the two assumptions that deserve the most attention.','Prepare for the first three questions.'],
 teach:[
  'A senior banker has five minutes and has seen a hundred models. They do not want a tour of the spreadsheet; they want the answer, how confident you are and what drives it. Structure: the number, the range, the two drivers, the next step. Keep each part to one or two sentences.',
  `The number: "The business is worth about $${R(base.ev,0)} million on a DCF." The range: "Across discount rates of 9% to 11% the value runs from $${R(lo.ev,0)} million to $${R(hi.ev,0)} million, a range of ${R(width*100,0)}% of the central value." Say the range every time you say the number.`,
  `The drivers: "Two assumptions drive it. The discount rate: a point either way moves value by about ${R(width*50,0)}%. And terminal growth: at 1% the value is $${R(g1.ev,0)} million and at 3% $${R(g3.ev,0)} million. The terminal value is ${R(base.tvShare*100,0)}% of the total, so the long-run assumptions matter more than the five forecast years."`,
  'Anticipate the first questions: where does the growth come from? Why this discount rate? What does the implied exit multiple say? Have a one-line answer and a backup number for each. If you do not know, say you will check and when you will reply.',
  'Delivery: stand or sit so the banker sees the output, not the whole model; use a one-page summary with the football-field range; do not read the slide; stop when you have answered. If challenged, restate the assumption and show the effect of changing it rather than defending the original.',
  `Worked example: "The company is worth about $500 million. The range is $450 to $560 million at discount rates of 11% to 9%. The discount rate and terminal growth drive it; I will confirm the sector beta by tomorrow."`],
 kc:[
  ['A senior banker wants:','The answer, range and drivers',['Every formula','The history','A tour of tabs'],'Five minutes.'],
  ['The range should be stated:','Every time you give the number',['Never','Only if asked','Only in writing'],'Honest precision.'],
  ['The drivers to highlight are:','The two assumptions that move value most',['All assumptions','Colors','Fonts'],'Focus.'],
  ['If you do not know an answer:','Say you will check and when',['Guess','Skip','Change the subject'],'Credibility.'],
  ['When challenged you should:','Show the effect of changing the assumption',['Argue','Withdraw','Ignore'],'Evidence.'],
  ['The one-page summary should show:','The range as a football field',['The code','Colors','Only the base case'],'Clarity.']],
 case:{title:'Presenting the DCF',scenario:'DCF with free cash flows of $100m, $105m, $110.25m, $115.76m and $121.55m. Base: discount rate 10%, terminal growth 2%. Range: discount rate 9% to 11%; growth 1% to 3%. Round to 2 decimals ($ million unless stated).',
  items:[['Base enterprise value ($m)',R(base.ev),'DCF at 10% and 2%.'],['Value at a discount rate of 11% ($m)',R(lo.ev),'Higher discount rate.'],['Value at a discount rate of 9% ($m)',R(hi.ev),'Lower discount rate.'],['Range as a share of the base value (%)',P(width),'($ high − $ low) ÷ base.'],['Value at terminal growth of 1% ($m)',R(g1.ev),'Lower growth.'],['Value at terminal growth of 3% ($m)',R(g3.ev),'Higher growth.'],['Terminal value share of the base (%)',P(base.tvShare),'PV of TV ÷ EV.'],['Value impact of one point of discount rate, average (% of base)',P(width/2),'Half the range.']],
  w:['Write the 100-word spoken summary you would give a senior banker: the number, the range, the two drivers and the next step.',[['number',2,'States the value and the range.'],['drivers',2,'Names the two drivers.'],['next step',2,'States a next step or check.']]]},
 x:{brief:'Build a one-page DCF summary in Excel. Put the cash flows, discount rate and growth in blue inputs. Calculate the base value, values at 9% and 11%, values at growth of 1% and 3%, the range as a percentage of the base, and the terminal share. Then change the discount rate to 11% and note the value; restore 10%.',
   acc:`Base value ${R(base.ev,0)} ($m); range ${P(width,0)}% of the base.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Base enterprise value',expected:base.ev,tolerance:{abs:0.1}},{cell:'B16',label:'Range as a share of the base (decimal)',expected:width,tolerance:{abs:0.001}}]},scenario:{discountRate:.11,expectedValue:lo.ev}},
 exam:{title:'Presentation arithmetic',items:[
  ['Base $500, low $450, high $560. Range ($)?',110,'$560 − $450.'],
  ['Range as a share of the base (%)?',22,'$110 ÷ $500.'],
  ['Upside from base to high (%)?',12,'$560 ÷ $500 − 1.'],
  ['Downside from base to low (%)?',-10,'$450 ÷ $500 − 1.']],
  w:['In 75 words or fewer: why state the range every time you give the number?',[['honesty',2,'Explains precision is false without a range.'],['trust',2,'Notes it builds trust.']]]}});
}

// ---------- Day 259 (consulting) ----------
{ const stand=280, prem=.20, price=stand*(1+prem), syn=10, tax=.25, r=.09, cost=15; const pvSyn=syn*(1-tax)/r; const net=pvSyn-cost; const paid=price-stand; const npv=net-paid; const maxPrem=net/stand; const share=paid/net; const lowSyn=6, npvLow=lowSyn*(1-tax)/r-cost-paid; const be=(paid+cost)*r/(1-tax);
add(259,'Case drill: should the acquirer buy the target?',{kind:'C',skills:['prep.ma_case'],
 obj:['Value synergies and compare them with the premium paid.','Find the maximum premium and the synergy break-even.','Recommend whether to proceed and how to protect value.'],
 teach:[
  'The M&A case question is "Should Alder buy Bryn?" The consultant\'s framework: strategic fit, standalone value, synergies, price and risks. The core arithmetic is one line: value created for the acquirer = value of synergies − integration cost − premium paid. If this is negative, the acquirer is transferring value to the seller.',
  `Bryn is worth $${stand} million standalone. Alder offers a ${R(prem*100,0)}% premium: a price of $${price} million, a premium paid of $${paid} million. Synergies of $${syn} million a year after tax at 25% are worth $${syn} × 0.75 ÷ ${R(r*100,0)}% = $${R(pvSyn,2)} million as a perpetuity; integration costs $${cost} million. Net synergy value is $${R(net,2)} million.`,
  `Value created for Alder: $${R(net,2)} − $${paid} = $${R(npv,2)} million. The seller keeps ${R(share*100,0)}% of the net synergies through the premium. The most Alder could pay is the premium equal to net synergies: $${R(net,2)} million, ${R(maxPrem*100,1)}% of standalone value.`,
  `Test the synergy estimate. If only $${lowSyn} million of synergies are delivered, net synergy value is $${R(lowSyn*(1-tax)/r-cost,2)} million and value created is $${R(npvLow,2)} million: the deal destroys value. The break-even annual synergy at the current price is $${R(be,2)} million.`,
  'Recommend with conditions: proceed only if the diligence supports synergies above the break-even; pay with a mix of cash and stock to share the risk; hold back part of the price in an earn-out linked to synergy delivery; and plan integration before signing. Name the main risk: the acquirer pays upfront for synergies it must deliver later.',
  `Worked example: standalone $100, premium 15% ($15 paid); synergies worth $40 less $5 costs = $35 net. Value created = 35 − 15 = $20; maximum premium 35%.`],
 kc:[
  ['Value created for the acquirer equals:','Synergies less costs less premium paid',['Premium plus synergies','Price','Standalone value'],'Core test.'],
  ['The premium is:','Price minus standalone value',['Debt','Synergies','Fees'],'Paid to the seller.'],
  ['The maximum premium is:','The net synergy value',['Zero','Standalone value','Debt'],'Beyond this value is destroyed.'],
  ['If synergies fall short, value created:','Can turn negative',['Rises','Stays equal','Disappears'],'Execution risk.'],
  ['An earn-out helps by:','Linking part of the price to results',['Raising the price','Cutting synergies','Reducing tax'],'Shares risk.'],
  ['The main risk to name is:','Paying upfront for synergies delivered later',['The logo','The date','The fonts'],'Timing mismatch.']],
 case:{title:'Alder and Bryn',scenario:'Bryn is worth $280m standalone; Alder offers a 20% premium. Run-rate synergies $10m a year pre-tax (25% tax), valued as a perpetuity at 9%; one-off integration costs $15m. Downside: only $6m of synergies. Round to 2 decimals ($ million unless stated).',
  items:[['Price offered ($m)',price,'$280 × 1.20.'],['Premium paid ($m)',paid,'$336 − $280.'],['Value of synergies ($m)',R(pvSyn),'$10 × 0.75 ÷ 9%.'],['Net synergy value after costs ($m)',R(net),'$83.33 − $15.'],['Value created for Alder ($m)',R(npv),'Net synergy value less premium.'],['Maximum premium (% of standalone value)',P(maxPrem),'$68.33 ÷ $280.'],['Share of net synergies paid to the seller (%)',P(share),'$56 ÷ $68.33.'],['Value created if only $6m of synergies are delivered ($m)',R(npvLow),'Downside case.']],
  w:['In 100 words or fewer: recommend whether Alder should proceed and how to protect value.',[['decision',2,'States proceed with conditions or not.'],['evidence',2,'Uses value created and the downside.'],['protection',2,'Suggests earn-out or conditions.']]]},
 x:{brief:'Build an M&A value test in Excel. Put standalone value, premium, synergies, tax, discount rate and integration cost in blue inputs. Calculate price, premium paid, synergy value, net synergies, value created, maximum premium, the seller\'s share and the break-even synergy. Then change synergies to $6 million and note the value created; restore $10 million.',
   acc:`Value created is ${R(npv)} ($m); maximum premium ${P(maxPrem)}%.`,key:{sheet:'Model',cells:[{cell:'B14',label:'Value created for the acquirer',expected:npv,tolerance:{abs:0.05}},{cell:'B16',label:'Maximum premium (decimal)',expected:maxPrem,tolerance:{abs:0.001}}]},scenario:{synergies:6,expectedValueCreated:npvLow}},
 exam:{title:'M&A arithmetic',items:[
  ['Standalone $100, premium 15%. Premium paid ($)?',15,'15% × $100.'],
  ['Synergy value $40, costs $5. Net synergies ($)?',35,'$40 − $5.'],
  ['Value created ($)?',20,'$35 − $15.'],
  ['Maximum premium (%)?',35,'$35 ÷ $100.']],
  w:['In 75 words or fewer: why is a high premium risky for the acquirer?',[['transfer',2,'Explains value passes to the seller.'],['execution',2,'Notes synergies may not be delivered.']]]}});
}

// ---------- Day 260 ----------
{ const e0=100, mult=8, lev=5, fcf=60, yrs=5; const run=(o={})=>{ const em=o.em??mult, exM=o.exM??8, lv=o.lev??lev, eX=o.eX??140; const ev=e0*em, debt=e0*lv, eq=ev-debt, dX=Math.max(0,debt-fcf*yrs); const eqX=eX*exM-dX; return {moic:eqX/eq,irr:Math.pow(eqX/eq,1/yrs)-1}; }; const b=run(), en=run({em:9}), ex=run({exM:7}), gr=run({eX:120}), lv=run({lev:4});
const sw=[['Entry multiple +1×',en.irr-b.irr],['Exit multiple −1×',ex.irr-b.irr],['Exit EBITDA −$20m',gr.irr-b.irr],['Leverage −1×',lv.irr-b.irr]];
add(260,'Interview drill: which assumption moves the return most?',{kind:'F',skills:['prep.tornado'],
 obj:['Rank the sensitivity of IRR to several assumptions, one at a time.','Explain why entry price and exit multiple have large effects.','Use the ranking to say where diligence effort should go.'],
 teach:[
  'A tornado analysis changes one assumption at a time and ranks the effects on the result. It answers the interview question "what matters most in this deal?" and tells the team where to spend diligence time. Use the paper LBO: EBITDA $100 million at 8×, debt 5×, cash flow $60 million a year, exit EBITDA $140 million at 8×, five years.',
  `Base case: MOIC ${R(b.moic,2)}×, IRR ${R(b.irr*100,1)}%. Entry multiple one turn higher (9×, same debt): equity rises to $400 million; IRR ${R(en.irr*100,1)}%, a change of ${R((en.irr-b.irr)*100,1)} points. Exit multiple one turn lower (7×): IRR ${R(ex.irr*100,1)}%, ${R((ex.irr-b.irr)*100,1)} points.`,
  `Exit EBITDA $20 million lower ($120 million): IRR ${R(gr.irr*100,1)}%, ${R((gr.irr-b.irr)*100,1)} points. Leverage one turn lower (4×, same cash flow): IRR ${R(lv.irr*100,1)}%, ${R((lv.irr-b.irr)*100,1)} points.`,
  `Ranking by the size of the effect: ${sw.slice().sort((a,c)=>Math.abs(c[1])-Math.abs(a[1])).map(x=>x[0]).join(', then ')}. Price at entry has the largest effect because the equity check is only 37.5% of the enterprise value, so each turn of price falls entirely on the equity.`,
  'Use the ranking in the answer: "The returns are most sensitive to the price we pay, which we control before we sign, and then to operating performance, which we can influence afterwards. So the priorities are price discipline and evidence for the EBITDA plan." Close by naming what you would do about the biggest risk.',
  `Worked example: base IRR 25.1%; paying one turn more takes it to 18.1% (a fall of 7.0 points), while exit EBITDA $20 million lower takes it to 20.5% (4.6 points).`],
 kc:[
  ['A tornado analysis changes:','One assumption at a time',['All assumptions','None','Only price'],'Isolates effects.'],
  ['The biggest effect is usually from:','Entry price',['Font size','Fees','Interest on cash'],'All of it falls on equity.'],
  ['A thin equity check makes returns:','More sensitive to price',['Less sensitive','Insensitive','Zero'],'Leverage effect.'],
  ['The ranking tells you:','Where to focus diligence',['Who to hire','Tax law','Fees'],'Priorities.'],
  ['Exit multiple is hard to control because:','It depends on the market at exit',['It is zero','Debt sets it','Tax sets it'],'External.'],
  ['The answer should end with:','What you would do about the biggest risk',['An apology','A question','Nothing'],'Action.']],
 case:{title:'Which assumption matters most?',scenario:'Base paper LBO: EBITDA $100m at 8×; debt 5×; cash flow $60m a year to repay debt; exit EBITDA $140m at 8× after five years. Change one assumption at a time. Round to 2 decimals.',
  items:[['Base IRR (%)',P(b.irr),'MOIC^(1/5) − 1.'],['IRR with a 9× entry (%)',P(en.irr),'Equity $400m.'],['IRR with a 7× exit (%)',P(ex.irr),'Lower exit value.'],['IRR with exit EBITDA of $120m (%)',P(gr.irr),'Lower growth.'],['IRR with 4× leverage (%)',P(lv.irr),'Larger equity check.'],['Change in IRR from the entry multiple (points)',R((en.irr-b.irr)*100),'9× IRR less base.'],['Change in IRR from the exit multiple (points)',R((ex.irr-b.irr)*100),'7× IRR less base.'],['Change in IRR from the exit EBITDA (points)',R((gr.irr-b.irr)*100),'Lower EBITDA IRR less base.']],
  w:['In 100 words or fewer: tell the committee which assumptions the return depends on most and what you would do.',[['ranking',2,'Ranks with numbers.'],['reason',2,'Explains why price matters most.'],['action',2,'Names an action on the top risk.']]]},
 x:{brief:'Build a tornado table in Excel. Put the base paper LBO inputs in blue cells. Write one row per variation (entry multiple +1×, exit multiple −1×, exit EBITDA −$20 million, leverage −1×) that recalculates IRR and the change from the base, and rank them with RANK. Then change the base exit multiple to 9× and note the base IRR; restore 8×.',
   acc:`Base IRR ${P(b.irr)}%; the entry multiple change moves IRR ${R((en.irr-b.irr)*100,1)} points.`,key:{sheet:'Model',cells:[{cell:'C12',label:'IRR with a 9x entry (decimal)',expected:en.irr,tolerance:{abs:0.0005}},{cell:'D12',label:'IRR with a 7x exit (decimal)',expected:ex.irr,tolerance:{abs:0.0005}}]},scenario:{exitMultiple:9,expectedIrr:run({exM:9}).irr}},
 exam:{title:'Tornado arithmetic',items:[
  ['Base IRR 25.1%, entry +1× gives 18.1%. Change (points)?',-7,'18.1 − 25.1.'],
  ['Exit 7× gives 21.1%. Change (points)?',-4,'21.1 − 25.1.'],
  ['Exit EBITDA $120m gives 20.5%. Change (points)?',-4.6,'20.5 − 25.1.'],
  ['Which is largest in size (1 = entry, 2 = exit multiple, 3 = EBITDA)?',1,'Largest absolute change.']],
  w:['In 75 words or fewer: why does entry price dominate returns in a leveraged deal?',[['equity',2,'Explains the thin equity check.'],['leverage',2,'Notes price changes fall on equity.']]]}});
}

// ---------- Day 261 ----------
{ const irr1=Math.pow(2,1/4)-1, irr2=Math.pow(3,1/5)-1, m3=Math.pow(1.25,3), m5=Math.pow(1.20,5); const yrsDbl=Math.log(2)/Math.log(1.15); const r72=72/15; const yr3x=Math.log(3)/Math.log(1.25); const netIrr=Math.pow(1.8,1/5)-1; const grossIrr=Math.pow(2.2222222,1/5)-1;
add(261,'Interview drill: IRR and MOIC conversions',{kind:'F',skills:['prep.irr_moic'],
 obj:['Convert between MOIC and IRR for a single exit cash flow.','Use the rule of 72 and logarithms to find time to double or triple.','Explain gross versus net returns in one sentence.'],
 teach:[
  'Private equity interviews often ask for quick conversions. With one investment and one exit, MOIC = (1 + IRR)^years. So IRR = MOIC^(1/years) − 1 and MOIC = (1 + IRR)^years. Know a handful of reference points cold.',
  `Examples: a 2.0× return over four years is an IRR of 2^(1/4) − 1 = ${R(irr1*100,1)}%. A 3.0× return over five years is ${R(irr2*100,1)}%. In the other direction, a 25% IRR for three years gives a MOIC of 1.25³ = ${R(m3,2)}×; a 20% IRR for five years gives ${R(m5,2)}×.`,
  `Time to double: the rule of 72 says years ≈ 72 ÷ rate. At 15% that is ${R(r72,1)} years; the exact answer is ln 2 ÷ ln 1.15 = ${R(yrsDbl,2)} years. To triple at 25%: ln 3 ÷ ln 1.25 = ${R(yr3x,2)} years.`,
  `Gross versus net: a fund that turns $900 million invested into $2,000 million has a gross multiple of ${R(2000/900,2)}× (${R(grossIrr*100,1)}% over five years), but after $100 million of fees and $200 million of carry investors net 1.8× on $1,000 million committed, ${R(netIrr*100,1)}% a year. Say: "gross is before fees and carry; net is what the investor keeps."`,
  'Mental shortcuts: 1.15^5 ≈ 2.0, 1.20^5 ≈ 2.5, 1.25^5 ≈ 3.0, 1.30^5 ≈ 3.7. A shorter hold raises IRR for the same MOIC; a longer hold lowers it. Dividends and add-on investments change the cash-flow pattern, so use the full cash-flow series (IRR function) rather than the formula.',
  `Worked example: 2.5× over 5 years: 2.5^(1/5) − 1 = 20.1%. Over 3 years the same multiple is 35.7%.`],
 kc:[
  ['MOIC equals:','(1 + IRR)^years for a single exit',['IRR × years','IRR + years','IRR ÷ years'],'Compounding.'],
  ['IRR equals:','MOIC^(1/years) − 1',['MOIC ÷ years','MOIC − years','MOIC × years'],'Inverse.'],
  ['Rule of 72 estimates:','Years to double',['Tax','Fees','Debt'],'72 ÷ rate.'],
  ['A shorter hold with the same MOIC gives:','A higher IRR',['A lower IRR','No IRR','A negative IRR'],'Time effect.'],
  ['Net returns are:','After fees and carry',['Before fees','Before tax only','Gross'],'What the investor keeps.'],
  ['With interim dividends you should use:','The IRR function on the full cash flows',['The MOIC formula only','Averages','The rule of 72'],'Timing matters.']],
 case:{title:'IRR and MOIC conversions',scenario:'Convert between IRR and MOIC for a single exit; use the rule of 72 and logarithms for doubling and tripling; compare gross and net. Round to 2 decimals.',
  items:[['IRR of a 2.0× return over four years (%)',P(irr1),'2^(1/4) − 1.'],['IRR of a 3.0× return over five years (%)',P(irr2),'3^(1/5) − 1.'],['MOIC of a 25% IRR for three years (x)',R(m3),'1.25³.'],['MOIC of a 20% IRR for five years (x)',R(m5),'1.20⁵.'],['Years to double at 15% by the rule of 72',R(r72),'72 ÷ 15.'],['Exact years to double at 15%',R(yrsDbl),'ln 2 ÷ ln 1.15.'],['Years to triple at 25%',R(yr3x),'ln 3 ÷ ln 1.25.'],['Net IRR of a fund that returns 1.8× on commitments over five years (%)',P(netIrr),'1.8^(1/5) − 1.']],
  w:['In 100 words or fewer: explain gross versus net returns and why IRR and MOIC both matter.',[['gross net',2,'Explains fees and carry.'],['IRR',2,'Explains timing.'],['MOIC',2,'Explains total multiple.']]]},
 x:{brief:'Build a conversion table in Excel. Put the MOIC and years in blue inputs and calculate IRR; put an IRR and years and calculate MOIC; calculate years to double with the rule of 72 and with LN. Then change the years in the first conversion to 3 and note the IRR; restore 4.',
   acc:`2.0x over 4 years is ${P(irr1)}%; 3.0x over 5 years is ${P(irr2)}%.`,key:{sheet:'Model',cells:[{cell:'B8',label:'IRR of 2.0x over 4 years (decimal)',expected:irr1,tolerance:{abs:0.0005}},{cell:'B12',label:'MOIC of 25% over 3 years',expected:m3,tolerance:{abs:0.005}}]},scenario:{years:3,expectedIrr:Math.pow(2,1/3)-1}},
 exam:{title:'Conversion arithmetic',items:[
  ['2.5× over 5 years. IRR (%)?',20.11,'2.5^(1/5) − 1.'],
  ['2.5× over 3 years. IRR (%)?',35.72,'2.5^(1/3) − 1.'],
  ['1.2⁵ is about (x)?',2.49,'1.2 compounded 5 times.'],
  ['Rule of 72 at 12%: years to double?',6,'72 ÷ 12.']],
  w:['In 75 words or fewer: why can the same MOIC give different IRRs?',[['time',2,'Explains the holding period.'],['compounding',2,'Notes IRR is an annual compound rate.']]]}});
}

// ---------- Day 262 (consulting) ----------
{ const r=.09, cash=500; const A={inv:300,cf:45}, B={inv:150,cf:27}; const vA=A.cf/r, vB=B.cf/r; const nA=vA-A.inv, nB=vB-B.inv; const piA=nA/A.inv, piB=nB/B.inv; const left=cash-A.inv-B.inv; const px=40, iv=46; const bbGain=left*(iv/px-1); const tot=nA+nB+bbGain; const irrA=A.cf/A.inv, irrB=B.cf/B.inv;
add(262,'Case drill: where should the cash go?',{kind:'C',skills:['prep.capital_allocation'],
 obj:['Rank investment options by NPV and profitability index.','Compare a buyback with an investment using intrinsic value.','Recommend an allocation of a fixed cash pile.'],
 teach:[
  'Capital allocation cases ask where a company should put its cash: reinvest, acquire, buy back shares or pay dividends. The test for each use is the same: does it earn more than the cost of capital? Rank options by NPV, and by the profitability index (NPV per dollar invested) when cash is limited.',
  `A company has $${cash} million and a cost of capital of ${R(r*100,0)}%. Option A, an acquisition, costs $${A.inv} million and earns $${A.cf} million a year in perpetuity: a return of ${R(irrA*100,0)}%, value $${A.cf} ÷ ${R(r,2)} = $${R(vA,0)} million, NPV $${R(nA,0)} million. Option B, an organic expansion, costs $${B.inv} million and earns $${B.cf} million a year (${R(irrB*100,0)}%): value $${R(vB,0)} million, NPV $${R(nB,0)} million.`,
  `Profitability index: A is $${R(nA,0)} ÷ $${A.inv} = ${R(piA,2)}; B is $${R(nB,0)} ÷ $${B.inv} = ${R(piB,2)}. B creates more value per dollar, but both beat the cost of capital and cash is enough for both, so do both: $${A.inv + B.inv} million.`,
  `The remaining $${left} million goes to a buyback if the shares trade below intrinsic value. With a price of $${px} and an estimated intrinsic value of $${iv}, each dollar spent buys $${R(iv/px,2)} of value: a gain of $${R(bbGain,1)} million on $${left} million. Total NPV of the plan: ${R(nA,0)} + ${R(nB,0)} + ${R(bbGain,1)} = $${R(tot,1)} million.`,
  'The recommendation: reinvest first where returns exceed the cost of capital, buy back shares only when they are below intrinsic value, and return any excess cash through dividends. Explain the risks: execution of the acquisition, the accuracy of the intrinsic value estimate and keeping a cash buffer.',
  `Worked example: project costs $100 and earns $12 a year forever at a 9% cost of capital: value $133.33; NPV $33.33; PI 0.33.`],
 kc:[
  ['The basic test for any use of cash is:','Does it earn more than the cost of capital?',['Does it look good?','Is it large?','Is it cheap?'],'NPV positive.'],
  ['Profitability index equals:','NPV ÷ investment',['NPV × investment','Investment ÷ NPV','IRR − WACC'],'Value per dollar.'],
  ['A buyback creates value when:','Shares trade below intrinsic value',['Shares trade above value','Cash is low','Debt is high'],'Buying cheap.'],
  ['A perpetuity is valued at:','Cash flow ÷ discount rate',['Cash flow × rate','Cash flow','Rate ÷ cash flow'],'Level payments forever.'],
  ['Excess cash with no good use should be:','Returned to shareholders',['Hidden','Wasted','Burned'],'Dividends or buybacks.'],
  ['A recommendation should name:','The main risks',['No risks','Only upside','Only costs'],'Honesty.']],
 case:{title:'Allocating $500 million',scenario:'Cost of capital 9%. Option A: acquisition costing $300m earning $45m a year in perpetuity. Option B: expansion costing $150m earning $27m a year in perpetuity. Remaining cash goes to a buyback at $40 a share with an intrinsic value estimate of $46. Round to 2 decimals ($ million unless stated).',
  items:[['Value of option A ($m)',R(vA),'$45 ÷ 9%.'],['NPV of option A ($m)',R(nA),'$500 − $300.'],['Value of option B ($m)',R(vB),'$27 ÷ 9%.'],['NPV of option B ($m)',R(nB),'$300 − $150.'],['Profitability index of A',R(piA),'$200 ÷ $300.'],['Profitability index of B',R(piB),'$150 ÷ $150.'],['Cash left for a buyback ($m)',left,'$500 − $300 − $150.'],['Total NPV of the plan ($m)',R(tot),'NPVs plus buyback gain.']],
  w:['In 100 words or fewer: recommend how to use the $500m and name the main risk.',[['allocation',2,'Allocates to the options with numbers.'],['reasoning',2,'Uses NPV or PI and intrinsic value.'],['risk',2,'Names a risk.']]]},
 x:{brief:'Build a capital allocation sheet in Excel. Put the cost of capital, cash, each option\'s investment and annual cash flow, the share price and intrinsic value in blue inputs. Calculate value, NPV and profitability index for each option, cash left, the buyback gain and the total NPV. Then change the cost of capital to 12% and note the NPV of option A; restore 9%.',
   acc:`NPV of A ${R(nA,0)}, NPV of B ${R(nB,0)}, total NPV ${R(tot,1)} ($m).`,key:{sheet:'Model',cells:[{cell:'B14',label:'NPV of option A',expected:nA,tolerance:{abs:0.1}},{cell:'B20',label:'Total NPV of the plan',expected:tot,tolerance:{abs:0.1}}]},scenario:{costOfCapital:.12,expectedNpvA:A.cf/.12-A.inv}},
 exam:{title:'Allocation arithmetic',items:[
  ['Project costs $100 and earns $12 a year at 9%. Value ($)?',133.33,'$12 ÷ 9%.'],
  ['NPV ($)?',33.33,'$133.33 − $100.'],
  ['Profitability index?',0.33,'$33.33 ÷ $100.'],
  ['Return on the project (%)?',12,'$12 ÷ $100.']],
  w:['In 75 words or fewer: why prefer reinvestment to a buyback when returns exceed the cost of capital?',[['value',2,'Explains reinvestment creates more value.'],['hurdle',2,'Notes the cost of capital test.']]]}});
}

// ---------- Day 263 ----------
{ const cashModel=120, ar=80, inv=60, ppe=400; const assets=cashModel+ar+inv+ppe+0; const ap=70, debt=200, re=375; const le=ap+debt+re; const imb=assets-le; const cashFixed=cashModel-15; const assetsFixed=cashFixed+ar+inv+ppe; const chk=assetsFixed-le; const half=imb/2;
add(263,'Interview drill: finding the error in a model',{kind:'F',skills:['prep.debugging'],
 obj:['Use the balance check to find a modeling error systematically.','Match the size of an imbalance to the item that caused it.','Fix the error and prove the model balances again.'],
 teach:[
  'Many modeling tests contain a deliberate error and ask you to find it. The balance check is the starting point: assets minus liabilities and equity should be zero in every period. If not, the size of the difference is a clue.',
  `The test file shows: cash $${cashModel} million, receivables $${ar} million, inventory $${inv} million and property, plant and equipment $${ppe} million: total assets $${assets} million. Payables $${ap} million, debt $${debt} million and equity $${re} million: total $${le} million. The imbalance is $${imb} million.`,
  `Step 1: look for an item equal to the imbalance. Net income this year is $50 million and the dividend is $15 million: the dividend equals the imbalance. Retained earnings rose by $35 million (net income less dividend) but cash was reduced by nothing: the cash flow statement omitted the dividend. Cash is overstated by $15 million.`,
  `Step 2: fix and check. Corrected cash is $${cashModel} − $15 = $${cashFixed} million; total assets $${assetsFixed} million; liabilities and equity $${le} million; check ${chk}. Always re-run the check after the fix.`,
  `Other patterns: if the imbalance is twice an item (here $${imb} would suggest $${R(half,1)}), a sign has been reversed on that item. If it equals a depreciation or capex number, look at the PP&E link. If it grows each year, a formula has been copied wrongly across the row. If it appears only in the first forecast year, the opening balance sheet link is wrong.`,
  `Worked example: assets $500, liabilities and equity $480. Imbalance $20. A $20 inventory increase was not deducted from cash: corrected cash is $20 lower, and the check returns to zero.`],
 kc:[
  ['The balance check should equal:','Zero in every period',['One','The profit','Cash'],'Assets = liabilities + equity.'],
  ['The first clue to an error is:','The size of the imbalance',['The color','The font','The date'],'Match it to an item.'],
  ['An imbalance equal to twice an item suggests:','A sign error on that item',['A missing item','A tax error','A date error'],'Reversed sign doubles the error.'],
  ['A growing imbalance suggests:','A formula copied wrongly across a row',['A one-off input','A tax change','A rounding error'],'Pattern.'],
  ['After a fix you should:','Re-run the check',['Close the file','Delete the check','Print it'],'Prove it works.'],
  ['A missing dividend on the cash flow statement:','Overstates cash',['Understates cash','Has no effect','Changes debt'],'Cash leaves with the dividend.']],
 case:{title:'Find the error',scenario:'Balance sheet: cash $120m, receivables $80m, inventory $60m, PP&E $400m; payables $70m, debt $200m, equity $375m. Net income $50m; dividend $15m was missing from the cash flow statement. Round to 2 decimals ($ million unless stated).',
  items:[['Total assets as modeled ($m)',assets,'$120 + $80 + $60 + $400.'],['Total liabilities and equity ($m)',le,'$70 + $200 + $375.'],['Imbalance ($m)',imb,'Assets less liabilities and equity.'],['Retained earnings change from net income and the dividend ($m)',35,'$50 − $15.'],['Corrected cash ($m)',cashFixed,'$120 − $15.'],['Corrected total assets ($m)',assetsFixed,'Cash falls by $15.'],['Balance check after the fix ($m)',chk,'Should be zero.'],['Size of a hypothetical sign-error item that would give this imbalance ($m)',R(half,1),'Imbalance ÷ 2.']],
  w:['In 100 words or fewer: explain how you would find and fix a balance sheet imbalance step by step.',[['check',2,'Starts with the balance check.'],['clue',2,'Uses the size of the imbalance.'],['verify',2,'Re-runs the check after the fix.']]]},
 x:{brief:'Build a balance check demonstration in Excel. Put the balance sheet items and the dividend in blue inputs. Calculate total assets, total liabilities and equity, the imbalance, half the imbalance, the corrected cash after deducting the dividend and the check after the fix. Then change the dividend to $10 million and note the corrected check; restore $15 million.',
   acc:`Imbalance ${imb} ($m); after the fix the check is ${chk}.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Imbalance',expected:imb},{cell:'B14',label:'Check after the fix',expected:chk,tolerance:{abs:0.001}}]},scenario:{dividend:10,expectedImbalance:imb}},
 exam:{title:'Debugging arithmetic',items:[
  ['Assets $500, liabilities and equity $480. Imbalance ($)?',20,'$500 − $480.'],
  ['Corrected cash if $20 was missed ($ change)?',-20,'Cash falls by $20.'],
  ['Corrected total assets ($)?',480,'$500 − $20.'],
  ['Hypothetical sign-error item size ($)?',10,'$20 ÷ 2.']],
  w:['In 75 words or fewer: why does a sign error produce an imbalance of twice the item?',[['double',2,'Explains the item is counted in the wrong direction.'],['difference',2,'Notes the difference is twice the size.']]]}});
}

// ---------- Day 264 (communication) ----------
{ const slot=10, qa=4, wpm=140, nSlides=6; const spk=slot-qa; const words=spk*wpm; const wps=words/nSlides; const secs=spk*60/nSlides; const c8=lboCo({mult:8}); const ev=c8.ev, eq=c8.equity;
add(264,'Mock investment committee presentation',{kind:'M',skills:['com.mock_ic'],
 obj:['Budget a ten-minute presentation with time for questions.','Choose the six slides and the one number for each.','Deliver the recommendation, return and risk within the time.'],
 teach:[
  `An IC slot is short: ${slot} minutes in total, of which ${qa} are for questions. That leaves ${spk} minutes to present, about ${words} words at a pace of ${wpm} words a minute. With ${nSlides} slides that is ${R(wps,0)} words, or ${R(secs,0)} seconds, per slide. Plan to the clock, not to the material.`,
  `The six slides: 1 recommendation and terms; 2 business and thesis; 3 financials and cash generation; 4 returns and sensitivities; 5 risks and mitigations; 6 next steps. Each slide has one number the committee should remember: the bid ($${R(ev,0)} million at 8.0× EBITDA); the thesis driver; cash conversion; the return (${R(c8.irr*100,1)}% gross, ${R(c8.irrNet*100,1)}% after incentives on equity of $${R(eq,0)} million); the downside (the sponsor gets its money back unless EBITDA falls ${R(-c8.breakEvenGrowth*100,1)}% a year); the timetable.`,
  'Open with the ask: "We are asking for approval to bid $640 million for Thornfield." Never build up to the recommendation; the committee should know what they are deciding before they hear why. End on the next steps and the decision requested, not on a summary of everything.',
  'Rehearse with a timer. If you run over in practice, cut a slide rather than speak faster. Prepare the three hardest questions and have a one-sentence answer ready for each. Leave the questions period for questions: do not use it to finish your presentation.',
  'Delivery: look at the committee, not the screen; speak in short sentences; say numbers once and clearly; pause after the recommendation. If a question exposes a gap, acknowledge it, give what you know and promise the rest by a stated time.',
  `Worked example: a 15-minute slot with 5 minutes of questions leaves 10 minutes, 1,400 words at 140 words a minute; across 5 slides that is 280 words, or two minutes, per slide.`],
 kc:[
  ['Presentation time equals:','Slot minus question time',['Slot plus questions','Questions only','Slot'],'Plan to the clock.'],
  ['The recommendation should come:','First',['Last','Never','Midway'],'Committee needs the ask.'],
  ['If you run over in practice you should:','Cut content',['Speak faster','Add slides','Ignore the clock'],'Respect time.'],
  ['Each slide should carry:','One number to remember',['Ten numbers','No numbers','A paragraph'],'Focus.'],
  ['The questions period is for:','Questions',['Finishing the presentation','Breaks','Closing'],'Do not borrow time.'],
  ['If you lack an answer you should:','Acknowledge it and promise a time',['Guess','Dodge','Argue'],'Credibility.']],
 case:{title:'Budgeting the IC slot and the numbers',scenario:'A 10-minute slot with 4 minutes for questions; speaking pace 140 words a minute; 6 slides. The recommendation is a bid of 8.0× on EBITDA of $80m for Thornfield Packaging (see the Module 8 project: debt 4.5×, fees 2%, 5% growth, exit at 8.5×, 10% management incentive). Round to 2 decimals.',
  items:[['Presenting time (minutes)',spk,'10 − 4.'],['Word budget',words,'6 × 140.'],['Words per slide',R(wps,0),'840 ÷ 6.'],['Seconds per slide',R(secs,0),'360 ÷ 6.'],['Enterprise value at the bid ($m)',R(ev),'8.0 × $80.'],['Equity check ($m)',R(eq),'Uses less $360m of debt.'],['Gross IRR at the bid (%)',P(c8.irr),'Exit at 8.5×.'],['Sponsor IRR after incentives (%)',P(c8.irrNet),'After the MIP.']],
  w:['Write the opening 60 words you would say to the committee: the ask, the return and the key risk.',[['ask',2,'States the bid and decision requested.'],['return',2,'States the return.'],['risk',2,'States the key risk.']]]},
 x:{brief:'Build a presentation timing sheet in Excel. Put the slot length, question time, speaking pace and number of slides in blue inputs. Calculate presenting time, the word budget, words and seconds per slide. Add the bid enterprise value and equity check from EBITDA and the multiple. Then change the question time to 5 minutes and note the word budget; restore 4.',
   acc:`Word budget ${words}; ${R(wps,0)} words per slide.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Word budget',expected:words},{cell:'B12',label:'Seconds per slide',expected:secs,tolerance:{abs:0.5}}]},scenario:{questionMinutes:5,expectedWords:(slot-5)*wpm}},
 exam:{title:'IC timing arithmetic',items:[
  ['15-minute slot, 5 minutes of questions. Presenting time (minutes)?',10,'15 − 5.'],
  ['At 140 words a minute, word budget?',1400,'10 × 140.'],
  ['Five slides. Words per slide?',280,'1,400 ÷ 5.'],
  ['Minutes per slide?',2,'10 ÷ 5.']],
  w:['In 75 words or fewer: why open with the ask in a committee presentation?',[['decision',2,'Explains the committee must know the decision.'],['time',2,'Notes it saves time.']]]}});
}

// ---------- Day 265 (consulting) ----------
{ const mkt=120, share=[.03,.05,.08,.08,.08], cm=.35, fix=1.6, inv=3.0, r=.10; const rev=share.map(s=>s*mkt); const prof=rev.map(x=>x*cm-fix); const pv=prof.map((p,i)=>p/Math.pow(1+r,i+1)); const npv=pv.reduce((a,b)=>a+b,0)-inv; const be=fix/(mkt*cm); const mos=1-be/.08; let cum=-inv, pay=null; prof.forEach((p,i)=>{ cum+=p; if(pay===null&&cum>=0) pay=i+1; }); const cum5=prof.reduce((a,b)=>a+b,0)-inv;
add(265,'Case drill: should the company enter a new market?',{kind:'C',skills:['prep.market_entry'],
 obj:['Build a five-year entry model from market size, share ramp, margin and fixed cost.','Compute NPV, break-even share and payback.','Recommend entry, delay or no entry with conditions.'],
 teach:[
  'Market entry cases ask whether a company should enter a new market. Check four things: the market is attractive, the company can win, the economics work and the risks are manageable. The economics are a small model: revenue from market size × share, contribution margin, fixed costs, upfront investment, discounted at the cost of capital.',
  `A regional supplier considers entering a city with a market of $${mkt} million. Share ramps ${share.map(s=>R(s*100,0)+'%').join(', ')} over five years. Contribution margin is ${R(cm*100,0)}%, fixed costs $${fix} million a year, investment $${inv} million upfront, discount rate ${R(r*100,0)}%. Revenue is ${rev.map(x=>'$'+R(x,1)+'m').join(', ')}.`,
  `Profit after fixed costs is ${prof.map(x=>(x<0?'−$':'$')+R(Math.abs(x),2)+'m').join(', ')}. Year 1 is a loss while the business ramps. Present values sum to $${R(pv.reduce((a,b)=>a+b,0),2)} million; less the $${inv} million investment, NPV is $${R(npv,2)} million. Cumulative profit over five years is $${R(cum5,2)} million; payback ${pay===null?'does not occur in five years':'occurs in year '+pay}.`,
  `Break-even share: fixed costs ÷ (market × contribution margin) = $${fix} ÷ ($${mkt} × ${R(cm,2)}) = ${R(be*100,2)}%. At the planned 8% share the business has a margin of safety of ${R(mos*100,0)}%. The risk is the ramp: if share reaches only 3% (below break-even) the entry loses money every year.`,
  'Recommend with conditions: enter if the share ramp can be supported by evidence (signed anchor customers, a pipeline), stage the investment to limit the downside, and set a review point at the end of year 2 with a stop rule: if share is below 3% then, exit. Name competitor response as the main risk.',
  `Worked example: market $50 million, share 10%, margin 25%, fixed cost $1.0 million: profit = 50 × 0.10 × 0.25 − 1.0 = $0.25 million; break-even share 8.0%.`],
 kc:[
  ['A market entry case checks:','Attractiveness, ability to win, economics and risk',['Name and logo','Only size','Only cost'],'Four tests.'],
  ['Revenue equals:','Market size × share',['Share ÷ size','Size − share','Margin × cost'],'Basic driver.'],
  ['Break-even share equals:','Fixed cost ÷ (market × contribution margin)',['Market ÷ fixed cost','Margin ÷ share','Cost ÷ revenue'],'Share to cover fixed cost.'],
  ['A stop rule is:','A pre-agreed exit trigger',['A penalty','A budget','A fee'],'Limits losses.'],
  ['Staging the investment:','Limits the downside',['Raises costs','Ignores risk','Doubles share'],'Option value.'],
  ['The main external risk is usually:','Competitor response',['Weather','Accounting','Logo'],'Reaction to entry.']],
 case:{title:'Entering a new city',scenario:'Market $120m; share 3%, 5%, 8%, 8%, 8% in years 1 to 5; contribution margin 35%; fixed costs $1.6m a year; upfront investment $3.0m; discount rate 10%. Round to 2 decimals ($ million unless stated).',
  items:[['Year 1 revenue ($m)',R(rev[0]),'3% × $120.'],['Year 3 revenue ($m)',R(rev[2]),'8% × $120.'],['Year 1 profit after fixed costs ($m)',R(prof[0]),'$1.26 − $1.60.'],['Year 3 profit after fixed costs ($m)',R(prof[2]),'$3.36 − $1.60.'],['Cumulative profit over five years, before the investment ($m)',R(prof.reduce((a,b)=>a+b,0)),'Sum of the five profits.'],['NPV after the investment ($m)',R(npv),'Discounted profits less $3.0m.'],['Break-even share (%)',P(be),'$1.6 ÷ ($120 × 0.35).'],['Margin of safety at an 8% share (%)',P(mos),'1 − break-even ÷ 8%.']],
  w:['In 100 words or fewer: recommend whether to enter, with conditions and a stop rule.',[['decision',2,'States enter, delay or no.'],['economics',2,'Uses NPV or break-even share.'],['conditions',2,'Gives conditions and a stop rule.']]]},
 x:{brief:'Build a market entry model in Excel. Put market size, the share ramp, contribution margin, fixed cost, investment and discount rate in blue inputs. Calculate revenue, profit after fixed costs, present values, NPV, cumulative profit, break-even share and margin of safety. Then change the year 3 to 5 share to 5% and note the NPV; restore 8%.',
   acc:`NPV is ${R(npv)} ($m); break-even share ${P(be)}%.`,key:{sheet:'Model',cells:[{cell:'B16',label:'NPV',expected:npv,tolerance:{abs:0.05}},{cell:'B18',label:'Break-even share (decimal)',expected:be,tolerance:{abs:0.0005}}]},scenario:{lateShare:.05,expectedNpv:(()=>{const sh=[.03,.05,.05,.05,.05]; return sh.reduce((a,s,i)=>a+(s*mkt*cm-fix)/Math.pow(1.1,i+1),0)-inv;})()}},
 exam:{title:'Market entry arithmetic',items:[
  ['Market $50m, share 10%, margin 25%. Contribution ($m)?',1.25,'50 × 0.10 × 0.25.'],
  ['Fixed cost $1.0m. Profit ($m)?',0.25,'$1.25 − $1.00.'],
  ['Break-even share (%)?',8,'$1.0 ÷ ($50 × 0.25).'],
  ['Margin of safety at 10% (%)?',20,'1 − 8% ÷ 10%.']],
  w:['In 75 words or fewer: why attach a stop rule to a market entry?',[['loss limit',2,'Explains it limits losses.'],['discipline',2,'Notes it avoids escalation.']]]}});
}

// ---------- Day 266 ----------
{ const dep=100, tx=.30; const shield=dep*tx; const mc=800, debt=300, cash=100, ebitda=100; const ev=mc+debt-cash; const evx=ev/ebitda; const w=.6*.10+.4*.05*(1-.20); const tv=50*1.03/(.08-.03); const moic=500/200, irr=Math.pow(moic,1/5)-1; const dscr=150/120;
add(266,'Mock technical interview: rapid-fire round',{kind:'F',skills:['prep.mock_technical'],
 obj:['Answer eight technical questions in the format: formula, numbers, answer, sense check.','Keep arithmetic clean under time pressure.','Know when an answer should make you pause.'],
 teach:[
  'In a technical round the interviewer fires short questions and watches how you answer. A reliable format: say the formula, put in the numbers, give the answer, and add a sense check. It takes ten seconds longer and removes most careless errors.',
  `Q1 Depreciation of $${dep} million at a 30% tax rate: the tax shield is $${dep} × 30% = $${shield} million. Q2 Market cap $${mc} million, debt $${debt} million, cash $${cash} million, EBITDA $${ebitda} million: enterprise value $${ev} million, ${R(evx,1)}× EBITDA.`,
  `Q3 Equity 60% at a 10% cost, debt 40% at 5% before tax with a 20% tax rate: WACC = 0.6 × 10% + 0.4 × 5% × 0.8 = ${R(w*100,1)}%. Q4 Free cash flow $50 million growing 3% with a discount rate of 8%: terminal value $50 × 1.03 ÷ 5% = $${R(tv,0)} million.`,
  `Q5 An all-stock deal where the acquirer has a P/E of 20× and pays 25×: dilutive, because the acquirer pays more per dollar of earnings than the market pays for its own. Q6 Equity of $200 million grows to $500 million in five years: MOIC ${R(moic,1)}×, IRR ${R(irr*100,1)}%. Q7 A 5% coupon bond priced at par has a yield of 5%. Q8 Cash flow available for debt service $150 million over debt service $120 million: DSCR ${R(dscr,2)}×.`,
  'Sense checks: a tax shield is always smaller than the expense; EV/EBITDA for a typical industrial is 6× to 12×; WACC is between the cost of debt and the cost of equity; terminal value is usually many multiples of the final year\'s cash flow; IRR for 2.5× in five years is about 20%.',
  `Worked example: Q: "Debt $200, cash $50, market cap $400, EBITDA $50?" A: "Enterprise value is 400 + 200 − 50 = $550 million, 11.0× EBITDA; sensible for a steady business."`],
 kc:[
  ['A tax shield from depreciation equals:','Depreciation × tax rate',['Depreciation ÷ tax','Depreciation + tax','Tax only'],'Tax saved.'],
  ['Enterprise value equals:','Market cap + debt − cash',['Market cap − debt','Debt + cash','Cash only'],'Operating value.'],
  ['WACC lies between:','The costs of debt and equity',['0 and 1','Debt and tax','Cash and EBITDA'],'Weighted average.'],
  ['An all-stock deal is dilutive when:','The acquirer\'s P/E is lower than the P/E paid',['The acquirer P/E is higher','Debt is zero','Tax is high'],'Pays more per dollar of earnings.'],
  ['A good answer format is:','Formula, numbers, answer, sense check',['Answer only','Story only','Question back'],'Catches errors.'],
  ['DSCR below 1.0× means:','Cash flow does not cover debt service',['Excess cash','No debt','Zero tax'],'Shortfall.']],
 case:{title:'Eight quick questions',scenario:'Answer each as you would in an interview, with the format formula, numbers, answer. Round to 2 decimals.',
  items:[['Tax shield on depreciation of $100m at 30% ($m)',shield,'$100 × 30%.'],['Enterprise value ($m)',ev,'$800 + $300 − $100.'],['EV/EBITDA (x)',R(evx),'$1,000 ÷ $100.'],['WACC (%)',P(w),'0.6 × 10% + 0.4 × 5% × 0.8.'],['Terminal value ($m)',R(tv),'$50 × 1.03 ÷ 5%.'],['MOIC (x)',moic,'$500 ÷ $200.'],['IRR over five years (%)',P(irr),'2.5^(1/5) − 1.'],['DSCR (x)',R(dscr),'$150 ÷ $120.']],
  w:['In 100 words or fewer: choose one of the eight questions and give the answer aloud in the four-step format.',[['format',2,'Uses formula, numbers, answer, check.'],['accuracy',2,'Arithmetic is correct.'],['sense check',2,'Adds a sensible check.']]]},
 x:{brief:'Build a one-sheet quick-fire calculator in Excel with the eight questions as rows. Put the inputs for each in blue cells and write the answer as a formula with a short label. Then change the tax rate in Q1 to 25% and note the shield; restore 30%.',
   acc:`Tax shield ${shield}; EV ${ev}; WACC ${P(w)}%.`,key:{sheet:'Model',cells:[{cell:'B6',label:'Enterprise value',expected:ev},{cell:'B9',label:'WACC (decimal)',expected:w,tolerance:{abs:0.0005}}]},scenario:{taxRate:.25,expectedShield:dep*.25}},
 exam:{title:'Quick-fire arithmetic',items:[
  ['Market cap $400, debt $200, cash $50. EV ($)?',550,'$400 + $200 − $50.'],
  ['EBITDA $50. EV/EBITDA (x)?',11,'$550 ÷ $50.'],
  ['Depreciation $60 at 25% tax. Shield ($)?',15,'$60 × 25%.'],
  ['Equity $100 grows to $300 in four years. MOIC (x)?',3,'$300 ÷ $100.']],
  w:['In 75 words or fewer: why add a sense check to every technical answer?',[['errors',2,'Explains it catches careless errors.'],['credibility',2,'Notes it shows understanding.']]]}});
}

// ---------- Day 267 project: Marlow Tools valuation pack ----------
export function packCo(o={}){
  const b={rev0:800,growth:.06,ebitdaM:.15,daPct:.05,capexPct:.06,nwcPct:.10,tax:.25,rf:.04,beta:1.1,erp:.055,kd:.06,E:900,D:300,cash:50,g:.02,shares:40,compsMid:9.0,compsLo:8.0,compsHi:10.0,lboEntry:8.5,lboLev:4.5,lboFee:.02,lboRate:.08,lboConv:.55,years:5,...o};
  const rev=[],fcf=[]; let prev=b.rev0;
  for(let t=1;t<=5;t++){ const r=b.rev0*Math.pow(1+b.growth,t); const ebitda=r*b.ebitdaM, da=r*b.daPct, ebit=ebitda-da, nopat=ebit*(1-b.tax), capex=r*b.capexPct, dN=b.nwcPct*(r-prev); rev.push(r); fcf.push(nopat+da-capex-dN); prev=r; }
  const ebitda0=b.rev0*b.ebitdaM, ke=f.capm(b.rf,b.beta,b.erp), wacc=f.wacc({E:b.E,D:b.D,ke,kd:b.kd,tax:b.tax});
  const d=f.dcf({fcfs:fcf,r:wacc,g:b.g}), dLo=f.dcf({fcfs:fcf,r:wacc+.01,g:b.g}), dHi=f.dcf({fcfs:fcf,r:wacc-.01,g:b.g});
  const netDebt=b.D-b.cash, equity=d.ev-netDebt, perShare=equity/b.shares;
  const compsEv=b.compsMid*ebitda0, compsLo=b.compsLo*ebitda0, compsHi=b.compsHi*ebitda0;
  const low=Math.min(dLo.ev,compsLo), high=Math.max(dHi.ev,compsHi);
  const lbo=(m)=>{ const ev=ebitda0*m, fees=ev*b.lboFee, debt0=ebitda0*b.lboLev, eq=ev+fees-debt0; const rows=f.lboSchedule({ebitda0,growth:b.growth,debt0,rate:b.lboRate,tax:b.tax,conv:b.lboConv,years:b.years}); const last=rows[rows.length-1]; const exitEq=last.ebitda*b.lboEntry-last.debt; return {ev,eq,exitEq,moic:exitEq/eq,irr:Math.pow(exitEq/eq,1/b.years)-1}; };
  const l=lbo(b.lboEntry); const atp=f.goalSeek(m=>lbo(m).irr,5,12,.20);
  return {b,rev,fcf,ebitda0,ke,wacc,dcf:d,dcfLo:dLo,dcfHi:dHi,netDebt,equity,perShare,compsEv,compsLo,compsHi,low,high,lbo:l,atp,lboAt:lbo};
}
{ const c=packCo();
add(267,'Module 9 project: the Marlow Tools valuation pack',{kind:'F',skills:['prep.project'],
 obj:['Produce a one-page valuation pack combining DCF, comps and a buyout check.','Show a football-field range and the ability-to-pay ceiling.','Present the result as the number, the range, the drivers and a recommendation.'],
 teach:[
  'This project is the analyst\'s core deliverable: a valuation pack for a client. Marlow Tools (fictional) has revenue of $800 million growing 6% a year, an EBITDA margin of 15% (EBITDA $' + c.ebitda0 + ' million), depreciation of 5% and capex of 6% of revenue, working capital of 10% of revenue and a 25% tax rate. It has $300 million of debt and $50 million of cash; market value of equity is $900 million with 40 million shares.',
  `Cash flow and cost of capital: free cash flow is $${R(c.fcf[0],1)} million in year 1 rising to $${R(c.fcf[4],1)} million in year 5. The cost of equity from CAPM (risk-free 4%, beta 1.1, risk premium 5.5%) is ${R(c.ke*100,2)}%; after-tax debt costs 4.5%; WACC is ${R(c.wacc*100,2)}%.`,
  `DCF: with 2% terminal growth, enterprise value is $${R(c.dcf.ev,0)} million, ${R(c.dcf.tvShare*100,0)}% of it from the terminal value. Less net debt of $${c.netDebt} million, equity is $${R(c.equity,0)} million, or $${R(c.perShare,2)} a share. One point either way on WACC gives $${R(c.dcfLo.ev,0)} million to $${R(c.dcfHi.ev,0)} million.`,
  `Comps: peers at 8×, 9× and 10× EBITDA give $${R(c.compsLo,0)} million, $${R(c.compsEv,0)} million and $${R(c.compsHi,0)} million. The football-field range across DCF (±1 point of WACC) and comps is $${R(c.low,0)} million to $${R(c.high,0)} million.`,
  `Buyout check: a sponsor buying at ${c.b.lboEntry}× ($${R(c.lbo.ev,0)} million) with 4.5× debt and exiting at the same multiple earns ${R(c.lbo.moic,2)}× and ${R(c.lbo.irr*100,1)}%. The highest price for a 20% IRR is ${R(c.atp,2)}×, $${R(c.atp*c.ebitda0,0)} million: a financial buyer\'s ceiling is below the DCF value, so a strategic buyer is the likelier source of a premium.`,
  `Worked example of the summary: "Marlow is worth about $${R(c.dcf.ev,0)} million, a range of $${R(c.low,0)} to $${R(c.high,0)} million. WACC and terminal growth drive it. A sponsor could pay up to $${R(c.atp*c.ebitda0,0)} million for a 20% return; I would approach strategic buyers first."`],
 kc:[
  ['The core of a valuation pack is:','Several methods and a range',['One method only','One number','Only comps'],'Triangulation.'],
  ['A football field shows:','Ranges from each method',['A single price','Sports scores','Tax'],'Visual summary.'],
  ['A sponsor\'s ability to pay depends on:','The target return and financing',['The logo','Tax law only','The share price only'],'Reverse LBO.'],
  ['A strategic buyer may pay more than a sponsor because of:','Synergies',['Debt','Fees','Tax'],'Extra value.'],
  ['The summary should lead with:','The number and range',['The method','The history','The appendix'],'Answer first.'],
  ['Terminal value share shows:','How much of value is long-run',['Debt','Tax','Fees'],'Sensitivity to terminal assumptions.']],
 case:{title:'Valuation pack for Marlow Tools',scenario:'Revenue $800m growing 6%; EBITDA margin 15%; depreciation 5%, capex 6% and working capital 10% of revenue; tax 25%. Risk-free 4%, beta 1.1, equity risk premium 5.5%, debt $300m at 6%, equity $900m; terminal growth 2%; cash $50m; 40m shares. Comps 8×, 9×, 10× EBITDA. Buyout: 8.5× entry and exit, 4.5× debt, 8% rate, 2% fees, 55% cash conversion. Round to 2 decimals ($ million unless stated).',
  items:[['Year 1 revenue ($m)',R(c.rev[0]),'$800 × 1.06.'],['Year 1 free cash flow ($m)',R(c.fcf[0]),'NOPAT + D&A − capex − ΔNWC.'],['WACC (%)',P(c.wacc),'Weighted cost of equity and after-tax debt.'],['DCF enterprise value ($m)',R(c.dcf.ev),'Discounted cash flows plus terminal value.'],['Equity value per share ($)',R(c.perShare),'(EV − net debt) ÷ 40.'],['Comps enterprise value at 9× ($m)',R(c.compsEv),'9 × $120.'],['Football field low ($m)',R(c.low),'Lowest of the method ranges.'],['Football field high ($m)',R(c.high),'Highest of the method ranges.'],['Buyout IRR at 8.5× (%)',P(c.lbo.irr),'MOIC^(1/5) − 1.'],['Highest entry multiple for a 20% IRR (x)',R(c.atp),'Solved by goal seek.']],
  w:['In 100 words or fewer: write the summary for the client: the number, the range, the two drivers and who is likely to pay most.',[['number',2,'States value and range.'],['drivers',2,'Names the drivers.'],['buyers',2,'Compares sponsor ceiling and strategic buyers.']]]},
 x:{brief:'Build the Marlow valuation pack in Excel: assumptions block, five-year free cash flow, WACC, DCF with a terminal value, equity bridge and value per share, comps, a football-field table (low, base, high for each method), and a buyout check with ability to pay. Then change the beta to 1.3 and note the DCF value per share; restore 1.1.',
   acc:`DCF value is ${R(c.dcf.ev,0)} ($m); per share ${R(c.perShare)}.`,key:{sheet:'Model',cells:[{cell:'B40',label:'DCF enterprise value',expected:c.dcf.ev,tolerance:{abs:0.5}},{cell:'B44',label:'Value per share',expected:c.perShare,tolerance:{abs:0.02}}]},scenario:{beta:1.3,expectedPerShare:packCo({beta:1.3}).perShare}},
 exam:{title:'Project arithmetic',items:[
  ['Revenue $800 at 15% margin. EBITDA ($)?',120,'15% × $800.'],
  ['Comps 9×. Enterprise value ($)?',1080,'9 × $120.'],
  ['Net debt $250. Equity value ($)?',830,'$1,080 − $250.'],
  ['Shares 40. Value per share ($)?',20.75,'$830 ÷ 40.']],
  w:['In 75 words or fewer: why present a range rather than one value?',[['uncertainty',2,'Explains assumptions are uncertain.'],['credibility',2,'Notes a range is more honest and useful.']]]}});
}
