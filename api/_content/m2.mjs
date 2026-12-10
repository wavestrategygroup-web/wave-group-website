// Module 2: Accounting and analysis (days 31-60). Days 31-57 authored here; 58-60 are generated review/exam days. All companies are fictional. All keys are computed from academy/engine/fin.mjs.
import {L} from './dsl.mjs';
import * as f from '../../academy/engine/fin.mjs';
const R=(x,d=2)=>f.round(x,d), P=(x,d=2)=>f.round(x*100,d), $=n=>'$'+Math.round(n).toLocaleString('en-US');
export const lessons=[];
const add=(...a)=>lessons.push(L(...a));

// ---------- Day 31 ----------
{ const a1=12000*3/12, d1=12000-a1, a2=24000*6/24, d2=24000-a2, cur2=24000*12/24;
add(31,'Accrual accounting and revenue recognition',{kind:'F',skills:['acc.accrual'],
 obj:['Explain why accounting records revenue when it is earned, not when cash arrives.','Split a prepaid contract into revenue and deferred revenue.','Record prepaid and accrued expenses in the right period.'],
 teach:[
  'Cash accounting records money when it moves. Accrual accounting records it when the economic event happens: revenue when it is earned, and expenses when the cost is used up to earn that revenue. Almost every company above a small size reports on the accrual basis because it shows performance more fairly than the bank balance does.',
  'Revenue is recognized when the company delivers what it promised. A software firm that bills a customer $12,000 for a year of service on October 1 has not earned all of it on day one. After three months it has earned 3/12 of it. The rest is deferred revenue, a liability, because the company still owes the service.',
  'The same logic works in reverse for costs. If a company pays $1,200 on April 1 for twelve months of insurance, the cash leaves at once but the cost is used month by month. The unused part is a prepaid expense, an asset. Each month, a slice moves from the balance sheet to the income statement as expense.',
  'An accrued expense is the opposite timing: the cost has been incurred but not yet paid, such as wages earned in the last week of the year and paid in January. It is recorded as an expense now and as a liability (accrued liabilities) until the cash goes out. Accrued revenue works the same way: earned but not yet billed.',
  'The matching principle ties costs to the revenue they helped produce. Together with revenue recognition, it explains why profit and cash flow differ in any given year. The difference shows up as changes in receivables, deferred revenue, prepaid items and accrued liabilities, which the cash flow statement tracks.',
  `Worked example: a customer pays $24,000 on July 1 for a two-year service. By December 31, 6 of 24 months have passed, so revenue is $24,000 × 6 ÷ 24 = ${$(a2)}. Deferred revenue is ${$(d2)}, of which ${$(cur2)} is current (earned within the next 12 months) and the rest is long-term.`],
 kc:[
  ['Under accrual accounting, revenue is recorded when:','It is earned, as the service or product is delivered',['Cash is received','The invoice is printed','The contract is negotiated'],'Timing follows delivery, not cash.'],
  ['Cash received for services not yet delivered is recorded as:','Deferred revenue, a liability',['Revenue','An expense','Equity'],'The company still owes the service.'],
  ['A prepaid insurance premium is:','An asset that turns into expense over time',['A liability','Revenue','Equity'],'The unused part is an asset.'],
  ['Wages earned by employees but not yet paid are:','An accrued expense and a liability',['Prepaid expense','Deferred revenue','Not recorded until paid'],'The cost is incurred, so it is recognized now.'],
  ['The matching principle says expenses should be recorded:','In the period they help generate revenue',['When paid','When invoiced','At year-end only'],'Costs follow the revenue they earn.'],
  ['Why can profit and cash flow differ in a year?','Timing differences such as receivables and deferred revenue',['Profit ignores revenue','Cash flow ignores sales','They are always equal'],'Accrual timing creates the gap.']],
 case:{title:'Sunrise Software (fictional)',scenario:'Sunrise sells annual and two-year service contracts, billed in full at signing. Contract A: $12,000 for 12 months starting October 1. Contract B: $24,000 for 24 months starting July 1. The fiscal year ends December 31. Round to whole dollars.',
  items:[['Revenue recognized on Contract A in the year ($)',a1,'$12,000 × 3 ÷ 12.'],['Deferred revenue on Contract A at year-end ($)',d1,'$12,000 − $3,000.'],['Revenue recognized on Contract B in the year ($)',a2,'$24,000 × 6 ÷ 24.'],['Deferred revenue on Contract B at year-end ($)',d2,'$24,000 − $6,000.'],['Current portion of Contract B deferred revenue ($)',cur2,'$24,000 × 12 ÷ 24.'],['Cash received in the year from both contracts ($)',36000,'$12,000 + $24,000.'],['Total revenue recognized in the year ($)',a1+a2,'$3,000 + $6,000.'],['Cash received minus revenue recognized ($)',36000-a1-a2,'$36,000 − $9,000, which is the increase in deferred revenue.']],
  w:['In 100 words or fewer: Sunrise collected $36,000 but reported $9,000 of revenue. Explain to the owner why this is not a problem, and where the other $27,000 appears.',[['principle',2,'Explains revenue is recognized as the service is delivered, not when cash arrives.'],['balance sheet',2,'Says the $27,000 sits in deferred revenue, a liability.'],['future',2,'Notes it becomes revenue in later periods as service is delivered.']]]},
 x:{brief:'Build a revenue recognition schedule in Excel. Put contract value, start month and length in months in blue input cells for two contracts. For each month of the year, calculate revenue recognized with a formula that depends on whether the contract is active. Sum to annual revenue and calculate deferred revenue at year-end as cash received minus revenue recognized. Then change Contract A to start on July 1 and note the effect; restore October 1.',
   acc:`Total revenue recognized is ${$(a1+a2)} and year-end deferred revenue is ${$(d1+d2)}.`,key:{sheet:'Model',cells:[{cell:'B20',label:'Total revenue',expected:a1+a2},{cell:'B21',label:'Year-end deferred revenue',expected:d1+d2}]},scenario:{contractAStartMonth:7,expectedRevenue:R(12000*6/12+a2,0)}},
 exam:{title:'Accrual timing',items:[
  ['A $6,000 six-month service contract starts November 1. Revenue recognized by December 31 ($)?',R(6000*2/6,0),'$6,000 × 2 ÷ 6.'],
  ['Deferred revenue on that contract at December 31 ($)?',R(6000-6000*2/6,0),'$6,000 − $2,000.'],
  ['$1,200 of insurance paid April 1 covers 12 months. Expense in the year ($)?',R(1200*9/12,0),'$1,200 × 9 ÷ 12.'],
  ['Prepaid insurance remaining at December 31 ($)?',R(1200-1200*9/12,0),'$1,200 − $900.']],
  w:['In 75 words or fewer: why is deferred revenue a liability?',[['obligation',2,'Explains the company still owes the customer a service.'],['reversal',2,'Notes it becomes revenue as the service is delivered.']]]}});
}

// ---------- Day 32 ----------
{ const begin=12000,prov=20000,wo=15000,rec=2000,gross=500000; const end=f.allowanceRollforward({begin,provision:prov,writeOffs:wo,recoveries:rec});
  const ag=[[300000,.01],[120000,.05],[50000,.15],[30000,.50]]; const req=ag.reduce((a,[b,p])=>a+b*p,0); const adj=req-end;
add(32,'Receivables, bad debt and the allowance',{kind:'F',skills:['acc.receivables'],
 obj:['Roll forward the allowance for doubtful accounts.','Estimate the required allowance from an aging schedule.','Explain why a write-off does not change net receivables.'],
 teach:[
  'When a company sells on credit, some customers will not pay. Accrual accounting does not wait to find out which ones. It estimates the loss and records it in the period of the sale, so revenue and the cost of uncollectable sales sit in the same year.',
  'The estimate is held in the allowance for doubtful accounts, a contra-asset that is subtracted from gross receivables. Net receivables = gross receivables minus the allowance. The matching expense, bad debt expense (the provision), goes on the income statement.',
  'The allowance rolls forward like a bank account: beginning balance, plus the provision for the year, minus accounts written off as uncollectable, plus any recoveries of accounts previously written off, equals the ending balance.',
  'A write-off removes a specific customer balance from both gross receivables and the allowance. Net receivables do not change and no expense is recorded, because the expense was already booked when the provision was made.',
  'A common way to set the required allowance is an aging schedule. Group receivables by how overdue they are and apply a higher loss rate to older buckets. The provision for the year is whatever is needed to move the allowance from its current balance to the required amount.',
  `Worked example: gross receivables $100, allowance $4. Write off $3: gross $97, allowance $1, net still $96. Now the aging method says the allowance should be $6. The provision is $5, which reduces pre-tax income by $5.`],
 kc:[
  ['The allowance for doubtful accounts is:','A contra-asset that reduces gross receivables',['An expense','A liability','Revenue'],'It is subtracted from receivables on the balance sheet.'],
  ['Writing off a specific customer balance:','Does not change net receivables',['Reduces net income','Increases net receivables','Reduces revenue'],'Gross and allowance fall by the same amount.'],
  ['Bad debt expense is recorded:','When the allowance is increased by the provision',['When a customer is written off','When cash is received','At year-end only if all debts are paid'],'The expense follows the estimate.'],
  ['In an aging schedule, older receivables usually have:','A higher estimated loss rate',['A lower loss rate','The same loss rate','No loss rate'],'The longer overdue, the less likely it is paid.'],
  ['Net receivables equal:','Gross receivables minus the allowance',['Gross receivables plus the allowance','Revenue minus cash','Allowance minus provision'],'It is what the company expects to collect.'],
  ['An unexpectedly large write-off compared with the allowance suggests:','The company under-reserved earlier',['The company over-reserved','Revenue was understated','Nothing'],'Reserves were too low for actual losses.']],
 case:{title:'Delta Supply (fictional)',scenario:`Delta Supply: gross receivables $500,000; allowance at the start of the year $12,000; provision for the year $20,000; accounts written off $15,000; recoveries $2,000. Aging: 0 to 30 days $300,000 at 1%; 31 to 60 days $120,000 at 5%; 61 to 90 days $50,000 at 15%; over 90 days $30,000 at 50%. Revenue is $4,000,000. Round to 2 decimals.`,
  items:[['Ending allowance from the roll-forward ($)',end,'$12,000 + $20,000 − $15,000 + $2,000.'],['Net receivables using that allowance ($)',gross-end,'$500,000 − $19,000.'],['Allowance as a percentage of gross receivables (%)',P(end/gross),'$19,000 ÷ $500,000.'],['Required allowance from the aging schedule ($)',req,'$3,000 + $6,000 + $7,500 + $15,000.'],['Additional provision needed to reach the required allowance ($)',adj,'$31,500 − $19,000.'],['Net receivables after the adjustment ($)',gross-req,'$500,000 − $31,500.'],['Effect of the additional provision on pre-tax income ($)',-adj,'An extra expense of $12,500 lowers income.'],['Days sales outstanding on gross receivables (days)',R(f.dso(gross,4000000)),'$500,000 ÷ $4,000,000 × 365.']],
  w:['In 100 words or fewer: a lender is reviewing Delta. What does the gap between the allowance and the aging requirement tell them, and what would you ask management?',[['finding',2,'Notes the allowance is below what the aging implies, so earnings may be overstated.'],['impact',2,'Quantifies the shortfall and the income effect.'],['question',2,'Asks a specific follow-up such as collections history or customer concentration.']]]},
 x:{brief:'Build an aging-based allowance model in Excel. Put the receivable buckets and loss rates in blue input cells. Calculate the required allowance with SUMPRODUCT, then add an allowance roll-forward (beginning, provision, write-offs, recoveries, ending). Calculate the additional provision needed and net receivables. Then change the over-90-day loss rate to 30% and note the new required allowance; restore 50%.',
   acc:`Required allowance is ${$(req)} and the additional provision is ${$(adj)}.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Required allowance',expected:req},{cell:'B20',label:'Additional provision',expected:adj}]},scenario:{over90Rate:.3,expectedRequired:req-30000*.2}},
 exam:{title:'Allowance basics',items:[
  ['Gross receivables $200,000 and allowance $6,000. Net receivables ($)?',194000,'$200,000 − $6,000.'],
  ['Allowance as a percentage of gross receivables (%)?',3,'$6,000 ÷ $200,000.'],
  ['After writing off $4,000, what is the allowance ($)?',2000,'$6,000 − $4,000.'],
  ['Gross receivables are now $196,000. Provision needed to lift the allowance to 5% of gross ($)?',R(196000*.05-2000,0),'5% of $196,000 = $9,800, less $2,000.']],
  w:['In 75 words or fewer: why does a write-off not reduce net income?',[['principle',2,'Explains the expense was already recorded when the provision was made.'],['mechanics',2,'Notes gross receivables and the allowance fall by the same amount.']]]}});
}

// ---------- Day 33 ----------
{ const layers=[{units:100,cost:10},{units:200,cost:12},{units:100,cost:14}]; const fi=f.inventoryCogs(layers,250,'fifo'),li=f.inventoryCogs(layers,250,'lifo'),wa=f.inventoryCogs(layers,250,'wavg'); const rev=250*20;
add(33,'Inventory: FIFO, LIFO and weighted average',{kind:'F',skills:['acc.inventory'],
 obj:['Calculate COGS and ending inventory under FIFO, LIFO and weighted average.','Explain how the choice changes profit when prices rise.','Estimate the tax effect of the method.'],
 teach:[
  'Inventory is carried at cost until it is sold, and then it becomes cost of goods sold. When a company buys the same item at different prices over the year, it must decide which cost goes to COGS and which stays on the balance sheet. That is an inventory cost-flow assumption.',
  'First in, first out (FIFO) assumes the oldest units are sold first. COGS uses old costs and ending inventory uses the most recent costs. Last in, first out (LIFO) assumes the newest units sell first, so COGS uses recent costs and ending inventory holds old costs. Weighted average spreads the total cost evenly across all units available.',
  'The units are the same under every method; only the dollars differ. Total cost of goods available = COGS + ending inventory in each case. The method just decides how that total is split between the income statement and the balance sheet.',
  'When prices are rising, FIFO gives the lowest COGS and the highest profit, and its ending inventory is closest to current cost. LIFO gives the highest COGS and the lowest profit, which means lower taxes where it is allowed. Weighted average sits in between. When prices fall, the pattern reverses.',
  'LIFO is permitted under US accounting rules but not under IFRS, so comparing companies in different countries means adjusting for the method. Analysts often use the LIFO reserve (the gap between FIFO and LIFO inventory) to restate a LIFO company to FIFO.',
  `Worked example: opening 10 units at $5, then buy 10 at $7; sell 12. FIFO COGS = 10 × 5 + 2 × 7 = $64. LIFO COGS = 10 × 7 + 2 × 5 = $80. Same 20 units, same $120 of cost available. FIFO profit is $16 higher.`],
 kc:[
  ['FIFO assumes that:','The oldest units are sold first',['The newest units are sold first','Units are sold at random','No units are sold'],'First in, first out.'],
  ['When prices are rising, which method gives the highest profit?','FIFO',['LIFO','Weighted average','They are identical'],'FIFO matches old, cheaper costs against current sales.'],
  ['COGS plus ending inventory equals:','The total cost of goods available for sale',['Revenue','Net income','Gross profit'],'Cost is only split, never created.'],
  ['LIFO is not permitted under:','IFRS',['US accounting rules','Any accounting rules','None'],'IFRS bans LIFO.'],
  ['The LIFO reserve is:','The difference between FIFO and LIFO inventory',['A cash reserve','A tax payable','The profit difference in one year'],'It lets analysts convert to FIFO.'],
  ['Under rising prices, LIFO usually leads to:','Lower taxable profit',['Higher taxable profit','No effect on tax','Negative inventory'],'Higher COGS reduces profit.']],
 case:{title:'Marlow Hardware (fictional)',scenario:'Marlow Hardware: opening inventory 100 units at $10; purchases of 200 units at $12 and then 100 units at $14. It sells 250 units at $20 each. Tax rate 25%. Round to whole dollars.',
  items:[['COGS under FIFO ($)',fi.cogs,'100 × $10 + 150 × $12.'],['COGS under LIFO ($)',li.cogs,'100 × $14 + 150 × $12.'],['COGS under weighted average ($)',wa.cogs,'250 × ($4,800 ÷ 400).'],['Ending inventory under FIFO ($)',fi.endingInv,'$4,800 − $2,800.'],['Ending inventory under LIFO ($)',li.endingInv,'$4,800 − $3,200.'],['Gross profit under FIFO ($)',rev-fi.cogs,'$5,000 − $2,800.'],['Gross profit under LIFO ($)',rev-li.cogs,'$5,000 − $3,200.'],['Tax saved by using LIFO instead of FIFO ($)',(li.cogs-fi.cogs)*.25,'($3,200 − $2,800) × 25%.']],
  w:['In 100 words or fewer: Marlow is comparing itself with a competitor that uses the other method. How should an analyst make the two comparable?',[['method',2,'Names the difference and the direction of its effect on profit.'],['adjustment',2,'Describes restating one company using the LIFO reserve or recalculating COGS.'],['caveat',2,'Notes limits such as price trends or liquidation of old layers.']]]},
 x:{brief:'Build an inventory cost-flow calculator in Excel. Put the purchase layers (units and unit cost) and units sold in blue input cells. Calculate COGS and ending inventory under FIFO, LIFO and weighted average with formulas (use SUMPRODUCT or helper rows), and check that COGS plus ending inventory equals cost of goods available under each method. Then change the units sold to 300 and watch the outputs; restore 250.',
   acc:`FIFO COGS is ${$(fi.cogs)} and LIFO COGS is ${$(li.cogs)}.`,key:{sheet:'Model',cells:[{cell:'B14',label:'FIFO COGS',expected:fi.cogs},{cell:'B15',label:'LIFO COGS',expected:li.cogs}]},scenario:{unitsSold:300,expectedFifoCogs:f.inventoryCogs(layers,300,'fifo').cogs}},
 exam:{title:'Cost flow',items:[
  ['Opening 10 units at $5 then 10 units at $7; 12 sold. FIFO COGS ($)?',f.inventoryCogs([{units:10,cost:5},{units:10,cost:7}],12,'fifo').cogs,'10 × $5 + 2 × $7.'],
  ['Same facts: LIFO COGS ($)?',f.inventoryCogs([{units:10,cost:5},{units:10,cost:7}],12,'lifo').cogs,'10 × $7 + 2 × $5.'],
  ['Same facts: weighted average COGS ($)?',f.inventoryCogs([{units:10,cost:5},{units:10,cost:7}],12,'wavg').cogs,'12 × ($120 ÷ 20).'],
  ['Same facts: FIFO ending inventory ($)?',f.inventoryCogs([{units:10,cost:5},{units:10,cost:7}],12,'fifo').endingInv,'$120 − $64.']],
  w:['In 75 words or fewer: why does the inventory method not change total cash?',[['cash',2,'Explains the purchases and sales are the same; only the allocation of cost differs.'],['tax',2,'Notes any cash difference arises only through tax.']]]}});
}

// ---------- Day 34 ----------
{ const cost=500000,salv=50000,life=5; const sl=f.depreciationSL(cost,salv,life); const dd=f.depreciationDDB(cost,salv,life); const bvSl3=cost-3*sl, bvDd3=cost-dd[0]-dd[1]-dd[2]; const sale=150000;
add(34,'Fixed assets: capex and depreciation',{kind:'F',skills:['acc.ppe'],
 obj:['Calculate straight-line and double-declining-balance depreciation.','Track book value and compute a gain or loss on sale.','Explain how depreciation affects profit, tax and cash.'],
 teach:[
  'Property, plant and equipment (PP&E) is bought with capital expenditure (capex). The cost is not expensed at once. It is capitalized on the balance sheet and then spread over the useful life as depreciation, so each year\'s income bears a share of the cost.',
  'Straight-line depreciation charges the same amount each year: (cost − salvage value) ÷ useful life. Double-declining-balance (DDB) is an accelerated method: each year\'s charge is twice the straight-line rate applied to the opening book value, so more is expensed early. DDB stops once book value reaches salvage value.',
  'Book value = cost − accumulated depreciation. It is an accounting number, not a market value. When an asset is sold, the gain or loss is the sale price minus book value, so the depreciation method changes the gain or loss.',
  'Depreciation reduces profit but is not a cash cost: the cash left when the asset was bought. That is why cash flow from operations adds it back. It does save tax, because it reduces taxable income. This is the depreciation tax shield: depreciation × tax rate.',
  'Capex versus expense matters: spending that creates a lasting benefit is capitalized; routine repairs are expensed. Capitalizing a cost raises current profit and spreads the cost over later years, so analysts check whether a company is capitalizing aggressively.',
  `Worked example: machine cost $100, salvage $10, life 3. Straight-line is $30 a year. DDB uses a rate of 2 ÷ 3: year 1 is $66.67, year 2 is $22.22, and year 3 is limited to $1.11 so that book value does not fall below $10.`],
 kc:[
  ['Straight-line depreciation per year equals:','(Cost − salvage) ÷ useful life',['Cost ÷ salvage','Cost × useful life','Salvage ÷ life'],'It spreads depreciable cost evenly.'],
  ['Accelerated depreciation compared with straight-line:','Expenses more in the early years',['Expenses less in total','Expenses nothing in year one','Always costs more cash'],'Same total, earlier timing.'],
  ['Book value of an asset is:','Cost less accumulated depreciation',['Market price','Salvage value','Replacement cost'],'It is an accounting figure.'],
  ['A gain on sale of an asset occurs when:','Sale price exceeds book value',['Sale price exceeds cost','Book value exceeds sale price','Salvage exceeds cost'],'Gain = price − book value.'],
  ['Depreciation is added back in the cash flow statement because:','It reduced profit but used no cash in the period',['It is a cash payment','It is taxable','It increases revenue'],'The cash left at purchase.'],
  ['The depreciation tax shield equals:','Depreciation × tax rate',['Depreciation ÷ tax rate','Revenue × tax rate','Capex × salvage'],'Depreciation lowers taxable income.']],
 case:{title:'Redwood Packaging (fictional)',scenario:'Redwood buys a machine for $500,000 with salvage value $50,000 and a 5-year life. Tax rate 25%. At the end of year 3 it sells the machine for $150,000. Round to whole dollars.',
  items:[['Straight-line depreciation per year ($)',sl,'($500,000 − $50,000) ÷ 5.'],['Book value after 3 years, straight-line ($)',bvSl3,'$500,000 − 3 × $90,000.'],['Year 1 depreciation, double-declining ($)',dd[0],'$500,000 × 40%.'],['Year 2 depreciation, double-declining ($)',dd[1],'($500,000 − $200,000) × 40%.'],['Book value after 3 years, double-declining ($)',bvDd3,'$500,000 − $200,000 − $120,000 − $72,000.'],['Year 5 depreciation, double-declining ($)',dd[4],'Limited so book value reaches $50,000.'],['Gain or loss on the year-3 sale under straight-line ($; loss negative)',sale-bvSl3,'$150,000 − $230,000.'],['Year 1 depreciation tax shield under double-declining ($)',dd[0]*.25,'$200,000 × 25%.']],
  w:['In 100 words or fewer: Redwood\'s CFO prefers double-declining depreciation. Explain the effect on year-1 profit, tax and cash, and what stays the same over the full life.',[['profit',2,'States year-1 profit is lower under accelerated depreciation.'],['cash',2,'Explains cash is unaffected except through the tax saved earlier.'],['total',2,'States total depreciation over the life is the same.']]]},
 x:{brief:'Build a depreciation schedule in Excel for a 5-year asset. Put cost, salvage, life and tax rate in blue input cells. Build straight-line and double-declining-balance schedules year by year (use MIN so book value never falls below salvage), with accumulated depreciation, book value and tax shield. Add a cell for sale price and year of sale and calculate the gain or loss under each method. Then change the life to 4 years and note the effect; restore 5.',
   acc:`Year 1 DDB depreciation is ${$(dd[0])} and the straight-line book value after 3 years is ${$(bvSl3)}.`,key:{sheet:'Model',cells:[{cell:'C8',label:'Year 1 DDB depreciation',expected:dd[0]},{cell:'B20',label:'Straight-line book value after 3 years',expected:bvSl3}]},scenario:{life:4,expectedSlDepreciation:f.depreciationSL(cost,salv,4)}},
 exam:{title:'Depreciation',items:[
  ['Cost $60,000, salvage $6,000, life 6 years. Straight-line depreciation per year ($)?',f.depreciationSL(60000,6000,6),'($60,000 − $6,000) ÷ 6.'],
  ['Book value after 4 years, straight-line ($)?',60000-4*9000,'$60,000 − 4 × $9,000.'],
  ['The asset is sold after 4 years for $30,000. Gain or loss ($; loss negative)?',30000-(60000-4*9000),'$30,000 − $24,000.'],
  ['Tax shield from one year of straight-line depreciation at a 30% tax rate ($)?',9000*.3,'$9,000 × 30%.']],
  w:['In 75 words or fewer: why do analysts add depreciation back when estimating cash flow?',[['non-cash',2,'Explains depreciation reduces profit but is not a cash payment in the period.'],['capex',2,'Notes the cash was spent earlier as capex.']]]}});
}

// ---------- Day 35 ----------
{ const price=600000,book=350000,ppe=80000,intang=100000,dtl=(ppe+intang)*.25; const g=f.goodwill(price,book,ppe+intang,dtl); const fvNet=book+ppe+intang-dtl;
add(35,'Intangibles, goodwill and impairment',{kind:'F',skills:['acc.goodwill'],
 obj:['Calculate goodwill from a purchase price and fair values.','Explain amortization of identified intangibles and write-ups.','Describe goodwill impairment and its effect on profit.'],
 teach:[
  'When one company buys another, the purchase price is allocated across what was bought. The buyer first restates the target\'s identifiable assets and liabilities to fair value, including intangibles the target never recorded such as customer lists, brands and technology. Whatever price is left over is goodwill.',
  'Goodwill = purchase price − fair value of net identifiable assets. Fair value of net identifiable assets = book equity + write-ups of assets to fair value − deferred tax liability on those write-ups. The deferred tax liability arises because the write-up raises book value but not tax basis.',
  'Identified intangibles with a finite life, such as customer relationships, are amortized over that life. Write-ups of PP&E are depreciated. Both reduce the buyer\'s profit after the deal, so deal models include extra D&A.',
  'Goodwill is not amortized under US GAAP for public companies or under IFRS. Instead it is tested for impairment at least once a year. If the unit\'s value falls so that goodwill is worth less than its carrying amount, the difference is written off as an impairment charge.',
  'An impairment is non-cash, but it signals the buyer overpaid or conditions have deteriorated. It reduces net income and equity in the period, and analysts often exclude it when looking at underlying earnings while still noting the capital that was destroyed.',
  `Worked example: price $300, book equity $180, PP&E write-up $40, deferred tax liability 25% of $40 = $10. Net identifiable assets = 180 + 40 − 10 = $210. Goodwill = $90.`],
 kc:[
  ['Goodwill equals:','Purchase price minus fair value of net identifiable assets',['Purchase price minus book equity','Revenue minus costs','Market cap minus debt'],'Goodwill is the unexplained remainder.'],
  ['A write-up of assets to fair value creates:','A deferred tax liability',['More cash','Lower goodwill automatically','An impairment'],'Book value rises but tax basis does not.'],
  ['Customer relationships acquired in a deal are usually:','Amortized over their useful life',['Never recorded','Expensed immediately','Added to goodwill only'],'They are identifiable intangibles with a finite life.'],
  ['Goodwill is tested:','For impairment at least annually',['Never','Only when sold','Every month for amortization'],'It is not amortized.'],
  ['An impairment charge:','Reduces profit but is non-cash',['Reduces cash','Increases equity','Increases revenue'],'It writes down an asset.'],
  ['A large goodwill balance relative to equity suggests:','Risk of future impairment if the deal underperforms',['No risk','Strong cash','Low debt'],'It represents price paid above identifiable assets.']],
 case:{title:'Acquisition of Beacon Controls (fictional)',scenario:'Harbor Group buys Beacon for $600,000. Beacon\'s book equity is $350,000. Fair-value write-ups: PP&E +$80,000 (depreciated over 8 years) and customer relationships $100,000 (amortized over 10 years). Deferred tax liability is 25% of total write-ups. Round to whole dollars.',
  items:[['Total write-ups ($)',ppe+intang,'$80,000 + $100,000.'],['Deferred tax liability ($)',dtl,'$180,000 × 25%.'],['Fair value of net identifiable assets ($)',fvNet,'$350,000 + $180,000 − $45,000.'],['Goodwill ($)',g,'$600,000 − $485,000.'],['Extra annual amortization of customer relationships ($)',intang/10,'$100,000 ÷ 10.'],['Extra annual depreciation on the PP&E write-up ($)',ppe/8,'$80,000 ÷ 8.'],['Total extra annual D&A ($)',intang/10+ppe/8,'$10,000 + $10,000.'],['Annual after-tax effect on net income of the extra D&A ($; negative)',-(intang/10+ppe/8)*.75,'−$20,000 × (1 − 25%).']],
  w:['In 100 words or fewer: a year later Beacon\'s sales fall 30% and goodwill is $115,000. What should Harbor ask about goodwill and how would an impairment show up?',[['test',2,'Says goodwill must be tested for impairment and compares carrying amount with value.'],['effect',2,'States an impairment is a non-cash charge reducing profit and equity.'],['signal',2,'Notes what it signals, such as overpayment or deteriorating performance.']]]},
 x:{brief:'Build a purchase price allocation in Excel. Put price, book equity, PP&E write-up, intangible write-up and tax rate in blue input cells. Calculate the deferred tax liability, fair value of net identifiable assets and goodwill with formulas. Add the annual extra depreciation and amortization from input lives and the after-tax effect on net income. Then change the price to $650,000 and note the goodwill; restore $600,000.',
   acc:`Goodwill is ${$(g)} and total extra D&A is ${$(intang/10+ppe/8)}.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Goodwill',expected:g},{cell:'B16',label:'Extra annual D&A',expected:intang/10+ppe/8}]},scenario:{price:650000,expectedGoodwill:f.goodwill(650000,book,ppe+intang,dtl)}},
 exam:{title:'Goodwill',items:[
  ['Price $300,000; book equity $180,000; write-ups $40,000; deferred tax 25% of write-ups. Deferred tax liability ($)?',10000,'$40,000 × 25%.'],
  ['Same facts: fair value of net identifiable assets ($)?',180000+40000-10000,'$180,000 + $40,000 − $10,000.'],
  ['Same facts: goodwill ($)?',f.goodwill(300000,180000,40000,10000),'$300,000 − $210,000.'],
  ['Later the unit\'s implied goodwill is only $60,000. Impairment ($)?',f.goodwill(300000,180000,40000,10000)-60000,'$90,000 − $60,000.']],
  w:['In 75 words or fewer: why is goodwill tested for impairment instead of amortized?',[['principle',2,'Explains goodwill has no defined life and is tested for lost value.'],['effect',2,'Notes an impairment is a non-cash charge.']]]}});
}

// ---------- Day 36 ----------
{ const pay=50000,r=.08,n=5; const liab=f.pvAnnuity(pay,r,n); const int1=liab*r, prin1=pay-int1, end1=liab-prin1, dep=liab/n; const debt=400000, ebitda=200000;
add(36,'Leases and lease liabilities',{kind:'F',skills:['acc.leases'],
 obj:['Value a lease liability as the present value of lease payments.','Split the first payment into interest and principal.','Adjust leverage for leases when comparing companies.'],
 teach:[
  'A lease lets a company use an asset it does not own in exchange for payments. Under current accounting rules (IFRS 16 for everyone reporting under IFRS, and ASC 842 in the US) most leases are brought onto the balance sheet: the company records a right-of-use (ROU) asset and a lease liability.',
  'The lease liability starts at the present value of the remaining lease payments, discounted at the rate in the lease or the company\'s borrowing rate. A $50,000-a-year lease for five years at 8% has a liability equal to the present value of that annuity, found with the same annuity formula as a loan.',
  'Each payment is split like a loan payment: interest (the opening liability times the rate) and principal (the rest). The liability falls by the principal each year. The ROU asset is depreciated, usually straight-line over the lease term.',
  'Under IFRS 16 every lease looks like a finance lease: the expense is depreciation plus interest, so rent disappears from operating expenses and EBITDA rises. Under US GAAP, operating leases still show a single straight-line lease cost inside operating expenses, but the liability is on the balance sheet.',
  'For analysis, leases are debt-like. Adding the lease liability to debt, and (where rent was expensed above EBITDA) adding the lease cost back to EBITDA, makes leverage comparable between a company that leases and one that owns.',
  `Worked example: $10 a year for 3 years at 10%. Liability = 10 × 2.4869 = $24.87. Year-1 interest $2.49, principal $7.51, ending liability $17.36. The ROU asset is depreciated at $24.87 ÷ 3 = $8.29 a year.`],
 kc:[
  ['The initial lease liability equals:','The present value of the lease payments',['The total of all payments','The first payment','The asset\'s purchase price'],'Discounted at the lease or borrowing rate.'],
  ['A right-of-use asset is:','The right to use the leased asset, recorded on the balance sheet',['Cash','Revenue','An expense'],'It mirrors the liability.'],
  ['Each lease payment is split into:','Interest and principal',['Revenue and cost','Tax and profit','Equity and debt only'],'Like a loan.'],
  ['Under IFRS 16, moving rent out of operating expenses:','Raises EBITDA',['Lowers EBITDA','Has no effect on EBITDA','Raises revenue'],'Rent is replaced by depreciation and interest.'],
  ['When comparing leverage of a lessee and an owner, analysts:','Add the lease liability to debt',['Ignore leases','Subtract the lease from equity','Use revenue'],'Leases are debt-like.'],
  ['Lease interest in year 1 equals:','Opening liability × discount rate',['Payment ÷ rate','Asset cost × rate','Total payments × rate'],'Interest accrues on the outstanding balance.']],
 case:{title:'Shoreline Retail (fictional)',scenario:'Shoreline signs a 5-year lease with payments of $50,000 at the end of each year, discounted at 8%. The right-of-use asset is depreciated straight-line. Shoreline also has debt of $400,000 and EBITDA of $200,000 before adjusting for leases. Round to whole dollars; ratios to 2 decimals.',
  items:[['Initial lease liability ($)',liab,'$50,000 × [1 − 1.08⁻⁵] ÷ 0.08.'],['Year 1 interest ($)',int1,'Liability × 8%.'],['Year 1 principal repaid ($)',prin1,'$50,000 − interest.'],['Lease liability at the end of year 1 ($)',end1,'Opening liability − principal.'],['Annual ROU depreciation ($)',dep,'Liability ÷ 5.'],['Year 1 total expense: depreciation plus interest ($)',dep+int1,'Depreciation + interest.'],['Leverage before leases: debt ÷ EBITDA (x)',R(debt/ebitda),'$400,000 ÷ $200,000.'],['Lease-adjusted leverage: (debt + lease liability) ÷ (EBITDA + rent) (x)',R((debt+liab)/(ebitda+pay)),'($400,000 + lease liability) ÷ ($200,000 + $50,000).']],
  w:['In 100 words or fewer: a bank says Shoreline has 2.0x leverage. Explain why that may understate its true leverage and what you would do about it.',[['issue',2,'Explains leases are debt-like obligations not in reported debt.'],['adjustment',2,'Describes adding the lease liability to debt and rent to EBITDA.'],['result',2,'Quotes the adjusted ratio correctly.']]]},
 x:{brief:'Build a lease schedule in Excel. Put payment, discount rate and years in blue input cells. Calculate the lease liability with the PV function, then build a year-by-year schedule of opening liability, interest, principal, payment and closing liability, with ROU depreciation. Add a lease-adjusted leverage calculation using debt and EBITDA inputs. Then change the discount rate to 10% and note the liability; restore 8%.',
   acc:`Initial lease liability is ${$(liab)} and lease-adjusted leverage is ${R((debt+liab)/(ebitda+pay))}x.`,key:{sheet:'Model',cells:[{cell:'B8',label:'Lease liability',expected:liab},{cell:'B25',label:'Lease-adjusted leverage',expected:(debt+liab)/(ebitda+pay),tolerance:{abs:0.01}}]},scenario:{rate:.10,expectedLiability:f.pvAnnuity(pay,.10,n)}},
 exam:{title:'Lease basics',items:[
  ['A 4-year lease pays $10,000 at the end of each year; discount rate 6%. Lease liability ($)?',f.pvAnnuity(10000,.06,4),'$10,000 × [1 − 1.06⁻⁴] ÷ 0.06.'],
  ['Year 1 interest ($)?',f.pvAnnuity(10000,.06,4)*.06,'Liability × 6%.'],
  ['Year 1 principal ($)?',10000-f.pvAnnuity(10000,.06,4)*.06,'$10,000 − interest.'],
  ['Annual straight-line ROU depreciation ($)?',f.pvAnnuity(10000,.06,4)/4,'Liability ÷ 4.']],
  w:['In 75 words or fewer: why should an analyst treat lease liabilities as debt?',[['obligation',2,'Explains leases are fixed contractual obligations like borrowing.'],['comparability',2,'Explains this makes companies that lease and companies that own comparable.']]]}});
}

// ---------- Day 37 ----------
{ const pretax=400000,t=.25,bookDep=90000,taxDep=150000,diff=taxDep-bookDep; const taxable=pretax-diff, cur=taxable*t, tot=pretax*t, defx=tot-cur; const rev=40000;
add(37,'Income taxes: book versus cash',{kind:'F',skills:['acc.deferred_tax'],
 obj:['Separate current tax from deferred tax.','Calculate a deferred tax liability from a timing difference.','Explain why the effective tax rate can differ from the statutory rate.'],
 teach:[
  'Companies keep two sets of books for tax: the financial statements follow accounting rules, and the tax return follows tax law. Income and expenses often land in different years in each, so book income and taxable income differ.',
  'Tax expense on the income statement has two parts. Current tax is what is payable on the tax return this year (taxable income × rate). Deferred tax is the tax effect of timing differences that will reverse in later years. Total tax expense = current tax + deferred tax.',
  'The classic case is depreciation. If tax law lets a company depreciate faster than accounting does, taxable income is lower than book income now. Cash tax is lower than book tax expense, and the gap is recorded as a deferred tax liability (DTL): tax that will have to be paid when the difference reverses.',
  'Timing differences reverse. In later years, when tax depreciation falls below book depreciation, taxable income exceeds book income, cash tax is higher than book tax, and the DTL shrinks. A company that keeps growing its asset base can keep its DTL growing for years.',
  'Some differences are permanent, such as non-deductible fines or tax-exempt income, and these change the effective tax rate (tax expense ÷ pre-tax income) without creating deferred taxes. Analysts compare the effective rate with the statutory rate and ask what explains the gap.',
  `Worked example: pre-tax book income $100, tax depreciation $20 above book depreciation, rate 25%. Taxable income is $80, current tax $20, total tax expense $25, deferred tax expense $5 (a DTL increase). Cash taxes are $5 lower than the expense.`],
 kc:[
  ['Current tax is based on:','Taxable income on the tax return',['Book income','Revenue','Cash flow'],'It is what is payable now.'],
  ['A deferred tax liability arises when:','Taxable income is below book income because of timing differences',['Taxable income exceeds book income','Revenue is deferred','Debt is issued'],'Tax is postponed, not avoided.'],
  ['Faster tax depreciation than book depreciation causes cash tax to be:','Lower than book tax expense now',['Higher than book tax expense now','Equal','Zero forever'],'Taxable income is lower in the early years.'],
  ['Total tax expense equals:','Current tax plus deferred tax',['Current tax minus deferred tax','Revenue × rate','Cash taxes paid only'],'Both parts are on the income statement.'],
  ['A permanent difference changes:','The effective tax rate',['The DTL','Revenue','Cash only'],'It never reverses.'],
  ['When timing differences reverse, the DTL:','Decreases',['Increases','Is unchanged','Becomes revenue'],'Cash tax exceeds book tax.']],
 case:{title:'Redwood Packaging, tax view (fictional)',scenario:'Redwood\'s pre-tax book income is $400,000. Book depreciation is $90,000 and tax depreciation is $150,000. The tax rate is 25%. Assume that is the only difference. Round to whole dollars.',
  items:[['Timing difference in depreciation ($)',diff,'$150,000 − $90,000.'],['Taxable income ($)',taxable,'$400,000 − $60,000.'],['Current (cash) tax ($)',cur,'$340,000 × 25%.'],['Total tax expense on the income statement ($)',tot,'$400,000 × 25%.'],['Deferred tax expense ($)',defx,'$100,000 − $85,000.'],['Net income ($)',pretax-tot,'$400,000 − $100,000.'],['DTL after two identical years ($)',2*defx,'2 × $15,000.'],['In a reversal year, tax depreciation is $40,000 below book. Change in the DTL ($; negative)',-(40000*t),'−$40,000 × 25%.']],
  w:['In 100 words or fewer: Redwood\'s cash taxes ($85,000) are below its tax expense ($100,000). Explain why and whether the saving is permanent.',[['cause',2,'Explains faster tax depreciation lowers taxable income now.'],['deferral',2,'States the difference is a timing difference and becomes a DTL.'],['reversal',2,'Notes the tax is paid later when the difference reverses.']]]},
 x:{brief:'Build a book-versus-tax reconciliation in Excel. Put pre-tax income, book depreciation, tax depreciation and the tax rate in blue input cells. Calculate taxable income, current tax, total tax expense, deferred tax expense and net income with formulas, and roll a DTL balance over three years using a row of annual differences. Then change tax depreciation to $120,000 and note the current tax; restore $150,000.',
   acc:`Current tax is ${$(cur)} and deferred tax expense is ${$(defx)}.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Current tax',expected:cur},{cell:'B12',label:'Deferred tax expense',expected:defx}]},scenario:{taxDepreciation:120000,expectedCurrentTax:(pretax-30000)*t}},
 exam:{title:'Deferred tax',items:[
  ['Pre-tax book income $200,000; tax depreciation exceeds book by $30,000; rate 30%. Taxable income ($)?',170000,'$200,000 − $30,000.'],
  ['Current tax ($)?',51000,'$170,000 × 30%.'],
  ['Total tax expense ($)?',60000,'$200,000 × 30%.'],
  ['Deferred tax expense ($)?',9000,'$60,000 − $51,000.']],
  w:['In 75 words or fewer: why can a growing company carry a rising deferred tax liability for many years?',[['mechanism',2,'Explains new assets keep creating new timing differences.'],['reversal',2,'Notes each difference only reverses when assets stop growing or age.']]]}});
}

// ---------- Day 38 ----------
{ const ni=2400000,pref=200000,basic=1000000,opts=[{n:100000,strike:20}],price=40; const dil=f.dilutedShares({basic,options:opts,price}); const eB=f.eps(ni,pref,basic), eD=f.eps(ni,pref,dil); const bb=100000; const eBb=f.eps(ni,pref,basic-bb);
add(38,'Equity, EPS and share counts',{kind:'F',skills:['acc.eps'],
 obj:['Calculate basic and diluted earnings per share.','Apply the treasury stock method to options.','Explain how buybacks and dividends change EPS and payout.'],
 teach:[
  'Earnings per share (EPS) divides profit belonging to common shareholders by the number of common shares. Basic EPS = (net income − preferred dividends) ÷ weighted average common shares. Preferred dividends come out because preferred holders are paid before common holders.',
  'Diluted EPS adds the shares that could be created by options, warrants, RSUs and convertibles, because those would dilute existing holders. It is always equal to or lower than basic EPS and is the figure most analysts use for valuation.',
  'The treasury stock method handles in-the-money options. Assume the holders exercise and pay the strike price, and the company uses that cash to buy back shares at the current price. The net new shares = options × (1 − strike ÷ price). Options with a strike above the price are ignored because nobody would exercise.',
  'A buyback reduces shares outstanding and usually raises EPS even when net income is unchanged, because profit is divided among fewer shares. It uses cash (shares bought × price), and that cash no longer earns interest or funds growth, so the true benefit depends on what the cash would otherwise have done.',
  'Dividends are cash paid to shareholders. The payout ratio = dividends ÷ net income shows how much of profit is distributed; the rest is retained. Price-to-earnings (P/E) = share price ÷ EPS expresses how much the market pays for one dollar of earnings.',
  `Worked example: net income $100, no preferred, 50 basic shares, 10 options with a $20 strike, share price $40. Net new shares = 10 × (1 − 20 ÷ 40) = 5, so diluted shares are 55. Basic EPS is $2.00 and diluted EPS is $1.82.`],
 kc:[
  ['Basic EPS is calculated using:','Net income less preferred dividends, over weighted common shares',['Revenue over shares','Net income over total assets','Dividends over price'],'It measures profit per common share.'],
  ['Diluted EPS is generally:','Equal to or lower than basic EPS',['Higher than basic EPS','Always twice basic EPS','Unrelated to basic EPS'],'More shares divide the same profit.'],
  ['Options with a strike price above the share price are:','Ignored in diluted shares',['Always counted','Counted twice','Subtracted from shares'],'They are out of the money.'],
  ['A buyback usually raises EPS because:','There are fewer shares for the same profit',['Profit rises automatically','Revenue rises','Preferred dividends disappear'],'The denominator falls.'],
  ['Payout ratio equals:','Dividends ÷ net income',['Net income ÷ dividends','Dividends ÷ revenue','Price ÷ EPS'],'The share of profit paid out.'],
  ['P/E equals:','Share price ÷ EPS',['EPS ÷ price','Price ÷ revenue','Dividends ÷ EPS'],'What investors pay per dollar of earnings.']],
 case:{title:'Ridgeway Industries (fictional)',scenario:'Ridgeway: net income $2,400,000; preferred dividends $200,000; 1,000,000 weighted basic shares; 100,000 options with a $20 strike; share price $40; common dividends $500,000. Round to 2 decimals.',
  items:[['Basic EPS ($)',eB,'($2,400,000 − $200,000) ÷ 1,000,000.'],['Net new shares from options, treasury stock method (shares)',dil-basic,'100,000 × (1 − 20 ÷ 40).'],['Diluted shares (shares)',dil,'1,000,000 + 50,000.'],['Diluted EPS ($)',eD,'$2,200,000 ÷ 1,050,000.'],['Basic EPS if Ridgeway buys back 100,000 shares, profit unchanged ($)',eBb,'$2,200,000 ÷ 900,000.'],['Cash needed for that buyback at $40 ($)',bb*price,'100,000 × $40.'],['Price-to-earnings on basic EPS (x)',R(price/eB),'$40 ÷ $2.20.'],['Dividend payout ratio on net income (%)',P(500000/ni),'$500,000 ÷ $2,400,000.']],
  w:['In 100 words or fewer: management says the buyback "raises EPS by 11%". What would you check before agreeing it creates value?',[['arithmetic',2,'Recognizes the lift comes from a smaller share count.'],['cash',2,'Notes the cash used has an opportunity cost or lost interest.'],['value',2,'Asks about price paid versus intrinsic value or alternative uses.']]]},
 x:{brief:'Build an EPS model in Excel. Put net income, preferred dividends, basic shares, option count, strike and share price in blue input cells. Calculate basic EPS, treasury-method dilution (using MAX so out-of-the-money options add zero), diluted shares and diluted EPS. Add a buyback block that reduces shares by the amount of cash divided by price. Then change the share price to $15 and see the options drop out; restore $40.',
   acc:`Diluted EPS is $${R(eD)} and diluted shares are ${dil.toLocaleString('en-US')}.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Diluted shares',expected:dil},{cell:'B13',label:'Diluted EPS',expected:eD,tolerance:{abs:0.01}}]},scenario:{price:15,expectedDilutedShares:basic}},
 exam:{title:'EPS',items:[
  ['Net income $1,000,000; preferred dividends $100,000; 450,000 shares. Basic EPS ($)?',2,'$900,000 ÷ 450,000.'],
  ['40,000 options, strike $10, share price $20. Net new shares?',20000,'40,000 × (1 − 10 ÷ 20).'],
  ['Diluted EPS ($)?',f.eps(1000000,100000,470000),'$900,000 ÷ 470,000.'],
  ['P/E at a $20 price on basic EPS (x)?',10,'$20 ÷ $2.00.']],
  w:['In 75 words or fewer: why do analysts prefer diluted EPS?',[['dilution',2,'Explains it counts shares that could be issued.'],['conservatism',2,'Notes it gives a more cautious per-share profit.']]]}});
}

// ---------- Day 39 ----------
{ const ni=100000,da=40000; const ar0=120000,ar1=150000,inv0=80000,inv1=100000,ap0=60000,ap1=75000,acc0=10000,acc1=15000; const ppe0=400000,ppe1=440000;
  const capex=ppe1-ppe0+da; const cfo=f.indirectCfo({ni,da,dAr:ar1-ar0,dInv:inv1-inv0,dAp:(ap1-ap0)+(acc1-acc0)}); const sale=10000,iss=50000,rep=20000,div=30000,bb=10000; const cfi=-capex+sale, cff=iss-rep-div-bb; const net=cfo+cfi+cff; const cash0=60000;
add(39,'Building the cash flow statement from two balance sheets',{kind:'F',skills:['acc.cfs_build'],
 obj:['Derive working capital changes and capex from two balance sheets.','Build operating, investing and financing cash flows.','Reconcile to the change in cash.'],
 teach:[
  'The cash flow statement can be built from the income statement and two consecutive balance sheets, with no extra information about cash. Every balance sheet change other than cash explains where cash went or came from.',
  'Operating cash flow (indirect method) starts at net income, adds back non-cash items such as depreciation and amortization, then adjusts for changes in operating working capital: an increase in an asset (receivables, inventory) uses cash, and an increase in a liability (payables, accrued liabilities) provides cash.',
  'Investing cash flow covers long-term assets. Capex is not given directly, but it can be derived: ending net PP&E = beginning net PP&E + capex − depreciation, so capex = change in net PP&E + depreciation. Proceeds from asset sales are inflows.',
  'Financing cash flow covers debt and equity: debt issued is an inflow and repaid is an outflow; shares issued are inflows and repurchases are outflows; dividends are outflows. Interest paid is usually in operating activities, as it has already reduced net income.',
  'The three sections add up to the net change in cash, and beginning cash plus that change must equal the ending cash on the balance sheet. If it does not, something was missed, which makes this reconciliation the best error check in a model.',
  `Worked example: net income $50, D&A $10, receivables up $8, payables up $3 gives CFO = 50 + 10 − 8 + 3 = $55. Net PP&E rises from $200 to $215 with D&A of $10, so capex is 15 + 10 = $25. Free cash flow is $55 − $25 = $30.`],
 kc:[
  ['An increase in receivables causes operating cash flow to:','Fall',['Rise','Stay the same','Double'],'More cash is tied up in unpaid sales.'],
  ['An increase in accounts payable causes operating cash flow to:','Rise',['Fall','Stay the same','Become negative'],'The company paid its suppliers later.'],
  ['Capex can be derived as:','Change in net PP&E plus depreciation',['Change in net PP&E minus depreciation','Depreciation only','Revenue minus PP&E'],'Net PP&E = begin + capex − depreciation.'],
  ['Dividends paid appear in:','Financing activities',['Operating activities','Investing activities','Not on the statement'],'They are a return to owners.'],
  ['Beginning cash plus net change in cash equals:','Ending cash on the balance sheet',['Net income','Free cash flow','Total assets'],'It must reconcile.'],
  ['Proceeds from selling equipment are:','Investing inflows',['Financing inflows','Operating outflows','Revenue'],'They are long-term asset transactions.']],
 case:{title:'Lakeside Foods (fictional)',scenario:'Net income $100,000; D&A $40,000. Balance sheet, start to end of year: receivables $120,000 to $150,000; inventory $80,000 to $100,000; payables $60,000 to $75,000; accrued liabilities $10,000 to $15,000; net PP&E $400,000 to $440,000. Also: equipment sale proceeds $10,000; new debt $50,000; debt repaid $20,000; dividends $30,000; share repurchases $10,000. Opening cash $60,000. Round to whole dollars.',
  items:[['Cash used by the increase in receivables and inventory ($; negative)',-(ar1-ar0)-(inv1-inv0),'−$30,000 − $20,000.'],['Cash provided by the increase in payables and accrued liabilities ($)',(ap1-ap0)+(acc1-acc0),'$15,000 + $5,000.'],['Cash flow from operations ($)',cfo,'$100,000 + $40,000 − $50,000 + $20,000.'],['Capex derived from PP&E ($)',capex,'($440,000 − $400,000) + $40,000.'],['Cash flow from investing ($)',cfi,'−$80,000 + $10,000.'],['Cash flow from financing ($)',cff,'$50,000 − $20,000 − $30,000 − $10,000.'],['Net change in cash ($)',net,'$110,000 − $70,000 − $10,000.'],['Ending cash ($)',cash0+net,'$60,000 + $30,000.']],
  w:['In 100 words or fewer: Lakeside\'s CFO is $110,000 on net income of $100,000. Explain what drives the difference and what you would watch.',[['drivers',2,'Identifies depreciation and working capital as the drivers.'],['quality',2,'Comments on whether working capital build is a concern.'],['follow-up',2,'Names a specific item to monitor such as receivable growth.']]]},
 x:{brief:'Build a cash flow statement in Excel from two balance sheets. Put the opening and closing balance sheet items, net income, D&A and the financing items in blue input cells. Calculate changes in working capital, derived capex, and the three cash flow sections with formulas. Reconcile beginning cash plus net change to ending cash with a check cell that should equal zero. Then change the receivables closing balance to $170,000 and note the cash flow from operations; restore $150,000.',
   acc:`CFO is ${$(cfo)} and ending cash is ${$(cash0+net)}.`,key:{sheet:'Model',cells:[{cell:'B16',label:'Cash flow from operations',expected:cfo},{cell:'B30',label:'Ending cash',expected:cash0+net}]},scenario:{closingReceivables:170000,expectedCfo:cfo-20000}},
 exam:{title:'Cash flow build',items:[
  ['Net income $60,000; D&A $20,000; receivables up $10,000; inventory up $5,000; payables up $8,000. CFO ($)?',f.indirectCfo({ni:60000,da:20000,dAr:10000,dInv:5000,dAp:8000}),'$60,000 + $20,000 − $10,000 − $5,000 + $8,000.'],
  ['Net PP&E rises $15,000 with $20,000 of D&A. Capex ($)?',35000,'$15,000 + $20,000.'],
  ['Debt issued $30,000; dividends $12,000. Cash flow from financing ($)?',18000,'$30,000 − $12,000.'],
  ['Opening cash $25,000. CFO $73,000, investing −$35,000, financing from above. Ending cash ($)?',25000+73000-35000+18000,'$25,000 + $73,000 − $35,000 + $18,000.']],
  w:['In 75 words or fewer: why does an increase in inventory reduce operating cash flow?',[['mechanism',2,'Explains inventory purchases use cash before the goods are sold.'],['link',2,'Connects to working capital tied up in operations.']]]}});
}

// ---------- Day 40 ----------
{ const ni=60,div=20,capex=50,da=30,dAr=10,dInv=5,dAp=5,debtRep=15; const cfo=ni+da-dAr-dInv+dAp, cfi=-capex, cff=-debtRep-div; const cash1=100+cfo+cfi+cff; const ppe1=300+capex-da; const assets=cash1+90+65+ppe1; const re1=190+ni-div; const le=55+185+100+re1;
add(40,'Three statements: making them balance',{kind:'F',skills:['acc.three_statement'],
 obj:['Link the income statement, balance sheet and cash flow statement.','Roll forward retained earnings, PP&E and debt.','Use the balance check to find mistakes.'],
 teach:[
  'The three statements are one system. Net income flows to retained earnings on the balance sheet and is the starting line of the cash flow statement. The cash flow statement explains the change in the cash line on the balance sheet. If the links are right, the balance sheet balances without any plug.',
  'Each balance sheet line has a roll-forward. Retained earnings: beginning + net income − dividends. PP&E: beginning + capex − depreciation. Debt: beginning + borrowing − repayment. Working capital items: driven by revenue and cost drivers, with changes flowing to operating cash flow.',
  'Build in a fixed order: income statement first, then the balance sheet items that depend on it, then the cash flow statement from the changes, and finally cash on the balance sheet as the closing line from the cash flow statement. Cash should never be typed or plugged.',
  'The balance check is total assets minus total liabilities and equity. It should be exactly zero. If it is not, the difference is a clue: a difference equal to a single item (say depreciation) usually means a line was left out of one statement, or a sign was wrong.',
  'Common errors include forgetting to add depreciation back, treating a working capital increase as a source rather than a use of cash, paying a dividend without reducing retained earnings, and double counting capex.',
  `Worked example: opening cash $100, receivables $80, inventory $60, PP&E $300 (assets $540). Net income $60 and dividends $20 add $40 to retained earnings. The balance check after the year must be zero.`],
 kc:[
  ['Net income flows to the balance sheet through:','Retained earnings',['Cash','Receivables','Debt'],'Profit that is not paid out is retained.'],
  ['Ending cash on the balance sheet should come from:','The cash flow statement',['A typed number','Revenue','Retained earnings'],'It is the closing line of the cash flow statement.'],
  ['A balance check difference of exactly the depreciation amount suggests:','Depreciation was missed or mishandled on one statement',['Revenue was too high','Tax was wrong','Debt was repaid'],'Single-item differences point to a single missed line.'],
  ['Paying a dividend:','Reduces retained earnings and cash',['Raises net income','Raises revenue','Has no effect on cash'],'Both sides of the balance sheet fall.'],
  ['PP&E roll-forward is:','Beginning + capex − depreciation',['Beginning − capex + depreciation','Beginning + depreciation','Capex − depreciation only'],'Additions less the charge.'],
  ['A plug in cash to force the balance sheet to balance is:','A sign of an error being hidden',['Best practice','Required','Harmless'],'Cash must come from the cash flow statement.']],
 case:{title:'Pinecrest Tools (fictional)',scenario:'Opening balance sheet ($ thousands): cash 100, receivables 80, inventory 60, PP&E 300; payables 50, debt 200, paid-in capital 100, retained earnings 190. During the year: net income 60; dividends 20; capex 50; depreciation 30; receivables up 10; inventory up 5; payables up 5; debt repaid 15.',
  items:[['Cash flow from operations ($ thousands)',cfo,'60 + 30 − 10 − 5 + 5.'],['Cash flow from investing ($ thousands)',cfi,'Capex of 50 is an outflow.'],['Cash flow from financing ($ thousands)',cff,'−15 − 20.'],['Ending cash ($ thousands)',cash1,'100 + 80 − 50 − 35.'],['Ending PP&E ($ thousands)',ppe1,'300 + 50 − 30.'],['Ending retained earnings ($ thousands)',re1,'190 + 60 − 20.'],['Total assets ($ thousands)',assets,'Cash + receivables + inventory + PP&E.'],['Total liabilities and equity minus total assets ($ thousands)',le-assets,'It should be exactly zero.']],
  w:['In 100 words or fewer: a junior analyst\'s model is out of balance by exactly the depreciation figure. Describe how you would find the error.',[['clue',2,'Recognizes a difference equal to depreciation points to one missed item.'],['method',2,'Describes checking each statement link for depreciation.'],['prevention',2,'Suggests a check or never plugging cash.']]]},
 x:{brief:'Build a one-year three-statement model in Excel. Put the opening balance sheet and the year\'s drivers in blue input cells. Build a short income statement, roll forward retained earnings, PP&E and debt, derive the cash flow statement from the changes, and take ending cash from the cash flow statement. Add a balance check that must equal zero. Then change the dividend to $30 and confirm the check stays at zero; restore $20.',
   acc:`Ending cash is $${cash1} thousand and total assets are $${assets} thousand, and the balance check is zero.`,key:{sheet:'Model',cells:[{cell:'B30',label:'Ending cash',expected:cash1},{cell:'B31',label:'Balance check',expected:0,tolerance:{abs:0.01}}]},scenario:{dividends:30,expectedEndingCash:cash1-10}},
 exam:{title:'Balance and link',items:[
  ['Retained earnings 150; net income 40; dividends 15. Ending retained earnings?',175,'150 + 40 − 15.'],
  ['Net PP&E 200; capex 35; depreciation 25. Ending net PP&E?',210,'200 + 35 − 25.'],
  ['Opening cash 40; CFO 55; investing −35; financing −10. Ending cash?',50,'40 + 55 − 35 − 10.'],
  ['Total assets 500; liabilities 310; equity 190. Balance check (assets − liabilities − equity)?',0,'500 − 310 − 190.']],
  w:['In 75 words or fewer: why should cash on the balance sheet never be typed in?',[['link',2,'Explains cash must come from the cash flow statement.'],['detection',2,'Notes a typed or plugged cash hides errors the balance check should find.']]]}});
}

// ---------- Day 41 ----------
{ const y1={rev:2000000,cogs:1200000,opex:500000}, y2={rev:2300000,cogs:1449000,opex:575000}; const e1=y1.rev-y1.cogs-y1.opex,e2=y2.rev-y2.cogs-y2.opex;
add(41,'Common-size and trend analysis',{kind:'F',skills:['acc.common_size'],
 obj:['Express an income statement as a percentage of revenue.','Calculate year-on-year growth and index numbers.','Convert a margin change into a dollar impact.'],
 teach:[
  'Raw dollar figures are hard to compare across years or companies of different size. Common-size analysis divides every line of a statement by a base: revenue for the income statement, total assets for the balance sheet. The result is a set of percentages that shows structure rather than scale.',
  'Vertical analysis reads a common-size statement down one period: cost of goods sold at 60% of revenue, operating expenses at 25%, and so on. Horizontal analysis reads the same line across periods using growth rates or index numbers, with the base year set to 100.',
  'Compare growth rates between lines. If revenue grows 15% and COGS grows 21%, margins are being squeezed even though both lines look healthy in dollars. The gap between growth rates is the story, and the common-size percentages quantify it.',
  'Changes in margins are measured in percentage points. A move from 60% to 63% is three percentage points, not 3%. To convert to dollars, multiply the change in the ratio by the current-year revenue: a three-point rise in the COGS ratio on revenue of $2.3 million costs $69,000 of profit.',
  'Use common-size statements to compare a company with peers or its own history, and to spot the lines that moved. They tell you where to dig; they do not explain why. The explanation needs the underlying drivers such as price, volume, mix and input costs.',
  `Worked example: revenue $100 and COGS $60 in year 1; revenue $120 and COGS $78 in year 2. COGS ratio rises from 60% to 65%. Revenue grew 20% but COGS grew 30%. At year-2 revenue, the five-point rise costs 5% × $120 = $6 of profit.`],
 kc:[
  ['A common-size income statement divides each line by:','Revenue',['Net income','Total assets','Equity'],'Revenue is the base for the income statement.'],
  ['An index number with a base year of 100 shows:','Change relative to the base year',['Absolute dollars','The profit margin','The tax rate'],'It standardizes the trend.'],
  ['A margin moving from 60% to 63% is a change of:','Three percentage points',['3%','5%','0.3%'],'Differences between percentages are in points.'],
  ['If COGS grows faster than revenue, the gross margin:','Falls',['Rises','Stays flat','Becomes revenue'],'Costs are rising faster than sales.'],
  ['Common-size analysis tells you:','Where to look, not why',['Why costs rose','What the price will be','The tax rate'],'Further analysis explains the cause.'],
  ['Dollar impact of a margin change equals:','Change in ratio × revenue',['Change in ratio ÷ revenue','Margin × tax','Revenue ÷ ratio'],'Convert points to dollars with the revenue base.']],
 case:{title:'Orchard Home Goods (fictional)',scenario:`Orchard: Year 1 revenue $2,000,000, COGS $1,200,000, operating expenses $500,000. Year 2 revenue $2,300,000, COGS $1,449,000, operating expenses $575,000. Round to 2 decimals.`,
  items:[['Year 1 COGS as % of revenue (%)',P(y1.cogs/y1.rev),'$1,200,000 ÷ $2,000,000.'],['Year 2 COGS as % of revenue (%)',P(y2.cogs/y2.rev),'$1,449,000 ÷ $2,300,000.'],['Year 1 operating margin (%)',P(e1/y1.rev),'$300,000 ÷ $2,000,000.'],['Year 2 operating margin (%)',P(e2/y2.rev),'$276,000 ÷ $2,300,000.'],['Revenue growth (%)',P(y2.rev/y1.rev-1),'$2,300,000 ÷ $2,000,000 − 1.'],['COGS growth (%)',P(y2.cogs/y1.cogs-1),'$1,449,000 ÷ $1,200,000 − 1.'],['Change in operating profit (%)',P(e2/e1-1),'$276,000 ÷ $300,000 − 1.'],['Profit lost in Year 2 from the higher COGS ratio ($)',(y2.cogs/y2.rev-y1.cogs/y1.rev)*y2.rev,'(63% − 60%) × $2,300,000.']],
  w:['In 100 words or fewer: revenue grew 15% but operating profit fell 8%. Explain what the common-size figures show and what you would ask management.',[['finding',2,'Identifies the rise in the COGS ratio as the cause.'],['quantification',2,'Quantifies the effect with correct figures.'],['question',2,'Asks about pricing, input costs or product mix.']]]},
 x:{brief:'Build a common-size and trend analysis in Excel for two years. Put revenue, COGS and operating expenses for both years in blue input cells. Calculate each line as a percentage of revenue, year-on-year growth for each line, operating profit and margin, and the dollar profit impact of any change in the COGS ratio. Then change Year 2 COGS to $1,380,000 and note the operating margin; restore $1,449,000.',
   acc:`Year 2 operating margin is ${P(e2/y2.rev)}% and the profit lost from the higher COGS ratio is ${$((y2.cogs/y2.rev-y1.cogs/y1.rev)*y2.rev)}.`,key:{sheet:'Model',cells:[{cell:'C12',label:'Year 2 operating margin (as a decimal)',expected:e2/y2.rev,tolerance:{abs:0.0005}},{cell:'C18',label:'Profit lost from higher COGS ratio',expected:(y2.cogs/y2.rev-y1.cogs/y1.rev)*y2.rev}]},scenario:{year2Cogs:1380000,expectedOperatingMargin:(y2.rev-1380000-y2.opex)/y2.rev}},
 exam:{title:'Common-size',items:[
  ['Revenue $800,000 and COGS $520,000. COGS as % of revenue (%)?',65,'$520,000 ÷ $800,000.'],
  ['Revenue rises to $1,000,000 and COGS to $680,000. New COGS ratio (%)?',68,'$680,000 ÷ $1,000,000.'],
  ['Change in the COGS ratio in percentage points?',3,'68 − 65.'],
  ['Dollar profit effect at $1,000,000 revenue ($; negative)?',-30000,'−3% × $1,000,000.']],
  w:['In 75 words or fewer: why measure margin changes in percentage points?',[['definition',2,'Explains a difference between two percentages is in points.'],['clarity',2,'Notes this avoids confusion with percentage growth of the margin.']]]}});
}

// ---------- Day 42 ----------
{ const price=50,vc=30,fix=400000,u=50000; const cm=(price-vc)*u, ebit=cm-fix, dolV=cm/ebit; const up=u*1.1, ebitUp=(price-vc)*up-fix; const dn=u*.8, ebitDn=(price-vc)*dn-fix; const be=fix/(price-vc);
  const alt={fix:600000,vc:25}; const ebitAlt=(price-alt.vc)*u-alt.fix; const dolAlt=(price-alt.vc)*u/ebitAlt; const cross=(alt.fix-fix)/(vc-alt.vc);
add(42,'Operating leverage and margin of safety',{kind:'F',skills:['acc.op_leverage'],
 obj:['Calculate the degree of operating leverage.','Estimate how a change in volume changes operating profit.','Compare high-fixed-cost and low-fixed-cost cost structures.'],
 teach:[
  'Operating leverage describes how much operating profit moves when volume moves. A business with high fixed costs and low variable costs has high operating leverage: once fixed costs are covered, each extra unit adds a lot of profit, and each lost unit removes a lot.',
  'The degree of operating leverage (DOL) = contribution margin ÷ operating profit (EBIT). A DOL of 1.67 means a 1% change in sales volume changes EBIT by about 1.67%, assuming price and unit variable cost stay fixed.',
  'DOL is not constant. It is highest near break-even, where a small change in volume swings profit from loss to gain, and it falls as profit rises above break-even. Always recalculate it at the volume you are analyzing.',
  'The margin of safety = (actual units − break-even units) ÷ actual units. It is the percentage by which volume can fall before the business starts losing money. A high DOL usually means a thin margin of safety and a bigger risk when demand drops.',
  'Compare two cost structures by finding the volume where they earn the same profit. Below it the low-fixed-cost design wins; above it the high-fixed-cost design wins. Which one is right depends on how certain the volume is.',
  `Worked example: price $10, variable cost $6, fixed costs $200, volume 100 units. Contribution $400, EBIT $200, DOL = 2.0. Break-even is 50 units, margin of safety 50%. A 10% rise in volume raises EBIT by 20%.`],
 kc:[
  ['Degree of operating leverage equals:','Contribution margin ÷ operating profit',['Operating profit ÷ revenue','Fixed costs ÷ revenue','Revenue ÷ units'],'It scales volume change into profit change.'],
  ['A business with high fixed costs has:','Higher operating leverage',['Lower operating leverage','No operating leverage','Negative leverage'],'Profit is more sensitive to volume.'],
  ['DOL is generally highest:','Near break-even',['Far above break-even','At zero volume only','At maximum capacity'],'Small changes swing profit a lot.'],
  ['Margin of safety is:','The percentage volume can fall before profit turns negative',['Net margin','Gross margin','The tax rate'],'It measures distance from break-even.'],
  ['At the volume where two cost structures earn equal profit:','Neither is better at that volume',['The first is always better','The second is always better','Profit is zero'],'They cross there.'],
  ['A 1.67 DOL means a 10% rise in volume raises EBIT by about:','16.7%',['1.67%','10%','6%'],'10% × 1.67.']],
 case:{title:'Summit Cycles (fictional)',scenario:'Summit sells bikes at $50 each. Variable cost is $30 per unit, fixed costs are $400,000, and volume is 50,000 units. An alternative automated design has fixed costs of $600,000 and variable cost of $25. Round to 2 decimals.',
  items:[['Contribution margin in total ($)',cm,'($50 − $30) × 50,000.'],['Operating profit ($)',ebit,'$1,000,000 − $400,000.'],['Degree of operating leverage (x)',R(dolV),'$1,000,000 ÷ $600,000.'],['EBIT if volume rises 10% ($)',ebitUp,'($50 − $30) × 55,000 − $400,000.'],['EBIT if volume falls 20% ($)',ebitDn,'($50 − $30) × 40,000 − $400,000.'],['Break-even volume (units)',be,'$400,000 ÷ $20.'],['Margin of safety (%)',P((u-be)/u),'(50,000 − 20,000) ÷ 50,000.'],['Volume at which both designs earn the same profit (units)',cross,'$200,000 ÷ $5.']],
  w:['In 100 words or fewer: should Summit adopt the automated design? Use the numbers and say what would change your mind.',[['recommendation',2,'Makes a clear recommendation tied to the crossover volume and expected demand.'],['risk',2,'Discusses higher operating leverage and downside risk.'],['trigger',2,'Names a demand level or assumption that would change the decision.']]]},
 x:{brief:'Build an operating leverage model in Excel. Put price, variable cost, fixed costs and volume in blue input cells. Calculate contribution, EBIT, DOL, break-even units and margin of safety with formulas, then add a table of EBIT at volumes from 30,000 to 70,000 for both cost structures. Calculate the crossover volume. Then change the volume to 45,000 and note the DOL; restore 50,000.',
   acc:`DOL is ${R(dolV)}x, break-even is ${be.toLocaleString('en-US')} units and the crossover is ${cross.toLocaleString('en-US')} units.`,key:{sheet:'Model',cells:[{cell:'B10',label:'DOL',expected:dolV,tolerance:{abs:0.01}},{cell:'B14',label:'Crossover volume',expected:cross}]},scenario:{volume:45000,expectedDol:(price-vc)*45000/((price-vc)*45000-fix)}},
 exam:{title:'Operating leverage',items:[
  ['Price $10, variable cost $6, fixed costs $200,000, volume 100,000 units. Contribution ($)?',400000,'$4 × 100,000.'],
  ['EBIT ($)?',200000,'$400,000 − $200,000.'],
  ['Degree of operating leverage (x)?',2,'$400,000 ÷ $200,000.'],
  ['Break-even volume (units)?',50000,'$200,000 ÷ $4.']],
  w:['In 75 words or fewer: why is high operating leverage risky when demand is uncertain?',[['mechanism',2,'Explains fixed costs do not fall when volume falls, so profit drops sharply.'],['safety',2,'Links to a thin margin of safety.']]]}});
}

// ---------- Day 43 (consulting) ----------
{ const nd=190000,ebitda=50000,ebit=42000,int=20000,ic=350000,tax=.25,rev=625000,ca=300000,cl=200000; const lev=nd/ebitda, cov=ebit/int, roicV=f.roic(ebit,tax,ic), ccc=f.cashConversionCycle(40,55,35), mg=ebitda/rev, cr=ca/cl;
  const score=15*(cr>=1.2)+25*(lev<=3)+20*(cov>=3)+20*(roicV>=.08)+10*(ccc<=75)+10*(mg>=.10);
add(43,'Diagnosing financial health: a scorecard',{kind:'C',skills:['con.fin_scorecard'],
 obj:['Choose a small set of ratios that cover liquidity, leverage, returns and efficiency.','Score a company against thresholds with explicit weights.','Turn a score into a prioritized recommendation.'],
 teach:[
  'Clients often ask, "Are we healthy?" A single ratio cannot answer that. A scorecard picks a handful of ratios that cover different dimensions, sets a threshold for each, and combines them with weights that reflect what matters most for this client.',
  'Cover at least four dimensions: liquidity (can it pay bills soon?), leverage and coverage (can it carry its debt?), returns (does it earn more than its cost of capital?) and efficiency (is cash stuck in operations?). Add margin if profitability is the question.',
  'Thresholds should come from somewhere defensible: loan covenants, peer medians, or industry rules of thumb. Write the source next to each threshold so the client can challenge it. A threshold you cannot defend will undermine the whole analysis.',
  'Weights express judgment. A company near its covenant limit deserves a heavier weight on leverage; a retailer in a downturn deserves more on liquidity. State the weights in advance and show how sensitive the score is to them.',
  'The score is a starting point, not the answer. The consulting step is to rank the failed items by impact and fixability, then recommend two or three actions with numbers: for example, how much net debt must fall, or how much EBITDA must rise, to get back to a covenant level.',
  `Worked example: net debt $90, EBITDA $30 gives 3.0x. If the target is 2.5x, net debt must fall to $75 (a $15 reduction) or EBITDA must rise to $36.`],
 kc:[
  ['A good scorecard covers:','Several dimensions such as liquidity, leverage, returns and efficiency',['Only revenue growth','Only net income','Only the share price'],'One number cannot show health.'],
  ['Thresholds should be:','Defensible and sourced',['Chosen at random','Hidden from the client','Always 1.0'],'Clients will challenge them.'],
  ['Weights in a scorecard express:','Judgment about what matters most',['A fixed law','The tax rate','Random chance'],'They should be explicit.'],
  ['A company close to a debt covenant should have:','A heavier weight on leverage',['No weight on leverage','A lower weight on leverage','Weight only on margins'],'The constraint is binding.'],
  ['After scoring, the consultant should:','Rank failed items by impact and fixability',['Stop at the score','Ignore failures','Change thresholds until it passes'],'The score only starts the work.'],
  ['To fall from 3.8x to 3.0x, net debt on $50,000 of EBITDA must fall to:','$150,000',['$190,000','$114,000','$38,000'],'3.0 × $50,000.']],
 case:{title:'Kestrel Logistics (fictional)',scenario:'Kestrel: current assets $300,000; current liabilities $200,000; net debt $190,000; EBITDA $50,000; EBIT $42,000; interest $20,000; tax rate 25%; invested capital $350,000; revenue $625,000; DSO 40 days, DIO 55 days, DPO 35 days. Thresholds and weights: current ratio at least 1.2 (15 points); net debt ÷ EBITDA at most 3.0 (25); interest cover at least 3.0 (20); ROIC at least 8% (20); cash conversion cycle at most 75 days (10); EBITDA margin at least 10% (10). A metric earns its full weight only if it passes. Round to 2 decimals.',
  items:[['Net debt ÷ EBITDA (x)',R(lev),'$190,000 ÷ $50,000.'],['Interest cover: EBIT ÷ interest (x)',R(cov),'$42,000 ÷ $20,000.'],['ROIC (%)',P(roicV),'$42,000 × (1 − 25%) ÷ $350,000.'],['Cash conversion cycle (days)',ccc,'40 + 55 − 35.'],['EBITDA margin (%)',P(mg),'$50,000 ÷ $625,000.'],['Scorecard total (out of 100)',score,'Passes: current ratio 15, ROIC 20, cash cycle 10.'],['Net debt reduction needed to reach 3.0x ($)',nd-3*ebitda,'$190,000 − 3 × $50,000.'],['EBITDA needed at current net debt to reach 3.0x ($)',R(nd/3),'$190,000 ÷ 3.']],
  w:['In 100 words or fewer: recommend the two highest-priority actions for Kestrel and quantify each.',[['prioritization',2,'Targets leverage and coverage as the failed items with greatest weight.'],['numbers',2,'Uses correct quantification such as the $40,000 debt reduction or $63,333 EBITDA.'],['feasibility',2,'Comments on how feasible or fast each action is.']]]},
 x:{brief:'Build a financial health scorecard in Excel. Put the raw inputs (current assets, liabilities, net debt, EBITDA, EBIT, interest, tax, invested capital, revenue, day counts) in blue input cells and the thresholds and weights in a table. Calculate each ratio, a pass or fail with IF, the points earned and the total score. Add the net debt reduction and the EBITDA needed to reach the leverage threshold. Then change EBITDA to $65,000 and note the new score; restore $50,000.',
   acc:`Total score is ${score} out of 100 and net debt reduction needed is ${$(nd-3*ebitda)}.`,key:{sheet:'Model',cells:[{cell:'B30',label:'Total score',expected:score},{cell:'B32',label:'Net debt reduction needed',expected:nd-3*ebitda}]},scenario:{ebitda:65000,expectedScore:15+(nd/65000<=3?25:0)+20*(ebit/int>=3)+20+10+10*(65000/rev>=.1)}},
 exam:{title:'Scorecard arithmetic',items:[
  ['Net debt $240,000; EBITDA $80,000. Net debt ÷ EBITDA (x)?',3,'$240,000 ÷ $80,000.'],
  ['EBIT $60,000; interest $15,000. Interest cover (x)?',4,'$60,000 ÷ $15,000.'],
  ['Weights: leverage 40, coverage 30, returns 30. Leverage fails (target 2.5x); coverage and returns pass. Score?',60,'30 + 30.'],
  ['Net debt reduction to reach 2.5x on $80,000 EBITDA ($)?',40000,'$240,000 − 2.5 × $80,000.']],
  w:['In 75 words or fewer: why should a scorecard show where each threshold came from?',[['credibility',2,'Explains thresholds must be defensible to be trusted.'],['challenge',2,'Notes it lets the client test or change them.']]]}});
}

// ---------- Day 44 ----------
{ const ebit=180000,t=.25,nwc=150000,ppe=600000,intang=100000; const ic=nwc+ppe+intang, nop=f.nopat(ebit,t), ro=nop/ic, w=.10, ep=f.economicProfit(nop,ic,w); const rev=1200000; const incNop=8000, incCap=100000, incEp=incNop-incCap*w;
add(44,'ROIC and economic profit',{kind:'F',skills:['acc.roic'],
 obj:['Calculate invested capital, NOPAT and ROIC.','Compute economic profit as a return spread over the cost of capital.','Split ROIC into margin and capital turnover.'],
 teach:[
  'Return on invested capital (ROIC) measures how much operating profit a company earns on the money invested in running the business. It is the cleanest test of whether growth creates value, because it ignores how the company is financed.',
  'NOPAT (net operating profit after tax) = EBIT × (1 − tax rate). Invested capital = operating working capital + net PP&E + other operating assets such as acquired intangibles. It can also be built from the financing side as debt + equity − excess cash. Both routes should agree.',
  'ROIC = NOPAT ÷ invested capital. Compare it with the weighted average cost of capital (WACC). If ROIC exceeds WACC the company earns a positive spread and grows value; if it is below, growth destroys value.',
  'Economic profit = NOPAT − WACC × invested capital, which equals (ROIC − WACC) × invested capital. It converts the return spread into dollars and answers whether the company earned more than investors required.',
  'ROIC splits into two drivers: NOPAT margin (NOPAT ÷ revenue) and capital turnover (revenue ÷ invested capital). Raise ROIC by earning more per dollar of sales, by using less capital per dollar of sales, or both.',
  `Worked example: NOPAT $90, invested capital $600, WACC 10%. ROIC 15%. Economic profit $90 − $60 = $30. A new project that adds $100 of capital and $8 of NOPAT earns 8%, below 10%, so economic profit falls by $2.`],
 kc:[
  ['NOPAT equals:','EBIT × (1 − tax rate)',['Net income','EBITDA − tax','Revenue × margin'],'Operating profit after tax, before financing costs.'],
  ['Invested capital is:','Operating working capital plus net PP&E and other operating assets',['Cash only','Equity only','Revenue'],'The capital tied up in operations.'],
  ['If ROIC exceeds WACC, growth:','Creates value',['Destroys value','Is irrelevant','Is impossible'],'The spread is positive.'],
  ['Economic profit equals:','NOPAT minus WACC × invested capital',['Net income minus dividends','EBIT minus interest','Revenue minus capital'],'Profit after charging for capital.'],
  ['ROIC splits into:','NOPAT margin and capital turnover',['Price and volume','Debt and equity','Gross and net margin'],'Profit per sale times sales per capital.'],
  ['An investment earning 8% when WACC is 10%:','Reduces economic profit',['Raises economic profit','Has no effect','Equals WACC'],'Return is below the cost of capital.']],
 case:{title:'Ironwood Components (fictional)',scenario:'Ironwood: EBIT $180,000; tax rate 25%; operating working capital $150,000; net PP&E $600,000; acquired intangibles $100,000; revenue $1,200,000; WACC 10%. A proposed expansion adds $100,000 of capital and $8,000 of NOPAT. Round to 2 decimals.',
  items:[['NOPAT ($)',nop,'$180,000 × (1 − 25%).'],['Invested capital ($)',ic,'$150,000 + $600,000 + $100,000.'],['ROIC (%)',P(ro),'$135,000 ÷ $850,000.'],['ROIC minus WACC (percentage points)',P(ro-w),'15.88% − 10%.'],['Economic profit ($)',ep,'$135,000 − 10% × $850,000.'],['NOPAT margin (%)',P(nop/rev),'$135,000 ÷ $1,200,000.'],['Capital turnover (x)',R(rev/ic),'$1,200,000 ÷ $850,000.'],['Change in economic profit from the expansion ($; negative)',incEp,'$8,000 − 10% × $100,000.']],
  w:['In 100 words or fewer: should Ironwood approve the expansion even though total ROIC stays above WACC? Explain.',[['marginal return',2,'Focuses on the 8% return on the new capital versus the 10% cost.'],['value',2,'Notes it reduces economic profit and value.'],['alternative',2,'Suggests what would make it acceptable such as higher NOPAT or less capital.']]]},
 x:{brief:'Build a ROIC and economic profit model in Excel. Put EBIT, tax, working capital, PP&E, intangibles, revenue and WACC in blue input cells. Calculate NOPAT, invested capital, ROIC, spread, economic profit, margin and turnover (and check that margin times turnover equals ROIC). Add an incremental-investment block. Then change WACC to 12% and note economic profit; restore 10%.',
   acc:`ROIC is ${P(ro)}% and economic profit is ${$(ep)}.`,key:{sheet:'Model',cells:[{cell:'B12',label:'ROIC (as a decimal)',expected:ro,tolerance:{abs:0.0005}},{cell:'B15',label:'Economic profit',expected:ep}]},scenario:{wacc:.12,expectedEconomicProfit:f.economicProfit(nop,ic,.12)}},
 exam:{title:'ROIC',items:[
  ['EBIT $100,000; tax 30%. NOPAT ($)?',70000,'$100,000 × 70%.'],
  ['Invested capital $500,000. ROIC (%)?',14,'$70,000 ÷ $500,000.'],
  ['WACC 9%. Economic profit ($)?',25000,'$70,000 − 9% × $500,000.'],
  ['Revenue $875,000. Capital turnover (x)?',1.75,'$875,000 ÷ $500,000.']],
  w:['In 75 words or fewer: why is ROIC better than ROE for judging operating performance?',[['financing',2,'Explains ROIC ignores capital structure while ROE is distorted by leverage.'],['comparison',2,'Notes it allows comparison across differently financed companies.']]]}});
}

// ---------- Day 45 ----------
{ const ni=500000,cfo=380000,avgA=4000000; const rev1=3000000,rev0=2500000,ar1=500000,ar0=345000; const gain=60000,tax=.25; const adjNi=ni-gain*(1-tax);
add(45,'Earnings quality: accruals and cash conversion',{kind:'F',skills:['acc.earnings_quality'],
 obj:['Compare net income with operating cash flow using the accruals ratio and cash conversion.','Spot warning signs such as receivables outgrowing sales.','Adjust earnings for a one-off gain.'],
 teach:[
  'Accounting profit is built on estimates and timing choices, so two companies with the same net income can have very different earnings quality. High-quality earnings are repeatable and backed by cash. Low-quality earnings rely on accruals, one-off gains or aggressive judgments.',
  'The simplest test compares net income with cash flow from operations (CFO). Cash conversion = CFO ÷ net income. A ratio well below 100% for several years means profit is not turning into cash. The accruals ratio = (net income − CFO) ÷ average total assets; a high positive figure signals profit that is mostly accruals.',
  'Look at what is driving the gap. Receivables growing much faster than revenue, a rising DSO, inventory piling up, or capex persistently above depreciation can all explain a CFO shortfall. Each is a question for management: are customers paying, is stock selling, is the business consuming capital?',
  'Strip out one-offs. A gain on selling an asset or a tax benefit lifts net income but will not repeat. Adjust by removing the after-tax gain: adjusted net income = net income − gain × (1 − tax rate). Analysts do the same with restructuring charges, in the other direction.',
  'None of this proves manipulation. It shows where to dig. A company in a growth phase can have low cash conversion honestly, because it is funding working capital. The red flag is a pattern that persists or is not explained.',
  `Worked example: net income $100, CFO $70, average assets $1,000. Cash conversion is 70% and the accruals ratio is 3.0%. If $10 of the profit is a one-off gain taxed at 25%, adjusted net income is $92.50.`],
 kc:[
  ['Cash conversion equals:','CFO ÷ net income',['Net income ÷ CFO','CFO ÷ revenue','Net income ÷ assets'],'It shows how much profit turned into cash.'],
  ['A high accruals ratio suggests:','Profit relies heavily on non-cash accruals',['Strong cash generation','Low revenue','No debt'],'Net income exceeds CFO by a lot.'],
  ['Receivables growing faster than revenue can indicate:','Slower collection or aggressive revenue recognition',['Faster collection','Lower costs','Higher margins'],'DSO is rising.'],
  ['To adjust for a one-off gain, you:','Remove the after-tax gain from net income',['Add it again','Ignore it','Double it'],'It will not repeat.'],
  ['Low cash conversion in a fast-growing firm is:','Not necessarily a problem, if it reflects working capital funding',['Always fraud','Always fine','Impossible'],'Growth consumes working capital.'],
  ['A red flag is low cash conversion that:','Persists and is unexplained',['Occurs once','Is explained and shrinking','Is positive'],'Patterns matter more than one year.']],
 case:{title:'Prairie Instruments (fictional)',scenario:`Prairie: net income $500,000 including a one-off pre-tax gain of $60,000; CFO $380,000; average total assets $4,000,000; tax rate 25%. Revenue grew from $2,500,000 to $3,000,000; receivables from $345,000 to $500,000. Capex was $300,000 against depreciation of $180,000. Round to 2 decimals.`,
  items:[['Cash conversion: CFO ÷ net income (%)',P(cfo/ni),'$380,000 ÷ $500,000.'],['Accruals ratio (%)',P(f.accrualsRatio(ni,cfo,avgA)),'($500,000 − $380,000) ÷ $4,000,000.'],['Revenue growth (%)',P(rev1/rev0-1),'$3,000,000 ÷ $2,500,000 − 1.'],['Receivables growth (%)',P(ar1/ar0-1),'$500,000 ÷ $345,000 − 1.'],['DSO this year (days)',R(f.dso(ar1,rev1)),'$500,000 ÷ $3,000,000 × 365.'],['DSO last year (days)',R(f.dso(ar0,rev0)),'$345,000 ÷ $2,500,000 × 365.'],['Net income excluding the after-tax gain ($)',adjNi,'$500,000 − $60,000 × (1 − 25%).'],['CFO as a percentage of adjusted net income (%)',P(cfo/adjNi),'$380,000 ÷ $455,000.']],
  w:['In 100 words or fewer: what does the evidence say about Prairie\'s earnings quality, and what three questions would you put to management?',[['assessment',2,'Concludes quality is weaker than reported, citing conversion and receivables.'],['evidence',2,'Uses at least two correct figures.'],['questions',2,'Asks specific questions about collections, customers or the gain.']]]},
 x:{brief:'Build an earnings quality dashboard in Excel. Put net income, CFO, average assets, two years of revenue and receivables, the one-off gain and tax rate in blue input cells. Calculate cash conversion, accruals ratio, growth in revenue and receivables, DSO for both years, adjusted net income and CFO as a percentage of adjusted net income. Add a flag column using IF when DSO rises by more than 5 days. Then change current receivables to $400,000 and note the flag; restore $500,000.',
   acc:`Accruals ratio is ${P(f.accrualsRatio(ni,cfo,avgA))}% and adjusted net income is ${$(adjNi)}.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Accruals ratio (as a decimal)',expected:f.accrualsRatio(ni,cfo,avgA),tolerance:{abs:0.0005}},{cell:'B16',label:'Adjusted net income',expected:adjNi}]},scenario:{currentReceivables:400000,expectedDso:f.dso(400000,rev1)}},
 exam:{title:'Earnings quality',items:[
  ['Net income $200,000 and CFO $150,000. Cash conversion (%)?',75,'$150,000 ÷ $200,000.'],
  ['Average total assets $2,500,000. Accruals ratio (%)?',2,'($200,000 − $150,000) ÷ $2,500,000.'],
  ['A $40,000 pre-tax one-off gain is in net income; tax 25%. After-tax gain ($)?',30000,'$40,000 × (1 − 25%).'],
  ['Net income excluding the gain ($)?',170000,'$200,000 − $30,000.']],
  w:['In 75 words or fewer: why can strong net income paired with weak cash flow be a warning?',[['gap',2,'Explains the gap may reflect accruals or aggressive timing.'],['follow-up',2,'Names a check such as receivables or one-off items.']]]}});
}

// ---------- Day 46 ----------
{ const debt=600000,cash=100000,ebitda=150000,da=50000,capex=30000,int=36000,prin=40000,eq=400000,ctax=20000; const nd=debt-cash, lev=nd/ebitda, ebit=ebitda-da, cov=ebit/int, fc=(ebitda-capex)/(int+prin); const cfads=ebitda-capex-ctax, dscr=cfads/(int+prin); const cov4=4.0; const maxNd=cov4*ebitda; const headroom=maxNd-nd; const minEbitda=nd/cov4;
add(46,'Debt analysis: leverage and coverage',{kind:'F',skills:['acc.debt_analysis'],
 obj:['Calculate net debt, leverage, interest cover and debt service cover.','Measure headroom against a covenant.','Estimate how far earnings can fall before a covenant breach.'],
 teach:[
  'Lenders ask two questions: how much debt is there relative to earnings, and can the business pay what it owes each year? Leverage ratios answer the first and coverage ratios the second.',
  'Net debt = total debt − cash. Leverage = net debt ÷ EBITDA, often called net debt to EBITDA, expresses how many years of EBITDA it would take to repay the debt. Debt-to-capital = debt ÷ (debt + equity) shows the funding mix.',
  'Interest cover = EBIT ÷ interest expense (or EBITDA ÷ interest) shows how many times profit covers interest. Fixed charge cover = (EBITDA − capex) ÷ (interest + scheduled principal) adds the scheduled repayments. The debt service coverage ratio (DSCR) = cash flow available for debt service ÷ (interest + principal) is the lender\'s direct test.',
  'Covenants are limits written into loan agreements, for example maximum net debt to EBITDA of 4.0x. Headroom is how far the company is from the limit: extra borrowing capacity = covenant multiple × EBITDA − net debt, or the percentage EBITDA can fall before breach = 1 − net debt ÷ (covenant × EBITDA).',
  'Always check the debt maturity profile. A company with comfortable leverage can still be in trouble if a large amount falls due soon and the market will not refinance it. Combine ratios with the repayment calendar and the sources of cash to repay.',
  `Worked example: debt $100, cash $20, EBITDA $40. Net debt $80, leverage 2.0x. With a 3.0x covenant, capacity is 3 × 40 − 80 = $40 more debt. EBITDA could fall by 1 − 80 ÷ 120 = 33.3% before breach.`],
 kc:[
  ['Net debt equals:','Total debt minus cash',['Debt plus cash','Debt minus equity','Debt ÷ EBITDA'],'Cash can repay debt.'],
  ['Net debt to EBITDA indicates:','Years of EBITDA needed to repay net debt',['Interest rate','Tax rate','Profit margin'],'It is a leverage multiple.'],
  ['DSCR is:','Cash available for debt service ÷ interest plus principal',['EBIT ÷ revenue','Debt ÷ equity','Cash ÷ revenue'],'It tests the ability to pay scheduled debt.'],
  ['Covenant headroom is:','The distance between current ratios and the covenant limit',['The interest rate','The loan size','Revenue growth'],'It shows how much cushion exists.'],
  ['A company with comfortable leverage can still struggle if:','A large maturity falls due and cannot be refinanced',['It has no debt','It has too much cash','Its revenue is rising'],'Liquidity risk matters.'],
  ['Interest cover is:','EBIT ÷ interest expense',['Interest ÷ EBIT','Cash ÷ interest','Debt ÷ interest'],'How many times profit covers interest.']],
 case:{title:'Granite Fabrication (fictional)',scenario:'Granite: debt $600,000; cash $100,000; equity $400,000; EBITDA $150,000; depreciation $50,000; capex $30,000; interest $36,000; scheduled principal $40,000; cash taxes $20,000. Covenant: net debt ÷ EBITDA must stay at or below 4.0x. Round to 2 decimals.',
  items:[['Net debt ($)',nd,'$600,000 − $100,000.'],['Net debt ÷ EBITDA (x)',R(lev),'$500,000 ÷ $150,000.'],['Interest cover: EBIT ÷ interest (x)',R(cov),'$100,000 ÷ $36,000.'],['Fixed charge cover: (EBITDA − capex) ÷ (interest + principal) (x)',R(fc),'$120,000 ÷ $76,000.'],['DSCR with CFADS = EBITDA − capex − cash taxes (x)',R(dscr),'$100,000 ÷ $76,000.'],['Debt as a percentage of debt plus equity (%)',P(debt/(debt+eq)),'$600,000 ÷ $1,000,000.'],['Extra net debt capacity under the 4.0x covenant ($)',headroom,'4.0 × $150,000 − $500,000.'],['Percentage EBITDA can fall before breaching the covenant (%)',P(1-nd/(cov4*ebitda)),'1 − $500,000 ÷ $600,000.']],
  w:['In 100 words or fewer: a bank asks whether Granite can fund a $100,000 acquisition entirely with new debt. Give a view using the ratios.',[['calculation',2,'Shows that the extra $100,000 uses all covenant headroom.'],['risk',2,'Notes any EBITDA decline would breach the covenant.'],['recommendation',2,'Recommends a mixed funding approach or a conditional yes.']]]},
 x:{brief:'Build a debt analysis in Excel. Put debt, cash, equity, EBITDA, depreciation, capex, interest, scheduled principal, cash taxes and the covenant multiple in blue input cells. Calculate net debt, leverage, interest cover, fixed charge cover, DSCR, debt-to-capital, covenant headroom and the percentage EBITDA can fall before a breach. Then change EBITDA to $120,000 and note the leverage and headroom; restore $150,000.',
   acc:`Leverage is ${R(lev)}x and covenant headroom is ${$(headroom)}.`,key:{sheet:'Model',cells:[{cell:'B14',label:'Net debt to EBITDA',expected:lev,tolerance:{abs:0.01}},{cell:'B20',label:'Covenant headroom',expected:headroom}]},scenario:{ebitda:120000,expectedLeverage:nd/120000}},
 exam:{title:'Debt ratios',items:[
  ['Debt $300,000 and cash $60,000. Net debt ($)?',240000,'$300,000 − $60,000.'],
  ['EBITDA $80,000. Net debt ÷ EBITDA (x)?',3,'$240,000 ÷ $80,000.'],
  ['EBIT $50,000 and interest $20,000. Interest cover (x)?',2.5,'$50,000 ÷ $20,000.'],
  ['Covenant of 3.5x. Extra net debt capacity ($)?',40000,'3.5 × $80,000 − $240,000.']],
  w:['In 75 words or fewer: why do lenders look at both leverage and coverage?',[['difference',2,'Explains leverage shows size of debt versus earnings and coverage shows ability to pay.'],['example',2,'Gives an example of one ratio looking fine while the other does not.']]]}});
}

// ---------- Day 47 ----------
{ const bu=10000,bp=50,au=11000,ap=48; const pv=f.priceVolume({budgetUnits:bu,budgetPrice:bp,actualUnits:au,actualPrice:ap}); const bc=30,ac=31; const costVar=-(ac-bc)*au; const bgp=bu*(bp-bc), agp=au*(ap-ac), flex=au*(bp-bc);
add(47,'Variance analysis: price and volume',{kind:'F',skills:['acc.variance'],
 obj:['Split a revenue variance into volume and price effects.','Compute a cost variance and a gross profit variance.','Explain the story behind a total variance.'],
 teach:[
  'A variance is the difference between actual and budget. Budgets are rarely met exactly, and the useful question is why. A revenue variance has two basic causes: the company sold a different quantity than planned (volume) or at a different price than planned (price).',
  'Volume variance = (actual units − budget units) × budget price. Price variance = (actual price − budget price) × actual units. Together they add up exactly to the total revenue variance: actual revenue − budget revenue.',
  'Costs work the same way. Cost variance on price = (actual unit cost − budget unit cost) × actual units. A higher unit cost reduces profit, so it is an unfavorable variance. Volume also moves total cost, which is why analysts compare against a flexed budget: the budget recalculated at the actual volume.',
  'Gross profit variance = actual gross profit − budget gross profit. Split it into a volume effect (extra units at the budgeted margin), a price effect on revenue and a cost effect. The three components should sum to the total.',
  'The point of variance analysis is to point to causes and decide what to do: a favorable volume with an unfavorable price may mean discounting to win share, which might or might not have been worth it. Always finish with the story in a sentence.',
  `Worked example: budget 100 units at $10, actual 110 units at $9. Volume variance (110 − 100) × $10 = +$100. Price variance (9 − 10) × 110 = −$110. Total revenue variance = $990 − $1,000 = −$10.`],
 kc:[
  ['Volume variance on revenue equals:','(Actual units − budget units) × budget price',['(Actual price − budget price) × actual units','Actual revenue ÷ budget revenue','Budget price ÷ actual price'],'Extra units at the planned price.'],
  ['Price variance on revenue equals:','(Actual price − budget price) × actual units',['(Actual units − budget units) × budget price','Actual revenue − cost','Price ÷ units'],'The price change applied to actual units.'],
  ['Volume and price variances together equal:','The total revenue variance',['Net income','Gross margin','The cost variance'],'They split the total exactly.'],
  ['A higher actual unit cost than budget is:','An unfavorable cost variance',['A favorable variance','Revenue','No variance'],'It reduces profit.'],
  ['A flexed budget is:','The budget recalculated at actual volume',['The previous year\'s results','A forecast for next year','An actual result'],'It isolates efficiency from volume.'],
  ['Favorable volume with unfavorable price may mean:','Discounting to sell more',['Higher margins','No change in strategy','Lower costs'],'The company traded price for volume.']],
 case:{title:'Bayview Beverages (fictional)',scenario:'Bayview budget: 10,000 units at $50 with a unit cost of $30. Actual: 11,000 units at $48 with a unit cost of $31. Round to whole dollars.',
  items:[['Budget revenue ($)',bu*bp,'10,000 × $50.'],['Actual revenue ($)',au*ap,'11,000 × $48.'],['Revenue volume variance ($)',pv.volume,'(11,000 − 10,000) × $50.'],['Revenue price variance ($; negative)',pv.price,'($48 − $50) × 11,000.'],['Total revenue variance ($)',pv.total,'$528,000 − $500,000.'],['Cost variance from the higher unit cost ($; negative)',costVar,'−($31 − $30) × 11,000.'],['Budget gross profit ($)',bgp,'10,000 × ($50 − $30).'],['Total gross profit variance ($; negative)',agp-bgp,'$187,000 − $200,000.']],
  w:['In 100 words or fewer: revenue beat budget by $28,000 but gross profit missed by $13,000. Explain what happened and what to do about it.',[['story',2,'Explains volume gains were outweighed by lower price and higher unit cost.'],['quantification',2,'Uses the correct variance figures.'],['action',2,'Recommends a specific action such as pricing discipline or cost review.']]]},
 x:{brief:'Build a price-volume-cost variance analysis in Excel. Put budget and actual units, prices and unit costs in blue input cells. Calculate budget and actual revenue, volume and price variances (and check they sum to the total), cost variance, budget and actual gross profit, and the total gross profit variance. Then change the actual price to $50 and note how the gross profit variance changes; restore $48.',
   acc:`Revenue volume variance is ${$(pv.volume)}, price variance is ${$(pv.price)} and gross profit variance is ${$(agp-bgp)}.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Revenue volume variance',expected:pv.volume},{cell:'B20',label:'Gross profit variance',expected:agp-bgp}]},scenario:{actualPrice:50,expectedGrossProfitVariance:au*(50-ac)-bgp}},
 exam:{title:'Variances',items:[
  ['Budget 200 units at $20; actual 220 units at $19. Volume variance ($)?',400,'(220 − 200) × $20.'],
  ['Price variance ($; negative)?',-220,'($19 − $20) × 220.'],
  ['Total revenue variance ($; negative)?',-180,'$4,180 − $4,000.'],
  ['Check: volume plus price variance ($)?',-180,'$400 − $220.']],
  w:['In 75 words or fewer: why report volume and price variances separately?',[['causes',2,'Explains they have different causes and owners.'],['decision',2,'Notes this tells management what to fix.']]]}});
}

// ---------- Day 48 (consulting) ----------
{ const rev=2000000; const varC=600000+100000+300000, fixC=150000+250000+120000+80000+100000; const ebit=rev-varC-fixC; const cmr=(rev-varC)/rev; const s1=600000*.05,s2=100000*.10,s3=80000*.15; const tot=s1+s2+s3; const ebit2=ebit+tot; const mkt=120000*.2; const lost=rev*.03*cmr; const net=mkt-lost;
add(48,'Cost structure and cost reduction',{kind:'C',skills:['con.cost_reduction'],
 obj:['Classify costs as fixed or variable and find the contribution margin ratio.','Size cost-saving levers and rank them by value and risk.','Test whether a cut costs more in lost revenue than it saves.'],
 teach:[
  'Cost reduction projects fail when they start with "cut 10% everywhere". The consulting approach starts with the cost structure: what the money is spent on, which costs move with volume, and which levers could change each line.',
  'Classify each cost as variable (moves with volume, such as ingredients and packaging) or fixed (does not, such as rent and administration), noting that some lines are mixed. Contribution margin ratio = (revenue − variable costs) ÷ revenue shows how much of each extra sales dollar is available to cover fixed costs and profit.',
  'List the levers for each major line: price (renegotiate with suppliers), usage (waste, scrap, energy use), mix (cheaper inputs or products), and structure (outsourcing, automation, footprint). Size each by applying a realistic percentage to the base, not an aspiration.',
  'Test side effects. A cut in marketing saves money but may lower sales. The break-even check: savings must exceed the contribution margin lost on the revenue the cut puts at risk. Cutting what drives revenue is rarely a saving.',
  'Rank levers on value, ease and risk. Quick, low-risk wins come first. For the client, show the profit effect in dollars and margin points, the one-off cost to achieve it, and who owns each lever. Savings that no one owns do not happen.',
  `Worked example: revenue $100, variable costs $40, fixed costs $45, EBIT $15. A 5% cut on a $40 input line saves $2, so EBIT rises to $17. A cut of $5 in marketing that loses 4% of revenue loses 4% × $100 × 60% = $2.40 of contribution, a net saving of $2.60.`],
 kc:[
  ['A variable cost is one that:','Moves with volume',['Never changes','Is always zero','Is only paid once'],'Examples are ingredients and packaging.'],
  ['Contribution margin ratio equals:','(Revenue − variable costs) ÷ revenue',['EBIT ÷ revenue','Fixed costs ÷ revenue','Revenue ÷ costs'],'It is the share of sales left to cover fixed costs.'],
  ['Before cutting a cost, you should test:','Whether it puts revenue at risk',['Whether anyone notices','Whether it is the largest line only','Whether it was in last year\'s budget'],'Some costs drive revenue.'],
  ['A realistic saving is sized using:','A defensible percentage of the cost base',['The client\'s hope','A random figure','The highest number found'],'Over-sized savings damage credibility.'],
  ['Savings with no owner:','Rarely happen',['Always happen','Happen faster','Do not need tracking'],'Accountability is essential.'],
  ['The first levers to pursue are usually:','Quick, low-risk wins',['Highest risk first','Cuts to revenue drivers','Anything that takes years'],'Early wins build momentum.']],
 case:{title:'Fernwood Bakery (fictional)',scenario:'Fernwood: revenue $2,000,000. Variable costs: ingredients $600,000, packaging $100,000, direct labor $300,000. Fixed costs: rent $150,000, administration $250,000, marketing $120,000, utilities $80,000, other $100,000. Levers: ingredient prices down 5%; packaging waste down 10%; utilities down 15%; or a 20% marketing cut that is expected to lose 3% of revenue. Round to whole dollars.',
  items:[['Total variable costs ($)',varC,'$600,000 + $100,000 + $300,000.'],['Total fixed costs ($)',fixC,'$150,000 + $250,000 + $120,000 + $80,000 + $100,000.'],['Current operating profit ($)',ebit,'$2,000,000 − $1,000,000 − $700,000.'],['Contribution margin ratio (%)',P(cmr),'$1,000,000 ÷ $2,000,000.'],['Saving from ingredient prices ($)',s1,'$600,000 × 5%.'],['Total saving from ingredients, packaging and utilities ($)',tot,'$30,000 + $10,000 + $12,000.'],['Operating margin after those three savings (%)',P(ebit2/rev),'$352,000 ÷ $2,000,000.'],['Net effect of the marketing cut: saving minus lost contribution ($; negative)',net,'$24,000 − 3% × $2,000,000 × 50%.']],
  w:['In 100 words or fewer: recommend which levers Fernwood should pursue and which to avoid, with the numbers.',[['selection',2,'Recommends the ingredient, packaging and utilities levers.'],['rejection',2,'Rejects the marketing cut with the net-effect figure.'],['ownership',2,'Mentions owners, timing or one-off costs.']]]},
 x:{brief:'Build a cost-reduction model in Excel. Put revenue and each cost line in blue input cells, tag each as fixed or variable, and calculate total variable and fixed costs, operating profit and the contribution margin ratio with SUMIF. Add a lever table with cost line, base, saving percentage and saving. Add a marketing test: saving versus lost contribution. Then change the ingredient saving to 8% and note the new operating margin; restore 5%.',
   acc:`Total saving from the three levers is ${$(tot)} and the marketing cut nets ${$(net)}.`,key:{sheet:'Model',cells:[{cell:'B14',label:'Contribution margin ratio (as a decimal)',expected:cmr,tolerance:{abs:0.0005}},{cell:'B22',label:'Total saving from three levers',expected:tot}]},scenario:{ingredientSaving:.08,expectedMargin:(ebit+600000*.08+s2+s3)/rev}},
 exam:{title:'Cost levers',items:[
  ['Revenue $500,000; variable costs $300,000. Contribution margin ratio (%)?',40,'$200,000 ÷ $500,000.'],
  ['A $120,000 input cost falls 6%. Saving ($)?',7200,'$120,000 × 6%.'],
  ['A $20,000 marketing cut puts 2% of revenue at risk. Lost contribution ($)?',4000,'2% × $500,000 × 40%.'],
  ['Net effect of the marketing cut ($)?',16000,'$20,000 − $4,000.']],
  w:['In 75 words or fewer: why can a cost cut reduce profit?',[['mechanism',2,'Explains cutting costs that drive revenue can lose more contribution than it saves.'],['test',2,'Describes comparing saving to lost contribution.']]]}});
}

// ---------- Day 49 (communication) ----------
{ const rev=3650000,ni=292000; const cents=ni/rev*100; const dsoDays=45; const perDay=rev/365; const freed=5*perDay; const fixed=240000,cm=10; const be=fixed/cm; const wk=be/52;
add(49,'Explaining the numbers to a non-finance client',{kind:'M',skills:['com.plain_numbers'],
 obj:['Translate ratios into everyday units the client uses.','Use per-day, per-week and per-dollar framing.','Lead with the meaning, then the number.'],
 teach:[
  'Most clients are experts in their business, not in finance. If you tell a bakery owner that DSO is 45 days and EBITDA margin is 12%, you have given them true statements and no understanding. Your job is to turn ratios into the units they already think in.',
  'Per-dollar framing works well for margins: "for every dollar of sales you keep 8 cents". Per-day framing works for cash: "every day customers take to pay ties up $10,000". Per-week or per-month framing works for volume targets: "you need to sell about 460 units a week to cover your fixed costs".',
  'Lead with the meaning, then give the number as support. "Customers take about six and a half weeks to pay, which is 45 days" is better than "DSO is 45 days". Say what it means for them: how much cash is stuck, what could change it, and what it is worth.',
  'Use comparisons the reader can picture: last year versus this year, or you versus a similar business. One comparison is usually enough; five become noise. Round numbers sensibly: $10,000 a day, not $9,999.73.',
  'Define a term the first time you use it and avoid jargon where a plain word works. If you must use a technical term because the client will meet it elsewhere (their bank will say "covenant"), introduce it with a plain explanation.',
  `Worked example: net income $8 on revenue $100 becomes "you keep 8 cents of every dollar". Receivables of $90 on revenue of $730 is 45 days, or about 6.4 weeks. Each day is $2, so paying 5 days faster frees $10.`],
 kc:[
  ['For a non-finance client, you should lead with:','The meaning, then the number',['The formula','The jargon','The footnotes'],'Meaning makes the number memorable.'],
  ['"For every dollar of sales you keep 8 cents" expresses:','Net margin per dollar',['Gross profit','Cash flow','Revenue growth'],'It is a per-dollar framing.'],
  ['Converting 45 days into about six and a half weeks:','Uses a unit the client thinks in',['Changes the result','Is wrong','Hides the number'],'Same fact, easier to picture.'],
  ['A technical term the client will meet elsewhere should be:','Introduced with a plain explanation',['Avoided entirely','Used without comment','Replaced with an acronym'],'They need both the term and the meaning.'],
  ['Too many comparisons usually:','Create noise',['Improve clarity','Are required','Save time'],'One or two is enough.'],
  ['Rounding $9,999.73 to $10,000 a day is:','Sensible for a client conversation',['Dishonest','Never allowed','Always wrong'],'Appropriate precision matches the audience.']],
 case:{title:'Explaining Cedar Supply\'s results (fictional)',scenario:'Cedar Supply: revenue $3,650,000; net income $292,000; customers take 45 days to pay; fixed costs $240,000 a year; each unit sold contributes $10; interest cover is 2.5 times. Use 365 days and 52 weeks. Round to 2 decimals.',
  items:[['Cents of profit kept per dollar of sales (cents)',cents,'$292,000 ÷ $3,650,000 × 100.'],['Collection time in weeks (weeks)',R(dsoDays/7),'45 ÷ 7.'],['Revenue per day ($)',perDay,'$3,650,000 ÷ 365.'],['Cash freed if customers pay 5 days faster ($)',freed,'5 × $10,000.'],['Units to sell a year to cover fixed costs (units)',be,'$240,000 ÷ $10.'],['Units to sell a week to cover fixed costs (units)',R(wk),'24,000 ÷ 52.'],['Cash tied up in receivables ($)',45*perDay,'45 × $10,000.'],['Percentage of cash tied up that 5 faster days would free (%)',R(freed/(45*perDay)*100),'$50,000 ÷ $450,000.']],
  w:['Write three plain sentences for the owner explaining Cedar\'s collection time and what a 5-day improvement is worth. Avoid jargon.',[['meaning first',2,'Leads with what the number means for the owner.'],['numbers',2,'Uses correct figures such as $10,000 a day and $50,000.'],['plain language',2,'Avoids jargon or defines any technical term.']]]},
 x:{brief:'Build a "plain numbers" translator in Excel. Put revenue, net income, receivables days, fixed costs, contribution per unit and weeks per year in blue input cells. Use formulas to produce cents per dollar, weeks to collect, cash per day of delay, cash freed by a target improvement, and units per week to break even. Add one cell that builds a plain-English sentence with TEXT and concatenation. Then change collection days to 40 and read the new sentence; restore 45.',
   acc:`Cash freed by paying 5 days faster is ${$(freed)} and units a week to break even is ${R(wk)}.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Cash freed by 5 faster days',expected:freed},{cell:'B14',label:'Units a week to break even',expected:wk,tolerance:{abs:0.01}}]},scenario:{collectionDays:40,expectedCashTied:40*perDay}},
 exam:{title:'Plain framing',items:[
  ['Net income $50,000 on revenue $625,000. Cents kept per dollar?',8,'$50,000 ÷ $625,000 × 100.'],
  ['Customers take 35 days to pay. Weeks?',5,'35 ÷ 7.'],
  ['Revenue $730,000 a year. Revenue per day ($)?',2000,'$730,000 ÷ 365.'],
  ['Paying 4 days faster frees how much cash ($)?',8000,'4 × $2,000.']],
  w:['In 75 words or fewer: rewrite "DSO is 45 days" for a non-finance client.',[['plain',2,'Rewrites in everyday units such as weeks or days of sales.'],['meaning',2,'Adds what it means such as cash tied up.']]]}});
}

// ---------- Day 50 (consulting) ----------
{ const peers=[14,15,16,17,19]; const med=16, mean=peers.reduce((a,b)=>a+b,0)/peers.length; const q3=17; const rev=5000000, cm=.12; const gap=med-12; const opp=gap/100*rev; const dsoC=55, dsoP=45; const cashG=(dsoC-dsoP)*rev/365; const gm=.35,gmP=.38; const gmv=(gmP-gm)*rev; const ebitdaQ3=q3/100*rev, ebitdaC=cm*rev;
add(50,'Benchmarking against peers',{kind:'C',skills:['con.benchmarking'],
 obj:['Choose a defensible peer set and metrics.','Use median and quartiles rather than a single average.','Convert each performance gap into dollars and prioritize.'],
 teach:[
  'Benchmarking asks: how does the client compare with similar businesses, and where is the gap worth closing? It is persuasive because it replaces opinion with comparison, but only if the peers are well chosen.',
  'Choose peers on size, business model, geography and customer type, and say why. Five or six comparable companies are better than fifty loosely related ones. Use consistent definitions: EBITDA margin must be calculated the same way for everyone, with the same lease treatment and one-offs removed.',
  'Summarize the peer set with the median and the quartiles. The median is less distorted by one outlier than the mean. The top quartile (the 75th percentile) is a realistic stretch target; the maximum usually is not.',
  'Turn every gap into dollars. A margin gap of four points on $5 million of revenue is $200,000 of annual profit. A working capital gap of ten days is a one-off cash release of ten days of revenue. Dollars let the client compare gaps and decide which to chase.',
  'Remember that a gap is not automatically an opportunity. A peer may earn a higher margin because of scale, location or mix the client cannot copy. Ask what explains each gap, how much is closable, and how long it would take.',
  `Worked example: peer EBITDA margins 8%, 10%, 12%, 14%, 16%. The median is 12%. A client at 9% on revenue of $1,000 is three points below the median, worth $30 a year. The top quartile (14%) would be worth $50.`],
 kc:[
  ['Peers should be chosen on:','Size, business model, geography and customer type',['Alphabetical order','Whoever is largest','Whoever shares a CEO name'],'Comparability matters.'],
  ['Why use the median instead of the mean?','It is less distorted by outliers',['It is always higher','It is required by law','It ignores the data'],'One extreme peer can skew the mean.'],
  ['The top quartile is:','The 75th percentile, a realistic stretch target',['The lowest value','The average','The maximum always'],'It reflects strong but achievable performance.'],
  ['Converting a margin gap into dollars uses:','Gap in points × revenue',['Gap ÷ revenue','Margin × tax','Revenue ÷ gap'],'It sizes the opportunity.'],
  ['A gap versus peers is automatically an opportunity:','False, because it may reflect differences the client cannot copy',['True always','True only for margins','True only for cash'],'Ask what explains it.'],
  ['Metrics in a benchmark must:','Use consistent definitions across companies',['Differ by company','Be unaudited','Be in different currencies'],'Otherwise the comparison is meaningless.']],
 case:{title:'Harborview Marine Supply vs peers (fictional)',scenario:'Harborview: revenue $5,000,000; EBITDA margin 12%; gross margin 35%; DSO 55 days. Five peers have EBITDA margins of 14%, 15%, 16%, 17% and 19%; median gross margin 38%; median DSO 45 days. Round to whole dollars; percentages to 2 decimals.',
  items:[['Peer median EBITDA margin (%)',med,'The middle of 14, 15, 16, 17 and 19.'],['Peer mean EBITDA margin (%)',mean,'(14 + 15 + 16 + 17 + 19) ÷ 5.'],['EBITDA margin gap to the median (percentage points)',gap,'16 − 12.'],['Annual EBITDA opportunity from closing that gap ($)',opp,'4% × $5,000,000.'],['Annual EBITDA gain from closing half the gap ($)',opp/2,'Half of $200,000.'],['One-off cash release from moving DSO to the peer median ($)',cashG,'10 days × $5,000,000 ÷ 365.'],['Annual gross profit gap to the median gross margin ($)',gmv,'(38% − 35%) × $5,000,000.'],['EBITDA gap to the top-quartile margin of 17% ($)',ebitdaQ3-ebitdaC,'17% × $5,000,000 − 12% × $5,000,000.']],
  w:['In 100 words or fewer: rank Harborview\'s three gaps (EBITDA margin, gross margin, DSO) for a client discussion and say what you would ask before promising any of them.',[['ranking',2,'Ranks by dollar value and notes the cash gap is one-off while margin gaps recur.'],['quantification',2,'Uses correct dollar figures.'],['caveat',2,'Notes peers may differ in scale or mix and asks what explains the gap.']]]},
 x:{brief:'Build a benchmarking sheet in Excel. List five peer EBITDA margins in blue input cells and calculate the median, mean, first and third quartiles with MEDIAN, AVERAGE and QUARTILE. Add the client\'s margin, gross margin, DSO and revenue, and calculate each gap in points or days, converted into dollars. Add a closable-share input to scale each opportunity. Then change the client\'s EBITDA margin to 14% and note the gap; restore 12%.',
   acc:`Median EBITDA margin is ${med}% and the annual opportunity to reach it is ${$(opp)}.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Peer median EBITDA margin (percent)',expected:med},{cell:'B18',label:'Annual EBITDA opportunity',expected:opp}]},scenario:{clientMargin:.14,expectedOpportunity:(16-14)/100*rev}},
 exam:{title:'Benchmark arithmetic',items:[
  ['Peer margins: 8%, 10%, 12%, 14%, 16%. Median (%)?',12,'The middle value.'],
  ['Client margin 9%, revenue $1,000,000. Annual gap to the median ($)?',30000,'3% × $1,000,000.'],
  ['Top quartile is 14%. Gap to the top quartile ($)?',50000,'5% × $1,000,000.'],
  ['Client DSO is 50 days against a peer median of 40. Cash release on revenue of $3,650,000 ($)?',100000,'10 × $10,000.']],
  w:['In 75 words or fewer: why can a benchmark gap be misleading?',[['comparability',2,'Explains peers may differ in scale, mix or definitions.'],['action',2,'Notes the gap should be explained before being treated as an opportunity.']]]}});
}

// ---------- Day 51 ----------
{ const rev0=1000000,g=[.08,.07,.06],cogs=.62,opex=.20,da=.03,capex=.04,nwc=.12,t=.25; const rows=[]; let r=rev0, prevN=nwc*rev0; for(const gr of g){ r*=1+gr; const ebit=r*(1-cogs-opex-da); const n=nwc*r; rows.push({rev:r,ebit,fcf:f.fcff({ebit,tax:t,da:da*r,capex:capex*r,dNwc:n-prevN})}); prevN=n; } const sumFcf=rows.reduce((a,x)=>a+x.fcf,0);
add(51,'Forecasting basics: drivers and percentages',{kind:'F',skills:['acc.forecast_basics'],
 obj:['Forecast revenue from growth rates and costs from percentage-of-revenue drivers.','Build free cash flow from the forecast.','Say which drivers the forecast is most sensitive to.'],
 teach:[
  'A forecast is a set of explicit assumptions turned into numbers. The simplest useful structure is driver-based: a growth rate for revenue, percentages of revenue for most costs, and a few ratios for capex, depreciation and working capital.',
  'Revenue in each year = prior-year revenue × (1 + growth). Variable costs such as COGS are usually forecast as a percentage of revenue; fixed costs can be held flat or grown at inflation. Depreciation and capex can be percentages of revenue or tied to the asset base.',
  'Operating working capital is forecast as a percentage of revenue, so growth uses cash. The change in working capital each year = percentage × (this year\'s revenue − last year\'s revenue). That change is subtracted in the free cash flow calculation.',
  'Free cash flow to the firm = EBIT × (1 − tax) + depreciation − capex − change in working capital. This is the cash the business generates for all capital providers after funding its own growth, and it is what a DCF valuation will discount.',
  'Anchor every driver to history and to peers, not to hope. Check that margins, growth and capex intensity are consistent with each other: a forecast of rapid growth with no extra capex or working capital is not credible. Always test the two or three assumptions that move the answer most.',
  `Worked example: revenue $100 grows 10% to $110. EBIT margin 15% gives EBIT $16.50; tax 25% gives NOPAT $12.375. D&A 3% is $3.30, capex 4% is $4.40, working capital 12% of the $10 increase is $1.20. FCF = 12.375 + 3.30 − 4.40 − 1.20 = $10.075.`],
 kc:[
  ['In a driver-based forecast, COGS is usually modeled as:','A percentage of revenue',['A fixed dollar amount','A growth rate','Zero'],'Variable costs track sales.'],
  ['The change in working capital in a forecast equals:','Working capital % × change in revenue',['Revenue × tax','Capex − depreciation','Net income ÷ revenue'],'Growth ties up cash.'],
  ['Free cash flow to the firm is:','NOPAT + D&A − capex − change in working capital',['Net income only','Revenue − COGS','EBITDA − dividends'],'Cash available to all capital providers.'],
  ['Drivers should be anchored to:','History and peers',['Wishes','Competitors\' secrets','Random numbers'],'Credible forecasts rest on evidence.'],
  ['High growth with no extra capex or working capital is:','Not credible',['Normal','Required','Always correct'],'Growth needs investment.'],
  ['Sensitivity analysis shows:','Which assumptions move the answer most',['Who wrote the model','Nothing','The tax rate only'],'It targets scrutiny.']],
 case:{title:'Alder Manufacturing three-year forecast (fictional)',scenario:'Alder: revenue $1,000,000 growing 8%, 7% and 6% in years 1 to 3. COGS 62% of revenue; operating expenses 20%; D&A 3%; capex 4%; working capital 12% of revenue (opening $120,000); tax 25%. Round to whole dollars.',
  items:[...rows.map((x,i)=>[`Year ${i+1} revenue ($)`,R(x.rev,0),`Prior year × (1 + ${g[i]*100}%).`]),['Year 1 EBIT ($)',R(rows[0].ebit,0),'$1,080,000 × 15%.'],['Year 3 EBIT ($)',R(rows[2].ebit,0),'Year 3 revenue × 15%.'],['Year 1 free cash flow ($)',R(rows[0].fcf,0),'NOPAT + D&A − capex − change in working capital.'],['Year 3 free cash flow ($)',R(rows[2].fcf,0),'Year 3 NOPAT + D&A − capex − change in working capital.'],['Three-year total free cash flow ($)',R(sumFcf,0),'Sum of the three yearly free cash flows.']],
  w:['In 100 words or fewer: which two assumptions in this forecast would you stress-test first, and why?',[['selection',2,'Chooses material drivers such as growth and COGS percentage.'],['reasoning',2,'Explains the effect on free cash flow.'],['method',2,'Says how to test, such as changing one at a time.']]]},
 x:{brief:'Build a three-year driver-based forecast in Excel. Put growth rates, cost percentages, D&A and capex percentages, working capital percentage and tax rate in blue input cells. Build revenue, COGS, operating expenses, D&A, EBIT, NOPAT, capex, working capital, change in working capital and free cash flow for each year, all with formulas that copy across. Then change the COGS percentage to 64% and note the three-year free cash flow; restore 62%.',
   acc:`Year 1 free cash flow is ${$(rows[0].fcf)} and the three-year total is ${$(sumFcf)}.`,key:{sheet:'Model',cells:[{cell:'C20',label:'Year 1 free cash flow',expected:rows[0].fcf},{cell:'G20',label:'Three-year total free cash flow',expected:sumFcf}]},scenario:{cogsPct:.64,expectedYear1Fcf:(()=>{ const rv=rev0*1.08; const e=rv*(1-.64-opex-da); return f.fcff({ebit:e,tax:t,da:da*rv,capex:capex*rv,dNwc:nwc*(rv-rev0)}); })()}},
 exam:{title:'Forecast mechanics',items:[
  ['Revenue $500,000 grows 10%. Next-year revenue ($)?',550000,'$500,000 × 1.10.'],
  ['EBIT margin 14%. EBIT ($)?',77000,'$550,000 × 14%.'],
  ['Working capital is 10% of revenue. Change in working capital ($)?',5000,'10% × ($550,000 − $500,000).'],
  ['Tax 25%, D&A $15,000, capex $20,000. Free cash flow ($)?',f.fcff({ebit:77000,tax:.25,da:15000,capex:20000,dNwc:5000}),'$77,000 × 75% + $15,000 − $20,000 − $5,000.']],
  w:['In 75 words or fewer: why does growth use cash even when a business is profitable?',[['working capital',2,'Explains growth requires more receivables and inventory.'],['capex',2,'Notes growth also needs capital spending.']]]}});
}

// ---------- Day 52 (consulting) ----------
{ const seg=[['Retail',1200000,780000],['Wholesale',800000,600000],['Online',500000,280000]]; const oh=300000; const tot=seg.reduce((a,s)=>a+s[1],0); const cm=seg.map(([n,r,c])=>r-c); const alloc=seg.map(([n,r])=>oh*r/tot); const op=seg.map((s,i)=>cm[i]-alloc[i]); const totalOp=cm.reduce((a,b)=>a+b,0)-oh; const drop=totalOp-cm[1];
add(52,'Segment and customer profitability',{kind:'C',skills:['con.segment_profit'],
 obj:['Calculate contribution and fully allocated profit by segment.','Explain why allocated overhead can mislead a drop decision.','Make a keep-or-drop recommendation using avoidable costs.'],
 teach:[
  'Total profit hides who is making the money. Segment or customer profitability splits revenue and costs by product line, channel or customer group to show which parts of the business earn their keep and which subsidize others.',
  'Start with contribution: segment revenue minus the costs the segment directly causes. Contribution margin = contribution ÷ revenue. It shows how much each segment adds toward shared costs and profit, and it is the right measure for most decisions.',
  'Shared overhead (head office, finance, rent) must be allocated to reach a fully loaded profit by segment. The allocation key matters: revenue share is simple but arbitrary. Different keys can turn a segment from profitable to unprofitable without anything real changing.',
  'For keep-or-drop decisions, ask which costs would disappear if the segment closed. Allocated overhead usually would not; it would simply be spread over fewer segments. So the saving from dropping a segment is its direct costs, and the loss is its revenue. If contribution is positive, dropping it usually reduces total profit.',
  'There are good reasons to drop a positive-contribution segment: it ties up scarce capacity or management time that could earn more elsewhere, it carries heavy risk, or it damages the brand. Quantify those effects before recommending a drop.',
  `Worked example: three segments earn contribution of $100, $50 and $20 against shared overhead of $120. Total profit is $50. Dropping the third segment removes $20 of contribution while overhead stays at $120, so profit falls to $30.`],
 kc:[
  ['Contribution equals:','Segment revenue minus costs it directly causes',['Revenue minus allocated overhead','Net income','Revenue minus tax'],'It is what the segment adds to shared costs.'],
  ['Allocated overhead for a segment is usually:','Not avoided if the segment closes',['Always saved','Eliminated','Added to revenue'],'The cost stays and is spread over remaining segments.'],
  ['Dropping a segment with positive contribution usually:','Reduces total profit',['Increases total profit','Has no effect','Eliminates overhead'],'The contribution is lost.'],
  ['The allocation key for overhead:','Can change reported segment profit without any real change',['Is always correct','Is irrelevant','Is set by law'],'Keys are judgments.'],
  ['A good reason to drop a positive-contribution segment is:','It uses capacity that would earn more elsewhere',['It has a long name','It is old','It is popular'],'Opportunity cost can justify a drop.'],
  ['Contribution margin equals:','Contribution ÷ revenue',['Revenue ÷ contribution','Overhead ÷ revenue','Profit ÷ assets'],'It measures contribution per sales dollar.']],
 case:{title:'Maple Home Goods channels (fictional)',scenario:'Maple sells through three channels. Retail: revenue $1,200,000, direct costs $780,000. Wholesale: $800,000, $600,000. Online: $500,000, $280,000. Shared overhead is $300,000 and is allocated by revenue share. Round to whole dollars.',
  items:[...seg.map(([n,r,c],i)=>[`${n} contribution ($)`,cm[i],`$${r.toLocaleString('en-US')} − $${c.toLocaleString('en-US')}.`]),['Wholesale contribution margin (%)',P(cm[1]/seg[1][1]),'$200,000 ÷ $800,000.'],['Overhead allocated to Retail ($)',alloc[0],'$300,000 × $1,200,000 ÷ $2,500,000.'],['Wholesale operating profit after allocated overhead ($)',op[1],'$200,000 − $96,000.'],['Total operating profit ($)',totalOp,'$420,000 + $200,000 + $220,000 − $300,000.'],['Total operating profit if Wholesale is dropped and overhead stays ($)',drop,'$540,000 − $200,000.']],
  w:['In 100 words or fewer: the owner wants to drop Wholesale because it earns the lowest margin. Give your recommendation and what you would check first.',[['recommendation',2,'Recommends keeping Wholesale because contribution is positive.'],['numbers',2,'Uses the $200,000 contribution and the profit fall to $340,000.'],['check',2,'Asks about capacity use, avoidable costs or risk.']]]},
 x:{brief:'Build a segment profitability model in Excel. Put each segment\'s revenue and direct costs in blue input cells with a shared overhead input. Calculate contribution and contribution margin, allocate overhead by revenue share, calculate operating profit by segment, and add a drop-test row showing total profit if each segment is closed and overhead stays. Then change Wholesale direct costs to $720,000 and note the Wholesale contribution; restore $600,000.',
   acc:`Total operating profit is ${$(totalOp)} and dropping Wholesale leaves ${$(drop)}.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Total operating profit',expected:totalOp},{cell:'B20',label:'Profit if Wholesale is dropped',expected:drop}]},scenario:{wholesaleCosts:720000,expectedWholesaleContribution:80000}},
 exam:{title:'Segment profit',items:[
  ['Segment revenue $400,000; direct costs $300,000. Contribution ($)?',100000,'$400,000 − $300,000.'],
  ['Contribution margin (%)?',25,'$100,000 ÷ $400,000.'],
  ['Total contribution of all segments is $350,000 and overhead is $200,000. Total profit ($)?',150000,'$350,000 − $200,000.'],
  ['Dropping the $100,000 segment with overhead unchanged: profit ($)?',50000,'$150,000 − $100,000.']],
  w:['In 75 words or fewer: why can allocated overhead mislead a closure decision?',[['avoidable',2,'Explains allocated overhead is not saved if the segment closes.'],['effect',2,'Notes it may make a contributing segment look unprofitable.']]]}});
}

// ---------- Day 53 (communication) ----------
{ const r0=5000000,r1=5600000; const e0=r0-3000000-1300000, c1=r1*.63, o1=r1*.26, e1=r1-c1-o1;
add(53,'The one-page financial summary',{kind:'M',skills:['com.exec_summary'],
 obj:['Write an executive summary that leads with the conclusion.','Quantify the cause of a change in one number.','Close with a clear ask or next step.'],
 teach:[
  'Executives read summaries first and often only summaries. A good financial summary has three jobs: state what happened, say why in one clear driver, and ask for a decision or next step. Everything else is support.',
  'Lead with the conclusion in the first sentence: "Operating profit fell 12% despite a 12% rise in sales." The reader should know the headline before any detail. Follow with the one driver that explains most of it, quantified in dollars.',
  'Quantify the cause. "Margins slipped" is weak; "a three-point rise in the cost of goods ratio cost $168,000" is useful. Convert percentage-point moves into dollars so the reader can compare causes, decide what matters, and see what recovery is worth.',
  'Limit the numbers. Three or four figures in a summary are plenty; the rest belong in an appendix or a table. Round sensibly, label units, and make every number answer the question "so what?".',
  'End with the ask: a decision, an owner, a date. "We recommend renegotiating the two largest supplier contracts by March; each point of COGS recovered is worth $56,000." A summary without an ask is a report, not a recommendation.',
  `Worked example: revenue $100 to $112, EBITDA $14 to $12.32. Summary: "EBITDA fell 12% although sales rose 12%. The cause is a three-point rise in COGS as a share of sales, worth $3.36. Recommend reviewing supplier pricing, where each point is worth $1.12."`],
 kc:[
  ['The first sentence of a financial summary should:','State the conclusion',['Give background history','List all the data','Apologize for the data'],'Answer first.'],
  ['"Margins slipped" is weaker than:','A statement of the dollar effect of the cause',['A longer sentence','A footnote','A chart title'],'Quantify the cause.'],
  ['A summary should usually contain:','Three or four key numbers',['Every number in the model','No numbers','Only percentages'],'Fewer numbers make a clear point.'],
  ['A good summary ends with:','A decision, owner or next step',['A thank you','More data','A disclaimer'],'It turns analysis into action.'],
  ['Converting a percentage-point move into dollars helps the reader:','Compare and prioritize causes',['Ignore the cause','Feel confused','Skip the summary'],'Dollars are comparable.'],
  ['Supporting detail should go in:','An appendix or table',['The first sentence','The title','Nowhere'],'Keep the summary short.']],
 case:{title:'Writing the Ridge Outdoor summary (fictional)',scenario:'Ridge Outdoor: last year revenue $5,000,000, COGS $3,000,000, operating expenses $1,300,000. This year revenue $5,600,000, COGS is 63% of revenue and operating expenses are 26% of revenue. EBITDA is revenue minus COGS minus operating expenses. Round to whole dollars; percentages to 2 decimals.',
  items:[['Revenue growth (%)',P(r1/r0-1),'$5,600,000 ÷ $5,000,000 − 1.'],['Last year EBITDA ($)',e0,'$5,000,000 − $3,000,000 − $1,300,000.'],['This year EBITDA ($)',e1,'$5,600,000 × (1 − 63% − 26%).'],['Change in EBITDA ($; negative)',e1-e0,'$616,000 − $700,000.'],['Change in EBITDA (%)',P(e1/e0-1),'$616,000 ÷ $700,000 − 1.'],['Change in EBITDA margin (percentage points)',P(e1/r1-e0/r0),'11% − 14%.'],['Cost of the higher COGS ratio ($)',(.63-.60)*r1,'(63% − 60%) × $5,600,000.'],['Value of recovering one point of COGS ratio ($)',r1*.01,'1% × $5,600,000.']],
  w:['Write a three-sentence executive summary for the CEO: the headline, the cause with its dollar effect, and a recommended action with an owner or date.',[['headline',2,'First sentence states the conclusion with correct numbers.'],['cause',2,'Names the COGS ratio rise and quantifies it.'],['ask',2,'Closes with a specific action, owner or date.']]]},
 x:{brief:'Build a summary-builder in Excel. Put last year and this year revenue, COGS percentage and operating expense percentage in blue input cells. Calculate EBITDA for both years, the change in dollars, percent and margin points, the dollar cost of any COGS ratio change and the value of one point of COGS. Add a cell that assembles a three-sentence summary using TEXT and concatenation so the numbers update. Then change this year\'s COGS to 61% and read the new summary; restore 63%.',
   acc:`This year EBITDA is ${$(e1)} and the COGS ratio cost is ${$((.63-.60)*r1)}.`,key:{sheet:'Model',cells:[{cell:'B12',label:'This year EBITDA',expected:e1},{cell:'B16',label:'Cost of higher COGS ratio',expected:(.63-.60)*r1}]},scenario:{cogsPct:.61,expectedEbitda:r1*(1-.61-.26)}},
 exam:{title:'Summary numbers',items:[
  ['Revenue $2,000,000 to $2,200,000. Growth (%)?',10,'$2,200,000 ÷ $2,000,000 − 1.'],
  ['EBITDA $300,000 to $242,000. Change (%; negative)?',R(P(242/300-1),2),'$242,000 ÷ $300,000 − 1.'],
  ['COGS ratio up 2 points on $2,200,000 revenue. Cost ($)?',44000,'2% × $2,200,000.'],
  ['One point of COGS ratio is worth ($)?',22000,'1% × $2,200,000.']],
  w:['In 75 words or fewer: rewrite "Margins were lower this year" as a headline for an executive.',[['quantified',2,'Includes a specific number or dollar effect.'],['conclusion first',2,'States the conclusion rather than background.']]]}});
}

// ---------- Day 54 (consulting) ----------
{ const r0=10000000,g=.25,m0=.10,m1=.14; const r=[1,2,3].map(n=>r0*Math.pow(1+g,n)); const mkt0=200000000,mg=.05; const mkt3=mkt0*Math.pow(1+mg,3); const sh0=r0/mkt0, sh3=r[2]/mkt3; const e0=r0*m0, e3=r[2]*m1; const eCagr=f.cagr(e0,e3,3); const nwc=.15; const nwcFund=nwc*(r[2]-r0); const rHist=r0*Math.pow(1.09,3);
add(54,'Sanity-checking a client forecast',{kind:'C',skills:['con.forecast_check'],
 obj:['Test a forecast against market size, history and its own implied ratios.','Quantify what a forecast needs in funding.','Say which assumptions are least credible.'],
 teach:[
  'Clients often arrive with a forecast and a question: will we hit it? A consultant\'s first job is not to rebuild it but to test it. A few quick checks reveal whether the numbers are plausible long before any detailed modeling.',
  'Check against history: compare the forecast growth rate with the last three to five years. A forecast of 25% a year from a company that has grown 9% needs a clear reason, such as a signed contract or a new product. Hope is not a reason.',
  'Check against the market: forecast revenue ÷ market size is the implied market share. If a company with 5% share forecasts 8.4% in three years, ask who loses the share and why. If the market itself grows slowly, the forecast depends on taking share from competitors.',
  'Check the implied ratios: profit growth versus revenue growth, margin expansion, capital needs. Growth needs working capital and capex. A forecast that doubles sales with flat capex and no added working capital has left out the funding, and the cash flow will not work.',
  'Finish with a ranked list of the least credible assumptions, each with a quantified effect: "if growth is 9% not 25%, year-3 revenue is $6.6 million lower." Offer a base case the evidence supports alongside the client\'s case.',
  `Worked example: revenue $100 growing 20% for 3 years is $172.8. Market $1,000 growing 4% is $1,124.9, so share rises from 10.0% to 15.4%. At the historical 8% growth, year-3 revenue would be $125.97, a gap of $46.83.`],
 kc:[
  ['A first check of a client forecast is to compare it with:','History and market size',['The CEO\'s age','Last year\'s logo','Nothing'],'Plausibility tests come first.'],
  ['Implied market share equals:','Forecast revenue ÷ market size',['Market size ÷ revenue','Revenue ÷ costs','Profit ÷ assets'],'It shows the share needed.'],
  ['Doubling sales with flat capex and working capital:','Leaves out funding the growth needs',['Is typical','Is impossible','Is always conservative'],'Growth needs investment.'],
  ['A forecast growth rate far above history needs:','A clear, evidence-based reason',['No explanation','A bigger font','Only optimism'],'Contracts, products or capacity.'],
  ['The consultant\'s output of this check should include:','A ranked list of least credible assumptions with quantified effects',['A statement that the forecast is wrong','No numbers','A new forecast with no evidence'],'Quantified, ranked findings guide the client.'],
  ['If the market grows slowly, a high growth forecast depends on:','Taking share from competitors',['The market growing faster','Lower prices only','Nothing'],'Someone must lose share.']],
 case:{title:'Blue Harbor Analytics forecast (fictional)',scenario:'Blue Harbor today: revenue $10,000,000; EBIT margin 10%; the market is $200,000,000 growing 5% a year. Its forecast: revenue grows 25% a year for three years and EBIT margin reaches 14% in year 3. History: revenue has grown 9% a year. Working capital is 15% of revenue. Round to whole dollars; percentages to 2 decimals.',
  items:[...r.map((x,i)=>[`Forecast revenue in year ${i+1} ($)`,R(x,0),`$10,000,000 × 1.25${i?'^'+(i+1):''}.`]),['Market size in year 3 ($)',R(mkt3,0),'$200,000,000 × 1.05³.'],['Implied market share in year 3 (%)',P(sh3),'Year 3 revenue ÷ year 3 market.'],['Forecast year 3 EBIT ($)',R(e3,0),'Year 3 revenue × 14%.'],['Implied EBIT growth rate per year (%)',P(eCagr),'(Year 3 EBIT ÷ $1,000,000)^(1/3) − 1.'],['Working capital needed to fund the growth over three years ($)',R(nwcFund,0),'15% × (year 3 revenue − $10,000,000).'],['Year 3 revenue shortfall if growth is the historical 9% ($)',R(r[2]-rHist,0),'Forecast year 3 revenue less $10,000,000 × 1.09³.']],
  w:['In 100 words or fewer: tell the CEO what you would challenge in this forecast and what you would propose instead.',[['challenge',2,'Challenges growth versus history and implied share gain.'],['quantification',2,'Uses correct figures such as 8.4% share or the revenue gap.'],['alternative',2,'Proposes a base case grounded in evidence plus an upside tied to specific triggers.']]]},
 x:{brief:'Build a forecast sanity-check in Excel. Put current revenue, forecast growth, historical growth, market size and market growth, margins and working capital percentage in blue input cells. Calculate forecast revenue for three years, market size, implied share each year, forecast EBIT and its growth rate, working capital needed, and the revenue gap to a history-based case. Then change the forecast growth to 15% and note the implied year-3 share; restore 25%.',
   acc:`Implied year-3 market share is ${P(sh3)}% and the working capital need is ${$(nwcFund)}.`,key:{sheet:'Model',cells:[{cell:'B15',label:'Implied year-3 market share (as a decimal)',expected:sh3,tolerance:{abs:0.0005}},{cell:'B20',label:'Working capital needed',expected:nwcFund}]},scenario:{forecastGrowth:.15,expectedShare3:r0*Math.pow(1.15,3)/mkt3}},
 exam:{title:'Forecast checks',items:[
  ['Revenue $50 million grows 20% for two years. Year 2 revenue ($ million)?',72,'$50 × 1.2².'],
  ['Market is $500 million growing 4% for two years. Market in year 2 ($ million)?',540.8,'$500 × 1.04².'],
  ['Implied share in year 2 (%)?',R(72/540.8*100),'$72 ÷ $540.8.'],
  ['Working capital at 10% of revenue: funding for the $22 million revenue increase ($ million)?',2.2,'10% × $22.']],
  w:['In 75 words or fewer: why does a forecast need to be checked against the market and not just history?',[['market',2,'Explains growth beyond market growth requires share gains.'],['credibility',2,'Notes it tests whether the share gain is plausible.']]]}});
}

// ---------- Day 55 (consulting) ----------
{ const rep=2000000; const claimed=[['Owner compensation',300000,150000],['One-off legal costs',80000,80000],['Pro forma synergies',250000,0]]; const claimedTot=claimed.reduce((a,x)=>a+x[1],0); const accepted=claimed.reduce((a,x)=>a+x[2],0); const dEb=rep+accepted, cEb=rep+claimedTot; const mult=6; const nwcPeg=900000,nwcDel=750000; const rev=8000000,share=.35,cmr=.40; const hit=rev*share*cmr;
add(55,'Due diligence: a financial red-flag screen',{kind:'C',skills:['con.dd_screen'],
 obj:['Test the quality of adjusted EBITDA and add-backs.','Translate findings into price and working capital effects.','Quantify customer concentration risk.'],
 teach:[
  'In a transaction, the buyer\'s advisers run financial due diligence to test the seller\'s numbers before a price is agreed. A screen of the biggest red flags is also a useful skill for lenders, investors and consultants advising on a deal.',
  'The first test is adjusted EBITDA. Sellers add back costs they call one-off or owner-specific. Accept an add-back only with evidence: a genuine one-off (a lawsuit settlement) yes; a recurring cost relabeled as one-off no; an owner paid above-market salary only the excess; pro forma synergies the buyer has not yet achieved no.',
  'Because enterprise value is usually a multiple of EBITDA, every dollar of unsupported add-back inflates price by the multiple. At 6x, an unsupported $250,000 add-back is worth $1.5 million of price.',
  'The second test is working capital. The price assumes a normal level (the peg), usually the trailing average. If the business delivers less working capital than the peg at closing, the price is reduced by the difference. Check for seasonality and for management squeezing working capital before closing.',
  'The third test is concentration and sustainability. If one customer is 35% of revenue, losing it would remove its contribution margin from EBITDA. Quantify this and ask about contract terms, relationship history and renewal. Other red flags include rising DSO, declining gross margin, unexplained cash gaps and heavy related-party dealings.',
  `Worked example: reported EBITDA $10, claimed add-backs $4, accepted $1. Claimed EBITDA $14 versus diligence EBITDA $11. At 5x, the price gap is $15.`],
 kc:[
  ['An add-back should be accepted when:','There is evidence it is genuinely one-off or not part of normal operations',['The seller asks','It is large','It is round'],'Evidence is required.'],
  ['Pro forma synergies in a seller\'s EBITDA are generally:','Rejected, because the buyer has not yet achieved them',['Always accepted','Used to double EBITDA','Added to cash'],'They are a benefit of the buyer\'s ownership.'],
  ['A working capital peg is:','The normal level of working capital the price assumes',['The interest rate','A tax credit','Cash only'],'Shortfalls reduce the price.'],
  ['At a 6x multiple, a $250,000 unsupported add-back inflates price by:','$1,500,000',['$250,000','$6,000','$41,667'],'6 × $250,000.'],
  ['Customer concentration risk is quantified by:','Lost contribution if the customer leaves',['Customer count','Revenue growth','Tax rate'],'It shows EBITDA at risk.'],
  ['A rising DSO in diligence may signal:','Collection problems or aggressive revenue recognition',['Better cash','Lower costs','Higher margin'],'Cash is slower to arrive.']],
 case:{title:'Kingsley Packaging (fictional) sale process',scenario:'Kingsley\'s reported EBITDA is $2,000,000. The seller claims add-backs: owner compensation $300,000 (market replacement cost would be $150,000, so only $150,000 is valid); one-off legal costs $80,000 (valid); pro forma synergies $250,000 (not valid). The seller values the business at 6x claimed EBITDA. The working capital peg is $900,000 but only $750,000 is delivered at closing. Revenue is $8,000,000; the largest customer is 35% of revenue with a 40% contribution margin. Round to whole dollars.',
  items:[['Total add-backs claimed by the seller ($)',claimedTot,'$300,000 + $80,000 + $250,000.'],['Add-backs accepted in diligence ($)',accepted,'$150,000 + $80,000 + $0.'],['Claimed adjusted EBITDA ($)',cEb,'$2,000,000 + $630,000.'],['Diligence-adjusted EBITDA ($)',dEb,'$2,000,000 + $230,000.'],['Price at 6x the seller\'s EBITDA ($)',mult*cEb,'6 × $2,630,000.'],['Price at 6x diligence EBITDA ($)',mult*dEb,'6 × $2,230,000.'],['Price reduction from the working capital shortfall ($)',nwcPeg-nwcDel,'$900,000 − $750,000.'],['EBITDA lost if the largest customer leaves ($)',hit,'$8,000,000 × 35% × 40%.']],
  w:['In 100 words or fewer: summarize the three most important diligence findings for the buyer and what you would do about each in the price discussion.',[['findings',2,'Names add-back quality, working capital and customer concentration.'],['numbers',2,'Uses correct dollar figures.'],['response',2,'Proposes price reduction, protection (earn-out or contract) or conditions.']]]},
 x:{brief:'Build a diligence screen in Excel. Put reported EBITDA, each add-back with claimed and accepted amounts, the multiple, the peg, delivered working capital, revenue, customer share and contribution margin in blue input cells. Calculate claimed and diligence-adjusted EBITDA, the price at each, the price gap, the working capital adjustment and EBITDA at risk from the top customer as a percentage of diligence EBITDA. Then change the multiple to 7x and note the price gap; restore 6x.',
   acc:`Diligence-adjusted EBITDA is ${$(dEb)} and the price gap is ${$(mult*(cEb-dEb))}.`,key:{sheet:'Model',cells:[{cell:'B16',label:'Diligence-adjusted EBITDA',expected:dEb},{cell:'B20',label:'Price gap at the multiple',expected:mult*(cEb-dEb)}]},scenario:{multiple:7,expectedPriceGap:7*(cEb-dEb)}},
 exam:{title:'Diligence arithmetic',items:[
  ['Reported EBITDA $1,000,000; claimed add-backs $400,000; accepted $100,000. Claimed EBITDA ($)?',1400000,'$1,000,000 + $400,000.'],
  ['Diligence EBITDA ($)?',1100000,'$1,000,000 + $100,000.'],
  ['At 5x, price gap ($)?',1500000,'5 × ($1,400,000 − $1,100,000).'],
  ['Peg $500,000; delivered $430,000. Price reduction ($)?',70000,'$500,000 − $430,000.']],
  w:['In 75 words or fewer: why does an unsupported add-back matter more than its dollar size?',[['multiple',2,'Explains price is a multiple of EBITDA so errors are multiplied.'],['evidence',2,'Notes add-backs need evidence.']]]}});
}

// ---------- Day 56 (communication) ----------
{ const price=40,vc=24,fix=320000,u=30000; const ebit=(price-vc)*u-fix; const u2=u*.85; const ebit2=(price-vc)*u2-fix; const be=fix/(price-vc); const p2=price*.95; const ebit3=(p2-vc)*u-fix; const need=(price-vc)*u-fix; const uNeed=(fix+ebit)/(p2-vc);
add(56,'Handling tough questions',{kind:'M',skills:['com.q_and_a'],
 obj:['Prepare numbers for the questions a skeptical audience will ask.','Answer with a short conclusion, evidence and what it depends on.','Say "I do not know yet" safely and follow up.'],
 teach:[
  'Presentations are won or lost in the questions. Tough questions come from a few predictable places: "what if volume is lower?", "what if price is lower?", "how sure are you?", "what does this assume?" Prepare answers to them in numbers before you walk in.',
  'Keep a small set of ready sensitivities: volume down 10% and 20%, price down 5%, cost up 5%, and the break-even point. Know the profit under each, so you can answer in a sentence rather than reaching for a calculator.',
  'Answer in three parts: the conclusion first ("profit falls 45% to $88,000"), the evidence in one number, and what it depends on ("assuming fixed costs do not move"). Stop. Long answers sound defensive.',
  'Treat the question as a gift. Restate it briefly to confirm you heard it, answer it directly, and do not argue. If the questioner is right, say so: "That is a fair point; it lowers the case by about $40,000."',
  'If you do not know, say so plainly and commit to a time: "I do not have the churn figure here; I will send it by end of day." Never guess a number in front of a client. A wrong number said confidently costs more than a short delay.',
  `Worked example: price $10, variable cost $6, fixed $200, volume 100 units: EBIT $200. If volume falls 15%, units are 85, EBIT = 85 × 4 − 200 = $140, down 30%. Break-even is 50 units, so volume could fall 50% before a loss.`],
 kc:[
  ['A strong answer to a tough question starts with:','The conclusion',['A long history','An apology','The formula'],'Answer first.'],
  ['Preparing ready sensitivities means:','Knowing profit under likely what-ifs in advance',['Memorizing the whole model','Avoiding questions','Changing the numbers'],'You can answer in a sentence.'],
  ['If a questioner is right, you should:','Acknowledge it and quantify the effect',['Argue','Ignore','Change the subject'],'Credibility grows when you concede fair points.'],
  ['If you do not know an answer, you should:','Say so and commit to a follow-up time',['Guess confidently','Invent a number','Blame the data'],'A wrong number costs more than a delay.'],
  ['A good answer length is:','Short: conclusion, evidence, dependency',['As long as possible','One word only','A full lecture'],'Long answers sound defensive.'],
  ['"What does this assume?" is best answered with:','The two or three key assumptions and their effect',['A list of every cell','A refusal','Nothing'],'Be specific about what matters.']],
 case:{title:'Defending the Orion Tools plan (fictional)',scenario:'Orion\'s plan: price $40, variable cost $24 per unit, fixed costs $320,000, volume 30,000 units. The board will ask what-if questions. Round to whole dollars; percentages to 2 decimals.',
  items:[['Planned operating profit ($)',ebit,'($40 − $24) × 30,000 − $320,000.'],['Profit if volume falls 15% ($)',ebit2,'($40 − $24) × 25,500 − $320,000.'],['Fall in profit from that volume drop (%)',P(ebit2/ebit-1),'$88,000 ÷ $160,000 − 1.'],['Break-even volume (units)',be,'$320,000 ÷ $16.'],['Margin of safety in volume terms (%)',P((u-be)/u),'(30,000 − 20,000) ÷ 30,000.'],['Profit if price falls 5% at the same volume ($)',ebit3,'($38 − $24) × 30,000 − $320,000.'],['Volume needed at the 5% lower price to keep planned profit (units)',R(uNeed,0),'($320,000 + $160,000) ÷ $14.'],['Increase in volume needed (%)',P(uNeed/u-1),'34,286 ÷ 30,000 − 1.']],
  w:['A director asks: "What if we lose 15% of volume?" Write your spoken answer in 60 words or fewer: conclusion, evidence, dependency.',[['conclusion first',2,'Opens with the answer and its size.'],['evidence',2,'Uses a correct figure such as the $88,000 profit.'],['dependency',2,'Names an assumption such as fixed costs not moving.']]]},
 x:{brief:'Build a Q&A sensitivity sheet in Excel. Put price, variable cost, fixed costs and volume in blue input cells. Build a table of operating profit for volume changes from -20% to +10% and price changes from -10% to +5% (a two-way grid with formulas), plus break-even and margin of safety. Highlight cells that are losses with conditional formatting. Then change fixed costs to $350,000 and note the planned profit; restore $320,000.',
   acc:`Planned profit is ${$(ebit)} and profit with 15% less volume is ${$(ebit2)}.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Planned operating profit',expected:ebit},{cell:'B12',label:'Profit if volume falls 15%',expected:ebit2}]},scenario:{fixedCosts:350000,expectedProfit:(price-vc)*u-350000}},
 exam:{title:'What-if arithmetic',items:[
  ['Price $10, variable cost $6, fixed $200,000, volume 100,000. Profit ($)?',200000,'$4 × 100,000 − $200,000.'],
  ['Volume falls 15%. Profit ($)?',140000,'$4 × 85,000 − $200,000.'],
  ['Fall in profit (%; negative)?',-30,'$140,000 ÷ $200,000 − 1.'],
  ['Break-even volume (units)?',50000,'$200,000 ÷ $4.']],
  w:['In 75 words or fewer: how should you respond when you do not know an answer in a meeting?',[['honesty',2,'Says plainly that you do not know.'],['follow-up',2,'Commits to a specific time or method for following up.']]]}});
}

// ---------- Day 57: Module 2 project ----------
export function quarry(cogsPct=.60){
  const g=[.10,.08,.06], opexPct=.20, daPct=.10, capexPct=.08, arPct=200000/1500000, invPct=150000/900000, apPct=100000/900000, rate=.08, tax=.25, repay=40000, payout=.30;
  let rev=1500000, cash=150000, ar=200000, inv=150000, ppe=600000, ap=100000, debt=400000, paid=200000, re=400000; const out=[];
  for(const gr of g){ rev*=1+gr; const cogs=rev*cogsPct, opex=rev*opexPct, ebitda=rev-cogs-opex, da=ppe*daPct, ebit=ebitda-da, int=debt*rate, ebt=ebit-int, tx=ebt*tax, ni=ebt-tx, div=ni*payout;
    const ar1=rev*arPct, inv1=cogs*invPct, ap1=cogs*apPct; const cfo=ni+da-(ar1-ar)-(inv1-inv)+(ap1-ap); const capex=rev*capexPct; const cfi=-capex; const cff=-repay-div;
    cash+=cfo+cfi+cff; ppe=ppe+capex-da; debt-=repay; re=re+ni-div; ar=ar1; inv=inv1; ap=ap1;
    const assets=cash+ar+inv+ppe, le=ap+debt+paid+re; const nopat=ebit*(1-tax), ic=ar+inv+ppe-ap;
    out.push({rev,ebitda,ebit,ni,cfo,capex,cash,assets,check:assets-le,nd:debt-cash,nd_ebitda:(debt-cash)/ebitda,roic:nopat/ic,fcf:cfo-capex,re,debt}); }
  return out;
}
{ const m=quarry(); const m2=quarry(.62);
add(57,'Module 2 project: a linked three-statement model',{kind:'F',skills:['acc.project'],
 obj:['Forecast a small company with revenue growth and percentage-of-revenue drivers.','Link the income statement, balance sheet and cash flow statement so the balance check is zero.','Read the model with leverage, return and cash flow ratios.'],
 teach:[
  'This project brings Module 2 together. You will forecast a small manufacturer for three years and build all three statements so that the balance sheet balances without any plug. It is the core skill of an analyst: turning assumptions into an integrated, checkable model.',
  'Start with the assumptions and keep them in labeled blue input cells: revenue growth, COGS and operating expense percentages, depreciation as a share of opening PP&E, capex as a share of revenue, receivables as a share of revenue, inventory and payables as shares of COGS, the interest rate, the tax rate, scheduled debt repayment and the dividend payout ratio.',
  'Build in order. Income statement first (revenue, COGS, operating expenses, EBITDA, depreciation, EBIT, interest on opening debt, tax, net income). Then the working capital balances from their drivers. Then the roll-forwards for PP&E, debt and retained earnings. Then the cash flow statement from the changes. Last, put ending cash on the balance sheet from the cash flow statement.',
  'Interest on opening debt avoids circular references and is standard for a first model. Check the balance each year: total assets minus total liabilities and equity must be zero. If it is not, trace one statement at a time.',
  'Finish with analysis: EBITDA and net income growth, net debt to EBITDA, ROIC on average or ending capital, free cash flow, and one sensitivity (COGS percentage) showing how much the answer moves. A model without analysis is only a calculator.',
  `Worked example of one link: opening retained earnings $400, net income $50 and dividends $15 give closing retained earnings $435. Opening PP&E $600 plus capex $120 less depreciation $60 gives $660.`],
 kc:[
  ['In the model, ending cash comes from:','The cash flow statement',['A typed number','The income statement only','Retained earnings'],'It is the closing line of the cash flow statement.'],
  ['Interest is calculated on opening debt to:','Avoid a circular reference',['Raise profit','Lower tax','Hide debt'],'It keeps the first model simple.'],
  ['Retained earnings roll forward as:','Opening + net income − dividends',['Opening − net income','Opening + dividends','Net income only'],'Profit retained.'],
  ['The balance check must equal:','Zero',['One','Net income','Cash'],'Assets equal liabilities plus equity.'],
  ['Working capital items driven by revenue or COGS mean growth:','Uses cash',['Releases cash','Is neutral','Raises net income'],'More receivables and inventory.'],
  ['A model without analysis is:','Only a calculator',['Complete','Better','Forbidden'],'Analysis explains what the numbers mean.']],
 case:{title:'Quarry Tools three-year model (fictional)',scenario:'Opening balance sheet: cash $150,000; receivables $200,000; inventory $150,000; PP&E $600,000; payables $100,000; debt $400,000; paid-in capital $200,000; retained earnings $400,000. Year 0 revenue $1,500,000, growing 10%, 8% and 6%. COGS 60% of revenue; operating expenses 20%; depreciation 10% of opening PP&E; capex 8% of revenue; receivables 13.33% of revenue (= 200,000 ÷ 1,500,000); inventory 16.67% and payables 11.11% of COGS; interest 8% on opening debt; tax 25%; debt repayment $40,000 a year; dividends 30% of net income. Round to whole dollars.',
  items:[['Year 1 revenue ($)',R(m[0].rev,0),'$1,500,000 × 1.10.'],['Year 1 EBITDA ($)',R(m[0].ebitda,0),'Revenue × (1 − 60% − 20%).'],['Year 1 net income ($)',R(m[0].ni,0),'(EBIT − interest) × 75%.'],['Year 1 cash flow from operations ($)',R(m[0].cfo,0),'Net income + depreciation − working capital increases.'],['Year 1 ending cash ($)',R(m[0].cash,0),'Opening cash + CFO − capex − repayment − dividends.'],['Year 3 net income ($)',R(m[2].ni,0),'Year 3 EBIT less interest, taxed at 25%.'],['Year 3 ending cash ($)',R(m[2].cash,0),'Cash from the cash flow statement.'],['Year 3 total assets ($)',R(m[2].assets,0),'Cash + receivables + inventory + PP&E.'],['Year 3 net debt ÷ EBITDA (x)',R(m[2].nd_ebitda),'Net debt ÷ EBITDA.'],['Year 3 balance check ($)',0,'Assets minus liabilities and equity must equal zero.']],
  w:['Write a three-sentence summary of the model for the owner: lead with the conclusion, give two numbers, and name the assumption that matters most.',[['conclusion',2,'Leads with a conclusion about growth, profit or cash.'],['numbers',2,'Uses two correct figures from the model.'],['driver',2,'Names the most important assumption and why.']]]},
 x:{brief:'Build the full three-year Quarry Tools model in Excel on one or more sheets. Inputs in blue for every driver. Build the income statement, balance sheet and cash flow statement for years 1 to 3, with ending cash coming from the cash flow statement and a balance check row that equals zero in every year. Add net debt to EBITDA, ROIC and free cash flow rows and a chart of EBITDA and free cash flow. Then change COGS to 62% and note year 3 net income; restore 60%.',
   acc:`Year 3 ending cash is ${$(m[2].cash)} and the balance check is zero in every year.`,key:{sheet:'Model',cells:[{cell:'E30',label:'Year 3 ending cash',expected:m[2].cash},{cell:'E31',label:'Year 3 balance check',expected:0,tolerance:{abs:0.5}}]},scenario:{cogsPct:.62,expectedYear3NetIncome:m2[2].ni}},
 exam:{title:'Integrated check',items:[
  ['Opening retained earnings $300,000; net income $60,000; dividends $20,000. Closing retained earnings ($)?',340000,'$300,000 + $60,000 − $20,000.'],
  ['Opening PP&E $500,000; capex $90,000; depreciation $50,000. Closing PP&E ($)?',540000,'$500,000 + $90,000 − $50,000.'],
  ['Net income $60,000; depreciation $50,000; working capital increase $15,000. CFO ($)?',95000,'$60,000 + $50,000 − $15,000.'],
  ['Net debt $400,000; EBITDA $200,000. Net debt ÷ EBITDA (x)?',2,'$400,000 ÷ $200,000.']],
  w:['In 75 words or fewer: list three checks you would run on a three-statement model before sending it.',[['checks',2,'Names at least three checks such as the balance check, cash link and sign checks.'],['why',2,'Explains why each matters.']]]}});
}
