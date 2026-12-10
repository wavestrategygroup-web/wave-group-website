// Module 8: Leveraged finance and private equity (days 211-240). Days 211-237 authored here; 238-240 are generated review/exam days. All companies are fictional. Keys computed from academy/engine/fin.mjs.
import {L} from './dsl.mjs';
import * as f from '../../academy/engine/fin.mjs';
const R=(x,d=2)=>f.round(x,d), P=(x,d=2)=>f.round(x*100,d), $=n=>'$'+Math.round(n).toLocaleString('en-US');
export const lessons=[];
const add=(...a)=>lessons.push(L(...a));
// Shared base case: Kestrel Components (fictional) -- EBITDA 100, bought at 9.0x with 5.0x leverage.
const base={e0:100,mult:9,lev:5,feePct:.02,growth:.06,rate:.0755,tax:.25,conv:.5,years:5};
export function kestrel(o={}){
  const b={...base,...o}; const ev=b.e0*b.mult, fees=ev*b.feePct, debt0=b.e0*b.lev, uses=ev+fees, equity=uses-debt0;
  const rows=f.lboSchedule({ebitda0:b.e0,growth:b.growth,debt0,rate:b.rate,tax:b.tax,conv:b.conv,years:b.years});
  const last=rows[rows.length-1]; const exitMult=o.exitMult??b.mult; const exitEv=last.ebitda*exitMult, exitEquity=exitEv-last.debt;
  return {b,ev,fees,debt0,uses,equity,rows,exitEbitda:last.ebitda,exitDebt:last.debt,exitMult,exitEv,exitEquity,moic:exitEquity/equity,irr:Math.pow(exitEquity/equity,1/b.years)-1};
}

// ---------- Day 211 ----------
{ const k=kestrel(); const sen=350, jun=150; const iS=sen*.065, iJ=jun*.10; const blend=(iS+iJ)/(sen+jun); const eqPct=k.equity/k.uses;
add(211,'How a leveraged buyout works: sources and uses',{kind:'F',skills:['lbo.sources_uses'],
 obj:['Explain why a sponsor uses debt to buy a company.','Build a sources and uses table that balances.','Calculate leverage, equity share and blended interest cost.'],
 teach:[
  'A leveraged buyout (LBO) is the purchase of a company funded mostly with borrowed money, secured on the target\'s own cash flows and assets. A private equity sponsor puts in a smaller equity check; lenders supply the rest. If the business repays debt from its cash flow, the equity is worth more at exit even if the business does not grow, because the sponsor owns the same enterprise value with less debt.',
  `Every deal starts with a sources and uses table. Uses are what the money buys: the purchase of the business (enterprise value) plus transaction fees. Sources are where the money comes from: debt tranches and sponsor equity, with equity the balancing item. Take Kestrel Components (fictional), EBITDA $${k.b.e0} million, bought at ${k.b.mult}× for an enterprise value of $${k.ev} million. Fees of 2% add $${k.fees} million, so uses are $${k.uses} million.`,
  `The sponsor raises debt of ${k.b.lev}× EBITDA, $${k.debt0} million: a senior loan of $${sen} million at 6.5% and a junior (second lien) loan of $${jun} million at 10%. Equity is the balance: $${k.uses} − $${k.debt0} = $${k.equity} million, ${R(eqPct*100,1)}% of the total funding. Sources equal uses by construction.`,
  `Annual interest is $${R(iS,2)} million on the senior loan plus $${R(iJ,2)} million on the junior loan, $${R(iS+iJ,2)} million in all, a blended rate of ${R(blend*100,2)}%. EBITDA covers interest ${R(k.b.e0/(iS+iJ),2)}×. High leverage works only if this coverage is comfortable: the debt is serviced from the business, not from the sponsor.`,
  'Leverage magnifies outcomes in both directions. A small rise in enterprise value is a large percentage gain on a thin equity check, but a fall of the same size can wipe the equity out. Lenders therefore limit leverage to what the cash flows can carry, and sponsors look for stable, cash-generative businesses.',
  `Worked example: EBITDA $50 bought at 8× is an enterprise value of $400. With fees of $8 and debt of 4× ($200), uses are $408 and equity is $208, or 51.0% of funding. Interest at 8% is $16, covered 3.1× by EBITDA.`],
 kc:[
  ['In a sources and uses table, the balancing item is usually:','Sponsor equity',['Senior debt','Fees','Interest'],'Debt is sized by lenders; equity fills the rest.'],
  ['Uses of funds include:','Purchase price and fees',['Dividends','Depreciation','Tax refunds'],'What the money pays for.'],
  ['An LBO sponsor uses debt mainly to:','Reduce the equity check and magnify returns',['Avoid all risk','Avoid tax entirely','Raise EBITDA'],'Leverage magnifies equity returns.'],
  ['Debt in an LBO is serviced from:','The target\'s own cash flow',['The sponsor\'s salary','New equity each year','Dividends'],'The business repays its own acquisition debt.'],
  ['Interest cover is:','EBITDA ÷ interest',['Interest ÷ EBITDA','Debt ÷ equity','Equity ÷ EV'],'Measures capacity to service debt.'],
  ['Leverage magnifies:','Gains and losses',['Gains only','Losses only','Neither'],'Thin equity moves a lot either way.']],
 case:{title:'Kestrel Components: sources and uses',scenario:'EBITDA $100m bought at 9.0×; fees 2% of enterprise value; debt of 5.0× EBITDA made up of a $350m senior loan at 6.5% and a $150m junior loan at 10%. Round to 2 decimals ($ million unless stated).',
  items:[['Enterprise value ($m)',k.ev,'$100 × 9.0.'],['Transaction fees ($m)',k.fees,'2% × $900.'],['Total uses ($m)',k.uses,'EV plus fees.'],['Total debt ($m)',k.debt0,'5.0 × $100.'],['Sponsor equity ($m)',k.equity,'Uses less debt.'],['Equity as a share of total funding (%)',P(eqPct),'$418 ÷ $918.'],['Annual interest ($m)',R(iS+iJ,2),'$22.75 + $15.00.'],['EBITDA ÷ interest (x)',R(k.b.e0/(iS+iJ)),'$100 ÷ $37.75.']],
  w:['In 100 words or fewer: explain to a non-finance director why a sponsor borrows $500m to buy a $900m business, and what the main risk is.',[['mechanism',2,'Explains debt reduces equity check and magnifies return.'],['serviceability',2,'Notes cash flow repays the debt.'],['risk',2,'Names the downside: thin equity can be wiped out.']]]},
 x:{brief:'Build a sources and uses table in Excel. Put EBITDA, the entry multiple, the fee percentage, the leverage multiple and the two loans (amount and rate) in blue inputs. Calculate enterprise value, fees, total uses, total debt, equity, equity share, blended rate, interest and interest cover. Then change the entry multiple to 10× and note the equity check; restore 9×.',
   acc:`Equity is ${k.equity} ($m) and interest cover is ${R(k.b.e0/(iS+iJ))}x.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Sponsor equity',expected:k.equity},{cell:'B16',label:'Interest cover',expected:k.b.e0/(iS+iJ),tolerance:{abs:0.01}}]},scenario:{entryMultiple:10,expectedEquity:100*10*1.02-500}},
 exam:{title:'Sources and uses arithmetic',items:[
  ['EBITDA $50 at 8×. Enterprise value ($)?',400,'$50 × 8.'],
  ['Fees $8, debt $200. Equity ($)?',208,'$408 − $200.'],
  ['Equity share of funding (%)?',50.98,'$208 ÷ $408.'],
  ['Interest at 8% on $200 ($)?',16,'$200 × 8%.']],
  w:['In 75 words or fewer: why must sources equal uses?',[['definition',2,'States every dollar spent has a funding source.'],['balancing',2,'Notes equity is the plug.']]]}});
}

// ---------- Day 212 ----------
{ const k=kestrel(); const r=k.rows; const paid=k.debt0-k.exitDebt;
add(212,'The debt schedule and the cash sweep',{kind:'F',skills:['lbo.debt_schedule'],
 obj:['Project EBITDA, interest, free cash flow and debt year by year.','Apply a cash sweep that repays debt with all available cash.','Measure deleveraging over the holding period.'],
 teach:[
  'After closing, the business pays down debt from its cash flow. The debt schedule tracks this year by year. A cash sweep means all free cash flow after interest goes to repay debt, which is typical in the first years of an LBO where lenders want fast deleveraging and the sponsor has no use for the cash.',
  `Each year has four steps. EBITDA grows; interest is charged on the opening debt balance; free cash flow after interest is the cash conversion of EBITDA (here 50%, after tax on operations, capex and working capital) less after-tax interest at a 25% tax rate; and that cash repays debt. Kestrel starts with $${k.debt0} million of debt at a blended rate of 7.55% and EBITDA growing 6% a year.`,
  `Year 1: EBITDA is $${R(r[0].ebitda,2)} million; interest is $${R(r[0].interest,2)} million; free cash flow is $${R(r[0].fcf,2)} million; debt falls to $${R(r[0].debt,2)} million. Because the debt balance falls, interest falls too, so each year's repayment is larger than the last: year 2 repays $${R(r[1].pay,2)} million, year 3 $${R(r[2].pay,2)} million.`,
  `After five years EBITDA is $${R(k.exitEbitda,2)} million and debt is $${R(k.exitDebt,2)} million. The business has repaid $${R(paid,2)} million, ${R(paid/k.debt0*100,1)}% of the original debt, and leverage has fallen from ${R(k.b.lev,1)}× to ${R(k.exitDebt/k.exitEbitda,2)}×. Two forces drive it: debt goes down and EBITDA goes up.`,
  'Models should guard the sweep with a minimum cash balance and a limit at the debt outstanding, so debt never goes negative. Real structures also include mandatory amortization, which must be paid even if cash is short, and prepayment terms. The simple sweep shows the idea and is the base for sensitivity work.',
  `Worked example: opening debt $200, rate 8%, EBITDA $60, cash conversion 50%, tax 25%. Interest $16; after-tax $12; cash flow = 30 − 12 = $18; closing debt $182.`],
 kc:[
  ['A cash sweep repays debt with:','All free cash flow after interest',['Only dividends','Equity','Fees'],'Fast deleveraging.'],
  ['Interest is charged on:','The opening debt balance',['Equity','EBITDA','Cash flow'],'Avoids circularity in a simple model.'],
  ['As debt falls, interest:','Falls, so repayments grow',['Rises','Stays equal','Becomes zero'],'Compounding paydown.'],
  ['Leverage falls over time because:','Debt falls and EBITDA grows',['Rates fall','Fees are paid','Tax rises'],'Both parts of the ratio move.'],
  ['A debt schedule should stop repayments at:','The debt outstanding',['Zero cash','EBITDA','Equity'],'Debt cannot be negative.'],
  ['Mandatory amortization must be paid:','Even if cash is short',['Never','Only on profit','Only at exit'],'Contractual obligation.']],
 case:{title:'Kestrel Components: five-year debt schedule',scenario:'Opening debt $500m at a blended 7.55%; EBITDA $100m growing 6% a year; free cash flow before interest is 50% of EBITDA; tax rate 25% on interest; all free cash flow repays debt. Round to 2 decimals ($ million unless stated).',
  items:[['Year 1 EBITDA ($m)',R(r[0].ebitda),'$100 × 1.06.'],['Year 1 interest ($m)',R(r[0].interest),'$500 × 7.55%.'],['Year 1 free cash flow after interest ($m)',R(r[0].fcf),'$53.00 − $37.75 × 0.75.'],['Debt at the end of year 1 ($m)',R(r[0].debt),'$500 − year 1 repayment.'],['Debt at the end of year 3 ($m)',R(r[2].debt),'Three years of sweeps.'],['Debt at the end of year 5 ($m)',R(r[4].debt),'Five years of sweeps.'],['Total debt repaid over five years ($m)',R(paid),'$500 less closing debt.'],['Leverage at the end of year 5 (x)',R(k.exitDebt/k.exitEbitda),'Debt ÷ year 5 EBITDA.']],
  w:['In 100 words or fewer: explain to a lender why interest falls and repayments accelerate over the life of the loan.',[['mechanism',2,'Links lower balance to lower interest.'],['sweep',2,'Mentions cash sweep.'],['leverage',2,'Notes EBITDA growth also lowers leverage.']]]},
 x:{brief:'Build a five-year debt schedule in Excel. Put opening debt, rate, growth, cash conversion, tax and EBITDA in blue inputs. For each year calculate EBITDA, interest on opening debt, free cash flow, repayment with MIN so debt cannot go below zero, and closing debt. Then change growth to 3% and note year 5 debt; restore 6%.',
   acc:`Year 5 debt is ${R(r[4].debt)} ($m).`,key:{sheet:'Model',cells:[{cell:'F10',label:'Year 5 closing debt',expected:r[4].debt,tolerance:{abs:0.05}},{cell:'B14',label:'Leverage at year 5',expected:k.exitDebt/k.exitEbitda,tolerance:{abs:0.01}}]},scenario:{growth:.03,expectedDebt:kestrel({growth:.03}).exitDebt}},
 exam:{title:'Debt schedule arithmetic',items:[
  ['Debt $200 at 8%. Interest ($)?',16,'$200 × 8%.'],
  ['After-tax interest at 25% tax ($)?',12,'$16 × 0.75.'],
  ['EBITDA $60, conversion 50%. Cash flow after interest ($)?',18,'$30 − $12.'],
  ['Closing debt ($)?',182,'$200 − $18.']],
  w:['In 75 words or fewer: why do lenders like a cash sweep?',[['repayment',2,'Explains faster repayment.'],['risk',2,'Notes lower risk over time.']]]}});
}

// ---------- Day 213 ----------
{ const k=kestrel(); 
add(213,'Exit and returns: MOIC and IRR',{kind:'F',skills:['lbo.returns'],
 obj:['Calculate exit enterprise value and exit equity.','Compute the money multiple (MOIC) and the IRR of a buyout.','Relate IRR to MOIC and the holding period.'],
 teach:[
  'A sponsor makes its money at exit: when the company is sold or floated, the sponsor receives exit enterprise value less the debt still outstanding. Returns are measured in two ways. The money multiple (MOIC) is exit equity ÷ equity invested. The IRR is the annual compound rate that turns the equity invested into exit equity over the holding period.',
  `For Kestrel, after five years EBITDA is $${R(k.exitEbitda,2)} million. Assuming the sponsor sells at the same ${k.b.mult}× it paid, exit enterprise value is $${R(k.exitEv,1)} million. Debt remaining is $${R(k.exitDebt,1)} million, so exit equity is $${R(k.exitEquity,1)} million.`,
  `The sponsor invested $${k.equity} million. MOIC is $${R(k.exitEquity,1)} ÷ $${k.equity} = ${R(k.moic,2)}×. With a single cash inflow at exit, IRR = MOIC^(1/years) − 1 = ${R(k.moic,3)}^(1/5) − 1 = ${R(k.irr*100,1)}%.`,
  'Sponsors typically target an IRR of 20% or more and a MOIC of 2.0× to 2.5× over a five-year hold. A 2.0× in three years is a much better result than a 2.0× in seven years, which is why both measures are quoted. IRR rewards speed; MOIC rewards total profit.',
  'The rule of thumb: IRR of 15% ≈ 2.0× in five years; 20% ≈ 2.5×; 25% ≈ 3.0×. These shortcuts let an analyst sense-check a model without opening it. Note the assumption of no interim cash flows: dividends or add-on equity change the cash flow pattern and the IRR needs the full cash-flow series.',
  `Worked example: equity invested $200; exit equity $460 after four years. MOIC 2.30×; IRR = 2.30^(1/4) − 1 = 23.1%.`],
 kc:[
  ['Exit equity equals:','Exit enterprise value less net debt',['Entry equity','EBITDA','Fees'],'What the sponsor receives.'],
  ['MOIC is:','Exit equity ÷ equity invested',['Exit equity − equity','IRR ÷ years','EBITDA ÷ debt'],'A multiple of the check.'],
  ['IRR with one exit cash flow equals:','MOIC^(1/years) − 1',['MOIC ÷ years','MOIC − 1','Years × MOIC'],'Compound annual rate.'],
  ['A faster exit with the same MOIC gives:','A higher IRR',['A lower IRR','The same IRR','No IRR'],'Time matters.'],
  ['A 2.0× MOIC over five years is about an IRR of:','15%',['5%','40%','2%'],'1.15^5 ≈ 2.0.'],
  ['Interim dividends:','Change the IRR calculation',['Are ignored','Reduce EBITDA','Raise fees'],'Cash-flow timing matters.']],
 case:{title:'Kestrel Components: exit returns',scenario:'Entry at 9.0× on EBITDA of $100m with equity of $418m. After five years EBITDA is the projected figure from the debt schedule and debt is the projected balance; the business is sold at 9.0× (same as entry). Round to 2 decimals ($ million unless stated).',
  items:[['Exit EBITDA ($m)',R(k.exitEbitda),'$100 × 1.06^5.'],['Exit enterprise value ($m)',R(k.exitEv),'Exit EBITDA × 9.0.'],['Debt outstanding at exit ($m)',R(k.exitDebt),'From the debt schedule.'],['Exit equity ($m)',R(k.exitEquity),'EV less debt.'],['Equity invested ($m)',k.equity,'From sources and uses.'],['MOIC (x)',R(k.moic),'Exit equity ÷ equity invested.'],['IRR (%)',P(k.irr),'MOIC^(1/5) − 1.'],['Gain on the equity investment ($m)',R(k.exitEquity-k.equity),'Exit equity less invested equity.']],
  w:['In 100 words or fewer: explain to an investor why this deal returns more than 2× although the exit multiple equals the entry multiple.',[['sources',2,'Names EBITDA growth and debt repayment.'],['numbers',2,'Uses the MOIC or the IRR.'],['caveat',2,'Notes the assumption of no multiple expansion or its risk.']]]},
 x:{brief:'Build an LBO returns sheet in Excel. Put equity invested, exit EBITDA, exit multiple, exit debt and years in blue inputs. Calculate exit EV, exit equity, MOIC and IRR (with the power formula). Then change the exit multiple to 8× and note the IRR; restore 9×.',
   acc:`MOIC is ${R(k.moic)}x and IRR ${P(k.irr)}%.`,key:{sheet:'Model',cells:[{cell:'B10',label:'MOIC',expected:k.moic,tolerance:{abs:0.01}},{cell:'B11',label:'IRR (decimal)',expected:k.irr,tolerance:{abs:0.0005}}]},scenario:{exitMultiple:8,expectedIrr:kestrel({exitMult:8}).irr}},
 exam:{title:'Returns arithmetic',items:[
  ['Equity invested $200, exit equity $460. MOIC (x)?',2.3,'$460 ÷ $200.'],
  ['Hold of 4 years. IRR (%)?',23.15,'2.30^(1/4) − 1.'],
  ['Exit equity $400 on $200 in 5 years. IRR (%)?',14.87,'2^(1/5) − 1.'],
  ['Profit on the $200 investment ($)?',260,'$460 − $200.']],
  w:['In 75 words or fewer: why do investors quote both MOIC and IRR?',[['time',2,'IRR reflects timing.'],['profit',2,'MOIC reflects total gain.']]]}});
}

// ---------- Day 214 ----------
{ const k=kestrel({exitMult:9.5}); const gEb=(k.exitEbitda-k.b.e0)*k.b.mult, gMult=(k.exitMult-k.b.mult)*k.exitEbitda, gDebt=k.debt0-k.exitDebt, gFee=-k.fees; const gain=k.exitEquity-k.equity; const tot=gEb+gMult+gDebt+gFee;
add(214,'Where the return comes from: the value creation bridge',{kind:'F',skills:['lbo.value_bridge'],
 obj:['Split an equity gain into EBITDA growth, multiple change and debt repayment.','Include fees as a drag on returns.','Judge the quality of a return by its sources.'],
 teach:[
  'A return can come from three places: the business earns more (EBITDA growth), the market pays more for each dollar of EBITDA (multiple expansion), or the debt is repaid (deleveraging). A fourth item is a cost: transaction fees reduce the equity gain. A value creation bridge splits the total gain into these parts so a reader sees what really drove the result.',
  `The arithmetic is exact. Equity gain = (exit EV − entry EV) + (debt repaid) − fees. Exit EV minus entry EV splits further into EBITDA growth × entry multiple, and the change in multiple × exit EBITDA. Take Kestrel with an exit multiple of ${k.exitMult}× instead of ${k.b.mult}×: the equity gain is $${R(gain,1)} million.`,
  `EBITDA growth contributes ($${R(k.exitEbitda,2)} − $${k.b.e0}) × ${k.b.mult} = $${R(gEb,1)} million. Multiple expansion contributes (${k.exitMult} − ${k.b.mult}) × $${R(k.exitEbitda,2)} = $${R(gMult,1)} million. Debt repayment contributes $${R(gDebt,1)} million. Fees subtract $${R(k.fees,0)} million. The total is $${R(tot,1)} million, matching the gain.`,
  `Shares of the gross sources (before fees): EBITDA growth ${R(gEb/(gEb+gMult+gDebt)*100,0)}%, multiple ${R(gMult/(gEb+gMult+gDebt)*100,0)}%, debt paydown ${R(gDebt/(gEb+gMult+gDebt)*100,0)}%. Investment committees prefer returns driven by growth and deleveraging, which the sponsor controls, over multiple expansion, which depends on the market.`,
  'When building a base case assume the exit multiple equals the entry multiple, or lower. A deal that works only with multiple expansion is a bet on the market, not on the business. Show the bridge in every investment paper so the reader can see how much of the return depends on each assumption.',
  `Worked example: entry EV $400, exit EV $620 (EBITDA 50 → 70, multiple 8× → 8.857×), debt repaid $60, fees $8. Gain = (620 − 400) + 60 − 8 = $272.`],
 kc:[
  ['The three sources of equity return are:','EBITDA growth, multiple change and debt repayment',['Tax, interest and fees','Revenue, cost and profit','Cash, stock and bonds'],'The bridge components.'],
  ['Fees in the bridge are:','A drag that reduces the gain',['A source of gain','Ignored','Equity'],'Cost of the deal.'],
  ['Which source is least in the sponsor\'s control?','Multiple expansion',['Debt repayment','Cost savings','Pricing'],'Market-dependent.'],
  ['EBITDA growth contribution equals:','Change in EBITDA × entry multiple',['EBITDA × exit multiple','Debt × rate','Fees × EBITDA'],'Holds the multiple at entry.'],
  ['A conservative base case assumes the exit multiple:','Equals or is below the entry multiple',['Is higher','Is zero','Is double'],'Avoid relying on the market.'],
  ['The parts of the bridge should:','Sum to the total equity gain',['Be ignored','Equal EBITDA','Equal debt'],'Reconciliation check.']],
 case:{title:'Kestrel Components: value creation bridge',scenario:'Same deal as before but exit at 9.5× instead of 9.0×. Entry EBITDA $100m at 9.0×; fees $18m; debt falls as in the schedule. Round to 2 decimals ($ million unless stated).',
  items:[['Total equity gain ($m)',R(gain),'Exit equity less equity invested.'],['Contribution from EBITDA growth ($m)',R(gEb),'(Exit EBITDA − $100) × 9.0.'],['Contribution from multiple expansion ($m)',R(gMult),'0.5 × exit EBITDA.'],['Contribution from debt repayment ($m)',R(gDebt),'$500 − exit debt.'],['Fees ($m, as a negative)',R(gFee),'Cost reduces the gain.'],['Sum of the four parts ($m)',R(tot),'Should equal the total gain.'],['Share of gross gain from EBITDA growth (%)',P(gEb/(gEb+gMult+gDebt)),'EBITDA part ÷ the three sources.'],['MOIC at 9.5× exit (x)',R(k.moic),'Exit equity ÷ $418.']],
  w:['In 100 words or fewer: explain which part of the return you would trust least and why.',[['identification',2,'Identifies multiple expansion.'],['reason',2,'Explains it depends on market conditions.'],['implication',2,'Suggests a base case at the entry multiple.']]]},
 x:{brief:'Build a value creation bridge in Excel. Put entry and exit EBITDA, entry and exit multiples, entry debt, exit debt and fees in blue inputs. Calculate the four contributions and a check cell comparing their sum with the equity gain. Then set the exit multiple to 9.0× and note the multiple contribution; restore 9.5×.',
   acc:`Contributions sum to the equity gain of ${R(gain)} ($m).`,key:{sheet:'Model',cells:[{cell:'B12',label:'Sum of contributions',expected:tot,tolerance:{abs:0.1}},{cell:'B13',label:'Multiple expansion contribution',expected:gMult,tolerance:{abs:0.1}}]},scenario:{exitMultiple:9,expectedMultipleContribution:0}},
 exam:{title:'Bridge arithmetic',items:[
  ['EBITDA 50 → 70 at an entry multiple of 8×. Growth contribution ($)?',160,'$20 × 8.'],
  ['Debt repaid $60. Fees $8. Adding $160 growth and no multiple change: gain ($)?',212,'$160 + $60 − $8.'],
  ['Multiple 8× → 9×, exit EBITDA 70. Multiple contribution ($)?',70,'1 × $70.'],
  ['Total gain with all three plus fees ($)?',282,'$160 + $70 + $60 − $8.']],
  w:['In 75 words or fewer: why do sponsors dislike returns that rely on multiple expansion?',[['control',2,'Explains it is not controllable.'],['risk',2,'Notes it can reverse.']]]}});
}

// ---------- Day 215 ----------
{ const mults=[8,9,10]; const ks=mults.map(m=>kestrel({exitMult:m})); const be20=f.goalSeek(m=>kestrel({exitMult:m}).irr,4,14,.20); const be1=f.goalSeek(m=>kestrel({exitMult:m}).moic,1,12,1);
add(215,'Sensitivity analysis: how exit multiple moves the return',{kind:'F',skills:['lbo.sensitivity'],
 obj:['Calculate returns at different exit multiples.','Find the exit multiple needed for a target IRR.','Find the exit multiple at which the sponsor gets its money back.'],
 teach:[
  'No exit multiple is certain, so sponsors test a range. A sensitivity table shows IRR or MOIC for different values of one or two assumptions. The reader sees how far the result moves, and where it breaks.',
  `Keep the Kestrel deal fixed and vary only the exit multiple. At ${mults[0]}× the exit equity is $${R(ks[0].exitEquity,0)} million, MOIC ${R(ks[0].moic,2)}× and IRR ${R(ks[0].irr*100,1)}%. At ${mults[1]}× MOIC is ${R(ks[1].moic,2)}× and IRR ${R(ks[1].irr*100,1)}%. At ${mults[2]}× MOIC is ${R(ks[2].moic,2)}× and IRR ${R(ks[2].irr*100,1)}%.`,
  `Each one-turn change in the exit multiple moves exit EV by exit EBITDA, about $${R(ks[0].exitEbitda,0)} million, and equity by the same amount, so IRR moves about ${R((ks[2].irr-ks[0].irr)*50,1)} points per turn here. Return is far more sensitive to the multiple than a casual read of "one turn" suggests, because the equity is a thin slice of the enterprise value.`,
  `Two break-even points are useful. The exit multiple needed for a 20% IRR is ${R(be20,2)}×, and the exit multiple at which the sponsor only gets its money back (MOIC 1.0×) is ${R(be1,2)}×. The gap between the entry multiple of ${k0()}× and the money-back multiple is the margin of safety.`,
  'In practice analysts show two-way tables: exit multiple against exit year, or against leverage. Build them with data tables or by writing the model as a function of the inputs, and never hard-code results. Always check that the center cell equals the base case.',
  `Worked example: exit EBITDA $70, net debt at exit $140, equity invested $200. At 8× equity is 560 − 140 = $420 (2.1×); at 9× it is $490 (2.45×); at 7× it is $350 (1.75×).`],
 kc:[
  ['A sensitivity table shows:','How a result changes with an assumption',['Past results','Tax','A single answer'],'Tests the range.'],
  ['The break-even exit multiple for MOIC 1.0× is:','The multiple at which equity just equals the check',['Zero','The entry multiple always','Twice entry'],'Money-back point.'],
  ['One turn of multiple changes exit equity by:','About exit EBITDA',['About interest','About fees','Nothing'],'Multiple × EBITDA.'],
  ['IRR is sensitive to the multiple because:','Equity is a thin slice of EV',['Debt is large','Tax is high','Fees are large'],'Leverage magnifies.'],
  ['The center of a sensitivity table should:','Equal the base case',['Be blank','Be zero','Be random'],'Check on the build.'],
  ['Hard-coded results in a sensitivity table are:','A modeling error',['Best practice','Required','Faster and safe'],'They do not update.']],
 case:{title:'Kestrel Components: exit multiple sensitivity',scenario:'Same deal: equity $418m, five-year hold. Test exit multiples of 8×, 9× and 10×, and solve for the break-even points. Round to 2 decimals.',
  items:[['MOIC at an 8× exit (x)',R(ks[0].moic),'Exit equity ÷ $418.'],['MOIC at a 10× exit (x)',R(ks[2].moic),'Exit equity ÷ $418.'],['IRR at an 8× exit (%)',P(ks[0].irr),'MOIC^(1/5) − 1.'],['IRR at a 9× exit (%)',P(ks[1].irr),'Base case.'],['IRR at a 10× exit (%)',P(ks[2].irr),'Upside case.'],['Exit multiple needed for a 20% IRR (x)',R(be20),'Solved by goal seek.'],['Exit multiple at which MOIC is 1.0× (x)',R(be1),'Money-back point.'],['Margin of safety: entry multiple less money-back multiple (turns)',R(9-be1),'9.0 − break-even.']],
  w:['In 100 words or fewer: tell the investment committee how much room there is for the exit multiple to fall.',[['numbers',2,'Uses the break-even multiples.'],['interpretation',2,'Explains the margin of safety.'],['recommendation',2,'Takes a stance on acceptable risk.']]]},
 x:{brief:'Build a one-way sensitivity in Excel. Put the inputs of the Kestrel model in blue cells and write exit equity, MOIC and IRR as formulas of the exit multiple for 8×, 9× and 10×. Then add a cell that solves for the exit multiple giving a 20% IRR using the formula for the required exit equity. Change the base exit multiple to 8× and note the IRR; restore 9×.',
   acc:`IRR at 8× is ${P(ks[0].irr)}%; the multiple for a 20% IRR is ${R(be20)}x.`,key:{sheet:'Model',cells:[{cell:'C12',label:'IRR at 8x (decimal)',expected:ks[0].irr,tolerance:{abs:0.0005}},{cell:'B16',label:'Exit multiple for a 20% IRR',expected:be20,tolerance:{abs:0.02}}]},scenario:{exitMultiple:8,expectedIrr:ks[0].irr}},
 exam:{title:'Sensitivity arithmetic',items:[
  ['Exit EBITDA $70, net debt $140. Equity at 8× ($)?',420,'$560 − $140.'],
  ['MOIC on $200 invested (x)?',2.1,'$420 ÷ $200.'],
  ['Equity at 9× ($)?',490,'$630 − $140.'],
  ['Change in equity per one-turn multiple ($)?',70,'Equal to exit EBITDA.']],
  w:['In 75 words or fewer: why show a sensitivity table rather than only a base case?',[['uncertainty',2,'Explains the assumptions are uncertain.'],['decision',2,'Notes it shows where the deal breaks.']]]}});
function k0(){return 9;}
}

// ---------- Day 216 ----------
{ const lv=[4,5,6]; const ks=lv.map(l=>kestrel({lev:l})); const cov=lv.map(l=>base.e0/(base.e0*l*base.rate)); const k0g=kestrel({lev:6,growth:0}), k5g=kestrel({lev:5,growth:0});
add(216,'Leverage and returns: more debt, higher IRR, higher risk',{kind:'F',skills:['lbo.leverage'],
 obj:['Show how higher leverage raises IRR through a thinner equity check.','Measure the cost in lower interest cover.','Test leverage in a no-growth downside.'],
 teach:[
  'Holding the purchase price fixed, more debt means less equity. The same exit proceeds are then shared with a smaller check, so MOIC and IRR rise. Leverage is the most powerful lever in an LBO, and the one lenders and boards watch most closely.',
  `Test Kestrel at ${lv[0]}×, ${lv[1]}× and ${lv[2]}× EBITDA of debt. Equity falls from $${R(ks[0].equity,0)} million to $${R(ks[1].equity,0)} million to $${R(ks[2].equity,0)} million. IRR rises from ${R(ks[0].irr*100,1)}% to ${R(ks[1].irr*100,1)}% to ${R(ks[2].irr*100,1)}%, and MOIC from ${R(ks[0].moic,2)}× to ${R(ks[1].moic,2)}× to ${R(ks[2].moic,2)}×.`,
  `The price is risk. Interest cover (EBITDA ÷ interest) falls from ${R(cov[0],2)}× at ${lv[0]}× to ${R(cov[1],2)}× at ${lv[1]}× and ${R(cov[2],2)}× at ${lv[2]}×. A thinner cover means less room if EBITDA falls, tighter covenants and a higher chance that a bad year breaches them. Real lenders also raise the interest rate as leverage rises; this table holds the rate at 7.55% to isolate the effect.`,
  `Now remove growth. With 0% EBITDA growth and ${lv[1]}× leverage the IRR is ${R(k5g.irr*100,1)}%; at ${lv[2]}× it is ${R(k0g.irr*100,1)}%. More debt now lowers the return: with no growth the business earns less on the purchase price than the debt costs after tax, so leverage works against the sponsor. Leverage helps only when the asset return exceeds the cost of the debt.`,
  'The right level of leverage balances return against survival. Analysts look at three tests together: IRR at the proposed leverage, interest cover and the cash flow after debt service in a downside case. A structure that returns 25% but cannot survive a 15% EBITDA fall is a poor structure.',
  `Worked example: EV $400 plus fees $8; debt of 3× ($150) leaves equity $258; debt of 5× ($250) leaves equity $158. If exit equity increases by $200 in either case, MOIC is 1.78× on the larger check and 2.27× on the smaller one.`],
 kc:[
  ['With a fixed price, more debt means:','A smaller equity check',['A larger check','No change','Higher EV'],'Debt replaces equity.'],
  ['Higher leverage tends to:','Raise IRR and raise risk',['Lower both','Lower IRR only','Raise tax only'],'The trade-off.'],
  ['Interest cover falls when:','Debt rises',['Debt falls','EBITDA rises','Rates fall'],'More interest.'],
  ['Lenders usually respond to higher leverage by:','Charging higher rates and adding covenants',['Lowering rates','Waiving covenants','Giving equity'],'Compensation for risk.'],
  ['A structure should be tested in:','A downside case',['Only the base case','No cases','Only an upside case'],'Survival matters.'],
  ['Leverage helps returns most when:','The business performs',['The business fails','Rates rise','EBITDA is negative'],'Magnifies outcomes.']],
 case:{title:'Kestrel Components: leverage sensitivity',scenario:'Kestrel at 9.0×, five-year hold, exit at 9.0×, blended rate 7.55%. Test debt of 4×, 5× and 6× EBITDA; then a no-growth case. Round to 2 decimals ($ million unless stated).',
  items:[['Equity at 4× leverage ($m)',R(ks[0].equity),'$918 − $400.'],['Equity at 6× leverage ($m)',R(ks[2].equity),'$918 − $600.'],['IRR at 4× leverage (%)',P(ks[0].irr),'Larger check.'],['IRR at 6× leverage (%)',P(ks[2].irr),'Thinner check.'],['MOIC at 6× leverage (x)',R(ks[2].moic),'Exit equity ÷ $318.'],['Interest cover at 6× (x)',R(cov[2]),'1 ÷ (6 × 7.55%).'],['IRR at 5× leverage with 0% growth (%)',P(k5g.irr),'Debt paydown only.'],['IRR at 6× leverage with 0% growth (%)',P(k0g.irr),'Lower than at 5×: debt costs more than the assets earn.']],
  w:['In 100 words or fewer: recommend the leverage level (4×, 5× or 6×) to the board and justify it with returns and cover.',[['returns',2,'Uses the IRR table.'],['risk',2,'Uses interest cover or the no-growth case.'],['recommendation',2,'States a choice with a reason.']]]},
 x:{brief:'Build a leverage sensitivity in Excel. Put EBITDA, the entry multiple, fees, rate, growth, tax and conversion in blue inputs and the leverage multiple as a lever. Calculate equity, a five-year debt schedule, exit equity, MOIC, IRR and interest cover as formulas of the leverage input. Then change leverage to 6× and note the IRR; restore 5×.',
   acc:`IRR at 5x is ${P(ks[1].irr)}%; at 6x ${P(ks[2].irr)}%.`,key:{sheet:'Model',cells:[{cell:'B20',label:'IRR at the base leverage (decimal)',expected:ks[1].irr,tolerance:{abs:0.0005}},{cell:'B21',label:'Interest cover at the base leverage',expected:cov[1],tolerance:{abs:0.01}}]},scenario:{leverage:6,expectedIrr:ks[2].irr}},
 exam:{title:'Leverage arithmetic',items:[
  ['EV $400 + fees $8, debt $150. Equity ($)?',258,'$408 − $150.'],
  ['Debt $250 instead. Equity ($)?',158,'$408 − $250.'],
  ['Exit equity rises by $200 in both cases. MOIC increase on the $258 check (x)?',0.78,'$200 ÷ $258.'],
  ['MOIC increase on the $158 check (x)?',1.27,'$200 ÷ $158.']],
  w:['In 75 words or fewer: why does more leverage not always mean a better deal?',[['risk',2,'Explains the downside risk.'],['cover',2,'Mentions coverage or covenants.']]]}});
}

// ---------- Day 217 ----------
{ const k=kestrel(); const roll=40, spon=k.equity-roll; const sponPct=spon/k.equity; const mip=.10*(k.exitEquity-k.equity); const net=k.exitEquity-mip; const sponProc=net*sponPct; const sponMoic=sponProc/spon; const sponIrr=Math.pow(sponMoic,1/5)-1; const noMip=k.irr;
add(217,'Management rollover and incentive plans',{kind:'F',skills:['lbo.mip'],
 obj:['Describe management rollover and a management incentive plan (MIP).','Calculate dilution of the sponsor\'s proceeds.','Measure the effect on sponsor returns.'],
 teach:[
  'Sponsors want management to share the upside. There are two main tools. Rollover means management reinvests part of its sale proceeds into the new company, so it owns equity alongside the sponsor and loses money if the deal fails. A management incentive plan (MIP) grants options or shares that pay out only if the equity grows, usually as a percentage of the gain above the cost.',
  `In Kestrel the total equity is $${k.equity} million. Management rolls $${roll} million, so the sponsor invests $${R(spon,0)} million, ${R(sponPct*100,1)}% of the equity. Management also receives a pool worth 10% of the equity gain above the entry value.`,
  `Exit equity is $${R(k.exitEquity,1)} million, a gain of $${R(k.exitEquity-k.equity,1)} million. The MIP pays 10% of that, $${R(mip,1)} million, leaving $${R(net,1)} million for the shareholders. The sponsor owns ${R(sponPct*100,1)}% of it: $${R(sponProc,1)} million.`,
  `The sponsor\'s MOIC is $${R(sponProc,1)} ÷ $${R(spon,0)} = ${R(sponMoic,2)}× and its IRR is ${R(sponIrr*100,1)}%, compared with ${R(noMip*100,1)}% before the MIP. The incentive plan costs the sponsor about ${R((noMip-sponIrr)*100,1)} percentage points of IRR. That cost buys alignment: managers who gain only if value is created.`,
  'Sponsors set the pool size to attract and keep the team without giving away too much; 5% to 15% of equity is common. Poor terms cause problems both ways: too small and the managers lose interest; too generous and the sponsor\'s return suffers. Always show returns before and after the MIP.',
  `Worked example: equity $200 with management rolling $20 (10%); exit equity $400. MIP pays 10% of the $200 gain = $20, leaving $380; the sponsor\'s 90% = $342 on $180, a MOIC of 1.90×.`],
 kc:[
  ['Rollover means management:','Reinvests part of its proceeds',['Sells all shares','Receives options','Takes a loan'],'Skin in the game.'],
  ['A MIP typically pays out:','A share of the equity gain',['A fixed salary','A dividend only','Interest'],'Tied to value creation.'],
  ['A MIP reduces:','The sponsor\'s share of the exit proceeds',['EBITDA','Debt','Fees'],'Dilution.'],
  ['The purpose of a MIP is:','Alignment of management and sponsor',['Tax avoidance only','Lower fees','Debt repayment'],'Shared incentives.'],
  ['Sponsors show returns:','Before and after the MIP',['Never','Before only','After only'],'Transparency.'],
  ['A very small pool may:','Fail to motivate management',['Raise EBITDA','Lower debt','Reduce tax'],'Weak incentive.']],
 case:{title:'Kestrel Components: management rollover and MIP',scenario:'Total equity $418m; management rolls $40m; the MIP pays 10% of the equity gain above $418m; exit equity is the base-case projection. Round to 2 decimals ($ million unless stated).',
  items:[['Sponsor equity invested ($m)',R(spon),'$418 − $40.'],['Sponsor share of the ordinary equity (%)',P(sponPct),'$378 ÷ $418.'],['Equity gain before the MIP ($m)',R(k.exitEquity-k.equity),'Exit equity less cost.'],['MIP payout ($m)',R(mip),'10% of the gain.'],['Equity left for shareholders ($m)',R(net),'Exit equity less MIP.'],['Sponsor proceeds ($m)',R(sponProc),'Share × remaining equity.'],['Sponsor MOIC (x)',R(sponMoic),'Proceeds ÷ $378.'],['Sponsor IRR (%)',P(sponIrr),'MOIC^(1/5) − 1.']],
  w:['In 100 words or fewer: explain to the sponsor why the MIP is worth its cost.',[['alignment',2,'Links the plan to management incentives.'],['cost',2,'Quantifies the IRR dilution.'],['judgment',2,'Concludes whether the cost is acceptable.']]]},
 x:{brief:'Build a MIP waterfall in Excel. Put total equity, the rollover, the MIP percentage and exit equity in blue inputs. Calculate the sponsor equity and share, the equity gain, the MIP payout, equity after the MIP, sponsor proceeds, MOIC and IRR over five years. Then change the MIP percentage to 15% and note the sponsor IRR; restore 10%.',
   acc:`Sponsor MOIC is ${R(sponMoic)}x and IRR ${P(sponIrr)}%.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Sponsor proceeds',expected:sponProc,tolerance:{abs:0.1}},{cell:'B14',label:'Sponsor IRR (decimal)',expected:sponIrr,tolerance:{abs:0.0005}}]},scenario:{mipPct:.15,expectedIrr:Math.pow(((k.exitEquity-.15*(k.exitEquity-k.equity))*sponPct/spon),.2)-1}},
 exam:{title:'MIP arithmetic',items:[
  ['Equity $200, exit equity $400. Gain ($)?',200,'$400 − $200.'],
  ['MIP of 10% ($)?',20,'10% × $200.'],
  ['Equity left after the MIP ($)?',380,'$400 − $20.'],
  ['Sponsor (90%) proceeds ($)?',342,'90% × $380.']],
  w:['In 75 words or fewer: why does management roll over part of its proceeds?',[['alignment',2,'Explains shared risk.'],['signal',2,'Notes it signals confidence.']]]}});
}

// ---------- Day 218 ----------
{ const k=kestrel(); const r3=k.rows[2]; const e3=r3.ebitda, d3=r3.debt; const newDebt=5*e3; const raise=newDebt-d3; const fee=.02*newDebt; const div=raise-fee; const post=f.lboSchedule({ebitda0:e3,growth:.06,debt0:newDebt,rate:.0755,years:2}); const exitD=post[1].debt, exitE=post[1].ebitda; const exitEq=exitE*9-exitD; const cfs=[-k.equity,0,0,div,0,exitEq]; const irr2=f.irr(cfs); const moic2=(div+exitEq)/k.equity;
add(218,'Dividend recapitalizations',{kind:'F',skills:['lbo.recap'],
 obj:['Describe a dividend recap and why sponsors use it.','Calculate the dividend from re-levering to a target multiple.','Compare IRR with and without the recap.'],
 teach:[
  'A dividend recapitalization (recap) raises new debt against a business that has already repaid some of its loans, and pays the proceeds to shareholders. The sponsor gets money back early without selling the company. Because IRR rewards early cash, a recap can lift IRR even though the business is no better.',
  `In Kestrel, after three years EBITDA is $${R(e3,1)} million and debt has fallen to $${R(d3,1)} million, leverage of ${R(d3/e3,2)}×. The lenders agree to refinance to 5.0×: new debt of $${R(newDebt,1)} million. That raises $${R(raise,1)} million; after fees of 2% on the new debt ($${R(fee,1)} million) the dividend is $${R(div,1)} million.`,
  `The business then runs for two more years with the larger debt. At the end of year 5 EBITDA is $${R(exitE,1)} million and debt $${R(exitD,1)} million, so exit equity at 9.0× is $${R(exitEq,1)} million. Cash flows to the sponsor are −$${R(k.equity,0)} million at the start, $${R(div,1)} million in year 3 and $${R(exitEq,1)} million in year 5.`,
  `The total money back is $${R(div+exitEq,1)} million, a MOIC of ${R(moic2,2)}×, against ${R(k.moic,2)}× without the recap. The recap lowers the total because it adds interest and fees. But the IRR is ${R(irr2*100,2)}% against ${R(k.irr*100,2)}%: timing wins. The cost is risk, since the business enters the last two years with debt back at 5.0×.`,
  'Recaps are allowed only if lenders agree and covenants permit, and they are exposed to criticism when the business later struggles. Analysts therefore test the recap against a downside case, and record the effect on both MOIC and IRR.',
  `Worked example: after three years debt $120, EBITDA $50. Re-lever to 4.0× ($200); raise $80; fees 2% of $200 = $4; dividend $76.`],
 kc:[
  ['A dividend recap:','Raises new debt to pay shareholders',['Repays all debt','Issues equity','Cuts EBITDA'],'Cash back early.'],
  ['A recap usually raises:','IRR',['Fees only','EBITDA','Tax'],'Earlier cash.'],
  ['A recap usually lowers:','Total MOIC (through interest and fees)',['IRR','EBITDA','EV'],'Adds cost.'],
  ['The risk of a recap is:','Higher leverage in later years',['Lower IRR','No risk','Lower fees'],'Less cushion.'],
  ['Recaps require:','Lender agreement and covenant room',['Nothing','Only sponsor approval','Tax rulings'],'Permission.'],
  ['IRR with interim dividends needs:','The full cash-flow series',['Only MOIC','Only exit year','Only EBITDA'],'Timing counts.']],
 case:{title:'Kestrel Components: year-3 dividend recap',scenario:'After year 3, Kestrel re-levers to 5.0× EBITDA; fees are 2% of the new debt; the dividend is paid at the end of year 3; the exit is at the end of year 5 at 9.0×. Rate stays 7.55%; other assumptions as in the base case. Round to 2 decimals ($ million unless stated).',
  items:[['Year 3 EBITDA ($m)',R(e3),'From the schedule.'],['Debt before the recap ($m)',R(d3),'From the schedule.'],['New debt at 5.0× ($m)',R(newDebt),'5 × year 3 EBITDA.'],['Fees on the new debt ($m)',R(fee),'2% × new debt.'],['Dividend to shareholders ($m)',R(div),'Raise less fees.'],['Exit equity at year 5 ($m)',R(exitEq),'9.0 × EBITDA less debt.'],['MOIC with the recap (x)',R(moic2),'Total proceeds ÷ $418.'],['IRR with the recap (%)',P(irr2),'IRR of the cash flows.']],
  w:['In 100 words or fewer: advise the board on whether to do the recap.',[['returns',2,'Compares IRR and MOIC.'],['risk',2,'Notes higher leverage later.'],['decision',2,'States a decision with a condition.']]]},
 x:{brief:'Build a recap model in Excel. Put year 3 EBITDA and debt, the target leverage, the fee percentage, the rate, growth, exit multiple and initial equity in blue inputs. Calculate new debt, dividend, a two-year debt schedule after the recap, exit equity, the cash-flow row (years 0 to 5) and use IRR on that row. Then change the target leverage to 4.5× and note the IRR; restore 5.0×.',
   acc:`IRR with the recap is ${P(irr2)}%.`,key:{sheet:'Model',cells:[{cell:'B14',label:'Dividend',expected:div,tolerance:{abs:0.1}},{cell:'B20',label:'IRR with recap (decimal)',expected:irr2,tolerance:{abs:0.0005}}]},scenario:{targetLeverage:4.5,expectedDividend:4.5*e3-d3-.02*4.5*e3}},
 exam:{title:'Recap arithmetic',items:[
  ['Debt $120, EBITDA $50, target 4.0×. New debt ($)?',200,'4 × $50.'],
  ['Cash raised ($)?',80,'$200 − $120.'],
  ['Fees at 2% of the new debt ($)?',4,'2% × $200.'],
  ['Dividend ($)?',76,'$80 − $4.']],
  w:['In 75 words or fewer: why can a recap raise IRR but lower MOIC?',[['timing',2,'Explains earlier cash raises IRR.'],['cost',2,'Notes extra interest and fees lower the total.']]]}});
}

// ---------- Day 219 ----------
{ const sen=350, jun=150, tot=500; const iSplit=sen*.065+jun*.10; const uni=.08; const iUni=tot*uni; const diff=iUni-iSplit; const kSplit=kestrel(), kUni=kestrel({rate:uni}); const covSplit=100/iSplit, covUni=100/iUni;
add(219,'Choosing the debt structure: senior plus junior versus unitranche',{kind:'F',skills:['lbo.structure'],
 obj:['Compare a split senior and junior structure with a single unitranche loan.','Calculate blended cost and interest cover for each.','Judge the effect on sponsor returns.'],
 teach:[
  'The same $500 million of debt can be raised in different shapes. A traditional structure splits it into a cheaper senior loan and a more expensive junior (second lien) loan. A unitranche is one loan from a single lender at one blended price, with simpler documents and faster execution but often a higher all-in cost.',
  `Split: $${sen} million senior at 6.5% and $${jun} million junior at 10% cost $${R(sen*.065,2)} + $${R(jun*.10,2)} = $${R(iSplit,2)} million a year, a blended ${R(iSplit/tot*100,2)}%. Senior leverage is ${R(sen/100,1)}× and total leverage ${R(tot/100,1)}×.`,
  `Unitranche: $${tot} million at ${R(uni*100,1)}% costs $${R(iUni,1)} million, $${R(diff,2)} million more than the split structure. Interest cover is ${R(covUni,2)}× against ${R(covSplit,2)}×.`,
  `The extra cost reduces the sponsor\'s return. IRR is ${R(kSplit.irr*100,2)}% with the split structure and ${R(kUni.irr*100,2)}% with the unitranche, a difference of ${R((kSplit.irr-kUni.irr)*100,2)} points. A sponsor may still choose the unitranche for certainty, speed and a single lender relationship, especially in a competitive auction.`,
  'Other terms matter too: call protection, covenants, flexibility to add acquisitions, and whether the lender can sell its loan. Analysts compare structures on all-in cost, covenants, flexibility and execution risk, not on headline rate alone.',
  `Worked example: split $100 at 6% plus $50 at 10% costs $11.0 million a year (7.33%); a unitranche at 7.6% on $150 costs $11.4 million, $0.4 million more.`],
 kc:[
  ['A unitranche is:','One loan covering senior and junior risk',['Two loans','Equity','A bond'],'Single lender, single price.'],
  ['Compared with a split structure, a unitranche is often:','Simpler but costlier',['Cheaper and slower','Equity-like','Illegal'],'Speed versus cost.'],
  ['The blended rate equals:','Total interest ÷ total debt',['Highest rate','Lowest rate','EBITDA ÷ debt'],'Weighted average.'],
  ['A higher cost of debt:','Lowers the sponsor\'s IRR',['Raises IRR','Raises EBITDA','Has no effect'],'More interest.'],
  ['Structures should be compared on:','Cost, covenants, flexibility and execution',['Rate only','Name only','Fees only'],'All terms.'],
  ['Senior leverage is:','Senior debt ÷ EBITDA',['Total debt ÷ EBITDA','Equity ÷ EV','EBITDA ÷ interest'],'First-ranking debt only.']],
 case:{title:'Kestrel Components: structure comparison',scenario:'Option A: $350m senior at 6.5% and $150m junior at 10%. Option B: $500m unitranche at 8.0%. EBITDA $100m; five-year hold; exit at 9.0×. Round to 2 decimals ($ million unless stated).',
  items:[['Annual interest, option A ($m)',R(iSplit),'$22.75 + $15.00.'],['Blended rate, option A (%)',P(iSplit/tot),'$37.75 ÷ $500.'],['Annual interest, option B ($m)',R(iUni),'$500 × 8.0%.'],['Extra annual cost of B ($m)',R(diff),'$40.00 − $37.75.'],['Interest cover, option A (x)',R(covSplit),'$100 ÷ $37.75.'],['Interest cover, option B (x)',R(covUni),'$100 ÷ $40.'],['IRR, option A (%)',P(kSplit.irr),'Base case.'],['IRR, option B (%)',P(kUni.irr),'Higher interest.']],
  w:['In 100 words or fewer: recommend a structure to the sponsor, weighing cost against speed and certainty.',[['cost',2,'Quantifies the cost and IRR difference.'],['non-price',2,'Notes speed, certainty or flexibility.'],['recommendation',2,'Makes a clear choice.']]]},
 x:{brief:'Build a debt structure comparison in Excel. Put the amounts and rates of each tranche, the unitranche amount and rate, EBITDA and the other model inputs in blue cells. Calculate interest, blended rate, cover and IRR for each option. Then change the unitranche rate to 7.5% and note the IRR; restore 8.0%.',
   acc:`Option A IRR ${P(kSplit.irr)}%; option B ${P(kUni.irr)}%.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Blended rate, option A (decimal)',expected:iSplit/tot,tolerance:{abs:0.0001}},{cell:'C20',label:'IRR option B (decimal)',expected:kUni.irr,tolerance:{abs:0.0005}}]},scenario:{unitrancheRate:.075,expectedIrr:kestrel({rate:.075}).irr}},
 exam:{title:'Structure arithmetic',items:[
  ['$100 at 6% plus $50 at 10%: annual interest ($)?',11,'$6 + $5.'],
  ['Blended rate (%)?',7.33,'$11 ÷ $150.'],
  ['Unitranche $150 at 7.6%: interest ($)?',11.4,'$150 × 7.6%.'],
  ['Extra cost versus the split structure ($)?',0.4,'$11.4 − $11.0.']],
  w:['In 75 words or fewer: why might a sponsor accept a more expensive unitranche?',[['execution',2,'Mentions speed or certainty.'],['simplicity',2,'Mentions one lender or simpler terms.']]]}});
}

// ---------- Day 220 ----------
{ const cands={A:{ebitda:100,capex:15,vol:1,ev:8.5},B:{ebitda:100,capex:45,vol:3,ev:7.0},C:{ebitda:100,capex:10,vol:2,ev:10.5}}; const conv=x=>(x.ebitda-x.capex)/x.ebitda; const score=(x)=>{ const sc=conv(x)>=.85?5:conv(x)>=.7?4:conv(x)>=.55?3:2; const st=x.vol===1?5:x.vol===2?4:2; const pr=x.ev<=7.5?5:x.ev<=9?4:x.ev<=10?3:2; return {sc,st,pr,tot:.4*sc+.3*st+.3*pr}; };
const sA=score(cands.A), sB=score(cands.B), sC=score(cands.C); add(220,'Screening LBO candidates: what makes a good target',{kind:'C',skills:['con.lbo_screen'],
 obj:['List the qualities of a good LBO candidate.','Score candidates against weighted criteria.','Recommend which company to pursue and why.'],
 teach:[
  'Not every business suits a leveraged buyout. Good candidates have stable, predictable cash flow; low capital needs so cash converts to debt repayment; a defensible market position; room to improve operations; and a price that leaves room for a return. Weak candidates have volatile earnings, heavy capex or an inflated price.',
  `Three fictional candidates each earn EBITDA of $100 million. A spends $${cands.A.capex} million on capex, has steady revenue and is priced at ${cands.A.ev}×. B spends $${cands.B.capex} million, has cyclical revenue and is priced at ${cands.B.ev}×. C spends $${cands.C.capex} million, has moderately variable revenue and is priced at ${cands.C.ev}×.`,
  `Cash conversion, (EBITDA − capex) ÷ EBITDA, is ${R(conv(cands.A)*100,0)}% for A, ${R(conv(cands.B)*100,0)}% for B and ${R(conv(cands.C)*100,0)}% for C. High conversion means more cash for debt service, so A and C can carry more debt than B, whose capex consumes nearly half of EBITDA.`,
  `Score each on a 1–5 scale for conversion, stability and price, weighting conversion 40%, stability 30% and price 30%. A scores ${sA.sc}, ${sA.st} and ${sA.pr}: weighted ${R(sA.tot,2)}. B scores ${sB.sc}, ${sB.st} and ${sB.pr}: weighted ${R(sB.tot,2)}. C scores ${sC.sc}, ${sC.st} and ${sC.pr}: weighted ${R(sC.tot,2)}. A ranks first.`,
  'A scorecard is a screen, not a decision. Candidate B looks cheap because it is a poor LBO candidate: its lower price reflects heavier capex and cyclical earnings. Candidate C is the best operator but is priced to leave less room for return. Recommend A, and say what would change the view: for example, a lower price for C, or evidence of structural improvement at B.',
  `Worked example: weights 50/50 on conversion and price. X: conversion score 5, price score 3 → 4.0. Y: conversion 3, price 5 → 4.0. A tie means the weights or an extra criterion decide, so state them.`],
 kc:[
  ['A good LBO candidate has:','Stable cash flow and low capex',['Volatile earnings','Heavy capex','No cash flow'],'Services debt reliably.'],
  ['Cash conversion equals:','(EBITDA − capex) ÷ EBITDA',['EBITDA ÷ debt','Capex ÷ revenue','Debt ÷ equity'],'Cash available.'],
  ['A cheap multiple may signal:','Weak quality',['Strong quality always','No risk','Zero debt'],'Price reflects risk.'],
  ['A scorecard is:','A screen that needs judgment',['The final decision','Meaningless','A forecast'],'Starting point.'],
  ['Weights in a scorecard should be:','Stated and justified',['Hidden','Random','Equal always'],'Transparency.'],
  ['A good recommendation says:','What would change the view',['Nothing','Only the winner','Only fees'],'Honest about uncertainty.']],
 case:{title:'Screening three buyout candidates (fictional)',scenario:'Candidates A, B and C each have EBITDA of $100m. Capex: A $15m, B $45m, C $10m. Price multiples: A 8.5×, B 7.0×, C 10.5×. Stability scores: A 5, B 2, C 4. Conversion score: 5 if conversion ≥ 85%, 4 if ≥ 70%, 3 if ≥ 55%, else 2. Price score: 5 if ≤ 7.5×, 4 if ≤ 9×, 3 if ≤ 10×, else 2. Weights: conversion 40%, stability 30%, price 30%. Round to 2 decimals.',
  items:[['Cash conversion of A (%)',P(conv(cands.A),0),'($100 − $15) ÷ $100.'],['Cash conversion of B (%)',P(conv(cands.B),0),'($100 − $45) ÷ $100.'],['Cash conversion of C (%)',P(conv(cands.C),0),'($100 − $10) ÷ $100.'],['Conversion score of B',sB.sc,'55% falls in the 55% to 70% band.'],['Weighted score of A',R(sA.tot),'0.4 × 5 + 0.3 × 5 + 0.3 × 4.'],['Weighted score of B',R(sB.tot),'0.4 × 3 + 0.3 × 2 + 0.3 × 5.'],['Weighted score of C',R(sC.tot),'0.4 × 5 + 0.3 × 4 + 0.3 × 2.'],['Entry enterprise value of A ($m)',850,'8.5 × $100.']],
  w:['In 100 words or fewer: recommend one candidate to the investment team and say what would change your view.',[['choice',2,'Recommends the highest-scoring candidate.'],['reasons',2,'Uses conversion, stability or price.'],['sensitivity',2,'Says what would change the view.']]]},
 x:{brief:'Build a candidate scorecard in Excel. Put EBITDA, capex, stability scores, price multiples and the three weights in blue inputs. Calculate cash conversion, each criterion score with nested IF formulas, the weighted score and a rank. Then change the weight on price to 50% (and conversion to 20%) and note which candidate ranks first; restore 40/30/30.',
   acc:`A scores ${R(sA.tot)}, B ${R(sB.tot)}, C ${R(sC.tot)}.`,key:{sheet:'Model',cells:[{cell:'B14',label:'Weighted score of A',expected:sA.tot,tolerance:{abs:0.01}},{cell:'C14',label:'Weighted score of B',expected:sB.tot,tolerance:{abs:0.01}}]},scenario:{weights:'conv20-stab30-price50',expectedBScore:.2*sB.sc+.3*sB.st+.5*sB.pr}},
 exam:{title:'Scorecard arithmetic',items:[
  ['Conversion score 5, price score 3, weights 50/50. Score?',4,'0.5 × 5 + 0.5 × 3.'],
  ['Conversion 3, price 5, weights 50/50. Score?',4,'0.5 × 3 + 0.5 × 5.'],
  ['Capex $30 on EBITDA $80. Conversion (%)?',62.5,'($80 − $30) ÷ $80.'],
  ['Price 8× on EBITDA $80. EV ($)?',640,'8 × $80.']],
  w:['In 75 words or fewer: why is a low price not enough to make a good LBO candidate?',[['quality',2,'Explains price reflects quality or risk.'],['cash',2,'Notes cash flow must service debt.']]]}});
}

// ---------- Day 221 ----------
{ const pik=100, r=.12, n=5, sen=400, e0=100, e5=100*Math.pow(1.06,5); const bal=pik*Math.pow(1+r,n); const acc=bal-pik; const cashSimple=pik*r*n; const comp=acc-cashSimple; const b3=pik*Math.pow(1+r,3); const lev0=(sen+pik)/e0, levP=(sen+bal)/e5, levC=(sen+pik)/e5;
add(221,'PIK interest: debt that grows instead of paying cash',{kind:'F',skills:['lbo.pik'],
 obj:['Explain payment-in-kind (PIK) interest and why borrowers use it.','Compound a PIK balance over several years.','Measure the effect on leverage compared with cash-pay interest.'],
 teach:[
  'Payment-in-kind (PIK) interest is added to the loan balance instead of being paid in cash. The borrower keeps cash in the business, which helps when cash flow is tight or growth needs funding. The lender is paid later, so it charges a higher rate, and the debt grows each year.',
  `Take a $${pik} million junior PIK note at ${R(r*100,0)}%. After one year the balance is $${R(pik*(1+r),2)} million; after three years $${R(b3,2)} million; after five years $${R(bal,2)} million. Interest accrued is $${R(acc,2)} million, because interest compounds on interest.`,
  `Compare with cash-pay interest at the same rate: simple interest of 12% on $${pik} million for five years is $${R(cashSimple,0)} million, paid in cash, leaving the balance at $${pik} million. The PIK note costs $${R(comp,2)} million more in total than the simple cash interest, the price of compounding.`,
  `The effect on leverage matters. With $${sen} million of senior debt that does not amortize, total debt at the start is $${sen+pik} million, ${R(lev0,1)}× EBITDA of $${e0} million. After five years EBITDA is $${R(e5,2)} million. With the PIK note growing, leverage is ${R(levP,2)}×; if the note had paid cash interest and stayed at $${pik} million, leverage would be ${R(levC,2)}×. PIK slows deleveraging.`,
  'Sponsors use PIK to ease cash flow in the early years of a deal; lenders accept it for a higher yield and a warrant or equity kicker. Analysts watch two risks: the balance grows toward the value of the business, and covenants may count PIK debt in leverage tests.',
  `Worked example: a $50 PIK note at 10% for four years grows to 50 × 1.1^4 = $73.21; accrued interest is $23.21 against $20 of simple interest.`],
 kc:[
  ['PIK interest is:','Added to the loan balance',['Paid in cash','Waived','Paid as tax'],'Debt grows.'],
  ['PIK notes usually carry:','A higher rate',['A lower rate','No rate','Tax relief only'],'Compensation for delayed cash.'],
  ['PIK balances grow by:','Compounding',['Simple interest only','Fees','Dividends'],'Interest on interest.'],
  ['PIK helps the borrower\'s:','Cash flow in early years',['EBITDA','Tax rate','Equity value'],'Cash retained.'],
  ['PIK debt slows:','Deleveraging',['Interest','Tax','Fees'],'Balance rises.'],
  ['Lenders often add to PIK notes:','Warrants or equity kickers',['Collateral only','Nothing','Dividends'],'Extra reward.']],
 case:{title:'A junior PIK note (fictional)',scenario:'A $100m PIK note at 12% compounds for five years. Senior debt $400m does not amortize. EBITDA is $100m now and grows 6% a year. Round to 2 decimals ($ million unless stated).',
  items:[['PIK balance after three years ($m)',R(b3),'$100 × 1.12³.'],['PIK balance after five years ($m)',R(bal),'$100 × 1.12⁵.'],['Interest accrued over five years ($m)',R(acc),'Balance less principal.'],['Simple cash interest over five years ($m)',cashSimple,'$100 × 12% × 5.'],['Extra cost from compounding ($m)',R(comp),'Accrued less simple.'],['Total leverage at the start (x)',R(lev0),'($400 + $100) ÷ $100.'],['Leverage after five years with PIK (x)',R(levP),'($400 + $176.23) ÷ $133.82.'],['Leverage after five years if interest were paid in cash (x)',R(levC),'($400 + $100) ÷ $133.82.']],
  w:['In 100 words or fewer: explain to a sponsor when PIK financing is sensible and what it costs.',[['benefit',2,'Explains cash preserved.'],['cost',2,'Quantifies compounding or leverage effect.'],['condition',2,'States when it is sensible.']]]},
 x:{brief:'Build a PIK schedule in Excel. Put the principal, the rate, the years, senior debt and EBITDA with growth in blue inputs. Calculate the PIK balance each year, accrued interest, leverage each year and the leverage if interest were paid in cash. Then change the rate to 14% and note the year 5 balance; restore 12%.',
   acc:`Year 5 balance is ${R(bal)} ($m); leverage ${R(levP)}x.`,key:{sheet:'Model',cells:[{cell:'F8',label:'Year 5 PIK balance',expected:bal,tolerance:{abs:0.05}},{cell:'F12',label:'Year 5 leverage',expected:levP,tolerance:{abs:0.01}}]},scenario:{rate:.14,expectedBalance:100*Math.pow(1.14,5)}},
 exam:{title:'PIK arithmetic',items:[
  ['$50 at 10% PIK for four years. Balance ($)?',73.21,'$50 × 1.1⁴.'],
  ['Accrued interest ($)?',23.21,'$73.21 − $50.'],
  ['Simple cash interest over four years ($)?',20,'$50 × 10% × 4.'],
  ['Extra cost from compounding ($)?',3.21,'$23.21 − $20.']],
  w:['In 75 words or fewer: why does PIK slow deleveraging?',[['balance',2,'Explains the balance grows.'],['leverage',2,'Links to the leverage ratio.']]]}});
}

// ---------- Day 222 ----------
{ const k=kestrel(); const pref=100, rr=.10, n=5; const claim=pref*Math.pow(1+rr,n); const common0=k.equity-pref; const commonProc=k.exitEquity-claim; const cMoic=commonProc/common0; const cIrr=Math.pow(cMoic,1/n)-1; const share=claim/k.exitEquity; const wipeEv=claim+k.exitDebt; const wipeMult=wipeEv/k.exitEbitda;
add(222,'Preferred equity: a claim ahead of the common shares',{kind:'F',skills:['lbo.preferred'],
 obj:['Explain how preferred equity ranks and accrues.','Allocate exit equity between preferred and common holders.','Find the exit value at which the common equity is worth nothing.'],
 teach:[
  'Preferred equity ranks above common equity but below all debt. It pays a fixed dividend, often accruing rather than paid in cash, and is repaid before the common shareholders receive anything. Investors who want protection and a steady return use preferred equity; sponsors use it to raise money without issuing more common shares.',
  `Suppose $${pref} million of Kestrel\'s $${k.equity} million equity check is preferred, accruing 10% a year, and the remaining $${R(common0,0)} million is common. After five years the preferred claim is $${pref} × 1.1^5 = $${R(claim,2)} million.`,
  `Exit equity is $${R(k.exitEquity,1)} million. The preferred holders take their $${R(claim,1)} million first, ${R(share*100,1)}% of the total. The common shareholders receive the rest, $${R(commonProc,1)} million. Their MOIC is $${R(commonProc,1)} ÷ $${R(common0,0)} = ${R(cMoic,2)}× and their IRR is ${R(cIrr*100,1)}%, above the ${R(k.irr*100,1)}% of the combined equity because the preferred holders accept only 10%.`,
  `Preferred equity acts like leverage within the equity. The common shares are protected only down to the point where the preferred claim is covered: the common is worth zero if exit equity falls below $${R(claim,1)} million, which with exit debt of $${R(k.exitDebt,1)} million means an enterprise value of $${R(wipeEv,1)} million, about ${R(wipeMult,2)}× EBITDA.`,
  'Terms vary: some preferred shares convert into common, take a share of the upside, or carry redemption rights. Analysts model the waterfall carefully, because the order of claims decides who is paid in a poor outcome.',
  `Worked example: preferred $50 at 8% for three years is a claim of 50 × 1.08³ = $62.99. Exit equity of $300 leaves $237.01 for the common shareholders.`],
 kc:[
  ['Preferred equity ranks:','Above common and below debt',['Above debt','Below common','Equal to debt'],'In the middle of the stack.'],
  ['The preferred dividend is often:','Accrued rather than paid in cash',['Never paid','Paid as tax','Paid first in cash always'],'Compounds.'],
  ['Preferred equity increases returns to common when:','The business earns more than the preferred rate',['It earns less','Never','Rates fall'],'Positive leverage within equity.'],
  ['Common equity is wiped out when exit equity is:','Below the preferred claim',['Above it','Equal to EBITDA','Positive'],'Claim comes first.'],
  ['Convertible preferred can:','Convert into common shares',['Convert into debt','Convert into cash only','Not change'],'Optional upside.'],
  ['Analysts model preferred through:','A waterfall',['A table of names','A single ratio','An average'],'Order matters.']],
 case:{title:'Kestrel Components: preferred equity waterfall',scenario:'Total equity $418m: $100m preferred accruing 10% a year (compounding) and $318m common. Exit after five years with the base-case exit equity. Round to 2 decimals ($ million unless stated).',
  items:[['Preferred claim at exit ($m)',R(claim),'$100 × 1.1⁵.'],['Common equity invested ($m)',R(common0),'$418 − $100.'],['Proceeds to the common ($m)',R(commonProc),'Exit equity less preferred claim.'],['Common MOIC (x)',R(cMoic),'Proceeds ÷ $318.'],['Common IRR (%)',P(cIrr),'MOIC^(1/5) − 1.'],['Preferred share of exit equity (%)',P(share),'Claim ÷ exit equity.'],['Enterprise value at which the common is wiped out ($m)',R(wipeEv),'Claim plus exit debt.'],['That value as a multiple of exit EBITDA (x)',R(wipeMult),'Enterprise value ÷ exit EBITDA.']],
  w:['In 100 words or fewer: explain why the common shareholders earn a higher IRR than the combined equity, and what they give up.',[['mechanism',2,'Explains the preferred acts as cheaper capital.'],['numbers',2,'Uses the IRRs.'],['risk',2,'Notes the common is wiped out sooner.']]]},
 x:{brief:'Build a preferred equity waterfall in Excel. Put the preferred amount, its rate, the common equity, exit equity and years in blue inputs. Calculate the preferred claim, common proceeds, common MOIC and IRR, the preferred share, and the exit enterprise value at which the common is wiped out. Then change the preferred rate to 12% and note the common IRR; restore 10%.',
   acc:`Common MOIC is ${R(cMoic)}x and IRR ${P(cIrr)}%.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Common proceeds',expected:commonProc,tolerance:{abs:0.1}},{cell:'B12',label:'Common IRR (decimal)',expected:cIrr,tolerance:{abs:0.0005}}]},scenario:{prefRate:.12,expectedIrr:Math.pow((k.exitEquity-100*Math.pow(1.12,5))/common0,.2)-1}},
 exam:{title:'Preferred arithmetic',items:[
  ['$50 at 8% for three years. Claim ($)?',62.99,'$50 × 1.08³.'],
  ['Exit equity $300. Left for the common ($)?',237.01,'$300 − $62.99.'],
  ['Common invested $150. MOIC (x)?',1.58,'$237.01 ÷ $150.'],
  ['Preferred share of exit equity (%)?',21,'$62.99 ÷ $300.']],
  w:['In 75 words or fewer: why is preferred equity less risky than common equity?',[['priority',2,'Explains it is paid first.'],['return',2,'Notes it earns a lower fixed return.']]]}});
}

// ---------- Day 223 ----------
{ const hi=f.fundNet({commit:1000,feePct:.02,years:5,grossProceeds:2000}); const lo=f.fundNet({commit:1000,feePct:.02,years:5,grossProceeds:1200});
add(223,'Fund economics: fees, carry and net returns',{kind:'F',skills:['pe.fund_economics'],
 obj:['Calculate management fees and carried interest.','Apply a preferred return (hurdle) before carry.','Compare gross and net returns to investors.'],
 teach:[
  'A private equity fund raises commitments from investors (limited partners, or LPs) and is run by the general partner (GP). The GP earns two kinds of pay. A management fee, usually about 2% of commitments a year, covers running costs. Carried interest (carry), usually 20% of profit, rewards good performance but only after investors earn a preferred return, or hurdle, often 8% a year.',
  `Take a fund with $1,000 million of commitments, a 2% fee for five years and gross proceeds of $2,000 million. Fees are 2% × $1,000 × 5 = $${hi.fees} million, so only $${hi.invested} million is invested in companies. Profit over the investors\' total commitments is $${hi.profit} million.`,
  `The hurdle is 8% compounded for five years on $1,000 million: $${R(hi.pref,1)} million. Profit exceeds the hurdle, so the GP earns carry. With a full catch-up the GP receives 20% of all the profit: $${hi.carry} million. Investors receive $${hi.lpProceeds} million, a net MOIC of ${R(hi.netMoic,2)}× and a net IRR of ${R(hi.netIrr*100,2)}%.`,
  `Gross versus net: the gross MOIC on the $${hi.invested} million actually invested is ${R(hi.grossMoic,2)}×, but investors net ${R(hi.netMoic,2)}× on their full $1,000 million. Fees and carry take a large slice of the return, which is why investors compare funds on net figures.`,
  `Now a weak outcome: gross proceeds of $1,200 million. Profit is $${lo.profit} million, below the hurdle of $${R(lo.pref,1)} million, so no carry is paid. Investors receive $${lo.lpProceeds} million: a net MOIC of ${R(lo.netMoic,2)}× and an IRR of ${R(lo.netIrr*100,2)}%. The GP still earned $${lo.fees} million of fees.`,
  `Worked example: commitments $500, fees 2% for 4 years ($40), proceeds $800. Profit $300; hurdle 8% for 4 years = $180.2; profit is above the hurdle, so carry is 20% × $300 = $60; investors receive $740.`],
 kc:[
  ['A management fee is charged on:','Commitments, regardless of performance',['Profit only','Exit value only','Carry'],'Covers running costs.'],
  ['Carried interest is usually:','20% of profit',['2% of commitments','50% of profit','8% of cost'],'Performance fee.'],
  ['A hurdle rate is:','A minimum return before carry is paid',['A fee','A tax','A loan rate'],'Preferred return.'],
  ['If profit is below the hurdle, carry is:','Zero',['20%','Equal to fees','Doubled'],'GP earns nothing from carry.'],
  ['Fees reduce:','The amount invested in companies',['EBITDA','Debt','Tax'],'Money goes to the GP.'],
  ['Investors compare funds on:','Net returns',['Gross returns only','Fee level only','Size only'],'What LPs keep.']],
 case:{title:'A buyout fund: from gross to net (fictional)',scenario:'Commitments $1,000m; management fee 2% a year for five years; carry 20% with an 8% compounding hurdle and full catch-up; investors fund the fees from commitments. Case 1: gross proceeds $2,000m. Case 2: gross proceeds $1,200m. Round to 2 decimals ($ million unless stated).',
  items:[['Management fees over five years ($m)',hi.fees,'2% × $1,000 × 5.'],['Amount invested in companies ($m)',hi.invested,'$1,000 − $100.'],['Hurdle amount over five years ($m)',R(hi.pref),'$1,000 × (1.08⁵ − 1).'],['Carry in case 1 ($m)',hi.carry,'20% × $1,000 profit.'],['Investor net MOIC in case 1 (x)',R(hi.netMoic),'$1,800 ÷ $1,000.'],['Investor net IRR in case 1 (%)',P(hi.netIrr),'1.8^(1/5) − 1.'],['Carry in case 2 ($m)',lo.carry,'Profit of $200 is below the hurdle.'],['Investor net MOIC in case 2 (x)',R(lo.netMoic),'$1,200 ÷ $1,000.']],
  w:['In 100 words or fewer: explain to an investor why the net return is well below the gross return, and where the GP\'s incentive lies.',[['fees',2,'Explains fees and carry take a share.'],['numbers',2,'Uses the gross and net multiples.'],['incentive',2,'Notes carry rewards performance above the hurdle.']]]},
 x:{brief:'Build a fund waterfall in Excel. Put commitments, the fee rate, years, the carry rate, the hurdle and gross proceeds in blue inputs. Calculate fees, invested capital, profit, hurdle amount, carry (zero if profit is below the hurdle, else the lower of the carry share of profit and profit above the hurdle), investor proceeds, net MOIC and net IRR. Then change gross proceeds to $1,200 million and note the carry; restore $2,000 million.',
   acc:`Case 1 net MOIC is ${R(hi.netMoic)}x; net IRR ${P(hi.netIrr)}%.`,key:{sheet:'Model',cells:[{cell:'B14',label:'Carry',expected:hi.carry,tolerance:{abs:0.5}},{cell:'B16',label:'Net IRR (decimal)',expected:hi.netIrr,tolerance:{abs:0.0005}}]},scenario:{grossProceeds:1200,expectedCarry:0}},
 exam:{title:'Fund arithmetic',items:[
  ['Commitments $500, fee 2% for 4 years. Fees ($)?',40,'2% × $500 × 4.'],
  ['Proceeds $800. Profit over commitments ($)?',300,'$800 − $500.'],
  ['Carry at 20% of profit ($)?',60,'20% × $300.'],
  ['Investor proceeds ($)?',740,'$800 − $60.']],
  w:['In 75 words or fewer: why do funds have a hurdle before carry?',[['protection',2,'Explains it protects investors.'],['alignment',2,'Notes carry pays only for real performance.']]]}});
}

// ---------- Day 224 ----------
{ const flows=[-300,-300,-200,0,100,300]; const nav=900; const called=800, dist=400; const dpi=dist/called, rvpi=nav/called, tvpi=dpi+rvpi; const cf=[...flows]; cf[5]+=nav; const irr=f.irr(cf); const dpiEarly=0; const lowNav=500, tvpiLow=(dist+lowNav)/called;
add(224,'Fund metrics: DPI, RVPI, TVPI and IRR',{kind:'F',skills:['pe.fund_metrics'],
 obj:['Calculate DPI, RVPI and TVPI from fund cash flows and NAV.','Explain the difference between realized and unrealized value.','Compute a fund IRR from dated cash flows including NAV.'],
 teach:[
  'Private equity funds report several metrics because most of their value is not yet in cash. DPI (distributions to paid-in capital) is cash returned ÷ capital called. RVPI (residual value to paid-in) is the remaining net asset value (NAV) ÷ capital called. TVPI (total value to paid-in) is their sum, the money multiple on called capital.',
  `Take a fund that has called $${called} million over time and distributed $${dist} million, with the remaining portfolio valued at $${nav} million. DPI is ${R(dpi,2)}×: investors have received half of what they paid in. RVPI is ${R(rvpi,3)}×. TVPI is ${R(tvpi,3)}×.`,
  `The difference matters. DPI is cash in hand; RVPI is a valuation that could rise or fall. A fund with TVPI of ${R(tvpi,2)}× but DPI of ${R(dpi,2)}× has yet to prove that its NAV is real. If the NAV were written down to $${lowNav} million, TVPI would drop to ${R(tvpiLow,3)}× with DPI unchanged.`,
  `Fund IRR uses the dated cash flows with NAV as a final inflow. Calls of $300 million, $300 million and $200 million in years 0 to 2, distributions of $100 million in year 4 and $300 million in year 5, and a final NAV of $${nav} million give an IRR of ${R(irr*100,2)}%.`,
  'Investors read the metrics together: IRR rises fastest early, since early distributions are weighted heavily; TVPI shows total value regardless of timing; DPI is the hardest evidence. A young fund\'s TVPI and IRR mostly reflect valuations, and fees can make early figures look worse (the J-curve).',
  `Worked example: paid-in $200, distributions $50, NAV $230. DPI 0.25×; RVPI 1.15×; TVPI 1.40×.`],
 kc:[
  ['DPI measures:','Cash returned ÷ capital called',['NAV ÷ called','Fees ÷ called','Debt ÷ equity'],'Realized.'],
  ['RVPI measures:','Remaining NAV ÷ capital called',['Cash ÷ NAV','Fees ÷ NAV','Carry ÷ NAV'],'Unrealized.'],
  ['TVPI equals:','DPI plus RVPI',['DPI minus RVPI','DPI × RVPI','NAV'],'Total value multiple.'],
  ['The hardest evidence of performance is:','DPI',['RVPI','Fund size','NAV alone'],'Cash in hand.'],
  ['A NAV write-down changes:','RVPI and TVPI, not DPI',['DPI only','Nothing','Capital called'],'Valuation moves.'],
  ['The J-curve describes:','Early negative returns from fees and unrealized costs',['A shape of debt','Tax','Rates'],'Returns dip then rise.']],
 case:{title:'A fund\'s scorecard (fictional)',scenario:'Capital called $800m (calls of $300m, $300m and $200m in years 0 to 2). Distributions of $100m in year 4 and $300m in year 5. Remaining NAV $900m at the end of year 5. Round to 3 decimals for multiples.',
  items:[['Total distributions ($m)',dist,'$100 + $300.'],['DPI (x)',R(dpi,3),'$400 ÷ $800.'],['RVPI (x)',R(rvpi,3),'$900 ÷ $800.'],['TVPI (x)',R(tvpi,3),'DPI plus RVPI.'],['Fund IRR including NAV (%)',P(irr),'IRR of the dated flows.'],['TVPI if NAV is written down to $500m (x)',R(tvpiLow,3),'($400 + $500) ÷ $800.'],['Share of total value that is realized (%)',P(dist/(dist+nav)),'Distributions ÷ total value.'],['Total value ($m)',dist+nav,'Distributions plus NAV.']],
  w:['In 100 words or fewer: explain to an investor why DPI matters more than TVPI for a fund of this age.',[['definition',2,'Distinguishes realized from unrealized.'],['numbers',2,'Uses the DPI and TVPI figures.'],['judgment',2,'Concludes about reliance on NAV.']]]},
 x:{brief:'Build a fund metrics sheet in Excel. Put the capital calls by year, distributions by year and the final NAV in blue inputs. Calculate total called, total distributed, DPI, RVPI, TVPI, and the IRR of the net cash flow row (with NAV added to the last year). Then change the NAV to $500 million and note TVPI and IRR; restore $900 million.',
   acc:`TVPI is ${R(tvpi,3)}x and IRR ${P(irr)}%.`,key:{sheet:'Model',cells:[{cell:'B12',label:'TVPI',expected:tvpi,tolerance:{abs:0.005}},{cell:'B14',label:'Fund IRR (decimal)',expected:irr,tolerance:{abs:0.0005}}]},scenario:{nav:500,expectedTvpi:tvpiLow}},
 exam:{title:'Fund metric arithmetic',items:[
  ['Paid-in $200, distributions $50. DPI (x)?',0.25,'$50 ÷ $200.'],
  ['NAV $230. RVPI (x)?',1.15,'$230 ÷ $200.'],
  ['TVPI (x)?',1.4,'DPI plus RVPI.'],
  ['TVPI if NAV is $130 (x)?',0.9,'($50 + $130) ÷ $200.']],
  w:['In 75 words or fewer: what is the difference between realized and unrealized value?',[['realized',2,'Defines realized as cash returned.'],['unrealized',2,'Defines unrealized as NAV subject to valuation.']]]}});
}

// ---------- Day 225 ----------
{ const be20=f.goalSeek(m=>kestrel({mult:m,exitMult:9}).irr,6,12,.20), be25=f.goalSeek(m=>kestrel({mult:m,exitMult:9}).irr,5,12,.25); const kb=kestrel({mult:be20,exitMult:9}); const k8=kestrel({mult:8,exitMult:9}), k9=kestrel({mult:9,exitMult:9});
add(225,'Ability to pay: the highest price that still earns the target return',{kind:'F',skills:['lbo.ability_to_pay'],
 obj:['Solve for the highest entry multiple that meets a target IRR.','Calculate the equity check at that price.','Explain how financing and exit assumptions drive ability to pay.'],
 teach:[
  'In an auction the sponsor must decide how high it can bid. Ability to pay turns the LBO model around: instead of asking what return a given price earns, it asks what price a target return allows. The answer depends on financing, growth, the hold period and the exit multiple.',
  `Hold Kestrel\'s financing at debt of $${k9.debt0} million (5.0× EBITDA), fees of 2% of enterprise value, a five-year hold and an exit at 9.0×. At an entry multiple of 9.0× the IRR is ${R(k9.irr*100,1)}%; at 8.0× it is ${R(k8.irr*100,1)}%. The lower the price, the thicker the cushion and the higher the return.`,
  `Solve for an IRR of 20%. The highest entry multiple is ${R(be20,2)}×, an enterprise value of $${R(be20*100,0)} million, with an equity check of $${R(kb.equity,1)} million. For a 25% target the price falls to ${R(be25,2)}×. Moving the target from 20% to 25% cuts the highest price by ${R(be20-be25,2)} turns of EBITDA.`,
  `Compare the result with the market. If the seller expects ${R(be20+0.5,1)}× and the sponsor\'s ceiling is ${R(be20,2)}×, the sponsor needs something to change: lower fees, more debt, a faster exit, or a view of faster growth. Each of these is a lever, and each carries a risk the analyst should state.`,
  'Ability to pay is a ceiling, not a bid. A sponsor bids below it to leave room, and the bid depends on competition and on a margin of safety. Analysts present the ceiling under base, upside and downside cases so the investment committee sees the range.',
  `Worked example: with exit equity fixed at $480 and an equity check of $200 over four years the IRR is 24.5%; if the sponsor needs 25%, the check must fall below $480 ÷ 1.25⁴ = $196.6.`],
 kc:[
  ['Ability to pay solves for:','The price that meets a target return',['The return at a price','The debt rate','The tax rate'],'Reverse of the usual model.'],
  ['A lower entry multiple raises:','IRR',['Fees','Tax','Debt'],'Thicker cushion.'],
  ['A higher target IRR means:','A lower maximum price',['A higher price','No change','More debt'],'Higher hurdle.'],
  ['Levers to raise ability to pay include:','More debt, faster exit or higher growth',['Higher fees','Lower EBITDA','Higher tax'],'Each carries risk.'],
  ['The ceiling price is:','Not the bid',['The bid','The EV','The equity'],'Bid below it.'],
  ['Ability to pay is shown under:','Several cases',['One case','No case','Only the best case'],'Range.']],
 case:{title:'Kestrel Components: how high can we bid?',scenario:'Debt fixed at $500m; fees 2% of enterprise value; five-year hold; exit at 9.0×; other assumptions as in the base case. Solve for entry multiples that give 20% and 25% IRR. Round to 2 decimals.',
  items:[['IRR at an entry multiple of 8.0× (%)',P(k8.irr),'Cheaper entry.'],['IRR at an entry multiple of 9.0× (%)',P(k9.irr),'Base case.'],['Highest entry multiple for a 20% IRR (x)',R(be20),'Solved by goal seek.'],['Enterprise value at that multiple ($m)',R(be20*100),'Multiple × $100.'],['Equity check at that price ($m)',R(kb.equity),'Uses plus fees less $500 of debt.'],['Highest entry multiple for a 25% IRR (x)',R(be25),'Higher hurdle.'],['Reduction in price (turns) from the 20% to the 25% target',R(be20-be25),'20% multiple less 25% multiple.'],['Equity check at the 25% price ($m)',R(kestrel({mult:be25,exitMult:9}).equity),'Solved price.']],
  w:['In 100 words or fewer: advise the sponsor how to bid against a seller who expects 10×.',[['ceiling',2,'States the ceiling for the target return.'],['levers',2,'Names levers that could raise it with risks.'],['recommendation',2,'Recommends a bid or a walk-away.']]]},
 x:{brief:'Build an ability to pay sheet in Excel. Put the model inputs and a target IRR in blue cells. Build the returns calculation as a function of the entry multiple, then use Goal Seek (and record the result in a cell) to find the entry multiple that gives the target IRR. Calculate the enterprise value and equity check at that multiple. Then change the target IRR to 25% and note the entry multiple; restore 20%.',
   acc:`The highest entry multiple for a 20% IRR is ${R(be20)}x.`,key:{sheet:'Model',cells:[{cell:'B20',label:'Entry multiple for the target IRR',expected:be20,tolerance:{abs:0.02}},{cell:'B22',label:'Equity check at that price',expected:kb.equity,tolerance:{abs:1}}]},scenario:{targetIrr:.25,expectedMultiple:be25}},
 exam:{title:'Ability to pay arithmetic',items:[
  ['Exit equity $480, check $200, four years. IRR (%)?',24.47,'2.4^(1/4) − 1.'],
  ['Maximum check for a 25% IRR ($)?',196.61,'$480 ÷ 1.25⁴.'],
  ['Check reduction needed ($)?',3.39,'$200 − $196.61.'],
  ['MOIC at a $196.61 check (x)?',2.44,'$480 ÷ $196.61.']],
  w:['In 75 words or fewer: why is the ability-to-pay price a ceiling rather than a bid?',[['margin',2,'Explains the need for a margin of safety.'],['competition',2,'Notes bids depend on competition.']]]}});
}

// ---------- Day 226 (communication) ----------
{ const m=8.5; const k=kestrel({mult:m,exitMult:m}); const kd=kestrel({mult:m,exitMult:7.5,growth:0}); const cov=100/(500*.0755); const hurdle=.15;
add(226,'Writing the investment committee memo',{kind:'M',skills:['com.ic_memo'],
 obj:['Structure an investment committee (IC) memo around a recommendation.','Support each point with a number from the model.','Present the downside as clearly as the base case.'],
 teach:[
  'The IC memo is how a deal team asks for approval to invest. The committee has little time and many deals, so the memo must lead with the recommendation and the terms, then give the three or four reasons, the returns, the risks and what the team will do about them. Every claim carries a number from the model.',
  `Open with the ask: "We recommend a bid of $${R(k.ev,0)} million, ${m}× EBITDA of $100 million, funded with $${R(k.debt0,0)} million of debt (5.0×) and $${R(k.equity,0)} million of equity." Then the base-case return: ${R(k.moic,2)}× MOIC and ${R(k.irr*100,1)}% IRR over five years, against the committee\'s 15% hurdle.`,
  `Give the thesis in three points, each with a figure: stable cash generation that repays debt (leverage falls from 5.0× to ${R(k.exitDebt/k.exitEbitda,2)}×); EBITDA growing 6% a year; and a purchase price of ${m}×, below the ${9}× at which similar businesses trade, with an exit assumed at the entry multiple.`,
  `Show the downside next to the base case. With no EBITDA growth and an exit at 7.5×, MOIC is ${R(kd.moic,2)}× and IRR ${R(kd.irr*100,1)}%: capital is returned with a small gain. Interest cover is ${R(cov,2)}×. A committee that sees the downside stated plainly trusts the rest of the paper.`,
  'Finish with the risks and mitigations, one line each, and the next steps: confirmatory due diligence, lender commitments and the timetable. Keep sentences short, avoid adjectives and write the numbers in one consistent format. If a number is uncertain, say how uncertain.',
  `Worked example: "We recommend a $480 million bid (8.0×), funded with $300 million of debt. Base case 2.3× and 18% over five years. Downside 1.2×. Key risk: customer concentration; mitigant: three-year contracts."`],
 kc:[
  ['An IC memo should open with:','The recommendation and terms',['The history','The appendix','Biographies'],'Lead with the ask.'],
  ['Each claim in the memo should carry:','A number from the model',['An adjective','A quotation','A rumor'],'Evidence.'],
  ['The downside case should be:','Shown next to the base case',['Hidden','In an appendix only','Omitted'],'Builds trust.'],
  ['Risks should come with:','Mitigations',['Excuses','Nothing','Adjectives'],'Show a plan.'],
  ['Next steps usually include:','Diligence, financing and timetable',['Holiday plans','Marketing','Hiring'],'Actions.'],
  ['If a number is uncertain you should:','Say how uncertain',['Hide it','Round it up','Remove it'],'Honesty.']],
 case:{title:'The Kestrel IC memo at 8.5×',scenario:'The team recommends a bid at 8.5× EBITDA of $100m, with debt of 5.0× at a blended 7.55%, fees of 2%, a five-year hold and an exit at the entry multiple. Downside: 0% growth and a 7.5× exit. The committee hurdle is 15% IRR. Round to 2 decimals ($ million unless stated).',
  items:[['Enterprise value ($m)',R(k.ev),'8.5 × $100.'],['Equity check ($m)',R(k.equity),'Uses less $500 of debt.'],['Base-case MOIC (x)',R(k.moic),'Exit equity ÷ check.'],['Base-case IRR (%)',P(k.irr),'MOIC^(1/5) − 1.'],['Leverage at exit (x)',R(k.exitDebt/k.exitEbitda),'Exit debt ÷ exit EBITDA.'],['Downside MOIC (x)',R(kd.moic),'No growth, 7.5× exit.'],['Downside IRR (%)',P(kd.irr),'MOIC^(1/5) − 1.'],['Base-case IRR above the hurdle (percentage points)',R(P(k.irr)-15),'Base IRR less 15.']],
  w:['Write the opening paragraph of the IC memo (100 words or fewer): the recommendation, the terms, the base-case return and the downside.',[['ask',2,'States the bid and funding.'],['returns',2,'Gives the base-case MOIC and IRR.'],['downside',2,'States the downside return.']]]},
 x:{brief:'Build an IC summary sheet in Excel. Put the model inputs (EBITDA, entry multiple, leverage, fees, rate, growth, exit multiple) and the hurdle in blue cells. Calculate enterprise value, equity check, base MOIC and IRR, then the downside case (growth 0%, exit 7.5×). Add a cell that shows whether the base IRR clears the hurdle. Change the entry multiple to 9.5× and note the IRR; restore 8.5×.',
   acc:`Base IRR is ${P(k.irr)}%; the downside returns ${R(kd.moic)}x.`,key:{sheet:'Model',cells:[{cell:'B14',label:'Base-case IRR (decimal)',expected:k.irr,tolerance:{abs:0.0005}},{cell:'B18',label:'Downside MOIC',expected:kd.moic,tolerance:{abs:0.01}}]},scenario:{entryMultiple:9.5,expectedIrr:kestrel({mult:9.5,exitMult:9.5}).irr}},
 exam:{title:'IC memo arithmetic',items:[
  ['Bid 8.0× on EBITDA $60. Enterprise value ($)?',480,'8 × $60.'],
  ['Debt $300. Equity before fees ($)?',180,'$480 − $300.'],
  ['Exit equity $414. MOIC (x)?',2.3,'$414 ÷ $180.'],
  ['IRR over five years (%)?',18.1,'2.3^(1/5) − 1.']],
  w:['In 75 words or fewer: why should the memo open with the recommendation?',[['time',2,'Explains the committee has limited time.'],['clarity',2,'Notes the reader knows what is being asked.']]]}});
}

// ---------- Day 227 (consulting) ----------
{ const aE=20, syn=4, mult=6, fee=3, pm=9, dm=5; const cost=aE*mult; const total=cost+fee; const eff=total/(aE+syn); const exitVal=(aE+syn)*pm; const gross=exitVal-total; const debt=dm*aE; const eq=total-debt; const intAT=debt*.0755*(1-.25); const cashYr=(aE+syn)*.5-intAT; const cash5=cashYr*5; const exitEq=exitVal-debt+cash5; const moic=exitEq/eq; const irr=Math.pow(moic,1/5)-1;
add(227,'Buy and build: the value of add-on acquisitions',{kind:'C',skills:['con.buy_and_build'],
 obj:['Explain multiple arbitrage in a buy-and-build strategy.','Value an add-on acquisition including synergies and financing.','Advise on when add-ons are worth doing.'],
 teach:[
  'Buy-and-build means buying a platform company and adding smaller businesses to it. Small companies usually sell for lower multiples than a larger, more diversified platform. If the add-on is bought at 6× EBITDA and valued at the platform\'s 9× once combined, the difference is value created. That is multiple arbitrage; synergies add to it.',
  `Platform multiple: ${pm}×. Add-on: EBITDA of $${aE} million bought at ${mult}× for $${cost} million plus fees of $${fee} million, a total cost of $${total} million. Synergies of $${syn} million raise combined EBITDA from the add-on to $${aE+syn} million, so the effective purchase multiple is $${total} ÷ $${aE+syn} = ${R(eff,2)}×.`,
  `At exit the added EBITDA is valued at the platform multiple: $${aE+syn} million × ${pm} = $${exitVal} million. The gross value created is $${exitVal} − $${total} = $${R(gross,0)} million. Financing the add-on with debt of ${dm}× its EBITDA ($${debt} million) leaves an equity check of $${eq} million.`,
  `The add-on also earns cash. After tax-affected interest of $${R(intAT,2)} million, free cash flow from the add-on is $${R(cashYr,2)} million a year, or $${R(cash5,1)} million over five years. Exit equity attributable to the add-on is $${R(exitVal,0)} − $${debt} + $${R(cash5,1)} = $${R(exitEq,1)} million: a MOIC of ${R(moic,2)}× and an IRR of ${R(irr*100,1)}% on the add-on equity.`,
  'The advice: add-ons are attractive when the entry multiple is well below the platform\'s, integration is credible and synergies are real. Warn about integration risk, management distraction, higher leverage and the risk that the platform multiple falls. Test the value without the synergies: the arbitrage alone may be enough.',
  `Worked example: add-on EBITDA $10 bought at 5× ($50), platform multiple 8× → value $80 without synergies, gross gain $30 less fees.`],
 kc:[
  ['Multiple arbitrage means:','Buying at a low multiple and valuing at a higher one',['Selling at a loss','Paying more','Cutting costs'],'The multiple difference creates value.'],
  ['Synergies in an add-on usually include:','Cost savings and cross-selling',['Tax only','Fees','Dividends'],'Extra EBITDA.'],
  ['The effective purchase multiple after synergies is:','Total cost ÷ EBITDA including synergies',['Cost ÷ revenue','Debt ÷ equity','Price ÷ book'],'Lower than headline.'],
  ['A main risk of buy-and-build is:','Integration problems',['Lower debt','Higher tax','Fewer fees'],'Execution.'],
  ['A prudent analysis tests:','The case without synergies',['Only synergies','Nothing','Only the best case'],'Robustness.'],
  ['Add-ons financed with debt raise:','Leverage',['Equity','EBITDA margin','Tax'],'More debt.']],
 case:{title:'An add-on for Kestrel Components',scenario:'Add-on EBITDA $20m bought at 6× plus fees of $3m; run-rate synergies $4m; platform multiple 9×; financed with debt of 5× add-on EBITDA at 7.55% (25% tax); free cash flow before interest is 50% of EBITDA including synergies; five-year hold. Round to 2 decimals ($ million unless stated).',
  items:[['Purchase price ($m)',cost,'6 × $20.'],['Total cost including fees ($m)',total,'$120 + $3.'],['Effective multiple after synergies (x)',R(eff),'$123 ÷ $24.'],['Value at the platform multiple ($m)',exitVal,'$24 × 9.'],['Gross value created ($m)',gross,'$216 − $123.'],['Equity check ($m)',eq,'$123 − $100.'],['Annual free cash flow after interest ($m)',R(cashYr),'$12.00 − after-tax interest.'],['IRR on the add-on equity (%)',P(irr),'MOIC^(1/5) − 1.']],
  w:['In 100 words or fewer: advise whether the add-on is worth doing and what you would test.',[['value',2,'Uses the value created or return.'],['risk',2,'Names integration or leverage risk.'],['test',2,'Suggests testing without synergies or at a lower platform multiple.']]]},
 x:{brief:'Build an add-on model in Excel. Put the add-on EBITDA, entry multiple, fees, synergies, platform multiple, debt multiple, rate and tax in blue inputs. Calculate total cost, effective multiple, exit value, gross value created, equity, annual cash flow, five-year exit equity, MOIC and IRR. Then set synergies to zero and note the IRR; restore $4 million.',
   acc:`Effective multiple ${R(eff)}x; add-on IRR ${P(irr)}%.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Effective multiple',expected:eff,tolerance:{abs:0.01}},{cell:'B20',label:'Add-on IRR (decimal)',expected:irr,tolerance:{abs:0.0005}}]},scenario:{synergies:0,expectedEffectiveMultiple:total/aE}},
 exam:{title:'Add-on arithmetic',items:[
  ['EBITDA $10 at 5×. Price ($)?',50,'5 × $10.'],
  ['Platform multiple 8×. Value ($)?',80,'8 × $10.'],
  ['Gross gain before fees ($)?',30,'$80 − $50.'],
  ['Gain after fees of $2 ($)?',28,'$30 − $2.']],
  w:['In 75 words or fewer: why might buy-and-build fail?',[['integration',2,'Names integration risk.'],['multiple',2,'Notes the platform multiple may fall.']]]}});
}

// ---------- Day 228 ----------
{ const r=f.lboSchedule({ebitda0:100,growth:.06,debt0:500,rate:.0755,years:1})[0]; const cap=.30*r.ebitda; const int=r.interest; const ded=Math.min(int,cap); const dis=int-ded; const extraTax=.25*dis; const fcfAdj=r.fcf-extraTax; const beLev=.30/.0755; const shield=.25*ded/int;
add(228,'Tax and the limit on interest deductions',{kind:'F',skills:['lbo.interest_cap'],
 obj:['Apply a cap on deductible interest equal to a share of EBITDA.','Calculate the disallowed interest and the extra tax.','Find the leverage at which all interest is deductible.'],
 teach:[
  'Interest is normally tax-deductible, which makes debt cheaper than equity. Many countries limit the benefit: net interest may be deducted only up to a percentage of EBITDA, often 30%. Interest above the cap is disallowed (and may be carried forward). For a highly leveraged buyout the cap can bind and raises the real cost of debt.',
  `In year 1 Kestrel\'s EBITDA is $${R(r.ebitda,2)} million and interest is $${R(int,2)} million. A 30% cap allows deductions of $${R(cap,2)} million. Deductible interest is $${R(ded,2)} million; disallowed interest is $${R(dis,2)} million.`,
  `At a 25% tax rate the disallowed interest costs $${R(extraTax,2)} million of extra tax. Free cash flow, which assumed full deductibility, falls from $${R(r.fcf,2)} million to $${R(fcfAdj,2)} million. The tax shield is effectively ${R(shield*100,1)}% of interest instead of 25%.`,
  `All interest is deductible only if interest ≤ 30% of EBITDA. At a rate of 7.55% that means debt of at most 0.30 ÷ 0.0755 = ${R(beLev,2)}× EBITDA. Above that leverage each extra dollar of debt earns no tax shield, so the benefit of more debt falls while the risk keeps rising.`,
  'Analysts therefore check three things in a model: the cap rule in the relevant country, whether disallowed interest carries forward (it may be used later as leverage falls), and how the cap changes optimal leverage. A model that ignores the cap overstates returns on highly levered deals.',
  `Worked example: EBITDA $50, interest $20, 30% cap = $15. Disallowed $5; extra tax at 25% = $1.25.`],
 kc:[
  ['An interest deduction cap limits:','Deductible interest to a share of EBITDA',['Debt','Fees','EBITDA'],'Typically 30%.'],
  ['Disallowed interest:','Is not deductible in that year',['Is deducted twice','Is free','Is a gain'],'Raises the tax bill.'],
  ['The cap makes the effective cost of debt:','Higher when it binds',['Lower','Unchanged','Zero'],'Lost shield.'],
  ['All interest is deductible if:','Interest ≤ 30% of EBITDA',['Interest > EBITDA','Debt = equity','Tax = 0'],'Below the cap.'],
  ['Disallowed interest may often be:','Carried forward',['Refunded','Ignored','Doubled'],'Used later.'],
  ['A model that ignores the cap:','Overstates returns on highly levered deals',['Understates returns','Is exact','Has no effect'],'Too much shield.']],
 case:{title:'Kestrel Components: the interest cap in year 1',scenario:'Year 1: EBITDA $106m, interest $37.75m on $500m of debt at 7.55%, tax rate 25%, interest deduction capped at 30% of EBITDA. The base-case free cash flow after interest, which assumed full deductibility, is $24.69m. Round to 2 decimals ($ million unless stated).',
  items:[['Cap on deductible interest ($m)',R(cap),'30% × $106.'],['Deductible interest ($m)',R(ded),'Lower of interest and the cap.'],['Disallowed interest ($m)',R(dis),'$37.75 − $31.80.'],['Extra tax from the cap ($m)',R(extraTax),'25% × disallowed.'],['Free cash flow after the cap ($m)',R(fcfAdj),'$24.69 − extra tax.'],['Effective tax shield as a share of interest (%)',P(shield),'25% × deductible ÷ interest.'],['Maximum leverage with full deductibility at 7.55% (x)',R(beLev),'30% ÷ 7.55%.'],['Maximum fully deductible debt on $106m EBITDA ($m)',R(cap/.0755),'Cap ÷ rate.']],
  w:['In 100 words or fewer: explain to a sponsor how the interest cap changes the case for more debt.',[['mechanism',2,'Explains lost tax shield above the cap.'],['numbers',2,'Uses the cap leverage or the extra tax.'],['implication',2,'Concludes about optimal leverage.']]]},
 x:{brief:'Build an interest cap sheet in Excel. Put EBITDA, debt, rate, tax, the cap percentage and the base-case free cash flow in blue inputs. Calculate interest, the cap, deductible and disallowed interest, extra tax, adjusted free cash flow, the effective shield and the maximum fully deductible leverage. Then change the cap to 40% and note the disallowed interest; restore 30%.',
   acc:`Disallowed interest is ${R(dis)} ($m); extra tax ${R(extraTax)}.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Disallowed interest',expected:dis,tolerance:{abs:0.01}},{cell:'B15',label:'Maximum fully deductible leverage',expected:beLev,tolerance:{abs:0.01}}]},scenario:{capPct:.40,expectedDisallowed:Math.max(0,int-.40*r.ebitda)}},
 exam:{title:'Interest cap arithmetic',items:[
  ['EBITDA $50, cap 30%. Cap ($)?',15,'30% × $50.'],
  ['Interest $20. Disallowed ($)?',5,'$20 − $15.'],
  ['Extra tax at 25% ($)?',1.25,'25% × $5.'],
  ['Deductible interest ($)?',15,'The cap binds.']],
  w:['In 75 words or fewer: why do governments cap interest deductions?',[['debt bias',2,'Explains the tax bias toward debt.'],['base erosion',2,'Notes profit shifting or excess leverage.']]]}});
}

// ---------- Day 229 ----------
{ const k=kestrel(); const E=k.exitEbitda, D=k.exitDebt; const strat=E*10-D, sbo=E*9-D; const ipoEq=E*9-D; const sold=.5, disc=.15, fee=.04; const ipoCash=ipoEq*sold*(1-disc)*(1-fee); const ipoRem=ipoEq*(1-sold); const ipoTot=ipoCash+ipoRem; const m=x=>x/k.equity, ir=x=>Math.pow(x/k.equity,.2)-1;
add(229,'Exit routes: strategic sale, secondary buyout and IPO',{kind:'F',skills:['lbo.exit_routes'],
 obj:['Describe the main exit routes for a buyout.','Compare proceeds from a strategic sale, a secondary buyout and an IPO.','Explain why the route changes the result.'],
 teach:[
  'A sponsor has three main ways to exit. A trade sale to a strategic buyer, which can pay more because of synergies. A secondary buyout, a sale to another sponsor, which values the business on financial returns. An IPO, a stock-market listing, where the sponsor usually sells part of its stake and keeps the rest.',
  `Take Kestrel after five years: EBITDA $${R(E,2)} million, debt $${R(D,2)} million. A strategic buyer pays 10× because of synergies: equity of $${R(strat,1)} million, MOIC ${R(m(strat),2)}× and IRR ${R(ir(strat)*100,1)}%. A secondary buyer pays 9×: equity $${R(sbo,1)} million, MOIC ${R(m(sbo),2)}× and IRR ${R(ir(sbo)*100,1)}%.`,
  `An IPO at 9× values the equity at $${R(ipoEq,1)} million, but shares are sold at a 15% discount to attract investors, and fees take 4%. Selling half of the stake raises $${R(ipoEq,1)} × 50% × 85% × 96% = $${R(ipoCash,1)} million of cash, and the remaining half is worth $${R(ipoRem,1)} million at the market price: total value of $${R(ipoTot,1)} million, MOIC ${R(m(ipoTot),2)}× and IRR ${R(ir(ipoTot)*100,1)}%.`,
  `The routes differ by more than price. A sale is certain and complete; an IPO leaves the sponsor holding shares that can fall, with a lock-up preventing early sale. A secondary buyout is faster and can be cheaper to run. The sponsor chooses on proceeds, certainty, timing and what the business needs next.`,
  'Analysts build the exit as a choice, not a single assumption. A conservative base case uses the secondary buyout multiple, with the strategic sale as upside and the IPO as an alternative that rarely beats a clean sale unless the market is strong.',
  `Worked example: exit EBITDA $60, net debt $120. A trade buyer at 9× pays equity of $420; a secondary buyer at 8× pays $360; the difference of $60 is one turn of EBITDA.`],
 kc:[
  ['A strategic buyer may pay more because of:','Synergies',['Lower tax','Lower fees','Less EBITDA'],'Value to the buyer.'],
  ['A secondary buyout is a sale to:','Another sponsor',['A competitor only','The public','Management only'],'Financial buyer.'],
  ['In an IPO the sponsor usually:','Sells part and keeps the rest',['Sells everything instantly','Buys more','Cancels debt'],'Staged exit.'],
  ['IPO discount means:','Shares are priced below fair value to attract investors',['Shares are free','Fees are zero','Debt is canceled'],'Cost of listing.'],
  ['A lock-up prevents:','Early sale of remaining shares',['Dividends','Interest','Votes'],'After the IPO.'],
  ['A conservative base case often uses:','The secondary buyout multiple',['The highest multiple','Zero','Double entry'],'Lower and realistic.']],
 case:{title:'Kestrel Components: choosing the exit',scenario:'After five years: EBITDA from the schedule and debt from the schedule. Strategic sale at 10×; secondary buyout at 9×; IPO at a 9× market value, selling 50% at a 15% discount with fees of 4% on the cash raised, and valuing the remaining 50% at the market price. Equity invested $418m. Round to 2 decimals ($ million unless stated).',
  items:[['Equity proceeds, strategic sale ($m)',R(strat),'10 × EBITDA less debt.'],['Equity proceeds, secondary buyout ($m)',R(sbo),'9 × EBITDA less debt.'],['Cash raised at the IPO ($m)',R(ipoCash),'50% × equity × 85% × 96%.'],['Value of the remaining stake at market ($m)',R(ipoRem),'50% × equity.'],['Total IPO value ($m)',R(ipoTot),'Cash plus remaining stake.'],['MOIC, strategic sale (x)',R(m(strat)),'Proceeds ÷ $418.'],['MOIC, IPO (x)',R(m(ipoTot)),'Total value ÷ $418.'],['IRR, secondary buyout (%)',P(ir(sbo)),'MOIC^(1/5) − 1.']],
  w:['In 100 words or fewer: advise which exit route to plan for and why.',[['comparison',2,'Compares the routes with numbers.'],['non-price',2,'Mentions certainty, timing or lock-up.'],['recommendation',2,'Chooses a route and says what would change it.']]]},
 x:{brief:'Build an exit comparison in Excel. Put exit EBITDA, exit debt, the three multiples, the IPO sell-down, discount and fee, and equity invested in blue inputs. Calculate proceeds, MOIC and IRR for each route. Then change the strategic multiple to 11× and note the MOIC; restore 10×.',
   acc:`Strategic MOIC ${R(m(strat))}x; IPO MOIC ${R(m(ipoTot))}x.`,key:{sheet:'Model',cells:[{cell:'C12',label:'MOIC, strategic sale',expected:m(strat),tolerance:{abs:0.01}},{cell:'E12',label:'MOIC, IPO',expected:m(ipoTot),tolerance:{abs:0.01}}]},scenario:{strategicMultiple:11,expectedMoic:(E*11-D)/k.equity}},
 exam:{title:'Exit arithmetic',items:[
  ['EBITDA $60, net debt $120. Equity at 9× ($)?',420,'$540 − $120.'],
  ['Equity at 8× ($)?',360,'$480 − $120.'],
  ['Difference ($)?',60,'One turn × $60.'],
  ['Equity invested $200. MOIC at 9× (x)?',2.1,'$420 ÷ $200.']],
  w:['In 75 words or fewer: why does a strategic buyer often pay more than a sponsor?',[['synergies',2,'Explains synergies.'],['value',2,'Notes strategic value beyond financial returns.']]]}});
}

// ---------- Day 230 (consulting) ----------
{ const rev=500, cogs=300, ebitda=100, price=.01, proc=.02, dso=5, cost=15, mult=9, eq=418; const dP=rev*price, dC=cogs*proc; const up=dP+dC; const newE=ebitda+up; const wc=rev*dso/365; const val=up*mult; const net=val+wc-cost; const pay=cost/up; const newM=newE/rev; const pct=net/eq;
add(230,'Operational improvement: how a sponsor makes the business better',{kind:'C',skills:['con.value_creation_plan'],
 obj:['Quantify EBITDA and cash improvements from pricing, procurement and working capital.','Value the improvements at the exit multiple.','Prioritize levers by value, cost and risk.'],
 teach:[
  'Sponsors do not rely on debt alone. A value creation plan lists operational levers, estimates the EBITDA or cash each can deliver, the cost to achieve it and the risk. Typical levers are pricing, procurement, cost reduction and working capital.',
  `Kestrel has revenue of $${rev} million, cost of goods sold of $${cogs} million and EBITDA of $${ebitda} million, a ${R(ebitda/rev*100,0)}% margin. A 1% price rise on unchanged volume adds $${dP} million. A 2% saving on purchased goods adds $${dC} million. Together EBITDA rises by $${up} million to $${newE} million, a margin of ${R(newM*100,1)}%.`,
  `Working capital is a one-off cash release: cutting receivable days by ${dso} frees $${rev} × ${dso} ÷ 365 = $${R(wc,2)} million. Value at the exit multiple of ${mult}× is $${up} × ${mult} = $${val} million. The plan costs $${cost} million to achieve (systems, advisers, restructuring).`,
  `Net value created is $${val} + $${R(wc,2)} − $${cost} = $${R(net,2)} million, ${R(pct*100,1)}% of the $${eq} million equity check. The cost is recovered in ${R(pay,2)} years of the EBITDA gain. EBITDA gains are worth far more than cash gains because the multiple capitalizes them.`,
  'A consultant advising on the plan ranks levers by value, speed, cost and risk, and warns about trade-offs: price rises can lose volume, procurement savings can hurt quality, and working capital gains can reverse. Give a range, not a point, and name an owner and a date for each lever.',
  `Worked example: a $200 revenue business raises prices 2% (+$4) and saves $2 in procurement; EBITDA +$6, worth $54 at 9×; cost $10.`],
 kc:[
  ['A value creation plan lists:','Levers, size, cost and risk',['Names only','Dividends','Dates only'],'Structured plan.'],
  ['A 1% price rise on unchanged volume adds:','1% of revenue to EBITDA',['1% of debt','1% of equity','Nothing'],'Drops to profit.'],
  ['Working capital release is:','A one-off cash gain',['A recurring EBITDA gain','A tax','A fee'],'Not capitalized.'],
  ['EBITDA gains are valued at:','The exit multiple',['Zero','Cost','Debt'],'Capitalized.'],
  ['A trade-off of price rises is:','Possible loss of volume',['Higher debt','Lower tax','Fewer shares'],'Elasticity.'],
  ['A good plan names:','An owner and a date for each lever',['Nobody','Only the CEO','Only the sponsor'],'Accountability.']],
 case:{title:'A value creation plan for Kestrel Components',scenario:'Revenue $500m; cost of goods sold $300m; EBITDA $100m. Levers: a 1% price rise (no volume loss); a 2% procurement saving on cost of goods sold; receivable days cut by 5. Cost to achieve $15m; exit multiple 9×; equity check $418m. Round to 2 decimals ($ million unless stated).',
  items:[['EBITDA from the price rise ($m)',dP,'1% × $500.'],['EBITDA from procurement ($m)',dC,'2% × $300.'],['Total EBITDA uplift ($m)',up,'$5 + $6.'],['New EBITDA margin (%)',P(newM),'$111 ÷ $500.'],['One-off cash from working capital ($m)',R(wc),'$500 × 5 ÷ 365.'],['Value of the EBITDA uplift at 9× ($m)',val,'$11 × 9.'],['Net value created after costs ($m)',R(net),'$99 + $6.85 − $15.'],['Payback of the cost on the EBITDA gain (years)',R(pay),'$15 ÷ $11.']],
  w:['In 100 words or fewer: tell the board which lever to start with and which risk to watch.',[['priority',2,'Chooses a lever with a reason.'],['risk',2,'Names a trade-off or risk.'],['ownership',2,'Mentions an owner or a milestone.']]]},
 x:{brief:'Build a value creation sheet in Excel. Put revenue, cost of goods sold, EBITDA, the price rise, the procurement saving, receivable days saved, the cost and the exit multiple in blue inputs. Calculate each lever, the total uplift, the new margin, the working capital release, the value at the exit multiple, net value and payback. Then change the price rise to 0% and note net value; restore 1%.',
   acc:`EBITDA uplift is ${up} ($m); net value created ${R(net)} ($m).`,key:{sheet:'Model',cells:[{cell:'B14',label:'Total EBITDA uplift',expected:up},{cell:'B20',label:'Net value created',expected:net,tolerance:{abs:0.05}}]},scenario:{priceRise:0,expectedNet:dC*mult+wc-cost}},
 exam:{title:'Value creation arithmetic',items:[
  ['Revenue $200, 2% price rise. EBITDA gain ($)?',4,'2% × $200.'],
  ['Procurement saving ($)?',2,'Given.'],
  ['Total uplift at 9× ($)?',54,'$6 × 9.'],
  ['Net of $10 cost ($)?',44,'$54 − $10.']],
  w:['In 75 words or fewer: why is an EBITDA improvement worth more than the same one-off cash saving?',[['multiple',2,'Explains it is capitalized at the multiple.'],['recurrence',2,'Notes it recurs.']]]}});
}

// ---------- Day 231 (communication) ----------
{ const ask=1000, e=100, adj=-8, ae=e+adj, sm=9; const askMult=ask/ae; const ev9=ae*sm; const gap=ask-ev9; const up=880, eo=70, p=.35; const expEo=eo*p; const expEv=up+expEo; const expMult=expEv/ae; const maxEv=up+eo; const maxMult=maxEv/ae;
add(231,'Negotiating with the seller: bridging a price gap',{kind:'M',skills:['com.negotiation'],
 obj:['Explain a price gap with evidence rather than opinion.','Use adjustments, structure and contingent payments to bridge a gap.','Present a proposal in terms the seller can accept.'],
 teach:[
  'The seller wants a high price and the sponsor wants a return. A good negotiator does not argue about the headline; they explain the basis of value with numbers, then offer a structure that moves the risk to whoever believes in the upside. Credibility comes from evidence: due diligence findings, comparable transactions and the model.',
  `Suppose the seller asks $${ask} million, ${R(ask/e,1)}× EBITDA of $${e} million. Diligence finds $${-adj} million of one-off income in EBITDA, so adjusted EBITDA is $${ae} million. The ask is really ${R(askMult,2)}× adjusted EBITDA. At the ${sm}× the sponsor can pay, enterprise value is $${ev9} million, a gap of $${gap} million.`,
  `Bridge the gap with structure. Offer $${up} million upfront plus an earn-out of up to $${eo} million if EBITDA reaches $105 million next year. The headline is $${maxEv} million (${R(maxMult,2)}× adjusted EBITDA) if the seller\'s forecast proves right; the sponsor pays it only when the business has delivered the earnings.`,
  `The earn-out has an expected value. If the sponsor puts a ${R(p*100,0)}% probability on reaching the target, the expected payment is $${R(expEo,1)} million and the expected price $${R(expEv,1)} million, ${R(expMult,2)}× adjusted EBITDA. The seller, who believes in the forecast, values the earn-out higher; the sponsor, who is more cautious, values it lower. Both can accept.`,
  'In the conversation, lead with agreement on facts (the adjustment), then the gap, then the structure. Use plain words, give reasons, avoid ultimatums and stay silent after a proposal. Prepare your walk-away number before the meeting and do not exceed it in the room.',
  `Worked example: ask $500 on EBITDA $50 with $4 of one-offs: adjusted EBITDA $46, ask = 10.9×. At 9× the price is $414; offer $430 upfront plus a $40 earn-out.`],
 kc:[
  ['The strongest basis for a price argument is:','Evidence such as diligence adjustments',['Opinion','Volume of speech','Deadlines'],'Credibility.'],
  ['An earn-out is:','A payment contingent on future results',['A fee','A loan','A tax'],'Bridges a gap.'],
  ['An earn-out helps when the parties differ on:','The forecast',['History','Names','Tax'],'Each side keeps its view.'],
  ['The expected value of an earn-out equals:','Probability × maximum payment',['Maximum payment','Zero','Debt'],'Risk-weighted.'],
  ['Before negotiating you should know:','Your walk-away price',['The weather','Nothing','The seller\'s age'],'Discipline.'],
  ['After making a proposal it is often best to:','Stay silent and listen',['Raise the price','Withdraw','Argue'],'Let the other side respond.']],
 case:{title:'A price negotiation for Kestrel Components',scenario:'Seller ask: $1,000m on reported EBITDA of $100m. Diligence finds $8m of one-off income, so adjusted EBITDA is $92m. The sponsor can pay 9× adjusted EBITDA. Proposal: $880m upfront plus an earn-out of up to $70m; the sponsor puts a 35% probability on earning it. Round to 2 decimals ($ million unless stated).',
  items:[['Adjusted EBITDA ($m)',ae,'$100 − $8.'],['Ask as a multiple of adjusted EBITDA (x)',R(askMult),'$1,000 ÷ $92.'],['Enterprise value at 9× adjusted EBITDA ($m)',ev9,'9 × $92.'],['Gap between the ask and 9× ($m)',gap,'$1,000 − $828.'],['Maximum price under the proposal ($m)',maxEv,'$880 + $70.'],['Expected earn-out ($m)',R(expEo),'35% × $70.'],['Expected price ($m)',R(expEv),'$880 + expected earn-out.'],['Expected price as a multiple of adjusted EBITDA (x)',R(expMult),'Expected price ÷ $92.']],
  w:['Write the 100-word opening you would use with the seller to present the adjustment and the proposal.',[['facts',2,'States the adjustment as a shared fact.'],['proposal',2,'Presents upfront plus earn-out.'],['tone',2,'Constructive, no ultimatum.']]]},
 x:{brief:'Build a price bridge in Excel. Put the ask, reported EBITDA, adjustments, the sponsor multiple, the upfront payment, the earn-out and its probability in blue inputs. Calculate adjusted EBITDA, the ask multiple, the value at the sponsor multiple, the gap, the maximum price, the expected earn-out and the expected price multiple. Then change the probability to 60% and note the expected price; restore 35%.',
   acc:`Gap is ${gap} ($m); expected price ${R(expEv)} ($m).`,key:{sheet:'Model',cells:[{cell:'B12',label:'Gap',expected:gap},{cell:'B18',label:'Expected price',expected:expEv,tolerance:{abs:0.1}}]},scenario:{probability:.60,expectedPrice:up+eo*.6}},
 exam:{title:'Negotiation arithmetic',items:[
  ['Ask $500, EBITDA $50, one-offs $4. Adjusted EBITDA ($)?',46,'$50 − $4.'],
  ['Ask multiple on adjusted EBITDA (x)?',10.87,'$500 ÷ $46.'],
  ['Price at 9× ($)?',414,'9 × $46.'],
  ['Gap ($)?',86,'$500 − $414.']],
  w:['In 75 words or fewer: why use an earn-out to bridge a price gap?',[['forecast',2,'Explains differing views of the forecast.'],['risk',2,'Notes it shifts risk to the seller.']]]}});
}

// ---------- Day 232 (consulting) ----------
{ const k=kestrel(); const y2=k.rows[1]; const cov=4.5; const lev=y2.debt/y2.ebitda; const head=cov-lev; const cush=1-y2.debt/(cov*y2.ebitda); const eBr=y2.debt/cov; const ic=y2.ebitda/y2.interest; const liq=20+50; const ds=y2.interest+10; const months=liq/ds*12;
add(232,'Portfolio monitoring: covenants, headroom and liquidity',{kind:'C',skills:['con.monitoring'],
 obj:['Measure covenant headroom in turns of leverage and in EBITDA.','Estimate how long liquidity covers debt service.','Advise on early warning signs and actions.'],
 teach:[
  'After closing, the sponsor monitors each company monthly. The questions are simple: is the company inside its covenants, how much room is there, and how long can it pay its debts if trading weakens? Early warning gives time to act before a breach.',
  `At the end of year 2 Kestrel has EBITDA of $${R(y2.ebitda,1)} million and debt of $${R(y2.debt,1)} million: leverage ${R(lev,2)}×. The covenant requires leverage below ${cov}×. Headroom is ${R(head,2)} turns. Expressed in earnings, EBITDA could fall by ${R(cush*100,1)}% to $${R(eBr,1)} million before breach.`,
  `Interest cover is $${R(y2.ebitda,1)} ÷ $${R(y2.interest,1)} = ${R(ic,2)}×. Liquidity is cash of $20 million plus an undrawn revolver of $50 million: $${liq} million. Annual debt service is interest of $${R(y2.interest,1)} million plus mandatory repayments of $10 million: $${R(ds,1)} million. If operating cash flow dropped to zero liquidity would cover ${R(months,1)} months of debt service.`,
  'Monitoring uses a dashboard with leading indicators, not only covenants: order intake, gross margin, receivable days, inventory, customer concentration and management turnover. A margin slipping for two quarters or receivables stretching are early signs that the covenant ratio will deteriorate later.',
  'Advise a response ladder. Green: headroom above 20%, monthly reports. Amber: headroom 10% to 20%, weekly cash flow and a recovery plan. Red: headroom under 10%, early talks with lenders about a reset or an equity cure. Acting at amber is cheaper than acting at red.',
  `Worked example: EBITDA $80, debt $300, covenant 4.5×. Leverage 3.75×; headroom 0.75 turns; EBITDA could fall to $66.7, a cushion of 16.7%.`],
 kc:[
  ['Covenant headroom is:','The margin between actual and the covenant level',['Cash','Debt','Tax'],'Room to manage.'],
  ['EBITDA cushion equals:','1 − debt ÷ (covenant × EBITDA)',['EBITDA ÷ debt','Debt ÷ EBITDA','Cash ÷ debt'],'Percent fall before breach.'],
  ['Liquidity is:','Cash plus undrawn committed facilities',['Debt','EBITDA','Equity'],'Available to pay.'],
  ['Leading indicators include:','Order intake and receivable days',['Share price only','Last year\'s profit','Tax rate'],'Early signs.'],
  ['Acting at amber rather than red is:','Cheaper and gives more options',['More costly','Impossible','Illegal'],'Time helps.'],
  ['A monitoring dashboard should be reviewed:','Regularly, usually monthly',['Never','Once a decade','Only at exit'],'Early warning.']],
 case:{title:'Kestrel Components at the end of year 2',scenario:'Year 2: EBITDA and debt from the debt schedule; interest as scheduled. Leverage covenant 4.5×. Cash $20m plus an undrawn revolver of $50m. Mandatory repayments $10m a year. Round to 2 decimals ($ million unless stated).',
  items:[['Leverage (x)',R(lev),'Debt ÷ EBITDA.'],['Headroom (turns)',R(head),'4.5 less actual leverage.'],['EBITDA cushion before breach (%)',P(cush),'1 − debt ÷ (4.5 × EBITDA).'],['EBITDA at which the covenant is breached ($m)',R(eBr),'Debt ÷ 4.5.'],['Interest cover (x)',R(ic),'EBITDA ÷ interest.'],['Liquidity ($m)',liq,'$20 + $50.'],['Annual debt service ($m)',R(ds),'Interest plus $10.'],['Months of debt service covered by liquidity',R(months,1),'Liquidity ÷ debt service × 12.']],
  w:['In 100 words or fewer: summarize the position for the sponsor\'s monthly portfolio review and say what you would watch.',[['status',2,'States headroom and cushion.'],['liquidity',2,'Mentions liquidity cover.'],['watchlist',2,'Names leading indicators.']]]},
 x:{brief:'Build a monitoring sheet in Excel. Put EBITDA, debt, interest, the covenant, cash, the revolver and mandatory repayments in blue inputs. Calculate leverage, headroom, cushion, the breach EBITDA, interest cover, liquidity, debt service and months covered, and add a status cell (green, amber or red) using the cushion thresholds of 20% and 10%. Then lower EBITDA to $95 million and note the status; restore the original.',
   acc:`Cushion is ${P(cush)}%; liquidity covers ${R(months,1)} months.`,key:{sheet:'Model',cells:[{cell:'B12',label:'EBITDA cushion (decimal)',expected:cush,tolerance:{abs:0.001}},{cell:'B18',label:'Months of debt service covered',expected:months,tolerance:{abs:0.1}}]},scenario:{ebitda:95,expectedCushion:1-y2.debt/(cov*95)}},
 exam:{title:'Monitoring arithmetic',items:[
  ['EBITDA $80, debt $300. Leverage (x)?',3.75,'$300 ÷ $80.'],
  ['Covenant 4.5×. Headroom (turns)?',0.75,'4.5 − 3.75.'],
  ['EBITDA at breach ($)?',66.67,'$300 ÷ 4.5.'],
  ['Cushion (%)?',16.67,'1 − $66.67 ÷ $80.']],
  w:['In 75 words or fewer: why monitor leading indicators rather than only covenants?',[['early',2,'Explains covenants lag.'],['action',2,'Notes early action is cheaper.']]]}});
}

// ---------- Day 233 ----------
{ const k=kestrel(); const g=f.goalSeek(gr=>kestrel({growth:gr}).moic,-.3,.05,1); const kb=kestrel({growth:g}); const k3=kestrel({growth:-.03}); const fall=1-kb.exitEbitda/100; const lev3=k3.exitDebt/k3.exitEbitda;
add(233,'The downside case: when does the sponsor lose money?',{kind:'F',skills:['lbo.downside'],
 obj:['Run a downside case with falling EBITDA.','Find the growth rate at which the sponsor only gets its money back.','Explain how debt magnifies losses.'],
 teach:[
  'Every investment paper needs a downside. The question is not whether things could go wrong but how wrong, and whether the sponsor loses money when they do. A break-even analysis finds the point at which MOIC is 1.0×.',
  `Hold Kestrel\'s price, debt and a 9× exit fixed and change the growth rate. With EBITDA falling 3% a year, exit EBITDA is $${R(k3.exitEbitda,1)} million; debt at exit is $${R(k3.exitDebt,1)} million (leverage ${R(lev3,2)}×); exit equity is $${R(k3.exitEquity,1)} million; MOIC is ${R(k3.moic,2)}× and IRR ${R(k3.irr*100,1)}%.`,
  `Solve for the growth rate at which MOIC is exactly 1.0×: ${R(g*100,2)}% a year. At that rate exit EBITDA is $${R(kb.exitEbitda,1)} million, ${R(fall*100,1)}% below today\'s $100 million. EBITDA can shrink by about ${R(fall*100,0)}% over five years before the sponsor loses money, because debt repayment from cash flow offsets part of the decline.`,
  'Why equity is fragile: enterprise value falls dollar for dollar with EBITDA × multiple, but debt is fixed. A 15% fall in exit enterprise value removes 15% of $900 million, or $135 million, from equity of $418 million: a loss of about a third. Leverage turns modest business problems into large equity losses.',
  'In practice build several downside cases: slower growth, a lower exit multiple, both together and a recession shape (a sharp fall then recovery). Report MOIC, IRR and covenant status in each. If covenants breach in the case, show the cure cost too. The aim is to show the committee exactly where the deal breaks.',
  `Worked example: entry EV $400, debt $250, equity $158. If exit EV falls 20% to $320 with debt still $250, equity is $70: a MOIC of 0.44×.`],
 kc:[
  ['A downside case should show:','How much the sponsor could lose',['Only upside','Nothing','Only fees'],'Honest risk.'],
  ['Break-even growth gives:','A MOIC of 1.0×',['An IRR of 50%','Zero debt','Zero EBITDA'],'Money back.'],
  ['Equity is fragile because:','Debt is fixed while value falls',['Debt falls too','Fees rise','Tax is zero'],'Leverage.'],
  ['Debt repayment in a downside:','Offsets part of the decline',['Increases losses','Does nothing','Is impossible'],'Cash flow still helps.'],
  ['Good downside analysis includes:','Several cases',['One case','No case','Only revenue'],'Different failure modes.'],
  ['If a downside breaches covenants you should show:','The cost of curing it',['Nothing','Only EBITDA','The bonus'],'Complete picture.']],
 case:{title:'Kestrel Components: the downside',scenario:'Price, debt and exit at 9.0× unchanged. Case 1: EBITDA falls 3% a year for five years. Case 2: find the growth rate at which MOIC is 1.0×. Round to 2 decimals ($ million unless stated).',
  items:[['Exit EBITDA in case 1 ($m)',R(k3.exitEbitda),'$100 × 0.97⁵.'],['Debt at exit in case 1 ($m)',R(k3.exitDebt),'From the schedule.'],['Exit equity in case 1 ($m)',R(k3.exitEquity),'9 × EBITDA less debt.'],['MOIC in case 1 (x)',R(k3.moic),'Exit equity ÷ $418.'],['IRR in case 1 (%)',P(k3.irr),'MOIC^(1/5) − 1.'],['Leverage at exit in case 1 (x)',R(lev3),'Debt ÷ EBITDA.'],['Break-even growth rate (% a year)',P(g),'Solved so that MOIC = 1.0.'],['Exit EBITDA at break-even ($m)',R(kb.exitEbitda),'$100 × (1 + g)⁵.']],
  w:['In 100 words or fewer: explain to the committee how bad things must get before we lose money.',[['numbers',2,'Uses the break-even growth or exit EBITDA.'],['context',2,'Compares with plausible declines.'],['mitigation',2,'Mentions cash flow, covenants or action.']]]},
 x:{brief:'Build a downside model in Excel. Put the base inputs and a growth rate in blue cells and build the five-year debt schedule and exit equity as formulas of the growth input. Calculate MOIC and IRR. Then use Goal Seek to find the growth rate giving MOIC of 1.0 and record it. Change the growth to −3% and note the IRR; restore 6%.',
   acc:`Break-even growth is ${P(g)}% a year; case 1 MOIC is ${R(k3.moic)}x.`,key:{sheet:'Model',cells:[{cell:'B20',label:'MOIC in the −3% case',expected:k3.moic,tolerance:{abs:0.01}},{cell:'B22',label:'Break-even growth (decimal)',expected:g,tolerance:{abs:0.001}}]},scenario:{growth:-.03,expectedIrr:k3.irr}},
 exam:{title:'Downside arithmetic',items:[
  ['Entry EV $400, debt $250, equity $158. Exit EV falls 20% ($)?',320,'0.8 × $400.'],
  ['Debt still $250. Exit equity ($)?',70,'$320 − $250.'],
  ['MOIC (x)?',0.44,'$70 ÷ $158.'],
  ['Loss on the equity ($)?',88,'$158 − $70.']],
  w:['In 75 words or fewer: why does leverage make losses larger?',[['fixed debt',2,'Explains debt is fixed.'],['equity thin',2,'Notes equity absorbs the whole fall.']]]}});
}

// ---------- Day 234 (consulting) ----------
{ const debt=450, e=75, cov=5.5, lev=debt/e; const over=lev-cov; const cure=debt-cov*e; const eOk=debt/cov; const fee=.005*debt, mar=.01*debt, yrs=3; const waiver=fee+mar*yrs; const save=cure*.0755; const net=cure-save*yrs;
add(234,'Advising on a covenant breach: equity cure, waiver or reset',{kind:'C',skills:['con.covenant_breach'],
 obj:['Calculate the size of a covenant breach and the cure amount.','Compare an equity cure with a waiver or a covenant reset.','Recommend a course of action with the cost of each.'],
 teach:[
  'When a company breaches a covenant, lenders can demand repayment. In practice they negotiate. The sponsor has three main options: cure the breach with new equity that reduces debt, ask lenders for a waiver (usually for a fee and a higher margin), or ask for a reset of the covenant levels for the remaining term.',
  `Kestrel\'s EBITDA has fallen to $${e} million, 25% below its starting level, with debt of $${debt} million: leverage ${R(lev,2)}×, against a covenant of ${cov}×. The breach is ${R(over,2)} turns. At current debt EBITDA would have to be $${R(eOk,2)} million for the test to pass.`,
  `An equity cure means repaying debt until the test passes: $${debt} − ${cov} × $${e} = $${R(cure,1)} million of new equity. The cure also saves interest: $${R(cure,1)} million × 7.55% = $${R(save,2)} million a year. Over the remaining ${yrs} years the interest saved is $${R(save*yrs,2)} million, leaving a net cost of $${R(net,2)} million.`,
  `A waiver costs a 0.5% fee on debt ($${R(fee,2)} million) and a margin increase of 1% for ${yrs} years ($${R(mar*yrs,2)} million): $${R(waiver,2)} million in all. It needs no new equity but leaves debt unchanged and leaves the company exposed if EBITDA falls again, and the lenders may impose tighter terms.`,
  'The advice depends on the outlook. If the fall is temporary and the sponsor is confident, a waiver is cheaper in cash. If the outlook is uncertain, a partial cure with a reset can restore headroom and credibility. Always compare the cost of the options with the sponsor\'s remaining value in the company, and state the recommendation and the condition that would change it.',
  `Worked example: debt $200, EBITDA $40, covenant 4.5×. Cure = 200 − 180 = $20; a waiver at 0.5% fee plus 1% margin for 2 years costs $1 + $4 = $5.`],
 kc:[
  ['An equity cure:','Injects equity to repay debt and restore the ratio',['Waives the covenant','Raises debt','Cuts EBITDA'],'Fixes the ratio.'],
  ['A waiver typically costs:','A fee and a higher margin',['Nothing','A dividend','A share of EBITDA'],'Lenders are paid for risk.'],
  ['A covenant reset:','Changes covenant levels for the remaining term',['Cancels debt','Raises EBITDA','Pays interest'],'Restores headroom.'],
  ['A waiver leaves:','Debt unchanged',['Debt canceled','Equity increased','EBITDA higher'],'Risk remains.'],
  ['The best option depends on:','The outlook for EBITDA',['The month','The logo','Nothing'],'Temporary or structural.'],
  ['The recommendation should state:','What would change the advice',['Nothing','Only the cost','A date'],'Conditions.']],
 case:{title:'Advising Kestrel on a breach (fictional)',scenario:'EBITDA has fallen to $75m. Debt is $450m. The leverage covenant is 5.5×. Option 1: equity cure to restore the covenant exactly; debt interest is 7.55%; three years remain. Option 2: waiver with a 0.5% fee on debt plus a 1% margin increase for three years. Round to 2 decimals ($ million unless stated).',
  items:[['Leverage (x)',R(lev),'$450 ÷ $75.'],['Breach (turns over the covenant)',R(over),'6.0 − 5.5.'],['EBITDA at which the covenant would pass ($m)',R(eOk),'$450 ÷ 5.5.'],['Equity cure required ($m)',R(cure),'$450 − 5.5 × $75.'],['Annual interest saved by the cure ($m)',R(save),'Cure × 7.55%.'],['Net cost of the cure over three years ($m)',R(net),'Cure less interest saved.'],['Total cost of the waiver ($m)',R(waiver),'$2.25 + 3 × $4.50.'],['Extra net cost of the cure compared with the waiver ($m)',R(net-waiver),'Net cure cost less waiver cost.']],
  w:['In 100 words or fewer: advise the sponsor whether to cure or seek a waiver.',[['costs',2,'Compares the costs of the two options.'],['outlook',2,'Links the choice to the EBITDA outlook.'],['condition',2,'Says what would change the advice.']]]},
 x:{brief:'Build a breach analysis in Excel. Put EBITDA, debt, the covenant, the interest rate, years remaining, the waiver fee and margin increase in blue inputs. Calculate leverage, the breach in turns, the cure amount, interest saved, net cure cost, the waiver cost and the difference. Then change EBITDA to $85 million and note whether a breach remains; restore $75 million.',
   acc:`Cure required ${R(cure,1)} ($m); waiver cost ${R(waiver)} ($m).`,key:{sheet:'Model',cells:[{cell:'B12',label:'Equity cure required',expected:cure,tolerance:{abs:0.1}},{cell:'B16',label:'Waiver cost',expected:waiver,tolerance:{abs:0.05}}]},scenario:{ebitda:85,expectedCure:Math.max(0,debt-cov*85)}},
 exam:{title:'Breach arithmetic',items:[
  ['Debt $200, EBITDA $40, covenant 4.5×. Leverage (x)?',5,'$200 ÷ $40.'],
  ['Cure amount ($)?',20,'$200 − $180.'],
  ['Waiver fee at 0.5% ($)?',1,'0.5% × $200.'],
  ['Margin increase of 1% for 2 years ($)?',4,'1% × $200 × 2.']],
  w:['In 75 words or fewer: when is an equity cure better than a waiver?',[['outlook',2,'Explains uncertain outlook favors a cure.'],['debt',2,'Notes the cure reduces debt.']]]}});
}

// ---------- Day 235 (consulting) ----------
{ const be20=f.goalSeek(m=>kestrel({mult:m,exitMult:9}).irr,6,12,.20); const bid=8.5; const kbid=kestrel({mult:bid,exitMult:9}); const rival=kestrel({mult:9,exitMult:9}); const k8=kestrel({mult:8,exitMult:9}); const costPer=(kbid.irr-rival.irr)/((9-bid)/.25); const gapM=(9-bid)*100; const evBid=kbid.ev;
add(235,'Recommending a bid: price, structure and walk-away',{kind:'C',skills:['con.bid_recommendation'],
 obj:['Combine ability to pay with the likely competing bid.','Recommend a bid with a walk-away price and an alternative structure.','Quantify the return given up for each increase in price.'],
 teach:[
  'A bid recommendation brings together what the sponsor can pay, what rivals are likely to pay and what the seller wants. The consultant\'s job is to recommend a price with reasons, a walk-away number and a plan if the price is not enough.',
  `For Kestrel the ability-to-pay analysis gives a ceiling of ${R(be20,2)}× for a 20% IRR with an exit at 9×. A rival is expected to bid about 9.0×, where the IRR is only ${R(rival.irr*100,1)}%. At 8.5× the IRR is ${R(kbid.irr*100,1)}%, at 8.0× ${R(k8.irr*100,1)}%.`,
  `The cost of competing is clear. Moving from 8.5× to 9.0× adds $${R(gapM,0)} million to the price and cuts the IRR by ${R((kbid.irr-rival.irr)*100,1)} points, about ${R(costPer*100,1)} points for each quarter-turn. A bid at 9.0× would return less than the fund\'s usual hurdle.`,
  `A sensible recommendation: bid ${bid}× ($${R(evBid,0)} million), ${R((be20<bid?bid-be20:0),2)} turns above the 20% ceiling but still earning ${R(kbid.irr*100,1)}%; set the walk-away at 9.0×, where the return drops to ${R(rival.irr*100,1)}%; and offer structure to compete without paying more upfront, such as an earn-out or a rollover for the sellers.`,
  'Explain what must be true for the rival to win at 9×: synergies the sponsor does not have, a lower cost of capital or a longer horizon. If that is the case, losing the auction is the right outcome. State the recommendation, the walk-away and the reasons in the first paragraph, as the committee will read nothing else.',
  `Worked example: ceiling 8.4×; rival at 9.2×; recommend 8.6× with an earn-out of $20 and a walk-away at 8.9×.`],
 kc:[
  ['A bid recommendation includes:','A price, a walk-away and reasons',['Only a price','Only a story','Nothing'],'Complete advice.'],
  ['The ability-to-pay ceiling is:','A limit for a target return',['The bid','The rival\'s price','The EV'],'Upper bound.'],
  ['A walk-away price should be set:','Before negotiating',['After winning','Never','In the room'],'Discipline.'],
  ['Competing with structure means:','Using earn-outs or rollover rather than higher upfront price',['Raising fees','Cutting debt','Cutting EBITDA'],'Bridge without overpaying.'],
  ['If a rival wins at a higher price:','It may be the right outcome',['It is always a failure','Fees return','Debt falls'],'Discipline pays.'],
  ['The first paragraph should state:','The recommendation and the walk-away',['Background','Biographies','Appendices'],'Busy readers.']],
 case:{title:'Recommending a bid for Kestrel Components',scenario:'Debt fixed at $500m; fees 2% of enterprise value; five-year hold; exit at 9.0×. Ceiling for a 20% IRR from the ability-to-pay analysis. Rival expected at 9.0×. Proposed bid 8.5×. Round to 2 decimals ($ million unless stated).',
  items:[['Ceiling multiple for a 20% IRR (x)',R(be20),'Solved by goal seek.'],['Enterprise value at the 8.5× bid ($m)',R(evBid),'8.5 × $100.'],['IRR at the 8.5× bid (%)',P(kbid.irr),'Exit at 9.0×.'],['IRR at the rival\'s 9.0× (%)',P(rival.irr),'Exit at 9.0×.'],['IRR given up by bidding 9.0× instead of 8.5× (points)',R((kbid.irr-rival.irr)*100),'8.5× IRR less 9.0× IRR.'],['Additional price at 9.0× compared with 8.5× ($m)',R(gapM),'0.5 × $100.'],['IRR at an 8.0× entry (%)',P(k8.irr),'Cheaper entry.'],['MOIC at the 8.5× bid (x)',R(kbid.moic),'Exit equity ÷ equity.']],
  w:['In 100 words or fewer: write the recommendation: bid, walk-away and how to compete without a higher upfront price.',[['bid',2,'States the bid and its return.'],['walk-away',2,'States the walk-away with reason.'],['structure',2,'Offers earn-out or rollover.']]]},
 x:{brief:'Build a bid sheet in Excel. Put the model inputs and three entry multiples (8.0×, 8.5×, 9.0×) in blue cells. Calculate enterprise value, equity, MOIC and IRR at each (exit at 9.0×) and the IRR given up when moving from 8.5× to 9.0×. Then change the bid multiple to 8.7× and note the IRR; restore 8.5×.',
   acc:`IRR at 8.5x is ${P(kbid.irr)}%; at 9.0x ${P(rival.irr)}%.`,key:{sheet:'Model',cells:[{cell:'C12',label:'IRR at the bid (decimal)',expected:kbid.irr,tolerance:{abs:0.0005}},{cell:'D12',label:'IRR at 9.0x (decimal)',expected:rival.irr,tolerance:{abs:0.0005}}]},scenario:{bidMultiple:8.7,expectedIrr:kestrel({mult:8.7,exitMult:9}).irr}},
 exam:{title:'Bid arithmetic',items:[
  ['Ceiling 8.4×, bid 8.6×, EBITDA $50. Extra price over the ceiling ($)?',10,'0.2 × $50.'],
  ['Rival at 9.2×. Price ($)?',460,'9.2 × $50.'],
  ['Walk-away 8.9×. Price ($)?',445,'8.9 × $50.'],
  ['Our bid at 8.6× ($)?',430,'8.6 × $50.']],
  w:['In 75 words or fewer: why can losing an auction be the right outcome?',[['discipline',2,'Explains the walk-away price.'],['returns',2,'Notes overpaying destroys returns.']]]}});
}

// ---------- Day 236 (communication) ----------
{ const k=kestrel(); const k8=kestrel({exitMult:8}); const be20=f.goalSeek(m=>kestrel({exitMult:m}).irr,4,14,.20); const be1=f.goalSeek(m=>kestrel({exitMult:m}).moic,1,12,1); const cov=100/(500*.0755); const gNeed=f.goalSeek(x=>kestrel({growth:x}).irr,0,.2,.20);
add(236,'Defending the deal: answering investment committee questions',{kind:'M',skills:['com.ic_qa'],
 obj:['Answer committee questions in order: the number, the reason, the response.','Use sensitivity results to answer "what if" questions precisely.','Say what you do not know and when you will find out.'],
 teach:[
  'The committee will test the memo with questions. The best answers are short and structured: the number first, then the reason, then what you would do. They show command of the model and honesty about its limits.',
  `Question: "What if we exit at 8× instead of 9×?" Answer: "MOIC falls from ${R(k.moic,2)}× to ${R(k8.moic,2)}× and IRR from ${R(k.irr*100,1)}% to ${R(k8.irr*100,1)}%. We still get our money back with a margin; the exit multiple at which we only break even is ${R(be1,1)}×."`,
  `Question: "What do you need to believe for a 20% return?" Answer: "An exit multiple of ${R(be20,1)}× at the same growth, or EBITDA growth of ${R(gNeed*100,1)}% a year instead of 6% at the same multiple. We do not underwrite either; the base case is below the 20% target and we are recommending the deal at a lower price."`,
  `Question: "How safe is the debt?" Answer: "Interest cover is ${R(cov,2)}× at closing and leverage falls from 5.0× to ${R(k.exitDebt/k.exitEbitda,2)}× over five years from cash flow. Debt is repaid from cash flow in every year of the plan."`,
  'If you do not have the number, say so: "I do not have that to hand; I will send it to the committee by tomorrow noon." Never invent, never argue and do not repeat the question in full. Thank the questioner when they spot a real weakness, and note it as an action.',
  `Worked example: Q: "What if growth is half the plan?" A: "IRR falls from 18% to 12% in the model. We would cut capex and defer the add-ons."`],
 kc:[
  ['A good answer begins with:','The number',['An apology','A story','A joke'],'Direct.'],
  ['After the number you should give:','The reason and your response',['A longer story','Nothing','A question'],'Structure.'],
  ['If you lack the number you should:','Say so and promise a time',['Guess','Dodge','Change the subject'],'Credibility.'],
  ['Break-even exit multiple shows:','The margin before losing money',['Debt','Fees','Tax'],'Downside cushion.'],
  ['When a question exposes a real weakness:','Thank the questioner and note an action',['Argue','Ignore','Deny'],'Learning.'],
  ['Answers should be:','Short and factual',['Long','Defensive','Vague'],'Trust.']],
 case:{title:'Answering the committee on Kestrel Components',scenario:'Base case: entry and exit at 9.0×, debt 5.0×, 6% growth, IRR on $418m of equity. Questions concern the exit multiple, the return target and debt safety. Round to 2 decimals.',
  items:[['Base-case MOIC (x)',R(k.moic),'Exit equity ÷ $418.'],['MOIC at an 8× exit (x)',R(k8.moic),'Lower multiple.'],['IRR at an 8× exit (%)',P(k8.irr),'MOIC^(1/5) − 1.'],['Exit multiple needed for a 20% IRR (x)',R(be20),'Solved by goal seek.'],['Exit multiple at which MOIC is 1.0× (x)',R(be1),'Money back.'],['Interest cover at closing (x)',R(cov),'$100 ÷ $37.75.'],['Leverage at exit (x)',R(k.exitDebt/k.exitEbitda),'Debt ÷ EBITDA.'],['Base-case IRR (%)',P(k.irr),'MOIC^(1/5) − 1.']],
  w:['Write your answer (75 words or fewer) to: "What if we exit at 8× and growth is only 3%?" Give the number first. (Use the model figures you have: at 8× the IRR is 12.2%; treat the combined case as lower and say how you would find out.)',[['number',2,'Gives a number or an honest bound.'],['reason',2,'Explains the cause.'],['response',2,'Says what you would do or when you will answer.']]]},
 x:{brief:'Build a Q&A backup sheet in Excel. Put the Kestrel inputs in blue cells. Create a small table of answers: base MOIC and IRR, MOIC and IRR at an 8× exit, the exit multiple for a 20% IRR, the break-even exit multiple, interest cover and exit leverage. Then change the exit multiple to 7× and note the IRR; restore 9×.',
   acc:`IRR at 8x is ${P(k8.irr)}%; break-even exit multiple ${R(be1)}x.`,key:{sheet:'Model',cells:[{cell:'B12',label:'IRR at an 8x exit (decimal)',expected:k8.irr,tolerance:{abs:0.0005}},{cell:'B14',label:'Break-even exit multiple',expected:be1,tolerance:{abs:0.02}}]},scenario:{exitMultiple:7,expectedIrr:kestrel({exitMult:7}).irr}},
 exam:{title:'Q&A arithmetic',items:[
  ['Exit EBITDA $70, net debt $140, exit at 8×. Equity ($)?',420,'$560 − $140.'],
  ['Equity invested $200. MOIC (x)?',2.1,'$420 ÷ $200.'],
  ['Break-even exit multiple (x)?',4.86,'($200 + $140) ÷ $70.'],
  ['Equity at that multiple ($)?',200,'Equals the check.']],
  w:['In 75 words or fewer: why say "I do not know, I will send it by noon" rather than guess?',[['credibility',2,'Explains it protects credibility.'],['accuracy',2,'Notes a wrong number is worse.']]]}});
}

// ---------- Day 237 project: Thornfield Packaging buyout ----------
export function lboCo(o={}){
  const b={e0:80,mult:8.5,exitMult:8.5,lev:4.5,feePct:.02,growth:.05,rate:.08,tax:.25,conv:.55,years:5,mip:.10,cap:.30,cov:5.25,...o};
  const ev=b.e0*b.mult, fees=ev*b.feePct, debt0=b.e0*b.lev, uses=ev+fees, equity=uses-debt0;
  const rows=f.lboSchedule({ebitda0:b.e0,growth:b.growth,debt0,rate:b.rate,tax:b.tax,conv:b.conv,years:b.years});
  const last=rows[rows.length-1]; const exitEv=last.ebitda*b.exitMult, exitEquity=exitEv-last.debt;
  const moic=exitEquity/equity, irr=Math.pow(moic,1/b.years)-1;
  const mip=b.mip*Math.max(0,exitEquity-equity), net=exitEquity-mip, moicNet=net/equity, irrNet=Math.pow(moicNet,1/b.years)-1;
  const y1=rows[0], capAmt=b.cap*y1.ebitda, disallowed=Math.max(0,y1.interest-capAmt), extraTax=b.tax*disallowed;
  const y2=rows[1], lev2=y2.debt/y2.ebitda, cushion=1-y2.debt/(b.cov*y2.ebitda);
  const atp=(t)=>f.goalSeek(m=>lboCo({...o,mult:m,exitMult:b.exitMult,_noRec:1}).irr,5,14,t);
  return {b,ev,fees,debt0,uses,equity,rows,exitEbitda:last.ebitda,exitDebt:last.debt,exitEv,exitEquity,moic,irr,mip,net,moicNet,irrNet,disallowed,extraTax,lev2,cushion,coverStart:b.e0/(debt0*b.rate),exitLev:last.debt/last.ebitda,
    atp20:o._noRec?null:atp(.20), breakEvenGrowth:o._noRec?null:f.goalSeek(g=>lboCo({...o,growth:g,_noRec:1}).moic,-.3,.1,1)};
}
{ const c=lboCo(); const c8=lboCo({mult:8,_noRec:1});
add(237,'Module 8 project: the Thornfield Packaging buyout',{kind:'F',skills:['lbo.project'],
 obj:['Build a complete LBO from sources and uses to returns after management incentives.','Test the interest cap, covenant headroom, ability to pay and downside.','Write a recommendation for the investment committee.'],
 teach:[
  'This project brings Module 8 together. Thornfield Packaging (fictional) has EBITDA of $80 million. The sponsor proposes to buy it at 8.5×, funded with debt of 4.5× EBITDA at 8% and the rest in equity, with fees of 2% of enterprise value. EBITDA is expected to grow 5% a year; free cash flow before interest is 55% of EBITDA; all cash sweeps to debt; exit is after five years at 8.5×.',
  `Sources and uses: enterprise value $${R(c.ev,0)} million, fees $${R(c.fees,1)} million, uses $${R(c.uses,1)} million. Debt is $${R(c.debt0,0)} million; equity is $${R(c.equity,1)} million. Interest cover at closing is ${R(c.coverStart,2)}×.`,
  `After five years EBITDA is $${R(c.exitEbitda,1)} million and debt $${R(c.exitDebt,1)} million (leverage ${R(c.exitLev,2)}×). Exit equity is $${R(c.exitEquity,1)} million: MOIC ${R(c.moic,2)}× and IRR ${R(c.irr*100,1)}%. A 10% management incentive on the gain pays $${R(c.mip,1)} million, leaving the sponsor with ${R(c.moicNet,2)}× and ${R(c.irrNet*100,1)}%.`,
  `Tax: year 1 interest is $${R(c.rows[0].interest,1)} million against a 30% cap of $${R(0.3*c.rows[0].ebitda,1)} million, so $${R(c.disallowed,2)} million is disallowed, costing $${R(c.extraTax,2)} million of tax. Covenants: at the end of year 2 leverage is ${R(c.lev2,2)}× against a 5.25× covenant, an EBITDA cushion of ${R(c.cushion*100,1)}%.`,
  `Pricing and risk: the highest entry multiple for a 20% IRR (exit at 8.5×) is ${R(c.atp20,2)}×, below the 8.5× proposed. In the downside, the growth rate at which the sponsor only gets its money back is ${R(c.breakEvenGrowth*100,2)}% a year. The recommendation: at 8.5× the deal returns ${R(c.irr*100,1)}% gross and ${R(c.irrNet*100,1)}% after incentives, below a 20% target. At 8.0× the gross IRR is ${R(c8.irr*100,1)}%. Bid 8.0× upfront with an earn-out for the remaining half turn, and walk away above 8.5×.`,
  `Worked example of the recommendation: "Approve a bid of 8.0× ($640 million) plus an earn-out of up to $40 million, funded 4.5× debt. Base case at 8.0× is ${R(c8.irr*100,0)}% gross. The sponsor gets its money back unless EBITDA falls about ${R(-c.breakEvenGrowth*100,0)}% a year. Walk away above 8.5× ($680 million)."`],
 kc:[
  ['Which step comes first in building an LBO?','Sources and uses',['Exit returns','Value bridge','Fund fees'],'Funding sets debt and equity.'],
  ['Management incentives reduce:','The sponsor\'s share of the gain',['EBITDA','Debt','Fees'],'Dilution.'],
  ['An interest cap raises:','The tax bill when interest exceeds the cap',['EBITDA','Equity','Rates'],'Lost shield.'],
  ['Covenant cushion is measured in:','Fall in EBITDA before breach',['Debt','Fees','Tax'],'Earnings buffer.'],
  ['Ability to pay gives:','A price ceiling for a target return',['A return','A debt rate','A fee'],'Reverse model.'],
  ['A downside break-even shows:','The growth at which the sponsor gets money back',['The best case','The rival bid','The tax rate'],'Margin of safety.']],
 case:{title:'Thornfield Packaging: the full LBO',scenario:'EBITDA $80m bought at 8.5×; fees 2% of enterprise value; debt 4.5× EBITDA at 8%; growth 5%; free cash flow before interest 55% of EBITDA; 25% tax; all cash repays debt; exit after five years at 8.5×; management incentive of 10% of the equity gain; interest cap 30% of EBITDA; covenant 5.25×. Round to 2 decimals ($ million unless stated).',
  items:[['Equity check ($m)',R(c.equity),'Uses less debt.'],['Interest cover at closing (x)',R(c.coverStart),'EBITDA ÷ interest.'],['Exit equity ($m)',R(c.exitEquity),'Exit EV less debt.'],['Gross MOIC (x)',R(c.moic),'Exit equity ÷ check.'],['Gross IRR (%)',P(c.irr),'MOIC^(1/5) − 1.'],['Sponsor IRR after the incentive (%)',P(c.irrNet),'After the MIP.'],['Year 1 disallowed interest ($m)',R(c.disallowed),'Interest less cap.'],['Year 2 EBITDA cushion before the covenant (%)',P(c.cushion),'1 − debt ÷ (5.25 × EBITDA).'],['Highest entry multiple for a 20% IRR (x)',R(c.atp20),'Solved by goal seek.'],['Break-even growth rate (% a year)',P(c.breakEvenGrowth),'MOIC of 1.0.']],
  w:['In 100 words or fewer: write the committee recommendation: bid, return, main risk and walk-away.',[['bid',2,'States the bid and funding.'],['returns',2,'States returns and compares with hurdle.'],['risk',2,'Names a risk and the walk-away.']]]},
 x:{brief:'Build the Thornfield model in Excel: inputs, sources and uses, a five-year debt schedule with a sweep, exit and returns, the management incentive, the interest cap check, covenant cushion at year 2, and a one-way sensitivity of IRR to the entry multiple. Then change the growth to 3% and note the sponsor IRR after incentives; restore 5%.',
   acc:`Gross IRR ${P(c.irr)}%; after incentives ${P(c.irrNet)}%.`,key:{sheet:'Model',cells:[{cell:'B30',label:'Gross IRR (decimal)',expected:c.irr,tolerance:{abs:0.0005}},{cell:'B34',label:'Sponsor IRR after the incentive (decimal)',expected:c.irrNet,tolerance:{abs:0.0005}}]},scenario:{growth:.03,expectedIrr:lboCo({growth:.03,_noRec:1}).irrNet}},
 exam:{title:'Project arithmetic',items:[
  ['EBITDA $80 at 8.5×. Enterprise value ($)?',680,'8.5 × $80.'],
  ['Debt 4.5×. Debt ($)?',360,'4.5 × $80.'],
  ['Fees 2% of EV ($)?',13.6,'2% × $680.'],
  ['Equity ($)?',333.6,'$680 + $13.6 − $360.']],
  w:['In 75 words or fewer: why recommend structure rather than a higher price?',[['returns',2,'Explains returns fall as price rises.'],['bridge',2,'Notes structure bridges the gap without overpaying.']]]}});
}
