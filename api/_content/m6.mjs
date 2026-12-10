// Module 6: Mergers and acquisitions (days 151-180). Days 151-177 authored here; 178-180 are generated review/exam days. All companies are fictional. Keys computed from academy/engine/fin.mjs.
import {L} from './dsl.mjs';
import * as f from '../../academy/engine/fin.mjs';
const R=(x,d=2)=>f.round(x,d), P=(x,d=2)=>f.round(x*100,d), $=n=>'$'+Math.round(n).toLocaleString('en-US');
export const lessons=[];
const add=(...a)=>lessons.push(L(...a));

// ---------- Day 151 ----------
{ const px=20, sh=50, prem=.30, nd=400, ebitda=200; const off=px*(1+prem); const eq=off*sh; const ev=eq+nd; const mult=ev/ebitda; const evU=px*sh+nd; const multU=evU/ebitda; const dollar=ev-evU;
add(151,'Why companies merge: motives, deal types and the process',{kind:'F',skills:['ma.basics'],
 obj:['Name the main motives for acquisitions and the main deal types.','Describe the stages of a sale process.','Calculate the price and multiple paid in a deal.'],
 teach:[
  'A merger combines two companies into one; an acquisition is one company buying another. In practice the words overlap. What matters is who pays, what they pay with, and what they expect to get in return.',
  'Companies buy other companies for a few recurring reasons: to gain scale and cut costs, to enter new products or markets, to acquire technology or talent, to remove a competitor, or to redeploy surplus cash. Each motive should be tested against one question: can the buyer create more value from the target than the target is worth on its own?',
  'Deals come in several forms. A stock purchase buys the target\'s shares and takes on all its assets and liabilities. An asset purchase buys selected assets and leaves liabilities behind. A merger of equals combines two similar firms. A tender offer goes directly to the target\'s shareholders. A leveraged buyout uses mostly borrowed money. Each form has different tax, legal and accounting effects, covered in later lessons.',
  'A sale process usually runs in stages: preparation (financials, a teaser and a confidential information memorandum), marketing to selected buyers, first-round indications of interest, management presentations and due diligence, final bids, negotiation of the purchase agreement, signing and closing. Bankers run the timetable and keep buyers competing.',
  `Price is measured two ways. Equity price is the offer per share times shares: a $20 share price plus a 30% premium is an offer of $${R(off)} a share, so equity of $${$(eq).slice(1)} million for 50 million shares. Enterprise value adds net debt of $400 million to reach $${$(ev).slice(1)} million, or ${R(mult,1)}× EBITDA of $200 million, compared with ${R(multU,1)}× before the offer.`,
  `Worked example: share price $10, 20% premium, 10 million shares, net debt $30 million, EBITDA $15 million. Offer $12; equity $120 million; EV $150 million; multiple 10.0×.`],
 kc:[
  ['An acquisition creates value for the buyer only if:','The target is worth more to the buyer than the price paid',['The deal is large','The target is profitable alone','The buyer has cash'],'Value to the buyer must exceed price.'],
  ['A stock purchase means the buyer takes on:','The target\'s assets and its liabilities',['Only assets','Only cash','Nothing'],'The legal entity carries everything.'],
  ['An asset purchase lets the buyer:','Choose which assets and liabilities to take',['Skip tax','Avoid diligence','Ignore the seller'],'Liabilities can be left behind.'],
  ['Enterprise value paid equals:','Equity purchase price plus net debt',['Equity only','Debt only','Revenue'],'The price for the whole business.'],
  ['The first formal step in a sale process is usually:','Preparing marketing materials and financials',['Closing','Signing','Final bids'],'Preparation comes first.'],
  ['A tender offer is made:','Directly to shareholders',['To the regulator only','To lenders','To customers'],'It bypasses the board for the purchase itself.']],
 case:{title:'The price paid for Ridgeway Components (fictional)',scenario:'Ridgeway\'s unaffected share price is $20 with 50 million shares outstanding. Net debt is $400 million and EBITDA $200 million. A buyer offers a 30% premium. Round to 2 decimals ($ million unless stated).',
  items:[['Offer price per share ($)',R(off),'$20 × 1.30.'],['Equity purchase price ($m)',eq,'$26 × 50 million.'],['Enterprise value paid ($m)',ev,'Equity price + $400 net debt.'],['EV/EBITDA paid (x)',R(mult),'$1,700 ÷ $200.'],['Unaffected enterprise value ($m)',evU,'$1,000 equity + $400 net debt.'],['Unaffected EV/EBITDA (x)',R(multU),'$1,400 ÷ $200.'],['Premium in dollars ($m)',dollar,'$1,700 − $1,400.'],['Premium as a percentage of unaffected EV (%)',P(dollar/evU),'$300 ÷ $1,400.']],
  w:['In 100 words or fewer: explain to a board why a 30% premium on the share price is a smaller percentage premium on enterprise value.',[['mechanism',2,'Explains debt is not paid a premium.'],['numbers',2,'Uses the 30% and about 21% figures.'],['implication',2,'Notes the multiple paid is what matters.']]]},
 x:{brief:'Build a deal price sheet in Excel. Put the unaffected price, shares, premium, net debt and EBITDA in blue inputs. Calculate the offer price, equity purchase price, EV paid, EV/EBITDA paid, unaffected EV and multiple, dollar premium and the premium as a percentage of EV. Then change the premium to 40% and note the multiple paid; restore 30%.',
   acc:`EV paid is ${$(ev)} million at ${R(mult,1)}x EBITDA.`,key:{sheet:'Model',cells:[{cell:'B8',label:'Offer price per share',expected:off,tolerance:{abs:0.01}},{cell:'B10',label:'EV paid',expected:ev}]},scenario:{premium:.40,expectedMultiple:(px*1.4*sh+nd)/ebitda}},
 exam:{title:'Deal price arithmetic',items:[
  ['Price $10, 20% premium. Offer ($)?',12,'$10 × 1.20.'],
  ['10 million shares. Equity purchase ($m)?',120,'$12 × 10.'],
  ['Net debt $30m. EV ($m)?',150,'$120 + $30.'],
  ['EBITDA $15m. EV/EBITDA (x)?',10,'$150 ÷ $15.']],
  w:['In 75 words or fewer: name two motives for an acquisition and the test each must pass.',[['motives',2,'Names two motives.'],['test',2,'States value to the buyer must exceed the price.']]]}});
}

// ---------- Day 152 ----------
{ const rr=24, tax=.25, r=.09, cta=40; const at=rr*(1-tax); const cap=at/r; const pv1=at*.5/(1+r); const pvTail=(at/r)/(1+r); const pvPhased=pv1+pvTail; const ctaAt=cta*(1-tax); const pvCta=ctaAt/(1+r); const net=pvPhased-pvCta; const revProfit=100*.35*.40; const pct=net/1400;
add(152,'Synergies: where deal value comes from',{kind:'F',skills:['ma.synergies'],
 obj:['Separate cost synergies from revenue synergies and judge their reliability.','Value synergies after tax with phasing.','Subtract the one-time cost of achieving them.'],
 teach:[
  'Synergies are the extra profit from combining two businesses that neither would earn alone. They are the only logical reason to pay a premium over market value, so a buyer must be able to say what they are, when they arrive and what they cost.',
  'Cost synergies come from removing duplicated head office functions, closing overlapping sites, buying in larger volumes and combining systems. They are the most reliable because the buyer controls them. Revenue synergies come from cross-selling and entering new markets. They are less reliable because customers decide, and they are usually discounted heavily or valued by probability.',
  'Value synergies like any cash flow: after tax, phased in, and discounted. Run-rate cost savings of $24 million pre-tax become $18 million after 25% tax. If they were fully in place immediately and lasted forever, they would be worth 18 ÷ 9% = $200 million.',
  'In reality savings arrive gradually. Suppose half arrives in year 1 and the full amount from year 2 onward. Year 1 contributes $9 million (PV $8.26 million) and the stream from year 2 has a value at year 1 of 18 ÷ 0.09 = $200 million, PV $183.49 million. Phased synergies are worth $191.74 million, not $200 million.',
  'Then subtract the cost of getting them: severance, site closures and systems integration, often one to two times the annual saving. Costs to achieve of $40 million pre-tax are $30 million after tax and $27.52 million in present value, leaving net cost synergies of $164.22 million. A revenue synergy of $100 million of sales at a 35% contribution margin with a 40% chance of success is worth $14 million of expected pre-tax profit a year, before tax and discounting.',
  `Worked example: run-rate savings $10 pre-tax, tax 20%, discount rate 10%, no phasing, no growth. After-tax $8; value $80. Costs to achieve of $15 pre-tax cost $12 after tax, so net value is about $68 before discounting the cost.`],
 kc:[
  ['Which synergies are usually most reliable?','Cost synergies',['Revenue synergies','Hoped-for market share','Brand uplift'],'The buyer controls them.'],
  ['Synergies should be valued:','After tax, phased and discounted',['Before tax and immediate','At face value','As revenue'],'Like any other cash flow.'],
  ['Costs to achieve include:','Severance, closures and integration',['Dividends','The premium','Share buybacks'],'One-time costs that come first.'],
  ['A revenue synergy should be:','Probability-weighted or heavily discounted',['Assumed certain','Ignored always','Added to costs'],'Customers decide.'],
  ['Synergies justify:','Paying a premium over market value',['Any price','No premium','Ignoring diligence'],'Value above stand-alone.'],
  ['Phasing synergies in lowers value because:','Cash arrives later',['Tax is higher','Costs fall','Interest rises'],'Time value of money.']],
 case:{title:'Valuing the synergies in the Ridgeway deal (fictional)',scenario:'The buyer expects run-rate cost savings of $24 million pre-tax, half in year 1 and all from year 2 onward. Tax is 25% and the discount rate 9%. Costs to achieve are $40 million pre-tax in year 1. Revenue synergies are $100 million of sales at a 35% contribution margin with a 40% chance of success. Ridgeway\'s unaffected EV is $1,400 million. Round to 2 decimals ($ million).',
  items:[['Run-rate after-tax cost synergies ($m)',at,'$24 × 75%.'],['Value if fully in place immediately, no phasing ($m)',R(cap),'$18 ÷ 9%.'],['PV of year 1 synergies ($m)',R(pv1),'$9 ÷ 1.09.'],['PV of synergies from year 2 onward ($m)',R(pvTail),'($18 ÷ 0.09) ÷ 1.09.'],['PV of phased cost synergies ($m)',R(pvPhased),'Year 1 + year 2 onward.'],['PV of after-tax costs to achieve ($m)',R(pvCta),'$40 × 75% ÷ 1.09.'],['Net value of cost synergies ($m)',R(net),'$191.74 − $27.52.'],['Expected pre-tax profit from revenue synergies ($m a year)',revProfit,'$100 × 35% × 40%.']],
  w:['In 100 words or fewer: explain to a buyer why cost synergies deserve more weight than revenue synergies in the price.',[['control',2,'Explains cost synergies are in the buyer\'s control.'],['risk',2,'Explains revenue synergies depend on customers.'],['valuation',2,'Says to discount or probability-weight revenue synergies.']]]},
 x:{brief:'Build a synergy valuation in Excel. Put run-rate savings, tax, discount rate, year 1 phasing, costs to achieve and the revenue synergy inputs in blue inputs. Calculate after-tax savings, the unphased value, PV of year 1, PV of the tail, phased value, PV of costs to achieve, net value and expected revenue synergy profit. Then change the year 1 phasing to 25% and note the net value; restore 50%.',
   acc:`Net cost synergies are worth ${R(net)} ($m).`,key:{sheet:'Model',cells:[{cell:'B12',label:'Phased PV of cost synergies',expected:pvPhased,tolerance:{abs:0.05}},{cell:'B14',label:'Net value of cost synergies',expected:net,tolerance:{abs:0.05}}]},scenario:{phasing:.25,expectedNet:at*.25/(1+r)+(at/r)/(1+r)-pvCta}},
 exam:{title:'Synergy arithmetic',items:[
  ['Savings $10 pre-tax, tax 20%. After-tax ($)?',8,'$10 × 80%.'],
  ['Value at 10%, no phasing, no growth ($)?',80,'$8 ÷ 10%.'],
  ['Costs to achieve $15 pre-tax. After-tax ($)?',12,'$15 × 80%.'],
  ['Net value before discounting the cost ($)?',68,'$80 − $12.']],
  w:['In 75 words or fewer: why subtract costs to achieve when valuing synergies?',[['costs',2,'Explains integration costs are real cash outflows.'],['timing',2,'Notes they come before the savings.']]]}});
}

// ---------- Day 153 ----------
{ const eq=1000, syn=250, prem=.30; const premD=eq*prem; const npv=syn-premD; const sellerShare=premD/syn; const maxPrem=syn/eq; const half=syn*.5/eq; const npv20=syn-eq*.20; const npv70=syn*.7-premD; const needSyn=premD;
add(153,'The premium and who keeps the value',{kind:'F',skills:['ma.premium'],
 obj:['Compare the premium paid with the value of synergies.','Find the maximum premium a buyer can pay.','Test how the split changes if synergies fall short.'],
 teach:[
  'In an acquisition the buyer\'s value gain is simple: the value of synergies minus the premium paid. If the premium exceeds the synergies, the buyer pays the target\'s owners more than the combination is worth and its own shareholders lose.',
  'Take a target with equity value of $1,000 million. Net synergies are worth $250 million. A 30% premium costs $300 million. The buyer\'s gain is 250 − 300 = −$50 million. The seller captures 300 ÷ 250 = 120% of the synergies, which is more than all of them.',
  'The maximum premium is the point where the buyer breaks even: synergies ÷ stand-alone equity value = 250 ÷ 1,000 = 25%. Any premium above that destroys value for the buyer, however attractive the strategic story.',
  'The split is a negotiation. A premium of 12.5% gives half the synergies to each side. At a 20% premium the buyer keeps $50 million. The more bidders there are, the more of the synergies the seller will capture; a lone buyer can keep more.',
  'Be honest about the risk of synergies not arriving. If only 70% of the $250 million is realized, synergies are $175 million, and a 30% premium leaves the buyer $125 million worse off. Buyers should set the price on synergies they are confident of, not on the best case.',
  `Worked example: target equity $400, net synergies $60. Maximum premium = 60 ÷ 400 = 15%. At a 10% premium the buyer keeps $20; at 20% the buyer loses $20.`],
 kc:[
  ['Buyer value gain equals:','Synergies minus premium paid',['Premium minus synergies','Synergies plus premium','Premium only'],'What the buyer gets less what it pays above value.'],
  ['The maximum premium equals:','Synergies ÷ stand-alone equity value',['Synergies × equity','Equity ÷ synergies','The market premium'],'The break-even point.'],
  ['If the premium exceeds the synergies:','The buyer\'s shareholders lose value',['The seller loses','Nobody changes','Tax falls'],'More is paid than is created.'],
  ['More competing bidders usually means:','The seller captures more of the synergies',['The buyer captures more','Lower premiums','No deal'],'Competition bids up the premium.'],
  ['A prudent buyer sets the price on:','Synergies it is confident of',['The best case','Revenue only','The seller\'s hope'],'Avoid paying for what may not happen.'],
  ['The seller\'s share of synergies equals:','Premium ÷ synergies',['Synergies ÷ premium','Equity ÷ premium','Price ÷ EBITDA'],'The fraction paid to the seller.']],
 case:{title:'Dividing the synergies in the Wolverton bid (fictional)',scenario:'Wolverton\'s stand-alone equity value is $1,000 million. A buyer values net synergies at $250 million and offers a 30% premium. Round to 2 decimals ($ million unless stated).',
  items:[['Premium paid ($m)',premD,'$1,000 × 30%.'],['Buyer\'s value gain at a 30% premium ($m)',npv,'$250 − $300.'],['Seller\'s share of the synergies (%)',P(sellerShare),'$300 ÷ $250.'],['Maximum premium the buyer can pay (%)',P(maxPrem),'$250 ÷ $1,000.'],['Premium that splits synergies 50/50 (%)',P(half),'Half of 25%.'],['Buyer\'s gain at a 20% premium ($m)',npv20,'$250 − $200.'],['Buyer\'s gain at a 30% premium if only 70% of synergies arrive ($m)',npv70,'$175 − $300.'],['Synergies needed to break even at a 30% premium ($m)',needSyn,'Equal to the premium.']],
  w:['In 100 words or fewer: advise the buyer\'s board whether to offer a 30% premium.',[['analysis',2,'Compares the premium with synergies.'],['advice',2,'Gives a clear recommendation.'],['risk',2,'Mentions realization risk or competition.']]]},
 x:{brief:'Build a premium test in Excel. Put the stand-alone equity value, net synergies, premium and realization percentage in blue inputs. Calculate the premium in dollars, the buyer gain, the seller share of synergies, the maximum premium, the 50/50 premium and the gain at the realization percentage. Then change the premium to 20% and note the buyer gain; restore 30%.',
   acc:`The buyer\'s gain at a 30% premium is ${npv} ($m); the maximum premium is ${P(maxPrem)}%.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Buyer gain',expected:npv},{cell:'B13',label:'Maximum premium (decimal)',expected:maxPrem,tolerance:{abs:0.0005}}]},scenario:{premium:.20,expectedGain:npv20}},
 exam:{title:'Premium arithmetic',items:[
  ['Equity $400, synergies $60. Maximum premium (%)?',15,'$60 ÷ $400.'],
  ['Buyer gain at a 10% premium ($)?',20,'$60 − $40.'],
  ['Buyer gain at a 20% premium ($)?',-20,'$60 − $80.'],
  ['Seller share of synergies at 20% (%)?',R(80/60*100),'$80 ÷ $60.']],
  w:['In 75 words or fewer: why can a buyer lose even when synergies are real?',[['premium',2,'Explains the premium can exceed synergies.'],['split',2,'Notes the seller can capture all of them.']]]}});
}

// ---------- Day 154 ----------
{ const aP=40, aSh=100, off=26, tSh=50, tPx=20; const er=off/aP; const issued=er*tSh; const tOwn=issued/(aSh+issued); const aOwn=1-tOwn; const issued60=off*tSh*.6/aP; const cash60=off*tSh*.4; const fallPx=35; const val=issued*fallPx; const effPrem=val/(tPx*tSh)-1;
add(154,'Paying with cash or stock: the exchange ratio',{kind:'F',skills:['ma.consideration'],
 obj:['Calculate the exchange ratio, shares issued and ownership split in a stock deal.','Compare cash, stock and mixed consideration.','Show how the buyer\'s share price changes the value received by target holders.'],
 teach:[
  'A buyer can pay with cash, with its own shares, or with a mix. The choice affects who bears risk, what the buyer\'s ownership looks like afterward, and the tax position of the sellers. Cash is simple and certain. Stock shares the risk and the upside of the combined company with the sellers.',
  `In a stock deal the exchange ratio says how many buyer shares each target share receives: offer price ÷ buyer price = $26 ÷ $40 = ${R(er,2)}. With 50 million target shares, the buyer issues ${R(issued,1)} million new shares.`,
  `Ownership follows. The buyer has 100 million shares and issues ${R(issued,1)} million, so the combined company has ${R(aSh+issued,1)} million. Target holders own ${R(tOwn*100)}% and the buyer\'s existing holders ${R(aOwn*100)}%. Cash deals leave the buyer\'s holders owning 100% but with the extra debt.`,
  `Mixed consideration splits the price. If 60% is paid in stock, the buyer issues $26 × 50 × 0.6 ÷ 40 = ${R(issued60,1)} million shares and pays $${R(cash60,0)} million in cash.`,
  `With a fixed exchange ratio, the value target holders receive moves with the buyer\'s share price. If the buyer\'s price falls to $35, ${R(issued,1)} million shares are worth $${R(val)} million, and the effective premium over the target\'s unaffected $1,000 million shrinks from 30% to ${R(effPrem*100)}%.`,
  `Worked example: buyer price $20, offer $15 per target share, 30 million target shares. Exchange ratio 0.75; shares issued 22.5 million; if the buyer\'s price falls to $18, target holders receive 22.5 × 18 = $405 million instead of $450 million.`],
 kc:[
  ['The exchange ratio equals:','Offer price ÷ buyer share price',['Buyer price ÷ offer','Offer × shares','Premium ÷ price'],'Buyer shares per target share.'],
  ['In an all-stock deal target holders:','Share in the combined company\'s risk and upside',['Receive certain value','Own nothing','Are paid in debt'],'They become shareholders of the buyer.'],
  ['In an all-cash deal buyer ownership:','Is not diluted',['Falls to zero','Is split','Doubles'],'No new shares issued.'],
  ['With a fixed exchange ratio, a fall in the buyer\'s price:','Reduces the value target holders receive',['Raises it','Has no effect','Cancels the deal'],'The ratio is fixed, the value floats.'],
  ['Mixed consideration means:','Part cash and part stock',['Only debt','Only stock','Only earn-out'],'A combination.'],
  ['Shares issued equal:','Exchange ratio × target shares',['Offer × buyer shares','Price ÷ EPS','Cash ÷ tax'],'The number of new buyer shares.']],
 case:{title:'Structuring the payment for Wolverton (fictional)',scenario:'The buyer\'s share price is $40 with 100 million shares. It offers $26 per Wolverton share (unaffected price $20, 50 million shares). Round to 2 decimals unless stated.',
  items:[['Exchange ratio',R(er),'$26 ÷ $40.'],['New buyer shares issued in an all-stock deal (millions)',issued,'0.65 × 50.'],['Target holders\' ownership after the deal (%)',P(tOwn),'32.5 ÷ 132.5.'],['Buyer holders\' ownership after the deal (%)',P(aOwn),'100 ÷ 132.5.'],['Shares issued if 60% is paid in stock (millions)',issued60,'$1,300 × 0.6 ÷ $40.'],['Cash paid if 60% is stock ($m)',cash60,'$1,300 × 0.4.'],['Value received by target holders if the buyer\'s price falls to $35 ($m)',R(val),'32.5 × $35.'],['Effective premium after the fall (%)',P(effPrem),'$1,137.5 ÷ $1,000 − 1.']],
  w:['In 100 words or fewer: explain to the Wolverton board the risk of accepting stock with a fixed exchange ratio.',[['risk',2,'Explains the value received moves with the buyer\'s price.'],['numbers',2,'Uses the fall to $35 or the effective premium.'],['mitigation',2,'Mentions a collar or part cash.']]]},
 x:{brief:'Build a consideration calculator in Excel. Put buyer price and shares, offer price, target shares, unaffected price, the stock percentage and a stressed buyer price in blue inputs. Calculate the exchange ratio, shares issued, ownership split, shares and cash at the stock percentage, value at the stressed price and the effective premium. Then change the stressed price to $30 and note the effective premium; restore $35.',
   acc:`The exchange ratio is ${R(er)} and target holders own ${P(tOwn)}% after an all-stock deal.`,key:{sheet:'Model',cells:[{cell:'B9',label:'Exchange ratio',expected:er,tolerance:{abs:0.0005}},{cell:'B12',label:'Target ownership (decimal)',expected:tOwn,tolerance:{abs:0.0005}}]},scenario:{stressedPrice:30,expectedEffectivePremium:issued*30/(tPx*tSh)-1}},
 exam:{title:'Consideration arithmetic',items:[
  ['Buyer $20, offer $15. Exchange ratio?',.75,'$15 ÷ $20.'],
  ['30 million target shares. Shares issued (millions)?',22.5,'0.75 × 30.'],
  ['Value at $18 buyer price ($m)?',405,'22.5 × $18.'],
  ['Value lost versus $20 ($m)?',45,'$450 − $405.']],
  w:['In 75 words or fewer: how does a collar protect the target\'s shareholders?',[['mechanism',2,'Explains the exchange ratio adjusts within a range.'],['protection',2,'Notes it limits the value swing.']]]}});
}

// ---------- Day 155 ----------
{ const base={acqEps:2,acqShares:100,acqPrice:40,targetNi:50,targetPrice:20,targetShares:50,premium:.30,pctStock:0,debtRate:.06,tax:.25}; const r=f.accretionDilution(base); const intAt=r.debtRaised*.06*.75; const ey=50/r.equityPurchase; const kdAt=.06*.75; const beDebt=ey/.75; const r4=f.accretionDilution({...base,debtRate:.04});
add(155,'Accretion and dilution: an all-cash deal',{kind:'F',skills:['ma.accretion_cash'],
 obj:['Build pro forma earnings for a debt-financed acquisition.','Explain when an all-cash deal is accretive.','Find the break-even interest rate.'],
 teach:[
  'Accretion and dilution measures what the deal does to the buyer\'s earnings per share (EPS). If pro forma EPS is higher than the buyer\'s stand-alone EPS the deal is accretive; if lower, dilutive. It is a quick, widely quoted test, though it says nothing about value on its own.',
  'For an all-cash deal financed with debt, pro forma net income = buyer\'s net income + target\'s net income − after-tax interest on the new debt. Shares do not change. Suppose the buyer earns $2.00 on 100 million shares ($200 million), the target earns $50 million, and the buyer borrows the full $1,300 million purchase price at 6% with 25% tax.',
  `After-tax interest is 1,300 × 6% × 0.75 = $${R(intAt)} million. Pro forma net income is 200 + 50 − 58.5 = $${R(r.newNi)} million. Over 100 million shares, EPS is $${R(r.proFormaEps,3)}, which is ${R(r.accretion*100)}% against $2.00. The deal is dilutive.`,
  `The reason is a simple rule: an all-debt deal is accretive if the target\'s earnings yield (net income ÷ purchase price) exceeds the after-tax cost of debt. Here the earnings yield is 50 ÷ 1,300 = ${R(ey*100)}% and the after-tax cost of debt is ${R(kdAt*100)}%, so the deal costs more than it earns.`,
  `Break-even follows: the pre-tax interest rate at which the deal neither adds nor subtracts EPS is the earnings yield ÷ (1 − tax) = ${R(beDebt*100)}%. At a 4% rate the deal becomes accretive (EPS $${R(r4.proFormaEps,3)}).`,
  `Worked example: target earns $20 and costs $400; the buyer borrows at 6% with 25% tax. Earnings yield 5%; after-tax cost of debt 4.5%; the deal is accretive by 0.5% of the price, or $2 before dividing by buyer shares.`],
 kc:[
  ['A deal is accretive when:','Pro forma EPS exceeds stand-alone EPS',['Revenue rises','The premium is low','Debt rises'],'EPS test.'],
  ['In an all-debt deal, pro forma net income subtracts:','After-tax interest on the new debt',['Pre-tax interest','Dividends','Depreciation'],'Interest is tax-deductible.'],
  ['An all-debt deal is accretive if:','Target earnings yield exceeds after-tax cost of debt',['The premium is zero','Shares fall','Tax is zero'],'Earnings per dollar paid vs cost per dollar borrowed.'],
  ['Break-even pre-tax rate equals:','Earnings yield ÷ (1 − tax)',['Earnings yield × (1 − tax)','Tax ÷ yield','Price ÷ EPS'],'Gross up for tax.'],
  ['Accretion alone shows:','The EPS effect, not value creation',['Value created','Fair price','Cash flow'],'A cheap debt can make a bad deal accretive.'],
  ['In a cash deal shares outstanding:','Do not change',['Double','Halve','Vanish'],'No new shares.']],
 case:{title:'An all-debt bid for Wolverton (fictional)',scenario:'The buyer earns $2.00 per share on 100 million shares. Wolverton earns $50 million; the buyer pays a 30% premium on $20 × 50 million shares and borrows the whole price at 6% with 25% tax. Round to 3 decimals for EPS, 2 elsewhere ($ million).',
  items:[['Debt raised ($m)',r.debtRaised,'$26 × 50 million.'],['After-tax interest ($m)',R(intAt),'$1,300 × 6% × 0.75.'],['Pro forma net income ($m)',R(r.newNi),'$200 + $50 − $58.50.'],['Pro forma EPS ($)',R(r.proFormaEps,3),'$191.5 ÷ 100.'],['Accretion (%)',P(r.accretion),'$1.915 ÷ $2.00 − 1.'],['Target earnings yield at the price paid (%)',P(ey),'$50 ÷ $1,300.'],['After-tax cost of debt (%)',P(kdAt),'6% × 0.75.'],['Break-even pre-tax interest rate (%)',P(beDebt),'3.846% ÷ 0.75.']],
  w:['In 100 words or fewer: explain to the buyer why this deal is dilutive and what would make it accretive.',[['cause',2,'Compares yield with after-tax debt cost.'],['numbers',2,'Uses the dilution figure.'],['fixes',2,'Suggests lower rate, lower premium or synergies.']]]},
 x:{brief:'Build an all-cash accretion model in Excel. Put the buyer EPS and shares, target net income, target price and shares, premium, debt rate and tax rate in blue inputs. Calculate purchase price, debt, after-tax interest, pro forma net income and EPS, accretion, earnings yield and break-even rate. Then change the debt rate to 4% and note the accretion; restore 6%.',
   acc:`Pro forma EPS is $${R(r.proFormaEps,3)}, ${P(r.accretion)}% versus stand-alone.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Pro forma EPS',expected:r.proFormaEps,tolerance:{abs:0.001}},{cell:'B13',label:'Accretion (decimal)',expected:r.accretion,tolerance:{abs:0.0005}}]},scenario:{debtRate:.04,expectedEps:r4.proFormaEps}},
 exam:{title:'Accretion arithmetic',items:[
  ['Target earns $20, costs $400. Earnings yield (%)?',5,'$20 ÷ $400.'],
  ['Debt at 6%, tax 25%. After-tax cost (%)?',4.5,'6% × 0.75.'],
  ['Is the deal accretive (1 = yes, 0 = no)?',1,'5% > 4.5%.'],
  ['Break-even pre-tax rate (%)?',R(5/.75),'5% ÷ 0.75.']],
  w:['In 75 words or fewer: why can cheap debt make a poor deal look accretive?',[['mechanism',2,'Explains low funding cost lifts EPS.'],['value',2,'Notes EPS ignores whether the price exceeds value.']]]}});
}

// ---------- Day 156 ----------
{ const base={acqEps:2,acqShares:100,acqPrice:40,targetNi:50,targetPrice:20,targetShares:50,premium:.30,pctStock:1,debtRate:0,tax:.25}; const r=f.accretionDilution(base); const peP=r.equityPurchase/50; const peA=40/2; const be=f.breakEvenSynergies({acqEps:2,acqShares:100,newNiExSynergies:r.newNi,newShares:r.newShares,tax:.25}); const r2=f.accretionDilution({...base,synergiesPreTax:be});
add(156,'Accretion and dilution: an all-stock deal',{kind:'F',skills:['ma.accretion_stock'],
 obj:['Build pro forma EPS when new shares pay for the deal.','Apply the P/E rule for all-stock deals.','Calculate the synergies needed to break even.'],
 teach:[
  `In an all-stock deal there is no new debt and no interest. Pro forma net income is simply the two companies\' earnings added together, but the share count rises by the shares issued. With the buyer at $40 and an offer of $26 for 50 million shares, the buyer issues ${R(r.stockIssued,1)} million shares.`,
  `Pro forma net income is 200 + 50 = $${R(r.newNi)} million. Shares become 100 + ${R(r.stockIssued,1)} = ${R(r.newShares,1)} million. Pro forma EPS is $${R(r.proFormaEps,3)}, ${R(r.accretion*100)}% against $2.00: dilutive.`,
  `A shortcut: an all-stock deal is accretive if the buyer\'s P/E is higher than the P/E paid for the target. The buyer trades at 40 ÷ 2 = ${peA}×. The price paid is $1,300 million for earnings of $50 million, a P/E of ${peP}×. The buyer is paying more per dollar of earnings than the market values its own, so earnings per share fall.`,
  'This explains why high-P/E acquirers can buy lower-P/E targets with stock and show growth in EPS, whatever the economics. It also shows why EPS accretion is not a value test: a deal can be accretive purely because the buyer\'s shares are richly valued.',
  `Synergies can close the gap. Break-even pre-tax synergies are (EPS × pro forma shares − pro forma net income) ÷ (1 − tax) = (2 × ${R(r.newShares,1)} − ${R(r.newNi,0)}) ÷ 0.75 = $${R(be)} million. At that level, accretion is exactly ${R(r2.accretion*100)}%.`,
  `Worked example: buyer EPS $3, 50 million shares ($150 million); target earns $20 and costs $400 million; the buyer\'s price is $60. Shares issued 6.67 million; pro forma net income $170 million over 56.67 million shares gives $3.00. Buyer P/E 20×, price paid P/E 20×: neutral.`],
 kc:[
  ['In an all-stock deal pro forma net income equals:','Buyer net income plus target net income',['Minus interest','Buyer only','Target only'],'No financing cost.'],
  ['An all-stock deal is accretive if:','Buyer P/E exceeds the P/E paid',['The premium is zero','Debt is cheap','Tax is zero'],'Buyer shares are worth more earnings per share.'],
  ['Shares issued equal:','Equity purchase price ÷ buyer price',['Premium × shares','Offer ÷ EPS','Buyer shares × 2'],'Value paid divided by value per share.'],
  ['High P/E acquirers can show accretion because:','Their shares are expensive currency',['They pay less','Tax falls','Debt rises'],'Cheap target earnings per share issued.'],
  ['Break-even synergies make accretion:','Exactly zero',['Positive','Negative','Undefined'],'Pro forma EPS equals stand-alone.'],
  ['Accretion is not a value test because:','It ignores whether the price exceeds value',['It uses EPS','It uses shares','It uses tax'],'A cheap currency flatters EPS.']],
 case:{title:'An all-stock offer for Wolverton (fictional)',scenario:'The buyer earns $2.00 on 100 million shares at $40. Wolverton earns $50 million, has 50 million shares at $20, and receives a 30% premium paid entirely in buyer shares. Round to 3 decimals for EPS, 2 elsewhere.',
  items:[['New shares issued (millions)',r.stockIssued,'$1,300 ÷ $40.'],['Pro forma net income ($m)',r.newNi,'$200 + $50.'],['Pro forma shares (millions)',r.newShares,'100 + 32.5.'],['Pro forma EPS ($)',R(r.proFormaEps,3),'$250 ÷ 132.5.'],['Accretion (%)',P(r.accretion),'$1.887 ÷ $2.00 − 1.'],['P/E paid for the target (x)',peP,'$1,300 ÷ $50.'],['Buyer P/E (x)',peA,'$40 ÷ $2.00.'],['Break-even pre-tax synergies ($m)',R(be),'($265 − $250) ÷ 0.75.']],
  w:['In 100 words or fewer: explain why this deal is dilutive using P/E ratios, and what would fix it.',[['rule',2,'Compares the buyer P/E with the P/E paid.'],['numbers',2,'Quotes 20x and 26x or the dilution.'],['fix',2,'Mentions synergies, lower premium or cash.']]]},
 x:{brief:'Build an all-stock accretion model in Excel. Put buyer EPS, shares and price, target net income, price, shares, premium and pre-tax synergies in blue inputs. Calculate the purchase price, shares issued, pro forma net income, shares and EPS, accretion, both P/E ratios and the break-even synergies. Then enter the break-even synergies and check accretion is zero; restore 0.',
   acc:`Pro forma EPS is $${R(r.proFormaEps,3)} (${P(r.accretion)}%). Break-even synergies are $${R(be)} million.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Pro forma EPS',expected:r.proFormaEps,tolerance:{abs:0.001}},{cell:'B16',label:'Break-even pre-tax synergies',expected:be,tolerance:{abs:0.05}}]},scenario:{synergies:be,expectedAccretion:r2.accretion}},
 exam:{title:'All-stock arithmetic',items:[
  ['Buyer $60, price paid $400. Shares issued (millions)?',R(400/60),'$400 ÷ $60.'],
  ['Buyer P/E 20×, price paid P/E 20×. Accretion (%)?',0,'Equal P/Es.'],
  ['Buyer P/E 25×, price paid 20×. Is it accretive (1 = yes)?',1,'Higher buyer P/E.'],
  ['Buyer P/E 15×, price paid 20×. Is it accretive (1 = yes, 0 = no)?',0,'Lower buyer P/E.']],
  w:['In 75 words or fewer: state the P/E rule for all-stock deals and one limit on it.',[['rule',2,'States accretive when the buyer P/E exceeds the P/E paid.'],['limit',2,'Notes it ignores value creation.']]]}});
}

// ---------- Day 157 ----------
{ const base={acqEps:2,acqShares:100,acqPrice:40,targetNi:50,targetPrice:20,targetShares:50,premium:.30,pctStock:.5,debtRate:.06,tax:.25}; const r=f.accretionDilution(base); const kdAt=.06*.75, kE=2/40; const wc=.5*kdAt+.5*kE; const rd=f.accretionDilution({...base,pctStock:0}); const rs=f.accretionDilution({...base,pctStock:1,debtRate:0});
add(157,'Accretion and dilution: mixed consideration and the financing mix',{kind:'F',skills:['ma.accretion_mixed'],
 obj:['Build pro forma EPS for a deal paid partly in cash and partly in stock.','Compare the cost of debt financing with the cost of stock financing.','Choose the financing mix that maximizes EPS.'],
 teach:[
  'Most deals mix cash and stock. The model combines the two earlier cases: new debt reduces net income through after-tax interest, and new shares increase the share count. Each source of financing has a cost per dollar raised.',
  `Take the same bid, paid 50% in stock and 50% in debt at 6%. The buyer issues $650 million ÷ $40 = ${R(r.stockIssued,2)} million shares and borrows $${R(r.debtRaised,0)} million. After-tax interest is 650 × 6% × 0.75 = $29.25 million. Pro forma net income is 200 + 50 − 29.25 = $${R(r.newNi)} million over ${R(r.newShares,2)} million shares: EPS of $${R(r.proFormaEps,3)}, ${R(r.accretion*100)}% against $2.00.`,
  `Compare the costs. Debt costs 6% × 0.75 = ${R(kdAt*100)}% after tax. Stock costs the buyer\'s earnings yield, EPS ÷ price = 2 ÷ 40 = ${R(kE*100)}%, because each new share gives up a claim on that much earnings per dollar raised. The weighted cost of this mix is ${R(wc*100)}%.`,
  `Debt is cheaper than stock here (${R(kdAt*100)}% against ${R(kE*100)}%), so more debt means higher EPS: all-debt gives $${R(rd.proFormaEps,3)} and all-stock $${R(rs.proFormaEps,3)}. The EPS-maximizing mix is therefore all debt, subject to what the balance sheet can carry.`,
  'EPS is not the whole story. More debt raises financial risk, may breach covenants and lowers a credit rating. A buyer should pick the mix by looking at leverage ratios and cash flow cover as well as EPS, and not simply at accretion.',
  `Worked example: target earns $30 and costs $600 million; buyer earnings yield 5%, after-tax cost of debt 4%. Paying in debt costs $24, in stock costs $30 of forgone earnings; debt gives $6 more earnings than stock.`],
 kc:[
  ['In a mixed deal new debt reduces net income by:','After-tax interest',['Pre-tax interest','Principal','Nothing'],'Interest is deductible.'],
  ['The cost of stock financing is roughly:','The buyer\'s earnings yield (EPS ÷ price)',['The coupon','Tax rate','Dividend yield only'],'Earnings given up per dollar raised.'],
  ['If debt costs less than stock, more debt means:','Higher EPS',['Lower EPS','No change','No tax'],'Cheaper financing.'],
  ['The EPS-maximizing mix may not be chosen because:','Leverage and risk limits apply',['Debt is free','Stock is risk-free','EPS is irrelevant'],'Balance sheet capacity.'],
  ['Shares issued in a mixed deal equal:','Stock portion ÷ buyer price',['Total price ÷ price','Debt ÷ price','Cash ÷ EPS'],'Only the stock portion is issued.'],
  ['A weighted cost of financing uses:','Financing weights',['Equal weights always','Tax weights','Share counts'],'Proportions of each source.']],
 case:{title:'A mixed bid for Wolverton (fictional)',scenario:'The buyer earns $2.00 on 100 million shares at $40. Wolverton earns $50 million; the price is $1,300 million, paid 50% in shares and 50% in new debt at 6% with 25% tax. Round to 3 decimals for EPS, 2 elsewhere.',
  items:[['New shares issued (millions)',r.stockIssued,'$650 ÷ $40.'],['New debt ($m)',r.debtRaised,'$1,300 × 50%.'],['Pro forma net income ($m)',r.newNi,'$250 − $29.25.'],['Pro forma shares (millions)',r.newShares,'100 + 16.25.'],['Pro forma EPS ($)',R(r.proFormaEps,3),'$220.75 ÷ 116.25.'],['Accretion (%)',P(r.accretion),'$1.899 ÷ $2.00 − 1.'],['Weighted after-tax cost of financing (%)',P(wc),'50% × 4.5% + 50% × 5%.'],['EPS if the deal were financed entirely with debt ($)',R(rd.proFormaEps,3),'Use the all-debt case.']],
  w:['In 100 words or fewer: advise the buyer on the financing mix, covering both EPS and risk.',[['EPS',2,'Compares the cost of debt and stock.'],['risk',2,'Mentions leverage or credit rating.'],['recommendation',2,'Makes a clear recommendation.']]]},
 x:{brief:'Build a mixed-consideration accretion model in Excel with a stock percentage input. Put buyer EPS, shares and price, target net income, price, shares, premium, debt rate and tax in blue inputs. Calculate shares issued, new debt, after-tax interest, pro forma net income, shares, EPS and accretion, plus a data table for stock percentages of 0%, 25%, 50%, 75% and 100%. Then set the stock percentage to 25% and note the EPS; restore 50%.',
   acc:`Pro forma EPS is $${R(r.proFormaEps,3)} (${P(r.accretion)}%).`,key:{sheet:'Model',cells:[{cell:'B13',label:'Pro forma EPS',expected:r.proFormaEps,tolerance:{abs:0.001}},{cell:'B14',label:'Accretion (decimal)',expected:r.accretion,tolerance:{abs:0.0005}}]},scenario:{stockPercent:.25,expectedEps:f.accretionDilution({...base,pctStock:.25}).proFormaEps}},
 exam:{title:'Mixed financing arithmetic',items:[
  ['Target earns $30, costs $600. Debt at 4% after tax costs ($)?',24,'$600 × 4%.'],
  ['Stock at a 5% earnings yield costs ($)?',30,'$600 × 5%.'],
  ['Debt gives how much more earnings than stock ($)?',6,'$30 − $24.'],
  ['Financing 50/50: weighted cost (%)?',4.5,'(4% + 5%) ÷ 2.']],
  w:['In 75 words or fewer: why might a buyer not choose the EPS-maximizing financing mix?',[['risk',2,'Mentions leverage and credit risk.'],['constraints',2,'Mentions covenants or capacity.']]]}});
}

// ---------- Day 158 ----------
{ const price=1300, book=600, writeUps=250, tax=.25; const dtl=writeUps*tax; const gw=f.goodwill(price,book,writeUps,dtl); const fvNet=book+writeUps-dtl; const extra=100/10+150/15; const extraAt=extra*(1-tax); const epsHit=extraAt/100;
add(158,'Purchase price allocation and goodwill',{kind:'F',skills:['ma.ppa'],
 obj:['Allocate a purchase price to identifiable assets, liabilities and goodwill.','Calculate the deferred tax liability on fair value write-ups.','Estimate the extra depreciation and amortization from write-ups.'],
 teach:[
  'When one company buys another, the buyer must record the target\'s assets and liabilities at fair value, not at the target\'s book values. The excess of the price over the fair value of net identifiable assets is goodwill. This exercise is called purchase price allocation (PPA).',
  `Start with the target\'s book equity of $600 million. Fair values exceed book values by $100 million for property, plant and equipment and $150 million for intangible assets (customer lists, brands, technology) not previously recorded. Total write-ups are $${R(writeUps,0)} million.`,
  `Write-ups create a deferred tax liability (DTL) because the tax authority does not give the buyer a higher tax basis in a share purchase. At 25%, the DTL is $${R(dtl)} million. Fair value of net identifiable assets is 600 + 250 − ${R(dtl)} = $${R(fvNet)} million.`,
  `Goodwill is the remainder: price ($1,300 million) minus $${R(fvNet)} million = $${R(gw)} million, ${R(gw/price*100)}% of the price. Goodwill is not amortized under common accounting standards; it is tested for impairment and written down if the acquired business underperforms.`,
  `Write-ups also raise expenses. PP&E of $100 million over 10 years adds $10 million a year of depreciation; intangibles of $150 million over 15 years add $10 million of amortization. The extra $${R(extra,0)} million is $${R(extraAt,0)} million after tax, which lowers EPS by $${R(epsHit,2)} per share on 100 million shares. This is one reason reported EPS is lower than cash earnings after a deal.`,
  `Worked example: price $500, book equity $200, write-ups $100, tax 20%. DTL $20; net identifiable assets $280; goodwill $220.`],
 kc:[
  ['Goodwill equals:','Price minus fair value of net identifiable assets',['Price minus book value','Book value','Debt'],'The unexplained excess.'],
  ['Write-ups create:','A deferred tax liability',['A tax refund','Cash','Equity'],'No tax basis step-up in a share purchase.'],
  ['Goodwill is usually:','Tested for impairment, not amortized',['Amortized over 5 years','Ignored','Paid out'],'Under common standards.'],
  ['Extra depreciation from write-ups:','Lowers reported earnings',['Raises cash','Raises tax','Has no effect'],'Higher asset values to expense.'],
  ['Net identifiable assets at fair value equal:','Book equity + write-ups − DTL',['Book equity only','Debt','Revenue'],'Adjusted net assets.'],
  ['Intangibles such as customer lists:','Are recognized at fair value in the allocation',['Are ignored','Are expensed at once','Are paid in cash'],'Identifiable assets.']],
 case:{title:'Allocating the price paid for Wolverton (fictional)',scenario:'The buyer pays $1,300 million for equity. Wolverton\'s book equity is $600 million. PP&E is written up by $100 million (10-year life) and intangibles by $150 million (15-year life). Tax is 25%; the buyer has 100 million shares. Round to 2 decimals ($ million).',
  items:[['Total write-ups ($m)',writeUps,'$100 + $150.'],['Deferred tax liability ($m)',dtl,'$250 × 25%.'],['Fair value of net identifiable assets ($m)',fvNet,'$600 + $250 − $62.5.'],['Goodwill ($m)',gw,'$1,300 − $787.5.'],['Goodwill as a percentage of the price (%)',P(gw/price),'$512.5 ÷ $1,300.'],['Extra annual depreciation and amortization ($m)',extra,'$10 + $10.'],['Extra expense after tax ($m)',extraAt,'$20 × 75%.'],['Reduction in EPS ($ per share)',R(epsHit),'$15 ÷ 100 million shares.']],
  w:['In 100 words or fewer: explain to a non-accountant what goodwill is and why it matters to the buyer.',[['definition',2,'Defines goodwill as price above net identifiable assets.'],['meaning',2,'Explains it reflects synergies or intangible value.'],['impairment',2,'Mentions impairment risk.']]]},
 x:{brief:'Build a purchase price allocation in Excel. Put price, book equity, write-ups with lives, tax rate and shares in blue inputs. Calculate total write-ups, DTL, fair value of net identifiable assets, goodwill, goodwill percentage, extra D&A, after-tax extra D&A and EPS effect. Then change the price to $1,500 million and note goodwill; restore $1,300 million.',
   acc:`Goodwill is ${R(gw)} ($m), ${P(gw/price)}% of the price.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Fair value of net identifiable assets',expected:fvNet,tolerance:{abs:0.05}},{cell:'B11',label:'Goodwill',expected:gw,tolerance:{abs:0.05}}]},scenario:{price:1500,expectedGoodwill:1500-fvNet}},
 exam:{title:'Allocation arithmetic',items:[
  ['Price $500, book equity $200, write-ups $100, tax 20%. DTL ($)?',20,'$100 × 20%.'],
  ['Net identifiable assets ($)?',280,'$200 + $100 − $20.'],
  ['Goodwill ($)?',220,'$500 − $280.'],
  ['Goodwill as % of price?',44,'$220 ÷ $500.']],
  w:['In 75 words or fewer: why does a share purchase create a deferred tax liability on write-ups?',[['basis',2,'Explains tax basis is not stepped up.'],['difference',2,'Notes book value exceeds tax value.']]]}});
}

// ---------- Day 159 (consulting) ----------
{ const eps0=2, sh=100, ni=200; const xP=1300, xNi=70, xKd=.05, tax=.25; const xNewNi=ni+xNi-xP*xKd*(1-tax); const xEps=xNewNi/sh; const xAcc=xEps/eps0-1; const xNpv=(1000+100)-xP; const yP=800, yNi=30, aPx=40; const yIss=yP/aPx; const yNewNi=ni+yNi; const ySh=sh+yIss; const yEps=yNewNi/ySh; const yAcc=yEps/eps0-1; const yNpv=(700+250)-yP; const diff=yNpv-xNpv;
add(159,'Accretive but value-destroying: advising the buyer',{kind:'C',skills:['con.accretion_vs_value'],
 obj:['Separate the EPS effect of a deal from its value effect.','Rank two deals on value, not accretion.','Write advice that a non-specialist board can act on.'],
 teach:[
  'Boards like accretion because it is simple, immediate and visible in the first reported results. But accretion is a function of how a deal is financed, not whether it is a good use of money. A client weighing two deals needs advice that puts value first.',
  'Value for the buyer equals what the target is worth to it (stand-alone value plus synergies) minus the price. Deal X costs $1,300 million for a business worth $1,000 million alone and with $100 million of synergies: net value is −$200 million. Financed with 5% debt (3.75% after tax) and with a target earning $70 million, EPS rises from $2.00 to $2.2125, accretion of 10.6%.',
  'Deal Y costs $800 million, paid in 20 million new shares at $40, for a target worth $700 million alone with $250 million of synergies: net value +$150 million. Earnings rise by only $30 million while shares rise 20%, so EPS falls to $1.917, dilution of 4.2%.',
  'Deal X looks better on EPS and worse on value by $350 million. The lesson is that cheap debt can make an overpriced deal accretive, and a rich price paid in shares can make a good deal look dilutive. Recommend on value, and tell the board how to explain the EPS effect.',
  'Ask also whether synergy estimates are credible and whether the dilution is temporary. A dilutive deal with real synergies that arrive in two years can still be right. A board needs to see the EPS path over several years, not just year 1.',
  `Worked example: Deal A costs $100 for a business worth $90 to the buyer; Deal B costs $60 for one worth $80. A is accretive (cheap debt) with value −$10; B is dilutive with value +$20. Choose B.`],
 kc:[
  ['Accretion depends mainly on:','Financing and relative P/E',['Value created','Strategy','Brand'],'Mechanics, not economics.'],
  ['Value for the buyer equals:','Value to the buyer minus price',['EPS change','Revenue','Debt'],'Net present value of the deal.'],
  ['Cheap debt can make an overpriced deal:','Accretive',['Dilutive','Impossible','Tax-free'],'Low funding cost lifts EPS.'],
  ['A dilutive deal can still be right if:','Value is created and the dilution is temporary',['Never','EPS is negative','Debt is high'],'Value over time.'],
  ['Advice to a board should:','Recommend on value and explain the EPS effect',['Hide EPS','Ignore value','Quote only EPS'],'Both matter, value first.'],
  ['Multi-year EPS paths matter because:','Synergies arrive over time',['Taxes change','Shares fall','Debt vanishes'],'Year 1 can mislead.']],
 case:{title:'Choosing between two acquisitions for Pellham Group (fictional)',scenario:'Pellham earns $200 million on 100 million shares ($2.00 EPS) at $40 a share; tax is 25%. Deal X: pay $1,300 million cash from 5% debt for a target earning $70 million, worth $1,000 million alone plus $100 million of synergies. Deal Y: pay $800 million in new shares at $40 for a target earning $30 million, worth $700 million alone plus $250 million of synergies. Round to 3 decimals for EPS, 2 elsewhere.',
  items:[['Deal X pro forma EPS ($)',R(xEps,3),'($270 − $48.75) ÷ 100.'],['Deal X accretion (%)',P(xAcc),'$2.2125 ÷ $2.00 − 1.'],['Deal X value to the buyer ($m)',xNpv,'$1,100 − $1,300.'],['Deal Y new shares (millions)',yIss,'$800 ÷ $40.'],['Deal Y pro forma EPS ($)',R(yEps,3),'$230 ÷ 120.'],['Deal Y accretion (%)',P(yAcc),'$1.917 ÷ $2.00 − 1.'],['Deal Y value to the buyer ($m)',yNpv,'$950 − $800.'],['Value advantage of Y over X ($m)',diff,'$150 − (−$200).']],
  w:['In 100 words or fewer: advise Pellham\'s board which deal to pursue and how to explain the EPS result.',[['recommendation',2,'Recommends Deal Y on value.'],['EPS',2,'Explains Deal X looks accretive because of cheap debt.'],['communication',2,'Suggests how to present temporary dilution.']]]},
 x:{brief:'Build a comparison in Excel. Put the buyer net income, shares, price and tax rate, and for each deal the price, target net income, financing (debt rate or shares), stand-alone value and synergies in blue inputs. Calculate pro forma EPS, accretion and value to the buyer for both, and the value difference. Then change Deal X\'s debt rate to 3% and note the accretion; restore 5%.',
   acc:`Deal X is ${P(xAcc)}% accretive but destroys $${R(-xNpv,0)} million; Deal Y is ${P(yAcc)}% dilutive but creates $${R(yNpv,0)} million.`,key:{sheet:'Model',cells:[{cell:'B14',label:'Deal X accretion (decimal)',expected:xAcc,tolerance:{abs:0.0005}},{cell:'B20',label:'Deal Y value to the buyer',expected:yNpv}]},scenario:{debtRateX:.03,expectedAccretionX:((ni+xNi-xP*.03*.75)/sh)/eps0-1}},
 exam:{title:'Accretion versus value arithmetic',items:[
  ['Deal A costs $100 for a business worth $90. Value ($)?',-10,'$90 − $100.'],
  ['Deal B costs $60 for a business worth $80. Value ($)?',20,'$80 − $60.'],
  ['Value advantage of B ($)?',30,'$20 − (−$10).'],
  ['Which should the buyer choose (1 = A, 2 = B)?',2,'B creates value.']],
  w:['In 75 words or fewer: why is EPS accretion a poor guide to whether to do a deal?',[['mechanism',2,'Explains financing and P/E drive it.'],['value',2,'States value created is what matters.']]]}});
}

// ---------- Day 160 ----------
{ const aCash=300, aOther=2700, aDebt=1000, aEq=2000; const tCash=50, tOther=950, tDebt=400, tEq=600; const price=1300, cashUsed=300, newDebt=price-cashUsed; const writeUps=250, dtl=62.5; const gw=price-(tEq+writeUps-dtl);
 const pfCash=aCash+tCash-cashUsed, pfOther=aOther+tOther+writeUps, pfAssets=pfCash+pfOther+gw, pfDebt=aDebt+tDebt+newDebt, pfEq=aEq, check=pfDebt+dtl+pfEq-pfAssets; const de=pfDebt/pfEq;
add(160,'The pro forma balance sheet',{kind:'F',skills:['ma.proforma_bs'],
 obj:['Combine two balance sheets with acquisition adjustments.','Record goodwill, new debt, the deferred tax liability and eliminate the target\'s equity.','Check that the pro forma balance sheet balances.'],
 teach:[
  'A pro forma balance sheet shows the combined company as if the deal had closed. Start by adding the two balance sheets line by line, then make the adjustments the deal requires. The check at the end is that assets equal liabilities plus equity.',
  'Take a buyer with cash $300 million, other assets $2,700 million, debt $1,000 million and equity $2,000 million, and a target with cash $50 million, other assets $950 million, debt $400 million and equity $600 million. The buyer pays $1,300 million: $300 million from its own cash and $1,000 million of new debt.',
  'Adjustments: reduce cash by the $300 million used; add new debt of $1,000 million; write up the target\'s assets by $250 million; add a deferred tax liability of $62.5 million; add goodwill of $512.5 million; and eliminate the target\'s equity of $600 million, because the buyer now owns it. The buyer\'s own equity stays at $2,000 million (an all-cash deal issues no shares).',
  `Pro forma cash is 300 + 50 − 300 = $${R(pfCash,0)} million. Other assets are 2,700 + 950 + 250 = $${R(pfOther,0)} million. Goodwill adds $${R(gw)} million, so total assets are $${R(pfAssets)} million.`,
  `On the other side, debt is 1,000 + 400 + 1,000 = $${R(pfDebt,0)} million, the DTL is $${R(dtl)} million and equity is $${R(pfEq,0)} million: total $${R(pfDebt+dtl+pfEq)} million. The difference is ${R(check,2)}: it balances. Debt to equity rises from 0.5 to ${R(de,1)}, a large change in the capital structure.`,
  `Worked example: buyer assets $100, debt $40, equity $60. Target assets $50, debt $20, equity $30; buyer pays $40 in cash from new debt, with no write-ups. Goodwill = 40 − 30 = $10. Assets = 100 + 50 + 10 = $160; debt = 40 + 20 + 40 = $100; equity $60. Balanced.`],
 kc:[
  ['A pro forma balance sheet shows:','The combined company as if the deal had closed',['Last year\'s results','Forecast cash','Tax only'],'Combined and adjusted.'],
  ['The target\'s equity is:','Eliminated on consolidation',['Added','Doubled','Paid as dividend'],'The buyer owns it.'],
  ['New debt used to pay the price:','Is added to liabilities',['Is ignored','Reduces assets','Is equity'],'A financing item.'],
  ['Goodwill appears:','As an asset',['As a liability','As equity','Not at all'],'Excess price over net assets.'],
  ['In an all-cash deal the buyer\'s equity:','Is unchanged',['Doubles','Is eliminated','Halves'],'No shares issued.'],
  ['The final check is that:','Assets equal liabilities plus equity',['Cash is positive','Debt is zero','Goodwill is zero'],'The accounting identity.']],
 case:{title:'Pro forma balance sheet for the Pellham–Wolverton deal (fictional)',scenario:'Buyer: cash $300 million, other assets $2,700 million, debt $1,000 million, equity $2,000 million. Target: cash $50 million, other assets $950 million, debt $400 million, equity $600 million. The buyer pays $1,300 million using $300 million of cash and $1,000 million of new debt. Write-ups are $250 million with a $62.5 million DTL. Round to 2 decimals ($ million).',
  items:[['Pro forma cash ($m)',pfCash,'$300 + $50 − $300.'],['Pro forma other assets ($m)',pfOther,'$2,700 + $950 + $250.'],['Goodwill ($m)',gw,'$1,300 − ($600 + $250 − $62.5).'],['Total assets ($m)',pfAssets,'Cash + other assets + goodwill.'],['Pro forma debt ($m)',pfDebt,'$1,000 + $400 + $1,000.'],['Deferred tax liability ($m)',dtl,'$250 × 25%.'],['Pro forma equity ($m)',pfEq,'Buyer equity unchanged.'],['Balance check: liabilities + equity − assets ($m)',R(check,2),'Should be zero.']],
  w:['In 100 words or fewer: explain to the CFO how the deal changes the balance sheet and which line deserves most attention.',[['changes',2,'Describes new debt, goodwill and lower cash.'],['leverage',2,'Highlights the rise in debt to equity.'],['judgment',2,'Names the line needing attention.']]]},
 x:{brief:'Build a pro forma balance sheet in Excel with three columns for buyer, target and pro forma with an adjustments column. Put the balances, price, cash used, write-ups and tax rate in blue inputs. Calculate new debt, DTL and goodwill, then the pro forma lines and a balance check. Then change cash used to $100 million and note pro forma debt; restore $300 million.',
   acc:`The pro forma balance sheet balances at total assets of ${R(pfAssets)} ($m), with debt of ${pfDebt}.`,key:{sheet:'Model',cells:[{cell:'D12',label:'Pro forma total assets',expected:pfAssets,tolerance:{abs:0.05}},{cell:'D17',label:'Pro forma debt',expected:pfDebt}]},scenario:{cashUsed:100,expectedDebt:aDebt+tDebt+(price-100)}},
 exam:{title:'Pro forma arithmetic',items:[
  ['Target equity $30, price $40. Goodwill with no write-ups ($)?',10,'$40 − $30.'],
  ['Total assets = 100 + 50 + goodwill ($)?',160,'$150 + $10.'],
  ['Debt = 40 + 20 + 40 ($)?',100,'Buyer + target + new debt.'],
  ['Equity ($)?',60,'Buyer equity unchanged.']],
  w:['In 75 words or fewer: why is the target\'s equity eliminated in the pro forma balance sheet?',[['ownership',2,'Explains the buyer now owns the target.'],['double counting',2,'Notes keeping it would double count.']]]}});
}

// ---------- Day 161 ----------
{ const A={rev:2000,ebitda:400,ni:200,eq:4000,nd:1000}, B={rev:1000,ebitda:150,ni:50,eq:1000,nd:400}; const sh=(b,a)=>b/(a+b); const evA=A.eq+A.nd, evB=B.eq+B.nd; const evC=evA+evB; const ndC=A.nd+B.nd; const bEv=sh(B.ebitda,A.ebitda)*evC; const bEq=bEv-B.nd; const own=bEq/(A.eq+B.eq); const mkt=sh(B.eq,A.eq);
add(161,'Contribution analysis: who brings what to a merger',{kind:'F',skills:['ma.contribution'],
 obj:['Calculate each company\'s share of combined revenue, EBITDA, earnings and value.','Convert an enterprise-level contribution into an implied equity ownership.','Compare implied ownership with the ownership offered.'],
 teach:[
  'In a merger of two similar companies, the central question is how to split ownership of the combined business. Contribution analysis answers it by asking what share of the combined business each side brings: revenue, EBITDA, net income, assets, market value.',
  `Take company A (revenue $2,000 million, EBITDA $400 million, net income $200 million, equity value $4,000 million, net debt $1,000 million) and company B (revenue $1,000 million, EBITDA $150 million, net income $50 million, equity $1,000 million, net debt $400 million). B contributes ${R(sh(B.rev,A.rev)*100)}% of revenue, ${R(sh(B.ebitda,A.ebitda)*100)}% of EBITDA and ${R(sh(B.ni,A.ni)*100)}% of net income. Its share of market equity value is ${R(mkt*100)}%.`,
  `The measures give different answers because margins and leverage differ. Measures before interest (revenue, EBITDA) must be converted to equity by subtracting each company\'s own net debt. B\'s EBITDA share applied to combined enterprise value ($${R(evC,0)} million) is $${R(bEv)} million; less B\'s net debt of $400 million gives implied equity of $${R(bEq)} million, or ${R(own*100)}% of combined equity.`,
  `Compare with the market. B\'s holders would own ${R(mkt*100)}% at market values, but ${R(own*100)}% on an EBITDA basis, a difference of ${R((own-mkt)*100)} percentage points. B\'s negotiators will cite the higher figure; A\'s will cite net income (${R(sh(B.ni,A.ni)*100)}%).`,
  'Contribution analysis does not determine a price, it frames the negotiation. Choose measures that fit the industry (EBITDA for asset-heavy firms, net income for banks), show a range, and be ready to explain why a company that contributes more should or should not own more.',
  `Worked example: A has EBITDA $300 and B $100; combined EV $2,000; B net debt $200. B\'s share 25%; implied EV $500; implied equity $300. If combined equity is $1,500, B should own 20%.`],
 kc:[
  ['Contribution analysis shows:','Each side\'s share of the combined business',['A price','Tax','Cash flow forecast'],'It frames the ownership split.'],
  ['EBITDA contribution must be converted to equity by:','Subtracting each company\'s net debt',['Adding net debt','Ignoring debt','Doubling it'],'Equity is what holders own.'],
  ['Different measures give different shares because of:','Margins and leverage',['Color','Location','Age'],'Profitability and debt differ.'],
  ['For a bank the better measure would be:','Net income',['EBITDA','Revenue','Capex'],'Interest is operating for banks.'],
  ['Contribution analysis sets:','A negotiating frame, not a price',['The final price','Tax','Debt'],'It supports a range.'],
  ['Implied ownership above the market share means:','The weaker-valued side has a case for more',['No case','Zero ownership','Lower debt'],'Contribution exceeds market value.']],
 case:{title:'Contribution analysis for the Harlow–Brandt merger (fictional)',scenario:'Harlow (A): revenue $2,000m, EBITDA $400m, net income $200m, equity $4,000m, net debt $1,000m. Brandt (B): revenue $1,000m, EBITDA $150m, net income $50m, equity $1,000m, net debt $400m. Round to 2 decimals.',
  items:[['Brandt\'s share of combined revenue (%)',P(sh(B.rev,A.rev)),'$1,000 ÷ $3,000.'],['Brandt\'s share of combined EBITDA (%)',P(sh(B.ebitda,A.ebitda)),'$150 ÷ $550.'],['Brandt\'s share of combined net income (%)',P(sh(B.ni,A.ni)),'$50 ÷ $250.'],['Brandt\'s share of market equity (%)',P(mkt),'$1,000 ÷ $5,000.'],['Combined enterprise value ($m)',evC,'$5,000 + $1,400.'],['Brandt\'s implied enterprise value on EBITDA ($m)',R(bEv),'27.27% × $6,400.'],['Brandt\'s implied equity value ($m)',R(bEq),'$1,745.45 − $400.'],['Brandt\'s implied ownership on EBITDA (%)',P(own),'$1,345.45 ÷ $5,000.']],
  w:['In 100 words or fewer: advise Harlow\'s board how to respond if Brandt asks for 27% of the combined company based on EBITDA.',[['analysis',2,'Compares contribution with market ownership.'],['leverage',2,'Notes margin and debt differences.'],['response',2,'Proposes a range or counterargument.']]]},
 x:{brief:'Build a contribution analysis in Excel. Put revenue, EBITDA, net income, equity value and net debt for both companies in blue inputs. Calculate each company\'s share of every measure, combined EV, the implied EV and equity for the target on EBITDA, and its implied ownership. Then change Brandt\'s EBITDA to $180 million and note its ownership; restore $150 million.',
   acc:`Brandt\'s implied ownership on EBITDA is ${P(own)}% against ${P(mkt)}% at market.`,key:{sheet:'Model',cells:[{cell:'B14',label:'Implied equity value of target',expected:bEq,tolerance:{abs:0.1}},{cell:'B15',label:'Implied ownership (decimal)',expected:own,tolerance:{abs:0.0005}}]},scenario:{targetEbitda:180,expectedOwnership:(sh(180,400)*evC-B.nd)/(A.eq+B.eq)}},
 exam:{title:'Contribution arithmetic',items:[
  ['A EBITDA $300, B $100. B\'s share (%)?',25,'$100 ÷ $400.'],
  ['Combined EV $2,000. B implied EV ($)?',500,'25% × $2,000.'],
  ['B net debt $200. B implied equity ($)?',300,'$500 − $200.'],
  ['Combined equity $1,500. B ownership (%)?',20,'$300 ÷ $1,500.']],
  w:['In 75 words or fewer: why must EBITDA contribution be converted to equity before comparing to market ownership?',[['holders',2,'Explains shareholders own equity not enterprise value.'],['debt',2,'Notes net debt must be subtracted.']]]}});
}

// ---------- Day 162 ----------
{ const offer=26, aPx=40, lo=36, hi=44, tSh=50; const er=offer/aPx; const valLo=er*lo, valHi=er*hi; const val=p=>p<lo?valLo:p>hi?valHi:er*p; const ratio=p=>val(p)/p; const sh33=ratio(33)*tSh; const v48=val(48); const r48=ratio(48); const noCollar33=er*33;
add(162,'Collars: protecting value when the buyer\'s price moves',{kind:'F',skills:['ma.collars'],
 obj:['Distinguish fixed exchange ratio from fixed value deals.','Apply a collar that limits the value swing.','Calculate the exchange ratio and shares issued outside the collar.'],
 teach:[
  'Between signing and closing a stock deal, months can pass and the buyer\'s share price can move. The agreement must say what happens. Two simple structures set the extremes.',
  `A fixed exchange ratio sets the number of buyer shares per target share (here ${R(er,2)}). The value received floats with the buyer\'s price: at $40 it is $26, at $33 only $${R(noCollar33)}. The target\'s holders bear the price risk, and the buyer\'s ownership dilution is certain.`,
  'A fixed value structure promises a dollar amount ($26) and varies the number of shares: the exchange ratio rises when the buyer\'s price falls and falls when it rises. The buyer bears the price risk, because it may have to issue many more shares.',
  `A collar mixes the two. Inside a band ($36 to $44) the ratio is fixed at ${R(er,2)}. Outside the band the value is held at its boundary: ${R(valLo,2)} per share below $36 and ${R(valHi,2)} above $44, with the ratio adjusting. At a buyer price of $33, the ratio becomes ${R(ratio(33),4)} and the buyer issues ${R(sh33,2)} million shares instead of 32.5 million, while target holders receive $${R(val(33))} a share, not $${R(noCollar33)}.`,
  `At a buyer price of $48, the target would otherwise receive $${R(er*48)}; the collar holds it to $${R(v48)}, and the ratio drops to ${R(r48,4)}. The buyer is protected from paying away upside, the target from losing value in a fall.`,
  `Worked example: offer $15 at buyer price $20 (ratio 0.75), collar $18 to $22. At $16 the value is held at 0.75 × 18 = $13.50 and the ratio becomes 13.50 ÷ 16 = 0.84375.`],
 kc:[
  ['A fixed exchange ratio means the target\'s holders bear:','Buyer price risk',['No risk','Tax','Debt'],'Value floats.'],
  ['A fixed value deal means the buyer bears:','The risk of issuing more shares if its price falls',['No risk','Tax risk','Interest rate risk only'],'The ratio adjusts.'],
  ['A collar:','Fixes the ratio inside a price band and the value outside it',['Fixes nothing','Removes the premium','Ends the deal'],'Hybrid structure.'],
  ['Below the collar the exchange ratio:','Rises to hold value at the floor',['Falls','Is zero','Is unchanged'],'More shares issued.'],
  ['Above the collar the exchange ratio:','Falls to cap the value paid',['Rises','Is unchanged','Doubles'],'Fewer shares issued.'],
  ['Collars exist because:','Prices move between signing and closing',['Tax is high','Debt is cheap','Shares are fixed'],'To share the price risk.']],
 case:{title:'A collar on the Brandt acquisition (fictional)',scenario:'The buyer\'s price is $40; the offer is $26 per Brandt share (50 million shares), a fixed ratio of 0.65. A collar fixes the ratio between buyer prices of $36 and $44; outside the band the per-share value is held at the boundary value. Round to 4 decimals for ratios, 2 elsewhere.',
  items:[['Value per Brandt share at a buyer price of $40 ($)',R(val(40)),'0.65 × $40.'],['Value per share at the collar floor of $36 ($)',R(valLo),'0.65 × $36.'],['Value per share at a buyer price of $33 with the collar ($)',R(val(33)),'Held at the floor value.'],['Exchange ratio at $33 with the collar',R(ratio(33),4),'$23.40 ÷ $33.'],['Shares issued at $33 with the collar (millions)',R(sh33),'0.7091 × 50.'],['Value per share at $33 without the collar ($)',R(noCollar33),'0.65 × $33.'],['Value per share at a buyer price of $48 with the collar ($)',R(v48),'Held at the ceiling value 0.65 × $44.'],['Exchange ratio at $48 with the collar',R(r48,4),'$28.60 ÷ $48.']],
  w:['In 100 words or fewer: explain to the Brandt board how the collar protects them and what it costs the buyer.',[['protection',2,'Explains value is held if the buyer price falls.'],['cost',2,'Notes the buyer issues more shares in a fall.'],['upside',2,'Mentions the cap on upside above the band.']]]},
 x:{brief:'Build a collar calculator in Excel. Put the offer, buyer price, floor, ceiling, target shares and a scenario buyer price in blue inputs. Calculate the fixed ratio, the value per share and exchange ratio with the collar using IF formulas, shares issued, and the value without the collar. Then change the scenario price to $30 and note the shares issued; restore $33.',
   acc:`At $33 the ratio is ${R(ratio(33),4)} and the buyer issues ${R(sh33)} million shares.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Exchange ratio at the scenario price',expected:ratio(33),tolerance:{abs:0.0002}},{cell:'B13',label:'Shares issued',expected:sh33,tolerance:{abs:0.02}}]},scenario:{scenarioPrice:30,expectedShares:ratio(30)*tSh}},
 exam:{title:'Collar arithmetic',items:[
  ['Ratio 0.75, band $18 to $22. Value at $18 ($)?',13.5,'0.75 × $18.'],
  ['Buyer price $16. Ratio with collar?',.84375,'$13.50 ÷ $16.'],
  ['Value without collar at $16 ($)?',12,'0.75 × $16.'],
  ['Value protected by the collar ($)?',1.5,'$13.50 − $12.']],
  w:['In 75 words or fewer: why does a fixed value structure shift risk to the buyer?',[['shares',2,'Explains the buyer issues more shares if its price falls.'],['dilution',2,'Notes ownership dilution is uncertain.']]]}});
}

// ---------- Day 163 ----------
{ const price=1300, basis=700; const step=price-basis; const years=15, r=.09, tax=.25; const annDed=step/years; const annShield=annDed*tax; const pvShield=f.pvAnnuity(annShield,r,years); const sellerTax=100; const net=pvShield-sellerTax; const gross=sellerTax/(1-tax); const short=gross-pvShield;
add(163,'Asset purchase or stock purchase: the tax step-up',{kind:'F',skills:['ma.stepup'],
 obj:['Explain why buyers prefer asset purchases and sellers prefer share sales.','Value the tax benefit of a basis step-up.','Test whether the buyer can compensate the seller for the extra tax.'],
 teach:[
  'In a stock purchase the buyer takes the target\'s shares and inherits its existing tax basis in the assets. In an asset purchase, or a share purchase treated as an asset purchase for tax, the buyer\'s tax basis is stepped up to the price paid.',
  `The step-up matters because the extra basis can be depreciated or amortized, producing deductions. Suppose the price is $1,300 million and the target\'s tax basis in the assets is $700 million. The step-up is $${R(step,0)} million. If it is deductible over 15 years, that is $${R(annDed,0)} million a year; at 25% tax each year saves $${R(annShield,0)} million.`,
  `The present value of that tax shield at 9% for 15 years is $${R(annShield,0)} million × ${R(f.pvAnnuity(1,r,years),3)} = $${R(pvShield)} million. That is what the step-up is worth to the buyer.`,
  'The seller usually prefers a share sale: one layer of tax on the gain. An asset sale can trigger tax at the company level and again when proceeds are distributed. Suppose the seller\'s extra tax is $100 million.',
  `To leave the seller whole, the buyer would need to pay more, but the extra price is itself taxable. The gross-up is 100 ÷ (1 − 25%) = $${R(gross)} million. The benefit to the buyer is only $${R(pvShield)} million, so the buyer cannot afford to compensate the seller: a $${R(short)} million shortfall. The deal should proceed as a share purchase unless the numbers change.`,
  `Worked example: step-up $300 over 10 years at 20% tax saves $6 a year; at 10% the PV is $36.87. If the seller\'s extra tax is $30, the net benefit is $6.87 before any gross-up.`],
 kc:[
  ['A step-up raises the buyer\'s:','Tax basis in the assets',['Share price','Debt','Revenue'],'More depreciable basis.'],
  ['The step-up value to the buyer equals:','PV of the extra tax deductions',['The step-up itself','Zero','The premium'],'Only the tax shield counts.'],
  ['Sellers generally prefer:','Share sales',['Asset sales','Earn-outs only','Tax'],'One layer of tax.'],
  ['Compensating the seller requires a gross-up because:','The extra price is taxed',['Tax is zero','It is cheaper','Debt falls'],'Pay X to leave $X after tax.'],
  ['If PV of the shield is below the grossed-up cost:','The structure destroys joint value',['Everyone wins','The seller wins','Tax disappears'],'Choose the share sale.'],
  ['A step-up only helps if:','The extra basis can be deducted',['Price is low','The seller is happy','Debt is high'],'Deductions create the benefit.']],
 case:{title:'Asset or share purchase for Brandt (fictional)',scenario:'The price is $1,300 million; the target\'s tax basis in its assets is $700 million. A step-up would be deductible over 15 years at 25% tax; the discount rate is 9%. The seller would pay an extra $100 million of tax in an asset sale. Round to 2 decimals ($ million).',
  items:[['Basis step-up ($m)',step,'$1,300 − $700.'],['Extra annual deduction ($m)',annDed,'$600 ÷ 15.'],['Annual tax saving ($m)',annShield,'$40 × 25%.'],['PV of the tax savings at 9% ($m)',R(pvShield),'$10 × 8.0607.'],['Seller\'s extra tax ($m)',sellerTax,'Given.'],['Net joint benefit of an asset deal ($m)',R(net),'$80.61 − $100.'],['Price increase needed to leave the seller whole ($m)',R(gross),'$100 ÷ 0.75.'],['Shortfall between the gross-up and the buyer\'s benefit ($m)',R(short),'$133.33 − $80.61.']],
  w:['In 100 words or fewer: advise the buyer on whether to insist on an asset purchase.',[['analysis',2,'Compares the shield with the seller\'s extra tax.'],['gross-up',2,'Mentions the gross-up shortfall.'],['advice',2,'Recommends a share purchase or a changed price.']]]},
 x:{brief:'Build a step-up model in Excel. Put the price, tax basis, amortization years, tax rate, discount rate and the seller\'s extra tax in blue inputs. Calculate the step-up, annual deduction, annual saving, PV of savings with PV, net benefit, the gross-up and the shortfall. Then change the amortization period to 10 years and note the PV; restore 15.',
   acc:`The step-up is worth ${R(pvShield)} ($m) against a $${R(gross)} million gross-up.`,key:{sheet:'Model',cells:[{cell:'B11',label:'PV of tax savings',expected:pvShield,tolerance:{abs:0.05}},{cell:'B14',label:'Shortfall',expected:short,tolerance:{abs:0.05}}]},scenario:{years:10,expectedPv:f.pvAnnuity(step/10*tax,r,10)}},
 exam:{title:'Step-up arithmetic',items:[
  ['Step-up $300 over 10 years at 20%. Annual saving ($)?',6,'$30 × 20%.'],
  ['PV at 10% ($)?',R(f.pvAnnuity(6,.10,10)),'$6 × 6.1446.'],
  ['Seller extra tax $30. Net benefit ($)?',R(f.pvAnnuity(6,.10,10)-30),'$36.87 − $30.'],
  ['Gross-up of $30 at 20% tax ($)?',37.5,'$30 ÷ 0.80.']],
  w:['In 75 words or fewer: why do buyers and sellers disagree about asset and share purchases?',[['buyer',2,'Explains the step-up benefits the buyer.'],['seller',2,'Explains the seller\'s extra tax.']]]}});
}

// ---------- Day 164 (communication) ----------
{ const ni=200, tNi=50, intAt=29.25, sh=116.25, eps0=2; const syn=[10,30,40]; const eps=syn.map(s=>(ni+tNi+s*.75-intAt)/sh); const acc=eps.map(e=>e/eps0-1); const cum=eps.reduce((a,b)=>a+b,0)-3*eps0; const be=(eps0*sh-(ni+tNi-intAt))/.75;
add(164,'Explaining accretion and dilution to a board',{kind:'M',skills:['com.accretion_board'],
 obj:['Present a multi-year EPS effect, not just year one.','Explain dilution honestly and say when it reverses.','State what the board is being asked to decide.'],
 teach:[
  'Board members want to know three things about the earnings effect of a deal: does it help or hurt, by how much, and for how long. A good explanation answers them in that order, with a table of years and one sentence per row.',
  `Take the mixed-consideration bid with synergies phasing in at $10 million, $30 million and $40 million pre-tax. Pro forma net income is 200 + 50 + after-tax synergies − 29.25 of after-tax interest, over 116.25 million shares. EPS is $${R(eps[0],3)}, $${R(eps[1],3)} and $${R(eps[2],3)}, against $2.00 stand-alone.`,
  `That is ${R(acc[0]*100)}%, +${R(acc[1]*100)}% and +${R(acc[2]*100)}%: dilutive in year 1, accretive from year 2. The cumulative three-year gain is $${R(cum,3)} a share. The year 1 break-even is $${R(be)} million of pre-tax synergies.`,
  'Lead with the answer: "The deal is modestly dilutive in year 1 and accretive from year 2." Then the reason: synergies arrive gradually while interest and new shares start at once. Then the dependence: if synergies come late, the crossover moves out; give the break-even number.',
  'Be honest about what EPS does not say. Add one line on value: accretion depends on financing, and the board should also look at the return on the capital invested compared with the cost of capital. Do not bury dilution in a footnote; boards remember if they were not told.',
  `Worked example: stand-alone EPS $1.00; pro forma $0.97, $1.04, $1.10. "The deal costs 3% of EPS in year 1, adds 4% in year 2 and 10% in year 3; break-even synergies in year 1 are $X."`],
 kc:[
  ['A board explanation should lead with:','The answer: help or hurt and when',['The method','The model','An apology'],'Answer first.'],
  ['Multi-year EPS paths matter because:','Synergies phase in',['Tax rises','Debt falls','Shares halve'],'Year 1 can mislead.'],
  ['The break-even synergy figure tells the board:','How much must arrive to avoid dilution',['The price','The tax','The EPS'],'A concrete threshold.'],
  ['Dilution should be:','Stated plainly',['Hidden','Ignored','Footnoted'],'Honesty builds trust.'],
  ['EPS effect should be paired with:','A comment on value and return on capital',['Nothing','Revenue only','Tax only'],'Accretion is not value.'],
  ['The board should be told:','What it is being asked to decide',['Nothing','Only the model','Only EPS'],'Close with the decision.']],
 case:{title:'Presenting the earnings effect of the Brandt deal (fictional)',scenario:'Stand-alone EPS is $2.00. Pro forma net income before synergies is $250 million less $29.25 million of after-tax interest; shares are 116.25 million. Pre-tax synergies are $10m, $30m and $40m in years 1 to 3; tax is 25%. Round to 3 decimals for EPS, 2 elsewhere.',
  items:[['Year 1 pro forma EPS ($)',R(eps[0],3),'($250 + $7.5 − $29.25) ÷ 116.25.'],['Year 2 pro forma EPS ($)',R(eps[1],3),'($250 + $22.5 − $29.25) ÷ 116.25.'],['Year 3 pro forma EPS ($)',R(eps[2],3),'($250 + $30 − $29.25) ÷ 116.25.'],['Year 1 accretion (%)',P(acc[0]),'$1.9634 ÷ $2.00 − 1.'],['Year 2 accretion (%)',P(acc[1]),'$2.092 ÷ $2.00 − 1.'],['Year 3 accretion (%)',P(acc[2]),'$2.157 ÷ $2.00 − 1.'],['Cumulative three-year EPS gain ($ per share)',R(cum,3),'Sum of EPS minus $6.00.'],['Year 1 break-even pre-tax synergies ($m)',R(be),'($232.5 − $220.75) ÷ 0.75.']],
  w:['Write the three-sentence explanation of the earnings effect for the board paper: the answer, the reason, and the dependence with a break-even number.',[['answer',2,'States dilution then accretion with the figures.'],['reason',2,'Explains timing of synergies versus financing costs.'],['dependence',2,'Gives the break-even synergies.']]]},
 x:{brief:'Build a multi-year accretion table in Excel. Put stand-alone EPS and net income, target net income, after-tax interest, shares and the pre-tax synergies for three years in blue inputs. Calculate pro forma EPS and accretion each year, the cumulative gain and the year 1 break-even synergies. Then delay the synergies by setting year 1 to $0 and note year 1 accretion; restore $10 million.',
   acc:`Accretion is ${P(acc[0])}%, ${P(acc[1])}% and ${P(acc[2])}% in years 1 to 3.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Year 1 pro forma EPS',expected:eps[0],tolerance:{abs:0.001}},{cell:'B18',label:'Break-even synergies',expected:be,tolerance:{abs:0.05}}]},scenario:{year1Synergies:0,expectedAccretion:((ni+tNi-intAt)/sh)/eps0-1}},
 exam:{title:'Multi-year EPS arithmetic',items:[
  ['Stand-alone $1.00; pro forma $0.97. Year 1 accretion (%)?',-3,'$0.97 ÷ $1.00 − 1.'],
  ['Pro forma $1.04. Year 2 (%)?',4,'$1.04 ÷ $1.00 − 1.'],
  ['Pro forma $1.10. Year 3 (%)?',10,'$1.10 ÷ $1.00 − 1.'],
  ['Cumulative gain over three years ($)?',.11,'−$0.03 + $0.04 + $0.10.']],
  w:['In 75 words or fewer: why show a board the EPS effect over several years rather than one?',[['phasing',2,'Explains synergies arrive over time.'],['honesty',2,'Notes year 1 alone can mislead.']]]}});
}

// ---------- Day 165 (consulting) ----------
{ const cash=26, basis=8, tax=.20, yrs=5, r=.08, ratio=.65; const pvf=1/Math.pow(1+r,yrs); const stk=p=>ratio*p-(ratio*p-basis)*tax*pvf; const atCash=cash-(cash-basis)*tax; const pvDef=(ratio*40-basis)*tax*pvf; const st40=stk(40), adv=st40-atCash; const pre36=ratio*36; const st36=stk(36); const be=(atCash-basis*tax*pvf)/(ratio*(1-tax*pvf)); const fall=1-be/40;
add(165,'Advising a seller: cash or stock',{kind:'C',skills:['con.cash_vs_stock'],
 obj:['Compare an all-cash bid with a stock bid after tax.','Find the buyer share price at which the two bids are equal.','Advise on risk, tax deferral and what to ask for.'],
 teach:[
  'A seller\'s board faces two bids of the same headline value: $26 a share in cash, or 0.65 shares of a buyer trading at $40 (also $26 at today\'s price). They are not equivalent. Stock carries price risk and tax deferral; cash is certain and taxed now.',
  `Take a shareholder with a tax basis of $8 and a 20% tax rate on gains. Cash of $26 is taxed on $18 of gain: tax $3.60, after-tax value $${R(atCash)}. A tax-deferred stock deal postpones that tax until the shares are sold. If the holder would sell in five years and discounts at 8%, deferral is worth something: the present value of the tax is $${R(pvDef)} instead of $3.60.`,
  `So the stock bid is worth $${R(st40)} after tax at a buyer price of $40, an advantage of $${R(adv)} a share over cash. But the buyer\'s price is not fixed. At $36, the shares are worth $${R(pre36)} before tax and $${R(st36)} after, below cash of $${R(atCash)}.`,
  `The break-even buyer price is where after-tax stock equals after-tax cash: about $${R(be)}. That is only ${R(fall*100,1)}% below $40, a small cushion. If the holder believes the buyer\'s price is as likely to fall as rise, the tax advantage is thin.`,
  'Advise on more than arithmetic: how well do the holders know the buyer, how liquid are the shares, are there restrictions on selling, and is the exchange ratio protected by a collar? A mix of cash and stock is common and splits the risk. Ask for a collar or a minimum value.',
  `Worked example: cash $10 with basis $4 and tax 20% leaves $8.80. A stock offer worth $10 that defers the $1.20 tax for 5 years at 8% has PV of tax $0.82 and leaves $9.18.`],
 kc:[
  ['Cash to a seller is:','Certain but taxed now',['Risky and untaxed','Free','Deferred'],'Immediate tax on the gain.'],
  ['Stock in a tax-deferred deal:','Defers tax but carries price risk',['Carries no risk','Is taxed twice','Is worthless'],'Deferral vs risk.'],
  ['The break-even buyer price makes:','After-tax stock equal to after-tax cash',['Premium zero','Tax zero','Shares zero'],'The indifference point.'],
  ['A small cushion between the break-even and the current price means:','The tax advantage is thin',['It is large','Cash is worthless','No risk'],'A small fall wipes it out.'],
  ['A collar or minimum value protects:','The seller\'s holders from a fall',['The buyer only','The lenders','Tax'],'Limits downside.'],
  ['Mixed consideration:','Splits cash certainty and stock upside',['Doubles risk','Removes tax','Ends the bid'],'Common compromise.']],
 case:{title:'Cash or stock for Brandt shareholders (fictional)',scenario:'Bid A is $26 cash per share. Bid B is 0.65 buyer shares (buyer price $40, so $26). Shareholders have a tax basis of $8 and pay 20% on gains; with stock, tax is deferred five years at an 8% discount rate. Round to 2 decimals ($ per share).',
  items:[['After-tax value of the cash bid ($)',R(atCash),'$26 − ($26 − $8) × 20%.'],['PV of the deferred tax on the stock bid at $40 ($)',R(pvDef),'$3.60 ÷ 1.08⁵.'],['After-tax value of the stock bid at $40 ($)',R(st40),'$26 − $2.45.'],['Advantage of stock over cash at $40 ($)',R(adv),'$23.55 − $22.40.'],['Pre-tax value of the stock bid if the buyer falls to $36 ($)',R(pre36),'0.65 × $36.'],['After-tax value of the stock bid at $36 ($)',R(st36),'Recompute tax on the lower gain.'],['Buyer price at which stock equals cash after tax ($)',R(be),'Solve 0.65P − (0.65P − 8) × 0.20 × 0.6806 = $22.40.'],['Fall in the buyer\'s price that removes the advantage (%)',P(fall),'1 − $37.95 ÷ $40.']],
  w:['In 100 words or fewer: advise the Brandt board whether to prefer the cash or the stock bid and what protections to ask for.',[['comparison',2,'Compares after-tax values.'],['risk',2,'Notes the thin cushion and price risk.'],['protections',2,'Suggests a collar, partial cash or minimum value.']]]},
 x:{brief:'Build a cash-versus-stock comparison in Excel. Put the cash price, exchange ratio, buyer price, tax basis, tax rate, deferral years and discount rate in blue inputs. Calculate after-tax cash, after-tax stock, the advantage, the break-even buyer price and the percentage cushion. Then change the buyer price to $36 and note the advantage; restore $40.',
   acc:`Stock is worth $${R(st40)} after tax against $${R(atCash)} for cash; break-even buyer price is $${R(be)}.`,key:{sheet:'Model',cells:[{cell:'B12',label:'After-tax stock value',expected:st40,tolerance:{abs:0.02}},{cell:'B14',label:'Break-even buyer price',expected:be,tolerance:{abs:0.05}}]},scenario:{buyerPrice:36,expectedAdvantage:st36-atCash}},
 exam:{title:'Cash versus stock arithmetic',items:[
  ['Cash $10, basis $4, tax 20%. After-tax ($)?',8.8,'$10 − $1.20.'],
  ['PV of $1.20 tax at 8% for 5 years ($)?',R(1.2*pvf),'$1.20 ÷ 1.4693.'],
  ['After-tax value of a $10 stock deal ($)?',R(10-1.2*pvf),'$10 − $0.82.'],
  ['Advantage of stock over cash ($)?',R(10-1.2*pvf-8.8),'$9.18 − $8.80.']],
  w:['In 75 words or fewer: why can a stock bid be worth less than its headline value?',[['price risk',2,'Explains the buyer\'s price can fall.'],['tax and liquidity',2,'Mentions tax or liquidity effects.']]]}});
}

// ---------- Day 166 ----------
{ const D0=2400, e0=550, rate=.06, pay=[180,200,220], eb=[580,610,640]; let d=D0; const rows=[]; for(let i=0;i<3;i++){ const int=d*rate; d-=pay[i]; rows.push({int,debt:d,lev:d/eb[i],cov:eb[i]/int}); }
add(166,'Financing the deal and paying down debt',{kind:'F',skills:['ma.paydown'],
 obj:['Project interest and debt balances after a debt-financed acquisition.','Track leverage and coverage as debt is repaid.','Explain how deleveraging depends on cash flow and EBITDA growth.'],
 teach:[
  'A debt-financed acquisition raises leverage immediately. The credit story is how quickly the combined company can bring it back down. Lenders and rating agencies judge a deal on that path, not on day-one leverage alone.',
  `Take pro forma debt of $2,400 million and combined LTM EBITDA of $550 million: leverage of ${R(D0/e0)}×. Interest is 6% of the opening balance. Year 1 interest is $${R(rows[0].int,0)} million. If free cash flow after interest repays $180 million, debt falls to $${R(rows[0].debt,0)} million; with EBITDA of $580 million, leverage is ${R(rows[0].lev)}×.`,
  `Continue the schedule. Year 2 interest is $${R(rows[1].int)} million (on $2,220 million); repaying $200 million leaves $${R(rows[1].debt,0)} million and leverage of ${R(rows[1].lev)}× on EBITDA of $610 million. Year 3 interest is $${R(rows[2].int)} million; repaying $220 million leaves $${R(rows[2].debt,0)} million and leverage of ${R(rows[2].lev)}× on $640 million.`,
  `Interest coverage (EBITDA ÷ interest) improves from ${R(rows[0].cov)}× in year 1 to ${R(rows[2].cov)}× in year 3. Two forces drive both ratios: repayment lowers debt and growth in EBITDA raises the denominator. A deal that depends on rapid EBITDA growth to delever is riskier than one that relies on repayment alone.`,
  'Use interest on the opening balance to avoid circularity in a simple model, or the average balance with an iterative calculation in a full one. State which you used. Test downside cases: if EBITDA grows more slowly or free cash flow is lower, how long does it take to reach the target leverage?',
  `Worked example: debt $1,000, EBITDA $200 (5.0×), rate 8%. Interest $80; if $60 is repaid, debt $940; EBITDA $210 gives 4.48×.`],
 kc:[
  ['Lenders judge a deal on:','The path of leverage over time',['Day-one leverage only','Revenue','EPS'],'How fast it delevers.'],
  ['Interest on the opening balance:','Avoids circularity',['Is always wrong','Ignores tax','Doubles interest'],'A simple convention.'],
  ['Leverage falls through:','Repayment and EBITDA growth',['Higher tax','More debt','Lower EBITDA'],'Numerator and denominator.'],
  ['Interest coverage equals:','EBITDA ÷ interest',['Debt ÷ EBITDA','Interest ÷ debt','EBITDA × interest'],'Cover ratio.'],
  ['A deal reliant on EBITDA growth to delever is:','Riskier',['Safer','Free of risk','Cheaper'],'Growth may not arrive.'],
  ['Downside cases test:','How long deleveraging would take',['Share price','Premium','Tax'],'Credit under stress.']],
 case:{title:'Deleveraging after the Pellham–Brandt deal (fictional)',scenario:'Pro forma debt is $2,400 million on LTM EBITDA of $550 million. Interest is 6% of the opening balance. Debt repayments are $180m, $200m and $220m in years 1 to 3; EBITDA is $580m, $610m and $640m. Round to 2 decimals ($ million).',
  items:[['Leverage at close (x)',R(D0/e0),'$2,400 ÷ $550.'],['Year 1 interest ($m)',R(rows[0].int),'$2,400 × 6%.'],['Debt at end of year 1 ($m)',rows[0].debt,'$2,400 − $180.'],['Leverage at end of year 1 (x)',R(rows[0].lev),'$2,220 ÷ $580.'],['Year 1 interest cover (x)',R(rows[0].cov),'$580 ÷ $144.'],['Debt at end of year 3 ($m)',rows[2].debt,'$2,400 − $600.'],['Leverage at end of year 3 (x)',R(rows[2].lev),'$1,800 ÷ $640.'],['Year 3 interest saving versus year 1 ($m)',R(rows[0].int-rows[2].int),'$144 − $121.20.']],
  w:['In 100 words or fewer: explain to a lender how quickly the combined company delevers and what it depends on.',[['path',2,'States leverage falls from about 4.4x to 2.8x.'],['drivers',2,'Names repayment and EBITDA growth.'],['risk',2,'Mentions a downside sensitivity.']]]},
 x:{brief:'Build a deleveraging schedule in Excel. Put opening debt, LTM EBITDA, interest rate, three years of repayment and EBITDA in blue inputs. Calculate interest on the opening balance, closing debt, leverage and interest cover each year. Then reduce each year\'s EBITDA by 5% and note year 3 leverage; restore.',
   acc:`Leverage falls from ${R(D0/e0)}x at close to ${R(rows[2].lev)}x in year 3.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Year 1 leverage',expected:rows[0].lev,tolerance:{abs:0.01}},{cell:'D12',label:'Year 3 leverage',expected:rows[2].lev,tolerance:{abs:0.01}}]},scenario:{ebitdaCut:.05,expectedYear3Leverage:rows[2].debt/(eb[2]*.95)}},
 exam:{title:'Deleveraging arithmetic',items:[
  ['Debt $1,000, EBITDA $200. Leverage (x)?',5,'$1,000 ÷ $200.'],
  ['Rate 8%. Interest ($)?',80,'$1,000 × 8%.'],
  ['Repay $60. Debt ($)?',940,'$1,000 − $60.'],
  ['EBITDA $210. Leverage (x)?',R(940/210),'$940 ÷ $210.']],
  w:['In 75 words or fewer: what two things bring leverage down after an acquisition?',[['repayment',2,'Names debt repayment.'],['growth',2,'Names EBITDA growth.']]]}});
}

// ---------- Day 167 ----------
{ const D=2400, e=550, rate=.06, maxLev=4.5, minCov=3.5; const lev=D/e; const maxDebt=maxLev*e; const room=maxDebt-D; const int=D*rate; const cov=e/int; const levCush=1-D/(maxLev*e); const covCush=1-minCov*int/e; const breachE=D/maxLev; const bind=levCush<covCush?1:2;
add(167,'Pro forma credit statistics and covenant headroom',{kind:'F',skills:['ma.covenants'],
 obj:['Calculate leverage and coverage after a deal.','Measure headroom against covenants as an EBITDA cushion.','Identify the binding covenant.'],
 teach:[
  'Lenders attach maintenance covenants to acquisition debt: maximum leverage (debt ÷ EBITDA) and minimum interest coverage (EBITDA ÷ interest). A breach lets lenders demand repayment or renegotiate on their terms, so the buyer must know how much room it has.',
  `Pro forma debt is $2,400 million on EBITDA of $550 million, leverage of ${R(lev)}× against a maximum of ${maxLev}×. Maximum debt is ${maxLev} × 550 = $${R(maxDebt,0)} million, so extra borrowing capacity is only $${R(room,0)} million.`,
  `The EBITDA cushion is the more useful measure of safety: how far EBITDA can fall before breach. For leverage, EBITDA can fall to 2,400 ÷ 4.5 = $${R(breachE)} million, a ${R(levCush*100)}% decline. A drop of 3% in earnings is within normal cycle variation.`,
  `For coverage: interest is 6% × 2,400 = $${R(int,0)} million, giving coverage of ${R(cov)}× against a minimum of ${minCov}×. EBITDA can fall by ${R(covCush*100)}% before breach.`,
  `The binding covenant is the one with the smaller cushion: here ${bind===1?'leverage':'coverage'}, at ${R(Math.min(levCush,covCush)*100)}%. Report that number. A buyer with a 3% cushion on a cyclical business is taking real risk and should negotiate looser covenants, reduce the debt or add equity.`,
  `Worked example: debt $800, EBITDA $200, maximum leverage 5×. Leverage 4.0×; EBITDA can fall to $160, a 20% cushion; extra debt capacity is $200.`],
 kc:[
  ['A leverage covenant caps:','Debt ÷ EBITDA',['EBITDA ÷ interest','Cash','Price'],'Maximum leverage.'],
  ['A coverage covenant sets a minimum for:','EBITDA ÷ interest',['Debt ÷ EBITDA','Tax','Capex'],'Minimum cover.'],
  ['The EBITDA cushion shows:','How far EBITDA can fall before breach',['Cash balance','Tax','Revenue'],'A practical safety margin.'],
  ['The binding covenant is the one with:','The smaller cushion',['The larger cushion','No cushion needed','More words'],'It will breach first.'],
  ['A thin cushion on a cyclical business suggests:','Renegotiating covenants or adding equity',['Doing nothing','More debt','Dividends'],'Reduce risk.'],
  ['Maximum debt equals:','Maximum leverage × EBITDA',['Leverage ÷ EBITDA','Debt × rate','EBITDA − debt'],'Capacity.']],
 case:{title:'Covenant headroom on the Brandt financing (fictional)',scenario:'Pro forma debt is $2,400 million, EBITDA $550 million and the blended interest rate 6%. Covenants: leverage at most 4.5×, interest cover at least 3.5×. Round to 2 decimals ($ million).',
  items:[['Leverage (x)',R(lev),'$2,400 ÷ $550.'],['Maximum debt under the leverage covenant ($m)',maxDebt,'4.5 × $550.'],['Additional debt capacity ($m)',room,'$2,475 − $2,400.'],['EBITDA cushion on leverage (%)',P(levCush),'1 − $2,400 ÷ ($550 × 4.5).'],['Interest ($m)',int,'$2,400 × 6%.'],['Interest cover (x)',R(cov),'$550 ÷ $144.'],['EBITDA cushion on coverage (%)',P(covCush),'1 − 3.5 × $144 ÷ $550.'],['EBITDA at which leverage covenant is breached ($m)',R(breachE),'$2,400 ÷ 4.5.']],
  w:['In 100 words or fewer: advise the buyer whether covenant headroom is adequate and what to do.',[['assessment',2,'Identifies the binding covenant and its cushion.'],['risk',2,'Links the cushion to cyclicality.'],['actions',2,'Suggests renegotiation, less debt or more equity.']]]},
 x:{brief:'Build a covenant tracker in Excel. Put debt, EBITDA, interest rate and the two covenant thresholds in blue inputs. Calculate leverage, maximum debt, capacity, interest, cover, both cushions, the EBITDA breach level and a cell that names the binding covenant. Then cut EBITDA to $520 million and note which covenant is breached; restore $550 million.',
   acc:`Leverage is ${R(lev)}x with a ${P(levCush)}% EBITDA cushion; leverage is the binding covenant.`,key:{sheet:'Model',cells:[{cell:'B11',label:'Leverage cushion (decimal)',expected:levCush,tolerance:{abs:0.0005}},{cell:'B14',label:'Coverage cushion (decimal)',expected:covCush,tolerance:{abs:0.0005}}]},scenario:{ebitda:520,expectedLeverage:D/520}},
 exam:{title:'Covenant arithmetic',items:[
  ['Debt $800, EBITDA $200. Leverage (x)?',4,'$800 ÷ $200.'],
  ['Maximum 5×. Maximum debt ($)?',1000,'5 × $200.'],
  ['Extra capacity ($)?',200,'$1,000 − $800.'],
  ['EBITDA cushion (%)?',20,'1 − $800 ÷ ($200 × 5).']],
  w:['In 75 words or fewer: why is the EBITDA cushion more useful than the leverage ratio alone?',[['margin',2,'Explains it shows how much earnings can fall.'],['risk',2,'Links to breach risk.']]]}});
}

// ---------- Day 168 ----------
{ const ebitda=80, mult=9, basis=400, tax=.25; const gross=ebitda*mult; const gain=gross-basis; const taxD=gain*tax; const net=gross-taxD; const debt0=2400, e0=550; const debt1=debt0-net; const e1=e0-ebitda; const lev0=debt0/e0, lev1=debt1/e1; const afterTaxMult=net/ebitda;
add(168,'Divestitures and spin-offs',{kind:'F',skills:['ma.divestiture'],
 obj:['Calculate the gain, tax and net proceeds from selling a business unit.','Show the effect of the sale on leverage when proceeds repay debt.','Distinguish a sale from a spin-off.'],
 teach:[
  'Companies sell businesses to raise cash, simplify the portfolio, or answer a regulator that requires a divestiture. A divestiture is an acquisition seen from the other side, and the same valuation tools apply.',
  `Suppose a division with EBITDA of $80 million is sold at 9× for $${R(gross,0)} million. Its tax basis is $400 million, so the taxable gain is $${R(gain,0)} million and tax at 25% is $${R(taxD,0)} million. Net proceeds are $${R(net,0)} million, which is ${R(afterTaxMult,1)}× EBITDA after tax. Always show the after-tax figure.`,
  `If the proceeds repay debt, the effect on credit is two-sided. Debt falls from $2,400 million to $${R(debt1,0)} million, but EBITDA falls from $550 million to $${R(e1,0)} million. Leverage moves from ${R(lev0)}× to ${R(lev1)}×: the sale helps because the multiple received (9×) is above the leverage multiple (${R(lev0,1)}×).`,
  'The rule: selling a business at a multiple above current leverage reduces leverage; selling below it increases leverage. Also consider the lost earnings and cash flow, any stranded costs (head office costs that stay behind), and the loss of diversification.',
  'A spin-off distributes shares in the unit to the parent\'s shareholders instead of selling it for cash. It raises no money, but it can be tax-free and lets each business be valued and managed separately. Spin-offs suit units that would be worth more as independent companies than as part of the group.',
  `Worked example: unit EBITDA $50 sold at 8× = $400; basis $300; tax 20% on the $100 gain = $20; net $380 (7.6×). Debt $1,000 less $380 = $620; EBITDA $200 less $50 = $150; leverage falls from 5.0× to 4.13×.`],
 kc:[
  ['Net proceeds from a sale equal:','Price minus tax on the gain',['Price plus tax','Price only','EBITDA'],'Show after tax.'],
  ['Selling at a multiple above current leverage:','Reduces leverage',['Raises leverage','Has no effect','Raises tax'],'More debt repaid per dollar of EBITDA lost.'],
  ['Stranded costs are:','Costs left behind after a sale',['Taxes','Dividends','Debt'],'They stay with the seller.'],
  ['A spin-off:','Distributes shares to shareholders and raises no cash',['Raises cash','Is a loan','Is a merger'],'No proceeds.'],
  ['A spin-off suits units that:','Are worth more as independent companies',['Lose money','Are small','Have debt'],'Unlock value.'],
  ['The taxable gain equals:','Price minus tax basis',['Price','Basis','EBITDA'],'Gain over basis.']],
 case:{title:'Selling the Pellham packaging division (fictional)',scenario:'Pellham sells a division with EBITDA of $80 million at 9×. The tax basis is $400 million and tax 25%. Proceeds repay debt. Before the sale, debt is $2,400 million and EBITDA $550 million. Round to 2 decimals ($ million).',
  items:[['Sale price ($m)',gross,'9 × $80.'],['Taxable gain ($m)',gain,'$720 − $400.'],['Tax on the gain ($m)',taxD,'$320 × 25%.'],['Net proceeds ($m)',net,'$720 − $80.'],['Multiple received after tax (x)',R(afterTaxMult),'$640 ÷ $80.'],['Debt after repayment ($m)',debt1,'$2,400 − $640.'],['EBITDA after the sale ($m)',e1,'$550 − $80.'],['Leverage after the sale (x)',R(lev1),'$1,760 ÷ $470.']],
  w:['In 100 words or fewer: explain to the Pellham board why selling the division reduces leverage and what to check.',[['mechanism',2,'Explains the sale multiple exceeds leverage.'],['numbers',2,'Uses leverage before and after.'],['checks',2,'Mentions stranded costs or lost diversification.']]]},
 x:{brief:'Build a divestiture model in Excel. Put the unit EBITDA, sale multiple, tax basis, tax rate, group debt and group EBITDA in blue inputs. Calculate the price, gain, tax, net proceeds, the after-tax multiple, debt and EBITDA after the sale and leverage before and after. Then change the sale multiple to 7× and note the leverage after the sale; restore 9×.',
   acc:`Net proceeds are ${net} ($m) and leverage falls from ${R(lev0)}x to ${R(lev1)}x.`,key:{sheet:'Model',cells:[{cell:'B11',label:'Net proceeds',expected:net},{cell:'B15',label:'Leverage after the sale',expected:lev1,tolerance:{abs:0.01}}]},scenario:{saleMultiple:7,expectedLeverage:(debt0-(7*ebitda-(7*ebitda-basis)*tax))/e1}},
 exam:{title:'Divestiture arithmetic',items:[
  ['Unit EBITDA $50 at 8×. Price ($)?',400,'8 × $50.'],
  ['Basis $300, tax 20%. Tax ($)?',20,'$100 × 20%.'],
  ['Net proceeds ($)?',380,'$400 − $20.'],
  ['Debt $1,000 less proceeds ($)?',620,'$1,000 − $380.']],
  w:['In 75 words or fewer: how does a spin-off differ from a sale?',[['cash',2,'Notes a spin-off raises no cash.'],['shareholders',2,'Notes shares go to existing holders.']]]}});
}

// ---------- Day 169 (consulting) ----------
{ const unaff=20, bid=26; const prem=bid/unaff-1; const dcf=24, sotp=28; const vsDcf=bid/dcf-1, vsSotp=bid/sotp-1; const ev=.6*24+.4*19; const vsEv=bid/ev-1; const downGap=bid-19; const walk=sotp*.95; const upl=sotp/bid-1;
add(169,'Advising a target board on an unsolicited bid',{kind:'C',skills:['con.defense'],
 obj:['Test an unsolicited bid against intrinsic value, break-up value and the risk of staying independent.','Set a price below which the board should refuse.','Advise on tactics and process.'],
 teach:[
  'When an unsolicited bid arrives, the target\'s board has a duty to shareholders to get the best value reasonably available. It must not reject a good offer to protect management, nor accept a poor one because the premium looks large.',
  `Start with the premium: $26 against an unaffected $20 is ${R(prem*100)}%. That is above typical premiums but not enough on its own. Compare with value. The board\'s DCF says $24, so the bid is ${R(vsDcf*100)}% above intrinsic value. A sum-of-the-parts analysis says $28, so the bid is ${R(-vsSotp*100)}% below the break-up value.`,
  `Weigh the risks of staying independent. If the plan is delivered, shares are worth $24; if not, $19. At 60% and 40% the expected value is $${R(ev)}. The bid is ${R(vsEv*100)}% above that expected value and $${R(downGap,0)} above the downside. These are the figures that support recommending an offer.`,
  `Set a walk-away price. A common approach is to refuse any price below about 95% of the best alternative value: $${R(walk)} using the break-up value. Counter at $28, ${R(upl*100)}% above the bid; the buyer\'s synergies, not the stand-alone value, should fund the price.`,
  'Process matters. Hire independent advisers, obtain a fairness opinion, test whether other bidders exist, and keep the board\'s reasoning documented. A defensive device such as a shareholder rights plan gives time to run a process; used to block any bid it invites scrutiny.',
  `Worked example: bid $15 on unaffected $12; intrinsic value $14; break-up value $17. Premium 25%; bid 7.1% above intrinsic; 11.8% below break-up. Counter at $17 or above.`],
 kc:[
  ['A target board\'s duty is to:','Seek the best value reasonably available',['Protect management','Reject all bids','Accept the first'],'Fiduciary duty.'],
  ['A premium alone shows:','Little without a comparison to value',['Everything','Nothing at all','The break-up value'],'Compare with intrinsic and break-up value.'],
  ['Expected value of staying independent uses:','Scenario probabilities',['One number','Revenue','Tax'],'Reflects execution risk.'],
  ['A walk-away price is often set relative to:','The best alternative value',['The unaffected price only','Tax','EBITDA'],'Do not sell below it.'],
  ['A fairness opinion is:','An independent view that the price is fair',['A tax return','A bid','A loan'],'Supports the board.'],
  ['A rights plan is mainly used to:','Buy time to run a process',['Block all bids forever','Pay dividends','Cut costs'],'Gives time.']],
 case:{title:'Responding to a bid for Wolverton Group (fictional)',scenario:'Wolverton\'s unaffected price is $20; an unsolicited bid is $26. The board\'s DCF is $24 and a sum-of-the-parts gives $28. If the plan is delivered the shares are worth $24 (60%); if not, $19 (40%). Round to 2 decimals ($ per share unless stated).',
  items:[['Premium to the unaffected price (%)',P(prem),'$26 ÷ $20 − 1.'],['Bid versus DCF value (%)',P(vsDcf),'$26 ÷ $24 − 1.'],['Bid versus sum-of-the-parts (%)',P(vsSotp),'$26 ÷ $28 − 1.'],['Expected value of staying independent ($)',R(ev),'0.6 × $24 + 0.4 × $19.'],['Bid versus the expected value (%)',P(vsEv),'$26 ÷ $22 − 1.'],['Bid minus the downside value ($)',downGap,'$26 − $19.'],['Walk-away price at 95% of break-up value ($)',R(walk),'0.95 × $28.'],['Counter at break-up value versus the bid (%)',P(upl),'$28 ÷ $26 − 1.']],
  w:['In 100 words or fewer: advise the Wolverton board whether to accept, reject or negotiate.',[['analysis',2,'Compares the bid with DCF, break-up and expected value.'],['recommendation',2,'Recommends negotiating with a stated price.'],['process',2,'Mentions advisers, a fairness opinion or testing other bidders.']]]},
 x:{brief:'Build a bid evaluation in Excel. Put the unaffected price, bid, DCF value, sum-of-the-parts value, scenario values and probabilities and the walk-away percentage in blue inputs. Calculate the premium, the bid against each value, the expected stand-alone value, the downside gap, the walk-away price and the counter uplift. Then change the success probability to 80% and note the bid against expected value; restore 60%.',
   acc:`The bid is ${P(vsEv)}% above expected stand-alone value and ${P(-vsSotp)}% below break-up value.`,key:{sheet:'Model',cells:[{cell:'B11',label:'Expected stand-alone value',expected:ev,tolerance:{abs:0.01}},{cell:'B15',label:'Walk-away price',expected:walk,tolerance:{abs:0.01}}]},scenario:{probabilitySuccess:.80,expectedBidVsValue:bid/(.8*24+.2*19)-1}},
 exam:{title:'Bid evaluation arithmetic',items:[
  ['Bid $15, unaffected $12. Premium (%)?',25,'$15 ÷ $12 − 1.'],
  ['Intrinsic $14. Bid versus intrinsic (%)?',R((15/14-1)*100),'$15 ÷ $14 − 1.'],
  ['Break-up $17. Bid versus break-up (%)?',R((15/17-1)*100),'$15 ÷ $17 − 1.'],
  ['Counter at $17. Uplift on the bid (%)?',R((17/15-1)*100),'$17 ÷ $15 − 1.']],
  w:['In 75 words or fewer: why is a high premium not enough to recommend accepting?',[['value',2,'Explains the premium must be compared with value.'],['alternatives',2,'Mentions break-up value or other bidders.']]]}});
}

// ---------- Day 170 (consulting) ----------
{ const head=200, mult=8, nd=400; const adj=[-12,8,-10]; const adjE=head+adj.reduce((a,b)=>a+b,0); const evH=head*mult, evA=adjE*mult; const dEv=evH-evA; const debtLike=30+15; const eqH=evH-nd; const eqA=evA-nd-debtLike; const total=eqH-eqA; const pct=total/eqH;
add(170,'Quality of earnings: adjusting the price after diligence',{kind:'C',skills:['con.qoe'],
 obj:['Adjust headline EBITDA for one-off, owner-related and pro forma items.','Convert an EBITDA adjustment into a change in enterprise value at the deal multiple.','Treat debt-like items as deductions from the equity price.'],
 teach:[
  'A quality of earnings (QoE) review is an accountant\'s analysis of whether reported profit is a fair base for the price. Buyers price on adjusted EBITDA, so each adjustment is worth the deal multiple times its size.',
  `The seller reports EBITDA of $200 million and the agreed price is 8× ($1,600 million enterprise value). Diligence finds: a one-off gain of $12 million that should not recur (remove), $8 million of excess owner compensation that would not continue (add back), and a rent increase of $10 million under a new lease (deduct on a pro forma basis). Adjusted EBITDA is 200 − 12 + 8 − 10 = $${R(adjE,0)} million.`,
  `At 8×, enterprise value falls from $${R(evH,0)} million to $${R(evA,0)} million, a reduction of $${R(dEv,0)} million. A $14 million net adjustment to EBITDA is a $112 million price reduction: this leverage is why sellers resist every adjustment.`,
  `Next look for debt-like items: obligations that behave like borrowing but sit outside reported debt, such as deferred capital spending ($30 million) and accrued but unpaid bonuses ($15 million). They reduce the equity price dollar for dollar: $${R(debtLike,0)} million.`,
  `The total effect on the equity price is $${R(total,0)} million: from $1,200 million (1,600 − 400 net debt) to $${R(eqA,0)} million, ${R(pct*100)}% lower. Advise the client which adjustments are robust (documented, recurring or non-recurring) and which are arguable; negotiate the arguable ones.`,
  `Worked example: EBITDA $100 at 7× = $700. A $5 one-off gain is removed: adjusted $95; EV $665; the price falls by $35. A $10 debt-like item lowers equity by a further $10.`],
 kc:[
  ['A QoE review tests whether:','Reported profit is a fair base for pricing',['Cash is positive','Tax is paid','Debt is cheap'],'Quality of earnings.'],
  ['Each EBITDA adjustment is worth:','The multiple times its size',['Its size only','Zero','Its tax'],'Leverage of the multiple.'],
  ['A one-off gain should be:','Removed from adjusted EBITDA',['Added','Doubled','Ignored'],'It will not recur.'],
  ['Debt-like items:','Reduce the equity price dollar for dollar',['Raise EV','Are ignored','Raise EBITDA'],'They behave like borrowing.'],
  ['Pro forma adjustments reflect:','Known future changes such as a new lease',['Past gains','Dividends','Tax refunds'],'Run-rate earnings.'],
  ['Arguable adjustments should be:','Negotiated',['Hidden','Accepted blindly','Deleted'],'Evidence determines.']],
 case:{title:'Price adjustment after diligence on Torrance Foods (fictional)',scenario:'Torrance reported EBITDA of $200 million; the agreed price is 8× with net debt of $400 million. Diligence finds a $12m one-off gain, $8m of excess owner pay to add back and a $10m pro forma rent increase; debt-like items total $45m ($30m deferred capex and $15m unpaid bonuses). Round to 2 decimals ($ million).',
  items:[['Net EBITDA adjustment ($m)',adj.reduce((a,b)=>a+b,0),'−$12 + $8 − $10.'],['Adjusted EBITDA ($m)',adjE,'$200 − $14.'],['Headline enterprise value ($m)',evH,'8 × $200.'],['Adjusted enterprise value ($m)',evA,'8 × $186.'],['Reduction in enterprise value ($m)',dEv,'$1,600 − $1,488.'],['Debt-like items ($m)',debtLike,'$30 + $15.'],['Adjusted equity price ($m)',eqA,'$1,488 − $400 − $45.'],['Total price reduction as a percentage of the headline equity price (%)',P(pct),'$157 ÷ $1,200.']],
  w:['In 100 words or fewer: explain to the seller why a $14 million EBITDA adjustment cuts the price by much more.',[['multiple',2,'Explains the multiple scales the adjustment.'],['numbers',2,'Uses 8x and the $112m effect.'],['response',2,'Suggests which adjustments are worth contesting.']]]},
 x:{brief:'Build a price adjustment bridge in Excel. Put headline EBITDA, the multiple, net debt, the three EBITDA adjustments and the debt-like items in blue inputs. Calculate adjusted EBITDA, headline and adjusted EV, the EV reduction, the adjusted equity price and the total reduction as a percentage. Then remove the rent adjustment and note the adjusted equity price; restore −$10 million.',
   acc:`Adjusted equity price is ${R(eqA)} ($m), ${P(pct)}% below the headline.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Adjusted EV',expected:evA},{cell:'B15',label:'Adjusted equity price',expected:eqA}]},scenario:{rentAdjustment:0,expectedEquity:(head+adj[0]+adj[1])*mult-nd-debtLike}},
 exam:{title:'Price adjustment arithmetic',items:[
  ['EBITDA $100 at 7×. EV ($)?',700,'7 × $100.'],
  ['$5 one-off gain removed. Adjusted EBITDA ($)?',95,'$100 − $5.'],
  ['EV falls by ($)?',35,'7 × $5.'],
  ['Plus a $10 debt-like item. Total equity reduction ($)?',45,'$35 + $10.']],
  w:['In 75 words or fewer: why are debt-like items deducted from the equity price?',[['borrowing',2,'Explains they act like debt.'],['fairness',2,'Notes the buyer inherits the obligation.']]]}});
}

// ---------- Day 171 (communication) ----------
{ const wk={prep:6,market:4,first:2,dd:6,final:2,neg:4,close:12}; const toSign=wk.prep+wk.market+wk.first+wk.dd+wk.final+wk.neg; const total=toSign+wk.close; const n={contacted:20,nda:12,ioi:8,mgmt:4,final:3}; const fee=.012*1600;
add(171,'Presenting the deal process and timetable',{kind:'M',skills:['com.deal_process'],
 obj:['Explain a sale process as stages with durations and expected drop-off.','Give a board a realistic timetable to signing and to closing.','State the decisions the board must take at each gate.'],
 teach:[
  'A board approving a sale wants to know how long it will take, what could go wrong, and when it must decide. A clear process summary answers those questions with a short table and a few sentences.',
  `Typical durations: preparation 6 weeks, marketing 4 weeks, first-round indications 2 weeks, due diligence 6 weeks, final bids 2 weeks and negotiation 4 weeks. That is ${toSign} weeks to signing. Regulatory approval and closing conditions add about 12 weeks, so the deal closes about ${total} weeks after launch.`,
  `Show the funnel. Of 20 buyers contacted, 12 sign confidentiality agreements (${R(12/20*100,0)}%), 8 submit indications (${R(8/12*100,1)}%), 4 are invited to management presentations (${R(4/8*100,0)}%) and 3 make final bids (${R(3/4*100,0)}%). Only ${R(3/20*100,0)}% of the original list reaches a final bid, which is why the first list should be long.`,
  'Name the gates where the board decides: approve the buyer list and timetable, approve the shortlist after first round, approve the final bid and agreement, and approve any change in terms. Say who is accountable for each stage and what could delay it, such as regulators or financing.',
  `State the cost: if the adviser\'s fee is 1.2% of a $1,600 million enterprise value, it is $${R(fee)} million, usually mostly payable on success. Close by naming the single biggest risk to the timetable and what you will do about it.`,
  `Worked example: stages of 4, 3, 2, 5 and 3 weeks add to 17 weeks to signing; with 8 weeks to close, 25 weeks in all. 10 buyers → 6 → 3 → 2: 20% reach final bids.`],
 kc:[
  ['A process summary should show:','Stages, durations and decision gates',['Only prices','Only names','Only fees'],'What the board must decide and when.'],
  ['The buyer funnel narrows because:','Many drop out at each stage',['Prices fall','Banks leave','Tax rises'],'Not all stay interested.'],
  ['The timetable to closing includes:','Regulatory and closing conditions',['Only signing','Only marketing','Nothing else'],'Closing follows signing.'],
  ['A long initial buyer list is useful because:','Few reach final bids',['It costs nothing','Fees fall','Tax falls'],'Attrition is high.'],
  ['The board should be told:','The main timetable risk and the plan for it',['Nothing','Only good news','Only fees'],'Honesty on risk.'],
  ['An adviser\'s fee is usually:','Largely contingent on success',['Fixed in full','Zero','Paid by buyers'],'Aligns incentives.']],
 case:{title:'Timetable for the sale of Torrance Foods (fictional)',scenario:'Stages (weeks): preparation 6, marketing 4, first round 2, due diligence 6, final bids 2, negotiation 4, then 12 weeks from signing to closing. 20 buyers are contacted: 12 sign NDAs, 8 submit indications, 4 give management presentations and 3 make final bids. The adviser\'s fee is 1.2% of a $1,600 million enterprise value. Round to 2 decimals.',
  items:[['Weeks to signing',toSign,'6 + 4 + 2 + 6 + 2 + 4.'],['Weeks from launch to closing',total,'24 + 12.'],['NDA rate (%)',P(12/20),'12 ÷ 20.'],['Indication rate among NDA signers (%)',P(8/12),'8 ÷ 12.'],['Presentation rate among indications (%)',P(4/8),'4 ÷ 8.'],['Final bid rate among presentations (%)',P(3/4),'3 ÷ 4.'],['Share of contacted buyers reaching final bids (%)',P(3/20),'3 ÷ 20.'],['Adviser fee ($m)',R(fee),'1.2% × $1,600.']],
  w:['Write the three-sentence process summary for the board: the timetable, the buyer funnel, and the main risk with its mitigation.',[['timetable',2,'States the weeks to signing and closing.'],['funnel',2,'Uses the buyer funnel figures.'],['risk',2,'Names a main risk and a mitigation.']]]},
 x:{brief:'Build a process tracker in Excel. Put the stage durations, the funnel counts, the fee percentage and the enterprise value in blue inputs. Calculate weeks to signing and closing, each stage conversion rate, the overall rate and the fee. Then add 2 weeks to due diligence and note the weeks to closing; restore 6.',
   acc:`Signing is ${toSign} weeks after launch and closing ${total} weeks after.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Weeks to closing',expected:total},{cell:'B20',label:'Share reaching final bids (decimal)',expected:3/20,tolerance:{abs:0.0005}}]},scenario:{diligenceWeeks:8,expectedWeeksToClosing:total+2}},
 exam:{title:'Process arithmetic',items:[
  ['Stages 4, 3, 2, 5, 3 weeks. Weeks to signing?',17,'Add the stage durations: 4 + 3 + 2 + 5 + 3.'],
  ['Plus 8 weeks to close. Total weeks?',25,'17 + 8.'],
  ['10 buyers, 2 reach final bids. Share (%)?',20,'2 ÷ 10.'],
  ['Fee 1% of $500 ($)?',5,'1% × $500.']],
  w:['In 75 words or fewer: why show the board the buyer funnel?',[['expectation',2,'Sets expectations about drop-off.'],['list',2,'Supports a long initial list.']]]}});
}

// ---------- Day 172 (consulting) ----------
{ const m=[140,150,160,170,165,150,140,130,125,130,145,155]; const avg=m.reduce((a,b)=>a+b,0)/12; const peak=Math.max(...m), trough=Math.min(...m); const close=128; const short=avg-close; const sellerPeg=130; const shortS=sellerPeg-close; const atStake=avg-sellerPeg; const pct=atStake/1600; const surplus=160-avg;
add(172,'The working capital peg: a price adjustment worth fighting over',{kind:'C',skills:['con.nwc_peg'],
 obj:['Explain what a working capital peg is and why it exists.','Compute a peg from a 12-month average for a seasonal business.','Quantify the value at stake between buyer and seller proposals.'],
 teach:[
  'A buyer of a business expects to receive a normal level of working capital (receivables plus inventory less payables) along with it. If the seller strips cash out by collecting receivables early and delaying purchases, the business arrives short of working capital. The peg is the agreed normal level; the final price moves dollar for dollar with the difference at closing.',
  `For a seasonal business the peg should be a long-run average, not a single month. Monthly working capital in the last 12 months ranged from $${trough} million to $${peak} million, averaging $${R(avg)} million. The buyer proposes that average as the peg.`,
  `At closing, working capital is $${close} million. Against the buyer\'s peg, the shortfall is $${R(short)} million, which reduces the price. The seller instead proposes a peg of $${sellerPeg} million (a trough-like figure); against that peg, the shortfall is only $${shortS} million.`,
  `The difference between the proposals, $${R(atStake)} million, is real money: it is ${R(pct*100)}% of a $1,600 million enterprise value, and is paid for nothing if the buyer gives in. The adjustment also works the other way: if closing working capital were $160 million, the buyer would pay the seller an extra $${R(surplus)} million.`,
  'Advise on definitions as much as on the number: which accounts are included, whether cash and debt-like items are excluded from the peg, how to handle one-time items, whether to use an average or a trend, and who prepares the closing statement and how disputes are settled.',
  `Worked example: monthly NWC averages $80; closing NWC $72. Shortfall $8; the price falls by $8. A seller peg of $70 would give a surplus of $2 and the buyer would pay $2 more.`],
 kc:[
  ['A working capital peg is:','The agreed normal level of working capital',['The price','A tax','A loan'],'The reference for adjustment.'],
  ['For seasonal businesses the peg should be:','A long-run average',['The lowest month','A single month','The highest month'],'Smooth the cycle.'],
  ['A closing shortfall against the peg:','Reduces the price',['Raises the price','Is ignored','Raises tax'],'Dollar for dollar.'],
  ['Why does the seller want a low peg?','Less risk of a price reduction',['More tax','More debt','Less cash'],'The shortfall is smaller.'],
  ['The peg definition should state:','Which accounts are included',['Nothing','The buyer\'s name','The tax rate'],'Clarity avoids disputes.'],
  ['Disputes over the closing statement are usually:','Settled by an independent accountant',['Ignored','Settled by the buyer','Never settled'],'An agreed mechanism.']],
 case:{title:'The working capital peg in the Torrance sale (fictional)',scenario:'Monthly working capital for the last 12 months ($m): 140, 150, 160, 170, 165, 150, 140, 130, 125, 130, 145, 155. The buyer proposes the 12-month average as the peg; the seller proposes $130 million. Closing working capital is $128 million; enterprise value is $1,600 million. Round to 2 decimals ($ million).',
  items:[['Average working capital ($m)',R(avg),'$1,760 ÷ 12.'],['Peak month ($m)',peak,'Highest of the 12 months.'],['Trough month ($m)',trough,'Lowest of the 12 months.'],['Shortfall at closing against the buyer\'s peg ($m)',R(short),'$146.67 − $128.'],['Shortfall at closing against the seller\'s peg ($m)',shortS,'$130 − $128.'],['Value at stake between the two pegs ($m)',R(atStake),'$146.67 − $130.'],['Value at stake as a percentage of enterprise value (%)',P(pct),'$16.67 ÷ $1,600.'],['Price increase if closing working capital were $160 million ($m)',R(surplus),'$160 − $146.67.']],
  w:['In 100 words or fewer: advise the buyer on the peg to propose and how to defend it.',[['peg',2,'Proposes the 12-month average.'],['defense',2,'Explains seasonality and the cost of a trough peg.'],['definitions',2,'Mentions definitions or the dispute mechanism.']]]},
 x:{brief:'Build a peg analysis in Excel. Put the twelve monthly working capital balances, the seller\'s proposed peg, the closing balance and the enterprise value in blue inputs. Calculate the average, peak, trough, the shortfall against each peg, the value at stake and the percentage of EV. Then change the closing balance to $150 million and note the adjustment; restore $128 million.',
   acc:`The 12-month average peg is ${R(avg)} ($m); $${R(atStake)} million is at stake between the proposals.`,key:{sheet:'Model',cells:[{cell:'B16',label:'Average working capital (peg)',expected:avg,tolerance:{abs:0.01}},{cell:'B20',label:'Value at stake',expected:atStake,tolerance:{abs:0.01}}]},scenario:{closing:150,expectedAdjustmentVsBuyerPeg:avg-150}},
 exam:{title:'Peg arithmetic',items:[
  ['Average NWC $80, closing $72. Shortfall ($)?',8,'$80 − $72.'],
  ['Seller peg $70. Surplus ($)?',2,'$72 − $70.'],
  ['Difference between pegs ($)?',10,'$80 − $70.'],
  ['Difference as % of EV $500?',2,'$10 ÷ $500.']],
  w:['In 75 words or fewer: why does the peg matter as much as the headline price?',[['dollar for dollar',2,'Explains it adjusts the price dollar for dollar.'],['size',2,'Notes it can be worth millions.']]]}});
}

// ---------- Day 173 (communication) ----------
{ const ev=1700, ebitda=200, peer=9.0, syn=24, rev=1000, prem=300, synAt=18; const m=ev/ebitda; const dPeer=1-m/peer; const adjM=ev/(ebitda+syn); const dAdj=1-adjM/peer; const evs=ev/rev; const years=prem/synAt; const yld=synAt/prem;
add(173,'Writing the deal rationale',{kind:'M',skills:['com.deal_rationale'],
 obj:['State the strategic and financial rationale of a deal in a few sentences.','Support each claim with one number.','Be honest about what must go right.'],
 teach:[
  'A deal rationale is the short statement a board paper, press release or investor presentation uses to say why the deal makes sense. It should name the strategic logic, the financial case and the key risk in plain language, each backed by a number.',
  `Strategic: "The acquisition adds a regional network that overlaps ours in six states and gives us a second product line." Financial: "We are paying ${R(m,1)}× EBITDA, a ${R(dPeer*100,1)}% discount to the ${peer}× at which comparable companies trade. After $24 million of cost synergies the multiple falls to ${R(adjM,1)}×, ${R(dAdj*100,1)}% below peers."`,
  `Be careful with comparisons. The price is $1,700 million, ${R(evs,1)}× sales, and includes a premium of $300 million. After-tax synergies of $${synAt} million a year are ${R(yld*100)}% of that premium: the premium takes about ${R(years,1)} years of synergies to repay without discounting, so the case depends on the synergies being delivered and growing.`,
  'Say what must go right: delivery of the cost savings within two years, retention of key customers, and a manageable leverage path. Avoid adjectives such as "transformational" that make no claim a reader can test. One sentence per point is enough.',
  'Check the logic against the numbers before writing: if the multiple paid is above peers, do not call the price attractive; if synergies are required to justify the price, say so. A rationale that overstates is quickly caught by investors and reporters.',
  `Worked example: price $500, EBITDA $50 (10×), peer multiple 11×: a 9.1% discount. With $5 of synergies the multiple is 9.1×, 17.4% below peers. Premium $60; after-tax synergies $3.75 a year repay it in 16 years.`],
 kc:[
  ['A deal rationale should include:','Strategy, financial case and key risk',['Only a slogan','Only adjectives','Only history'],'Three elements.'],
  ['Each claim should be backed by:','A number',['An adjective','A rumor','A promise'],'Testable.'],
  ['A multiple below peers is a:','Discount to peers',['Premium','Tax','Loan'],'Comparison to comparable companies.'],
  ['If synergies are needed to justify the price:','Say so',['Hide it','Delete it','Ignore it'],'Honesty.'],
  ['Words like "transformational" are:','Untestable and best avoided',['Required','Precise','Useful'],'Make no claim.'],
  ['Premium divided by annual synergies gives:','Years to repay the premium (undiscounted)',['Tax','Growth','Cost of debt'],'A simple check.']],
 case:{title:'Writing the rationale for the Brandt acquisition (fictional)',scenario:'Enterprise value paid is $1,700 million for EBITDA of $200 million and sales of $1,000 million. Comparable companies trade at 9.0× EBITDA. Run-rate cost synergies are $24 million pre-tax ($18 million after tax). The premium paid is $300 million. Round to 2 decimals.',
  items:[['EV/EBITDA paid (x)',R(m),'$1,700 ÷ $200.'],['Discount to the peer multiple (%)',P(dPeer),'1 − 8.5 ÷ 9.0.'],['EV/EBITDA after synergies (x)',R(adjM),'$1,700 ÷ $224.'],['Discount to peers after synergies (%)',P(dAdj),'1 − 7.59 ÷ 9.0.'],['EV/sales paid (x)',R(evs),'$1,700 ÷ $1,000.'],['Premium paid ($m)',prem,'Given.'],['Years of after-tax synergies to repay the premium',R(years),'$300 ÷ $18.'],['After-tax synergies as a percentage of the premium (%)',P(yld),'$18 ÷ $300.']],
  w:['Write the deal rationale (100 words or fewer) for the board paper: strategic logic, financial case with numbers, and what must go right.',[['strategy',2,'States the strategic logic plainly.'],['numbers',2,'Uses the multiple paid and the post-synergy multiple correctly.'],['risk',2,'Names what must go right.']]]},
 x:{brief:'Build a rationale sheet in Excel. Put EV, EBITDA, sales, the peer multiple, pre-tax synergies, tax rate and the premium in blue inputs. Calculate the multiple paid, the discount to peers, the multiple after synergies, the discount after synergies, EV/sales, years to repay the premium and a sentence cell that builds the financial case with TEXT. Then change the synergies to $30 million and note the post-synergy multiple; restore $24 million.',
   acc:`Multiple paid is ${R(m)}x; after synergies ${R(adjM)}x against peers at ${peer}x.`,key:{sheet:'Model',cells:[{cell:'B11',label:'EV/EBITDA after synergies',expected:adjM,tolerance:{abs:0.01}},{cell:'B14',label:'Years to repay the premium',expected:years,tolerance:{abs:0.05}}]},scenario:{synergies:30,expectedMultiple:ev/(ebitda+30)}},
 exam:{title:'Rationale arithmetic',items:[
  ['Price $500, EBITDA $50. Multiple (x)?',10,'$500 ÷ $50.'],
  ['Peer multiple 11×. Discount (%)?',R((1-10/11)*100),'1 − 10 ÷ 11.'],
  ['With $5 synergies, multiple (x)?',R(500/55),'$500 ÷ $55.'],
  ['Premium $60, after-tax synergies $3.75. Years to repay?',16,'$60 ÷ $3.75.']],
  w:['In 75 words or fewer: why avoid adjectives in a deal rationale?',[['testable',2,'Explains numbers can be tested.'],['credibility',2,'Notes overstatement is caught.']]]}});
}

// ---------- Day 174 ----------
{ const ev=1700, nopat=120, synAt=18, cta=30, wacc=.075; const cap=ev+cta; const r1=(nopat+synAt*.5)/cap; const rr=(nopat+synAt)/cap; const spread=rr-wacc; const ep=(nopat+synAt)-wacc*cap; const need=wacc*cap; const needSyn=need-nopat;
add(174,'Does the deal earn its cost of capital? ROIC and economic profit',{kind:'F',skills:['ma.roic'],
 obj:['Calculate the return on capital invested in an acquisition.','Compare the return with the cost of capital and compute economic profit.','Find the synergies needed to earn the cost of capital.'],
 teach:[
  'Accretion tests earnings per share; value creation tests whether the return on the capital invested exceeds the cost of that capital. For an acquisition, the capital invested is the enterprise value paid plus the one-time costs of integration.',
  `Take an enterprise value of $1,700 million and integration costs of $30 million after tax: invested capital of $${R(cap,0)} million. The target\'s NOPAT is $120 million. With run-rate after-tax synergies of $18 million, NOPAT becomes $138 million. Return on invested capital (ROIC) is ${R(rr*100)}%.`,
  `Compare with the buyer\'s cost of capital of 7.5%: the spread is ${R(spread*100)} percentage points. In year 1, when only half the synergies have arrived, NOPAT is $129 million and ROIC is ${R(r1*100)}%, slightly below the cost of capital.`,
  `Economic profit puts the same idea in dollars: NOPAT minus the capital charge. At run-rate it is 138 − 7.5% × 1,730 = $${R(ep)} million a year. Positive economic profit means the deal earns more than its cost; negative means value is being destroyed.`,
  `The required NOPAT to earn exactly the cost of capital is 7.5% × 1,730 = $${R(need)} million, so required after-tax synergies are $${R(needSyn)} million (about $13 million pre-tax). A deal that depends on synergies that are close to this level has little margin for error.`,
  `Worked example: capital $500, NOPAT $40, cost of capital 7%. ROIC 8%; spread 1 point; economic profit $5; the required NOPAT is $35.`],
 kc:[
  ['Invested capital in an acquisition is:','EV paid plus integration costs',['Equity only','Revenue','Debt only'],'All capital committed.'],
  ['ROIC equals:','NOPAT ÷ invested capital',['EBITDA ÷ debt','Net income ÷ revenue','EPS ÷ price'],'The return on capital.'],
  ['Economic profit equals:','NOPAT minus a capital charge',['EBITDA','Revenue minus cost','Dividends'],'Profit above the cost of capital.'],
  ['A deal creates value when:','ROIC exceeds the cost of capital',['EPS rises','Debt rises','Revenue rises'],'The spread is positive.'],
  ['Required synergies are those that:','Bring ROIC up to the cost of capital',['Double revenue','Remove tax','Pay the premium'],'Breakeven for value.'],
  ['Year 1 ROIC is lower than run-rate because:','Synergies are only partly in place',['Tax rises','Debt falls','Shares fall'],'Phasing.']],
 case:{title:'The return on the Brandt acquisition (fictional)',scenario:'Enterprise value paid is $1,700 million; integration costs are $30 million after tax. Brandt\'s NOPAT is $120 million; run-rate after-tax synergies are $18 million, half arriving in year 1. The buyer\'s cost of capital is 7.5%. Round to 2 decimals ($ million unless stated).',
  items:[['Invested capital ($m)',cap,'$1,700 + $30.'],['Year 1 NOPAT ($m)',nopat+synAt*.5,'$120 + $9.'],['Year 1 ROIC (%)',P(r1),'$129 ÷ $1,730.'],['Run-rate NOPAT ($m)',nopat+synAt,'$120 + $18.'],['Run-rate ROIC (%)',P(rr),'$138 ÷ $1,730.'],['ROIC minus cost of capital, run-rate (percentage points)',R(spread*100),'7.98% − 7.5%.'],['Run-rate economic profit ($m)',R(ep),'$138 − 7.5% × $1,730.'],['After-tax synergies needed to earn the cost of capital ($m)',R(needSyn),'7.5% × $1,730 − $120.']],
  w:['In 100 words or fewer: tell the board whether the deal earns its cost of capital and how much room for error there is.',[['verdict',2,'States ROIC against the cost of capital.'],['room',2,'Quantifies the margin for error.'],['dependency',2,'Notes dependence on synergy delivery.']]]},
 x:{brief:'Build a deal ROIC model in Excel. Put EV, integration cost, target NOPAT, after-tax synergies, year 1 phasing and cost of capital in blue inputs. Calculate invested capital, year 1 and run-rate NOPAT and ROIC, the spread, economic profit and the required synergies. Then change the cost of capital to 8.5% and note the economic profit; restore 7.5%.',
   acc:`Run-rate ROIC is ${P(rr)}% against 7.5%; economic profit is ${R(ep)} ($m).`,key:{sheet:'Model',cells:[{cell:'B12',label:'Run-rate ROIC (decimal)',expected:rr,tolerance:{abs:0.0002}},{cell:'B14',label:'Economic profit',expected:ep,tolerance:{abs:0.05}}]},scenario:{costOfCapital:.085,expectedEconomicProfit:(nopat+synAt)-.085*cap}},
 exam:{title:'ROIC arithmetic',items:[
  ['Capital $500, NOPAT $40. ROIC (%)?',8,'$40 ÷ $500.'],
  ['Cost of capital 7%. Spread (points)?',1,'8% − 7%.'],
  ['Economic profit ($)?',5,'$40 − 7% × $500.'],
  ['Required NOPAT ($)?',35,'7% × $500.']],
  w:['In 75 words or fewer: why is ROIC above the cost of capital the real test of an acquisition?',[['value',2,'Explains it measures value creation.'],['eps',2,'Contrasts with EPS.']]]}});
}

// ---------- Day 175 (consulting) ----------
{ const rr=24, ph=[.4,.8,1,1,1], cta=36, ctaSplit=[.6,.4,0,0,0], tax=.25, r=.09; const net=ph.map((p,i)=>(rr*p-cta*ctaSplit[i])*tax*0+ (rr*p-cta*ctaSplit[i])*(1-tax)); const cum=[]; net.reduce((a,b,i)=>(cum[i]=a+b),0); const sum=net.reduce((a,b)=>a+b,0); const npv=net.reduce((a,b,i)=>a+b/Math.pow(1+r,i+1),0); const pb=2+(-cum[1])/net[2];
 const ph2=[0,.4,.8,1,1]; const net2=ph2.map((p,i)=>(rr*p-cta*ctaSplit[i])*(1-tax)); const npv2=net2.reduce((a,b,i)=>a+b/Math.pow(1+r,i+1),0); const loss=npv-npv2;
add(175,'Integration planning: phasing synergies and the cost to achieve them',{kind:'C',skills:['con.integration'],
 obj:['Model the net cash effect of synergies and integration costs by year.','Calculate payback and five-year value.','Quantify the cost of a one-year delay.'],
 teach:[
  'A synergy case on a slide is a single run-rate number. An integration plan is a timetable. It matters because costs come first and savings later, so a delay that looks small can cost a lot of value.',
  `Take run-rate pre-tax cost synergies of $24 million. The plan delivers 40% in year 1, 80% in year 2 and 100% from year 3. Costs to achieve are $36 million (1.5 times run-rate), 60% spent in year 1 and 40% in year 2. After 25% tax, the net cash effect is −$${R(-net[0])} million in year 1, +$${R(net[1])} million in year 2 and +$${R(net[2])} million in each of years 3 to 5.`,
  `Cumulatively, the plan is $${R(-cum[0])} million down after year 1, $${R(-cum[1])} million down after year 2 and positive in year 3: payback in about ${R(pb,1)} years. Over five years the total is $${R(sum)} million; discounted at 9% it is $${R(npv)} million.`,
  `Now a delay of one year: the savings schedule becomes 0%, 40%, 80%, 100%, 100% while the costs stay on their original schedule (the team is paid either way). The five-year NPV falls to $${R(npv2)} million, a loss of $${R(loss)} million from a one-year slip, nearly half the value inside the horizon.`,
  'Advice follows from the numbers: protect the early savings (quick wins that need no systems), do not underbudget costs to achieve (they are usually larger than first estimates), assign owners to each saving, and track delivery monthly. Present the board with the downside case, not only the plan.',
  `Worked example: run-rate $10 pre-tax, tax 20%, costs $15 in year 1 only, phasing 50% then 100%. Year 1 net = (5 − 15) × 0.8 = −$8; year 2 = $8; payback in 2 years.`],
 kc:[
  ['Integration costs usually come:','Before the savings',['After the savings','Never','At the same time always'],'Costs first.'],
  ['Payback is the time until:','Cumulative net cash turns positive',['Tax is paid','Debt ends','Shares rise'],'Break-even.'],
  ['A delay in synergies:','Reduces present value',['Raises value','Has no effect','Cuts tax'],'Later cash is worth less.'],
  ['Costs to achieve are often:','Larger than first estimates',['Smaller','Zero','Taxed twice'],'A common experience.'],
  ['Quick wins are valuable because:','They deliver savings early',['They are free','They avoid tax','They raise debt'],'Early cash.'],
  ['The board should see:','The downside case',['Only the plan','Nothing','Only revenue'],'Risk disclosure.']],
 case:{title:'Integration plan for the Brandt deal (fictional)',scenario:'Run-rate pre-tax cost synergies are $24 million, phased 40%, 80%, 100%, 100%, 100% over five years. Costs to achieve are $36 million (60% in year 1, 40% in year 2). Tax is 25%; discount rate 9%. A delay scenario shifts the savings by one year (0%, 40%, 80%, 100%, 100%) with costs unchanged. Round to 2 decimals ($ million).',
  items:[['Year 1 net after-tax cash ($m)',R(net[0]),'($9.6 − $21.6) × 0.75.'],['Year 2 net after-tax cash ($m)',R(net[1]),'($19.2 − $14.4) × 0.75.'],['Year 3 net after-tax cash ($m)',R(net[2]),'$24 × 0.75.'],['Cumulative cash after year 2 ($m)',R(cum[1]),'−$9.00 + $3.60.'],['Five-year total after tax ($m)',R(sum),'Sum of years 1 to 5.'],['Five-year NPV at 9% ($m)',R(npv),'Discount each year.'],['Payback (years)',R(pb,1),'2 + $5.40 ÷ $18.'],['NPV loss if the savings slip one year ($m)',R(loss),'NPV base − NPV delayed.']],
  w:['In 100 words or fewer: advise the integration committee how to protect the synergy value.',[['priorities',2,'Names quick wins and early savings.'],['costs',2,'Warns costs to achieve may be larger.'],['governance',2,'Suggests owners and monthly tracking.']]]},
 x:{brief:'Build an integration schedule in Excel. Put run-rate synergies, phasing by year, costs to achieve, the cost phasing, tax and discount rate in blue inputs. Calculate annual net after-tax cash, cumulative cash, five-year total, NPV and payback. Add a delay case and the NPV difference. Then change the cost to achieve to $50 million and note the NPV; restore $36 million.',
   acc:`Five-year NPV is ${R(npv)} ($m) with payback in ${R(pb,1)} years; a one-year delay costs ${R(loss)}.`,key:{sheet:'Model',cells:[{cell:'B15',label:'Five-year NPV',expected:npv,tolerance:{abs:0.05}},{cell:'B18',label:'Loss from a one-year delay',expected:loss,tolerance:{abs:0.05}}]},scenario:{costToAchieve:50,expectedNpv:ph.map((p,i)=>(rr*p-50*ctaSplit[i])*(1-tax)).reduce((a,b,i)=>a+b/Math.pow(1+r,i+1),0)}},
 exam:{title:'Integration arithmetic',items:[
  ['Run-rate $10, tax 20%, costs $15 in year 1, 50% phasing. Year 1 net ($)?',-8,'($5 − $15) × 0.8.'],
  ['Year 2 net at 100% ($)?',8,'$10 × 0.8.'],
  ['Cumulative after year 2 ($)?',0,'−$8 + $8.'],
  ['Payback (years)?',2,'Cumulative zero at the end of year 2.']],
  w:['In 75 words or fewer: why do small delays in synergies cost so much value?',[['timing',2,'Explains costs are incurred regardless.'],['discounting',2,'Notes later savings are worth less.']]]}});
}

// ---------- Day 176 ----------
{ const off=26, px=24.8, down=18, t=.5, rf=.04; const spread=off-px; const spct=spread/px; const ann=spct/t; const comp=Math.pow(off/px,1/t)-1; const p=(px-down)/(off-down); const loss=down/px-1; const ev90=.9*off+.1*down; const ret90=ev90/px-1;
add(176,'Merger arbitrage: reading the spread',{kind:'F',skills:['ma.arbitrage'],
 obj:['Calculate the spread between the offer and the market price of a target.','Convert the spread to an annualized return.','Infer the probability of completion the market is pricing.'],
 teach:[
  'After a deal is announced, the target\'s share price usually trades a little below the offer price. The gap is the spread. It compensates investors for waiting for the deal to close and for the risk that it fails; merger arbitrageurs buy the target and collect the spread if the deal completes.',
  `For a $26 cash offer with the target at $24.80, the spread is $${R(spread)}, or ${R(spct*100)}% of the price. If closing is expected in six months, the simple annualized return is ${R(ann*100)}%, or ${R(comp*100)}% compounded.`,
  `The spread also reveals what the market believes. If the deal fails, the share might fall to $18, where it traded before the bid. Ignoring the time value of money, the price equals the weighted average of the two outcomes: p × 26 + (1 − p) × 18 = 24.80, so p = (24.80 − 18) ÷ (26 − 18) = ${R(p*100)}%.`,
  `A wide spread means the market sees a high risk of failure (a regulatory challenge, a financing problem, a shareholder vote). A narrow spread means confidence. The downside is large relative to the upside: if the deal fails the loss is ${R(loss*100)}% against a gain of ${R(spct*100)}%.`,
  `An investor who believes the probability is 90% sees an expected price of $${R(ev90)}, an expected return of ${R(ret90*100)}% over the six months: ${R(ret90*2*100)}% annualized, not much above the risk-free rate for a position with a large downside tail. Bankers use the spread as a real-time score of how credible the market thinks a deal is.`,
  `Worked example: offer $50, target $48, downside $40, close in one year. Spread $2 (4.17%). Implied probability = (48 − 40) ÷ (50 − 40) = 80%.`],
 kc:[
  ['The spread is:','Offer price minus the target\'s market price',['Premium','Tax','Fee'],'The gap.'],
  ['A wider spread signals:','Higher perceived risk or longer time to close',['Certainty','Lower risk','No risk'],'The market wants more compensation.'],
  ['Implied probability uses:','The price, the offer and the downside price',['EPS','Tax','Revenue'],'Weighted average of two outcomes.'],
  ['Annualizing the spread requires:','The time to expected closing',['The tax rate','Debt','Shares'],'Scale to a year.'],
  ['The downside if a deal fails is usually:','Large compared with the spread',['Zero','Tiny','Equal to the spread'],'Asymmetric payoff.'],
  ['Bankers watch the spread because:','It shows market confidence in completion',['It sets tax','It sets dividends','It sets EPS'],'A live signal.']],
 case:{title:'Reading the spread on the Wolverton offer (fictional)',scenario:'A $26 cash offer is outstanding for Wolverton, trading at $24.80. If the deal fails, the price would fall to about $18. Closing is expected in six months. Round to 2 decimals.',
  items:[['Spread ($)',R(spread),'$26 − $24.80.'],['Spread as a percentage of the market price (%)',P(spct),'$1.20 ÷ $24.80.'],['Simple annualized return (%)',P(ann),'4.84% ÷ 0.5.'],['Compound annualized return (%)',P(comp),'(26 ÷ 24.80)² − 1.'],['Implied probability of completion (%)',P(p),'($24.80 − $18) ÷ ($26 − $18).'],['Loss if the deal fails (%)',P(loss),'$18 ÷ $24.80 − 1.'],['Expected price if the probability is 90% ($)',R(ev90),'0.9 × $26 + 0.1 × $18.'],['Six-month expected return at 90% (%)',P(ret90),'$25.20 ÷ $24.80 − 1.']],
  w:['In 100 words or fewer: explain what the spread tells the bidder\'s board about the market\'s confidence.',[['probability',2,'States the implied probability of completion.'],['interpretation',2,'Interprets the spread as perceived risk.'],['action',2,'Suggests what the bidder could do.']]]},
 x:{brief:'Build a merger arbitrage calculator in Excel. Put the offer, market price, downside price, months to close and an investor probability in blue inputs. Calculate the spread, percentage, simple and compound annualized returns, implied probability, the loss on failure, the expected price and expected return at the investor probability. Then change the market price to $24.00 and note the implied probability; restore $24.80.',
   acc:`The spread is $${R(spread)} (${P(spct)}%); the market implies a ${P(p)}% chance of completion.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Simple annualized return (decimal)',expected:ann,tolerance:{abs:0.0005}},{cell:'B14',label:'Implied probability (decimal)',expected:p,tolerance:{abs:0.0005}}]},scenario:{marketPrice:24,expectedProbability:(24-down)/(off-down)}},
 exam:{title:'Spread arithmetic',items:[
  ['Offer $50, target $48. Spread ($)?',2,'$50 − $48.'],
  ['Spread (%)?',R(2/48*100),'$2 ÷ $48.'],
  ['Downside $40. Implied probability (%)?',80,'($48 − $40) ÷ ($50 − $40).'],
  ['Loss if the deal fails (%)?',R((40/48-1)*100),'$40 ÷ $48 − 1.']],
  w:['In 75 words or fewer: what does a widening spread tell you?',[['risk',2,'Explains the market sees higher risk or delay.'],['probability',2,'Links to a lower implied probability.']]]}});
}

// ---------- Day 177 project: Pellham acquires Dunmore ----------
export function mergeCo(o={}){
  const prem=o.premium??.30, pStock=o.pctStock??.5, kd=o.kd??.06, runRate=o.syn??24, tax=.25;
  const aPx=40, aSh=100, aNi=200, aEbitda=400, aDebt=1000, aCash=300; const tPx=20, tSh=50, tNi=50, tEbitda=200, tDebt=450, tCash=50, tBook=600, wu=250; const cta=36, wacc=.085, r=.09; const phase=[.4,.8,1], ctaSplit=[.6,.4,0];
  const offer=tPx*(1+prem), eq=offer*tSh, tNd=tDebt-tCash, ev=eq+tNd, standalone=tPx*tSh;
  const stock=eq*pStock/aPx, debt=eq*(1-pStock), shares=aSh+stock;
  const intAt=debt*kd*(1-tax), amort=(100/10+150/15)*(1-tax), dtl=wu*tax, gw=f.goodwill(eq,tBook,wu,dtl);
  const eps=phase.map(p=>(aNi+tNi+runRate*p*(1-tax)-intAt-amort)/shares);
  const cashEps=phase.map(p=>(aNi+tNi+runRate*p*(1-tax)-intAt)/shares);
  const synPv=phase.slice(0,2).reduce((a,p,i)=>a+runRate*p*(1-tax)/Math.pow(1+r,i+1),0)+(runRate*(1-tax)/r)/Math.pow(1+r,2);
  const ctaPv=ctaSplit.reduce((a,s,i)=>a+cta*s*(1-tax)/Math.pow(1+r,i+1),0);
  const net=synPv-ctaPv, npv=net-(eq-standalone), maxPrem=net/standalone;
  const capital=ev+cta*(1-tax), nopat=(tEbitda-40)*(1-tax)+runRate*(1-tax), roic=nopat/capital, ep=nopat-wacc*capital;
  const pfNetDebt=(aDebt+tDebt+debt)-(aCash+tCash), lev=pfNetDebt/(aEbitda+tEbitda);
  return {offer,eq,ev,mult:ev/tEbitda,stock,debt,shares,eps,cashEps,acc:eps.map(e=>e/(aNi/aSh)-1),cashAcc:cashEps.map(e=>e/(aNi/aSh)-1),gw,dtl,synPv,ctaPv,net,npv,maxPrem,capital,nopat,roic,ep,pfNetDebt,lev};
}
{ const m=mergeCo(); const hi=mergeCo({premium:.40}); const lo=mergeCo({premium:m.maxPrem});
add(177,'Module 6 project: Pellham acquires Dunmore',{kind:'F',skills:['ma.project'],
 obj:['Build a merger model from offer price through EPS, goodwill, synergies and leverage.','Test the deal on both earnings and value.','Recommend a price with a stated maximum.'],
 teach:[
  'This project brings Module 6 together. Pellham Group (share price $40, 100 million shares, net income $200 million, EBITDA $400 million) is considering a 30% premium offer for Dunmore Engineering (price $20, 50 million shares, net income $50 million, EBITDA $200 million, net debt $400 million).',
  `Price first. The offer is $${R(m.offer)} a share, $${R(m.eq,0)} million for the equity and $${R(m.ev,0)} million of enterprise value, ${R(m.mult,1)}× EBITDA. Pellham pays 50% in new shares at $40 (${R(m.stock,2)} million shares) and 50% in new debt at 6% ($${R(m.debt,0)} million).`,
  `Then earnings. Dunmore\'s write-ups of $250 million (PP&E over 10 years, intangibles over 15) add $20 million a year of amortization; goodwill is $${R(m.gw)} million. Synergies of $24 million pre-tax phase in at 40%, 80% and 100%. Year 3 EPS is $${R(m.eps[2],3)}, ${R(m.acc[2]*100)}% against $2.00. Excluding the non-cash amortization, cash EPS is $${R(m.cashEps[2],3)}, ${R(m.cashAcc[2]*100)}%.`,
  `Then value. Synergies are worth $${R(m.synPv)} million after tax, less $${R(m.ctaPv)} million of integration costs: net $${R(m.net)} million. The premium is $300 million, so Pellham\'s shareholders lose $${R(-m.npv)} million. The maximum premium Pellham can pay is ${R(m.maxPrem*100)}%, an offer of $${R(20*(1+m.maxPrem))} a share.`,
  `Check the return and the balance sheet. Capital employed is $${R(m.capital,0)} million, run-rate NOPAT $${R(m.nopat,0)} million and ROIC ${R(m.roic*100)}% against an 8.5% cost of capital; economic profit is $${R(m.ep)} million. Pro forma net debt is $${R(m.pfNetDebt,0)} million, ${R(m.lev,2)}× combined EBITDA of $600 million.`,
  `Worked example of the recommendation: "We recommend bidding up to $23 a share (about 16%). A 30% premium would cost $137 million of value to our shareholders and earns less than our cost of capital."`],
 kc:[
  ['The maximum premium a buyer can pay equals:','Net synergies ÷ stand-alone equity value',['Premium ÷ price','EPS accretion','Debt ÷ equity'],'The break-even.'],
  ['Cash EPS excludes:','Non-cash amortization of write-ups',['Interest','Tax','New shares'],'A cleaner view of earnings.'],
  ['Goodwill equals:','Price minus fair value of net identifiable assets',['Price minus debt','Book value','Revenue'],'The unexplained excess.'],
  ['ROIC below the cost of capital means:','The deal earns less than it costs',['Value is created','No risk','Zero tax'],'Spread is negative.'],
  ['A recommendation should state:','A maximum price and its basis',['Only EPS','Only revenue','Nothing'],'Walk-away discipline.'],
  ['Integration costs should be:','Subtracted from synergy value',['Ignored','Added','Doubled'],'They are real cash costs.']],
 case:{title:'Pellham acquires Dunmore: the merger model (fictional)',scenario:'Offer premium 30% on Dunmore ($20, 50 million shares, net income $50m, EBITDA $200m, net debt $400m); 50% paid in Pellham shares at $40 and 50% in new debt at 6%; tax 25%. Write-ups $250m (extra amortization $20m a year). Pre-tax synergies $24m phased 40%/80%/100% with $36m costs to achieve (60%/40%), discounted at 9%. Pellham: net income $200m, 100 million shares. Round to 2 decimals unless stated.',
  items:[['Enterprise value paid ($m)',R(m.ev),'$1,300 equity + $400 net debt.'],['EV/EBITDA paid (x)',R(m.mult),'$1,700 ÷ $200.'],['New Pellham shares issued (millions)',R(m.stock),'$650 ÷ $40.'],['Goodwill ($m)',R(m.gw),'$1,300 − ($600 + $250 − $62.5).'],['Year 3 EPS ($)',R(m.eps[2],3),'Net income after synergies, interest and amortization ÷ 116.25.'],['Year 3 accretion (%)',P(m.acc[2]),'EPS ÷ $2.00 − 1.'],['Year 3 cash EPS accretion (%)',P(m.cashAcc[2]),'Add back after-tax amortization.'],['Net value of synergies after integration costs ($m)',R(m.net),'PV of synergies − PV of costs.'],['Value to Pellham\'s shareholders at a 30% premium ($m)',R(m.npv),'Net synergies − $300 premium.'],['Maximum premium Pellham can pay (%)',P(m.maxPrem),'Net synergies ÷ $1,000.']],
  w:['In 100 words or fewer: write the recommendation to Pellham\'s board: the price you advise, why, and the main risk.',[['recommendation',2,'States a maximum price consistent with the model.'],['reasoning',2,'Uses synergies, premium and ROIC.'],['risk',2,'Names synergy delivery or leverage.']]]},
 x:{brief:'Build the Pellham–Dunmore merger model in Excel. Put the offer premium, stock percentage, debt rate, synergies, write-ups, tax and discount rate in blue inputs. Calculate price, shares issued, new debt, goodwill, year 1 to 3 EPS and cash EPS with accretion, net synergy value, value to Pellham, the maximum premium, ROIC, economic profit and pro forma leverage. Then change the premium to 40% and note the value to Pellham; restore 30%.',
   acc:`Year 3 EPS is $${R(m.eps[2],3)} (${P(m.acc[2])}%); value to Pellham is ${R(m.npv)} ($m); maximum premium ${P(m.maxPrem)}%.`,key:{sheet:'Model',cells:[{cell:'B30',label:'Value to Pellham',expected:m.npv,tolerance:{abs:0.5}},{cell:'B31',label:'Maximum premium (decimal)',expected:m.maxPrem,tolerance:{abs:0.0005}}]},scenario:{premium:.40,expectedValue:hi.npv}},
 exam:{title:'Project bridge arithmetic',items:[
  ['Net synergies $160, premium $300. Value to the buyer ($)?',-140,'$160 − $300.'],
  ['Stand-alone equity $1,000. Maximum premium (%)?',16,'$160 ÷ $1,000.'],
  ['Offer at that premium on a $20 share ($)?',23.2,'$20 × 1.16.'],
  ['Premium paid at 30% ($)?',300,'$1,000 × 30%.']],
  w:['In 75 words or fewer: why recommend a maximum price rather than a single price?',[['negotiation',2,'Explains a range gives negotiating room.'],['discipline',2,'Notes it protects value.']]]}});
}
