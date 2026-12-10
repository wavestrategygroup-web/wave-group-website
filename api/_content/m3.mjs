// Module 3: Financial modeling (days 61-90). Days 61-87 authored here; 88-90 are generated review/exam days. All companies are fictional. Keys computed from academy/engine/fin.mjs.
import {L} from './dsl.mjs';
import * as f from '../../academy/engine/fin.mjs';
const R=(x,d=2)=>f.round(x,d), P=(x,d=2)=>f.round(x*100,d), $=n=>'$'+Math.round(n).toLocaleString('en-US');
export const lessons=[];
const add=(...a)=>lessons.push(L(...a));

// ---------- Day 61 ----------
{ const rev=2400, cogsD=1560000, opex=480; const cogs=cogsD/1000; const ebitda=rev-cogs-opex; const wrong=rev-cogsD-opex; const lines=[120,90,150,60,60]; const tot=lines.reduce((a,b)=>a+b,0); const omit=tot-lines[4]; const ovr=(tot-omit)/ebitda; const rev8=2400*1.08;
add(61,'Model standards: structure, inputs and checks',{kind:'F',skills:['mod.standards'],
 obj:['Separate inputs, calculations and outputs.','Apply color coding, units and labeling rules.','Find and size common modeling errors with checks.'],
 teach:[
  'A model is a tool other people will rely on, change and audit. Most costly spreadsheet errors are not clever mistakes; they are structural ones: a number typed inside a formula, units mixed, a range that stops one row short. Standards exist to make those errors hard to make and easy to see.',
  'Separate inputs, calculations and outputs. Inputs (assumptions you can change) live in clearly labeled cells, usually on their own sheet or block, in blue. Calculations are formulas, in black, that reference inputs. Outputs are the results people read. A reader should be able to change an input and see only the outputs move.',
  'Never hard-code a number inside a formula. "=B5*1.05" hides the 5% growth rate; "=B5*(1+Growth)" shows it and lets it be changed once. Write every formula so it can be copied across a row without edits, and avoid mixed formulas in a row that do different things.',
  'Be explicit about units and time. Label every row with its unit ($, $000, %, units) and every column with its period. Keep one unit scale across the model. A model that mixes dollars and thousands will not throw an error; it will quietly give nonsense.',
  'Build in checks: balance checks, totals that must equal the sum of parts, sign checks, and a single cell that summarizes whether all checks pass. Run a reasonableness test on every output: does the margin, growth or return fall in a believable range?',
  `Worked example: a cost total of $480 is built from five lines of 120, 90, 150, 60 and 60. If the SUM range stops one row short it shows $420, understating cost by $60 and overstating EBITDA of $360 by 16.7%. A check that compares the total with the sum of the five lines would catch it.`],
 kc:[
  ['Inputs in a model should be:','In clearly labeled cells separate from calculations',['Typed inside formulas','Hidden in comments','Copied from emails'],'Visible inputs can be changed and audited.'],
  ['The formula "=B5*(1+Growth)" is better than "=B5*1.05" because:','The growth rate is visible and changed in one place',['It is shorter','It is slower','It avoids brackets'],'No hidden hard-codes.'],
  ['Mixing dollars and thousands in a model:','Produces wrong results without an error message',['Is always flagged by Excel','Is required','Improves accuracy'],'Units must be consistent.'],
  ['A balance check should:','Equal zero when the model is correct',['Equal one','Equal net income','Equal cash'],'Assets minus liabilities and equity.'],
  ['Color coding usually shows:','Inputs in blue and formulas in black',['Inputs in black and formulas in blue','All cells in red','Nothing'],'A standard convention that readers expect.'],
  ['A reasonableness test asks:','Do the outputs fall in a believable range?',['Is the file large?','Is the font readable?','Who built it?'],'Sense checks catch errors checks miss.']],
 case:{title:'Redfield Retail model audit (fictional)',scenario:'Redfield\'s model reports in $000. Revenue is $2,400. COGS was typed as $1,560,000 (in dollars) by mistake. Operating expenses are $480. The operating expense total is meant to be the sum of five lines: 120, 90, 150, 60, 60, but the SUM range omits the last line. The forecast formula for next year\'s revenue was typed "=2400*1.05" instead of using the growth input. Round to 2 decimals.',
  items:[['Correct COGS in $000',cogs,'$1,560,000 ÷ 1,000.'],['Correct EBITDA ($000)',ebitda,'2,400 − 1,560 − 480.'],['Correct EBITDA margin (%)',P(ebitda/rev),'360 ÷ 2,400.'],['EBITDA the model shows with the unit error ($000)',wrong,'2,400 − 1,560,000 − 480.'],['Correct total of the five operating expense lines ($000)',tot,'120 + 90 + 150 + 60 + 60.'],['Total shown when the SUM range omits the last line ($000)',omit,'120 + 90 + 150 + 60.'],['Percentage by which EBITDA is overstated by the short range (%)',P(ovr),'60 ÷ 360.'],['Revenue next year at an 8% growth input ($000)',rev8,'2,400 × 1.08.']],
  w:['In 100 words or fewer: list three checks or rules that would have caught these errors and say how each works.',[['rules',2,'Names at least three controls such as unit labels, sum-of-parts checks and no hard-codes.'],['mechanism',2,'Explains how each control would flag the error.'],['output test',2,'Includes a reasonableness check on outputs.']]]},
 x:{brief:'Build a model skeleton in Excel with separate Inputs, Calcs and Outputs sheets. Put revenue, COGS, five operating expense lines and a growth rate in blue inputs on the Inputs sheet, with units labeled ($000). Calculate EBITDA, margin and next-year revenue on Calcs using references (no hard-coded numbers). Add three checks: total operating expenses equals the sum of the five lines, EBITDA equals revenue minus costs, and a margin-in-range test; add one overall check cell. Then change growth to 8% and confirm only the outputs move; restore 5%.',
   acc:`Correct EBITDA is ${ebitda} ($000) and next-year revenue at 8% is ${rev8}.`,key:{sheet:'Model',cells:[{cell:'B10',label:'EBITDA',expected:ebitda},{cell:'B12',label:'Next-year revenue at 8% growth',expected:rev8}]},scenario:{growth:.08,expectedRevenue:rev8}},
 exam:{title:'Spotting errors',items:[
  ['Revenue $5,000 ($000), COGS typed as 3,200,000 (dollars). Correct COGS in $000?',3200,'3,200,000 ÷ 1,000.'],
  ['EBITDA with revenue 5,000, correct COGS and operating expenses 900 ($000)?',900,'5,000 − 3,200 − 900.'],
  ['Costs of 300, 250, 200, 150 sum to 900; a short range gives 750. By how much is cost understated?',150,'900 − 750.'],
  ['EBITDA overstated by that error, as % of correct EBITDA (%)?',R(150/900*100),'150 ÷ 900.']],
  w:['In 75 words or fewer: why should inputs never be typed inside formulas?',[['hidden',2,'Explains hard-codes are hidden and easily missed.'],['change',2,'Notes inputs should be changed once in one place.']]]}});
}

// ---------- Day 62 ----------
{ const fl=[{date:'2026-01-01',amt:-500000},{date:'2026-07-01',amt:150000},{date:'2027-03-01',amt:200000},{date:'2028-01-01',amt:250000}]; const xn=f.xnpv(.10,fl); const xi=f.xirr(fl); const approx=f.npv(.10,[-500000,150000,200000,250000]); const days=(a,b)=>Math.round((Date.UTC(+b.slice(0,4),+b.slice(5,7)-1,+b.slice(8,10))-Date.UTC(+a.slice(0,4),+a.slice(5,7)-1,+a.slice(8,10)))/86400000);
add(62,'Dated cash flows: XNPV and XIRR',{kind:'F',skills:['mod.xnpv'],
 obj:['Discount cash flows that arrive on specific dates.','Calculate XNPV and XIRR and explain why they differ from NPV and IRR.','Know when to use period-based and date-based functions.'],
 teach:[
  'NPV and IRR assume equally spaced periods: year 0, year 1, year 2. Real investments pay out on irregular dates, such as a first inflow after six months, the next after fourteen. Using NPV on those would misstate value.',
  'XNPV and XIRR take the actual dates. Each cash flow is discounted by (1 + rate) raised to the number of days since the first date divided by 365. The first flow, at day 0, is not discounted; later flows are discounted for exactly as long as they wait.',
  'XIRR is the discount rate at which XNPV equals zero, found by trial and error just like IRR. It is an annual effective rate. Because of that, it is the right way to describe the return on investments with uneven timing, such as private equity funds or project payments.',
  'Differences from NPV can be material. Treating a flow at six months as if it came at one year understates its value. When dates are irregular, always use XNPV or XIRR, and make sure the date column and the amount column line up and contain true dates.',
  'Be careful with conventions: the first date in the list is the base date, so list flows in date order starting with the earliest. A common error is to put a later date first, which changes the base and the answer.',
  `Worked example: pay $100 on January 1; receive $110 exactly one year later. XNPV at 10% is zero and XIRR is 10%. If instead the $110 arrived after six months, XIRR would be about 21%, because the same gain arrives in half the time.`],
 kc:[
  ['XNPV differs from NPV because it:','Uses actual dates',['Ignores the discount rate','Uses only annual periods','Uses no cash flows'],'It discounts by days elapsed.'],
  ['The base date for XNPV is:','The first date in the list',['The last date','Today','January 1 always'],'The first flow is not discounted.'],
  ['XIRR returns:','An annual effective rate where XNPV is zero',['A monthly rate','The total profit','The payback period'],'Like IRR but for dated flows.'],
  ['For irregular timing you should use:','XNPV and XIRR',['NPV and IRR','SUM','AVERAGE'],'Period functions assume even spacing.'],
  ['Placing a later date first in the list:','Changes the base date and the answer',['Has no effect','Fixes errors','Doubles the rate'],'List flows in date order.'],
  ['The same gain received in half the time gives a:','Higher annualized return',['Lower annualized return','The same return','No return'],'Time matters.']],
 case:{title:'Lakeshore Equipment purchase (fictional)',scenario:'Lakeshore pays $500,000 on 2026-01-01 and receives $150,000 on 2026-07-01, $200,000 on 2027-03-01 and $250,000 on 2028-01-01. Discount rate 10%. Round to 2 decimals.',
  items:[['Days from the first date to 2026-07-01 (days)',days('2026-01-01','2026-07-01'),'Calendar days between the dates.'],['Days from the first date to 2027-03-01 (days)',days('2026-01-01','2027-03-01'),'365 + 59.'],['Days from the first date to 2028-01-01 (days)',days('2026-01-01','2028-01-01'),'365 + 365.'],['XNPV at 10% ($)',R(xn),'Each flow discounted by days ÷ 365.'],['XIRR (%)',P(xi),'The rate where XNPV is zero.'],['Plain NPV at 10% treating the flows as years 1, 2 and 3 ($)',R(approx),'Ignores actual dates.'],['XNPV minus plain NPV ($)',R(xn-approx),'The effect of using real dates.'],['Present value of the 2026-07-01 inflow at 10% ($)',R(150000/Math.pow(1.1,181/365)),'$150,000 ÷ 1.10^(181 ÷ 365).']],
  w:['In 100 words or fewer: the CFO used plain NPV. Explain the error, its direction, and what you would use.',[['error',2,'Identifies that NPV assumes even annual periods while flows are earlier.'],['direction',2,'States plain NPV understates value here.'],['fix',2,'Recommends XNPV or XIRR with true dates.']]]},
 x:{brief:'Build a dated cash flow analysis in Excel. Put dates and amounts in blue input cells and the discount rate in a separate input. Calculate days from the first date, the discount factor for each flow, the present value of each flow and the XNPV as the sum, then check it against the XNPV function. Calculate XIRR with the XIRR function. Compare with plain NPV. Then change the rate to 12% and note the XNPV; restore 10%.',
   acc:`XNPV is ${$(xn)} and XIRR is ${P(xi)}%.`,key:{sheet:'Model',cells:[{cell:'B14',label:'XNPV at 10%',expected:xn,tolerance:{abs:1}},{cell:'B15',label:'XIRR (as a decimal)',expected:xi,tolerance:{abs:0.0005}}]},scenario:{rate:.12,expectedXnpv:f.xnpv(.12,fl)}},
 exam:{title:'Dated flows',items:[
  ['Pay $1,000 on 2026-01-01; receive $1,210 on 2028-01-01. XNPV at 10% ($)?',R(f.xnpv(.10,[{date:'2026-01-01',amt:-1000},{date:'2028-01-01',amt:1210}])),'$1,210 ÷ 1.10^(730 ÷ 365) − $1,000.'],
  ['Days between those dates (days)?',730,'365 + 365.'],
  ['XIRR on those flows (%)?',P(f.xirr([{date:'2026-01-01',amt:-1000},{date:'2028-01-01',amt:1210}])),'$1,210 ÷ $1,000 over two years.'],
  ['Pay $1,000, receive $1,100 after one year (365 days). XIRR (%)?',10,'$1,100 ÷ $1,000 − 1.']],
  w:['In 75 words or fewer: when would you prefer XIRR to IRR?',[['irregular',2,'Explains XIRR handles irregular dates.'],['example',2,'Gives an example like fund cash flows or project milestones.']]]}});
}

// ---------- Day 63 ----------
{ const nw=Array(12).fill(100); const cust=f.cohortCustomers(nw,.05); const rev=cust.map((c,i)=>c*(i<6?40:42)); const tot=rev.reduce((a,b)=>a+b,0); const ss=100/.05;
add(63,'Revenue builds: customers, churn and price',{kind:'F',skills:['mod.revenue_build'],
 obj:['Build revenue from customers and price rather than a growth rate.','Model customer churn with a cohort roll-forward.','Find the steady-state customer base.'],
 teach:[
  'Top-down forecasts say revenue grows 10%. Bottom-up builds ask what has to be true: how many customers, at what price, kept for how long. They are harder to write but easier to defend, because every assumption can be tested against evidence.',
  'The simplest build is volume × price. For a subscription business, volume is the number of active customers. Active customers at the end of a period = customers at the start × (1 − churn rate) + new customers acquired. Revenue = average or ending customers × price.',
  'Churn drags on the base. With 100 new customers a month and 5% monthly churn, the base grows quickly at first, then flattens. It approaches a steady state at new customers ÷ churn rate: 100 ÷ 0.05 = 2,000 customers. Beyond that, extra marketing only replaces losses.',
  'Price changes matter too. Apply a price increase from the month it takes effect, and consider that raises may increase churn. Keep price, volume and churn as separate inputs so each can be flexed independently.',
  'Check the build against reality: does the implied market share look plausible, are acquisition numbers consistent with marketing spend, and does the base match the current customer count? A bottom-up forecast earns trust only if its starting point ties to actuals.',
  `Worked example: 10 new customers a month, churn 10%. End of month 1: 10. Month 2: 10 × 0.9 + 10 = 19. Month 3: 19 × 0.9 + 10 = 27.1. The steady state is 10 ÷ 0.1 = 100 customers.`],
 kc:[
  ['Active customers at period end equal:','Opening × (1 − churn) + new',['Opening + churn','New − churn','Opening × churn'],'Roll-forward with losses and additions.'],
  ['The steady-state customer base equals:','New customers ÷ churn rate',['New × churn','Churn ÷ new','Price ÷ churn'],'Where additions equal losses.'],
  ['A bottom-up revenue build is better than a growth rate when:','You need every assumption to be testable',['You have no data','You want speed only','Revenue is zero'],'It exposes the drivers.'],
  ['Price, volume and churn should be:','Separate inputs',['One combined number','Hard-coded','Hidden'],'So each can be flexed.'],
  ['Customer growth slows over time because:','Churn removes a larger base each period',['Prices fall','Marketing stops','Revenue is recognized later'],'Losses grow with the base.'],
  ['A forecast base should tie to:','Current actual customers',['A competitor\'s count','The CEO\'s guess','Last year\'s budget'],'Start from reality.']],
 case:{title:'Brightline Software subscriptions (fictional)',scenario:'Brightline starts with 0 customers. It adds 100 new customers every month and loses 5% of its opening customers each month. The price is $40 a month for months 1 to 6 and $42 from month 7. Revenue each month = ending customers × price. Round to 2 decimals.',
  items:[['Customers at the end of month 1',cust[0],'0 × 0.95 + 100.'],['Customers at the end of month 2',cust[1],'100 × 0.95 + 100.'],['Customers at the end of month 6',R(cust[5]),'Roll the formula forward six months.'],['Customers at the end of month 12',R(cust[11]),'Roll the formula forward twelve months.'],['Steady-state customer base',ss,'100 ÷ 0.05.'],['Month 12 as a percentage of the steady-state base (%)',P(cust[11]/ss),'Customers in month 12 ÷ 2,000.'],['Month 12 monthly revenue ($)',R(rev[11]),'Month 12 customers × $42.'],['Total revenue over the 12 months ($)',R(tot),'Sum of monthly revenue.']],
  w:['In 100 words or fewer: the CEO says adding more marketing will keep growth at current rates. Use the model to respond.',[['mechanism',2,'Explains churn means the base approaches a steady state.'],['numbers',2,'Uses correct figures such as the 2,000 steady state.'],['implication',2,'Suggests reducing churn or raising price/ARPA alongside acquisition.']]]},
 x:{brief:'Build a 12-month subscription revenue model in Excel. Put monthly new customers, churn, price and the month of the price change in blue inputs. For each month calculate opening customers, churned customers, new customers, ending customers, price (with an IF for the change) and revenue. Add the steady-state base and the total 12-month revenue. Then change churn to 3% and note the month-12 customers; restore 5%.',
   acc:`Month 12 customers are ${R(cust[11])} and total revenue is ${$(tot)}.`,key:{sheet:'Model',cells:[{cell:'N8',label:'Month 12 ending customers',expected:cust[11],tolerance:{abs:0.05}},{cell:'B20',label:'Total 12-month revenue',expected:tot}]},scenario:{churn:.03,expectedMonth12:f.cohortCustomers(nw,.03)[11]}},
 exam:{title:'Cohort roll-forward',items:[
  ['New customers 50 a month, churn 10%, start 0. End of month 1?',50,'0 × 0.9 + 50.'],
  ['End of month 2?',95,'50 × 0.9 + 50.'],
  ['End of month 3?',R(f.cohortCustomers([50,50,50],.1)[2]),'95 × 0.9 + 50.'],
  ['Steady-state base?',500,'50 ÷ 0.10.']],
  w:['In 75 words or fewer: why does a subscription base flatten even if acquisition stays constant?',[['churn',2,'Explains churn removes a growing number of customers each month.'],['steady state',2,'Notes the base approaches new customers ÷ churn.']]]}});
}

// ---------- Day 64 ----------
{ const orders=180000, step=50000, wh=120000, pick=1.5; const whN=Math.ceil(orders/step); const stepC=f.stepCost(orders,step,wh); const varC=orders*pick; const per=(stepC+varC)/orders; const at150=(f.stepCost(150000,step,wh)+150000*pick)/150000; const at200=(f.stepCost(200000,step,wh)+200000*pick); const at200p=(f.stepCost(200001,step,wh)+200001*pick);
add(64,'Cost builds: variable, fixed and step costs',{kind:'F',skills:['mod.cost_build'],
 obj:['Model costs with fixed, variable and step behavior.','Calculate cost per unit at different volumes.','Find volume levels where costs jump.'],
 teach:[
  'Cost lines in a forecast are not all percentages of revenue. Some move with volume (variable), some do not (fixed), and some jump in chunks when capacity runs out (step costs). Using the wrong behavior makes a model look smooth when the real business is lumpy.',
  'Variable cost = volume × cost per unit. Fixed cost is a constant per period. Step cost = number of steps needed × cost per step, where steps needed = volume ÷ capacity per step rounded up. Examples: a new warehouse after every 50,000 orders, a supervisor for every ten staff.',
  'Step costs create a saw-tooth in cost per unit. Just before a new step, capacity is full and cost per unit is at its lowest. One extra unit past the limit triggers a whole new step, and cost per unit jumps. Pricing and capacity decisions have to be made with this in mind.',
  'Utilization = volume ÷ capacity shows how full the current steps are. High utilization is efficient but leaves no room for demand spikes; low utilization means paying for idle capacity.',
  'Model costs by what actually drives them. For each line, ask what moves it: units, orders, headcount, floor space or time. Document the driver and the assumed unit cost, so a reviewer can challenge both.',
  `Worked example: each warehouse costs $100 a year and handles 1,000 orders; picking costs $1 an order. At 900 orders: 1 warehouse, cost $100 + $900 = $1,000, or $1.11 an order. At 1,001 orders: 2 warehouses, cost $200 + $1,001 = $1,201, or $1.20 an order.`],
 kc:[
  ['A step cost increases:','In chunks when capacity is exceeded',['Smoothly with volume','Never','Only with price'],'Capacity is added in whole units.'],
  ['Steps needed equals volume ÷ capacity per step:','Rounded up',['Rounded down','Squared','Ignored'],'You cannot buy half a warehouse.'],
  ['Just after a capacity step is triggered, cost per unit:','Jumps up',['Falls to zero','Is unchanged','Is negative'],'A whole step is added for one unit.'],
  ['Utilization equals:','Volume ÷ capacity',['Capacity ÷ volume','Volume × price','Cost ÷ volume'],'How full capacity is.'],
  ['Cost lines should be modeled by:','What actually drives them',['A single percentage','Alphabetical order','Last year\'s growth'],'Different costs have different drivers.'],
  ['Very low utilization means:','Paying for idle capacity',['Efficient operations','Zero cost','High revenue'],'Capacity exceeds demand.']],
 case:{title:'Westport Fulfillment (fictional)',scenario:'Westport runs warehouses that each handle 50,000 orders a year and cost $120,000 a year. Picking and packing cost $1.50 per order. Orders this year are 180,000. Round to 2 decimals.',
  items:[['Warehouses needed at 180,000 orders',whN,'180,000 ÷ 50,000, rounded up.'],['Warehouse (step) cost ($)',stepC,'4 × $120,000.'],['Variable picking cost ($)',varC,'180,000 × $1.50.'],['Total cost ($)',stepC+varC,'$480,000 + $270,000.'],['Cost per order (dollars)',R(per),'$750,000 ÷ 180,000.'],['Utilization of warehouse capacity (%)',P(orders/(whN*step)),'180,000 ÷ 200,000.'],['Cost per order at 150,000 orders (dollars)',R(at150),'(3 × $120,000 + 150,000 × $1.50) ÷ 150,000.'],['Extra total cost if orders rise from 200,000 to 200,001 ($)',R(at200p-at200),'A fifth warehouse of $120,000 plus $1.50.']],
  w:['In 100 words or fewer: orders are forecast to grow from 180,000 to 205,000. Explain the cost consequence and how you would present it to the CFO.',[['trigger',2,'Identifies that crossing 200,000 triggers a new warehouse.'],['quantification',2,'Quantifies the $120,000 step.'],['options',2,'Suggests options such as overtime, outsourcing or timing the step.']]]},
 x:{brief:'Build a cost model with step costs in Excel. Put orders, capacity per warehouse, cost per warehouse and picking cost per order in blue inputs. Calculate warehouses needed with ROUNDUP, step cost, variable cost, total cost, cost per order and utilization. Add a table of cost per order for volumes from 100,000 to 260,000 in steps of 20,000 to show the saw-tooth. Then change orders to 205,000 and note the cost per order; restore 180,000.',
   acc:`Total cost is ${$(stepC+varC)} and cost per order is $${R(per)}.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Total cost',expected:stepC+varC},{cell:'B12',label:'Cost per order',expected:per,tolerance:{abs:0.01}}]},scenario:{orders:205000,expectedCostPerOrder:(f.stepCost(205000,step,wh)+205000*pick)/205000}},
 exam:{title:'Step costs',items:[
  ['Each supervisor handles 10 staff and costs $60,000. Staff: 34. Supervisors needed?',4,'34 ÷ 10, rounded up.'],
  ['Supervisor cost ($)?',240000,'4 × $60,000.'],
  ['Staff rises to 41. Supervisor cost ($)?',300000,'5 × $60,000.'],
  ['Utilization of supervisor capacity at 34 staff (%)?',85,'34 ÷ 40.']],
  w:['In 75 words or fewer: why does cost per unit jump when a capacity step is triggered?',[['step',2,'Explains a whole new block of cost is added for a small extra volume.'],['utilization',2,'Links to low utilization immediately after the step.']]]}});
}

// ---------- Day 65 ----------
{ const start=10, hires=[[4,3],[8,2]]; const salary=80000, burden=.22; let hm=start*12; for(const [m,n] of hires) hm+=n*(12-m+1); const base=hm*salary/12; const total=base*(1+burden); const endHc=start+hires.reduce((a,b)=>a+b[1],0); const rev=2100000; const raise=.04; const raiseM=7; let hmAfter=0; for(let m=1;m<=12;m++){ let hc=start; for(const [hm0,n] of hires) if(m>=hm0) hc+=n; if(m>=raiseM) hmAfter+=hc; } const extra=hmAfter*salary/12*raise*(1+burden);
add(65,'Headcount and payroll models',{kind:'F',skills:['mod.payroll'],
 obj:['Build headcount by month from a hiring plan.','Calculate payroll cost with start-month proration and burden.','Measure payroll as a share of revenue and revenue per head.'],
 teach:[
  'For service and technology businesses, people are the largest cost. A headcount model forecasts how many people are employed each month and what they cost. It is driven by a hiring plan: how many hires start in which month, and any departures.',
  'Cost per head per month = annual salary ÷ 12. Payroll cost in a month = headcount × monthly salary. A person hired in month 4 costs nothing in months 1 to 3 and a full month from month 4, so annual cost is computed as head-months × monthly salary. Head-months = sum of headcount over the 12 months.',
  'Add payroll burden: employer taxes, benefits and pension, usually a percentage of salary. Fully loaded cost = salary × (1 + burden rate). Use the burden rate for the whole payroll, not just base pay, and keep it as a separate input.',
  'Raises apply from the month they take effect. A 4% raise in month 7 affects only the head-months from month 7 onwards, not the whole year. Apply the rise to the headcount in those months.',
  'Test the result against revenue. Payroll as a percentage of revenue, and revenue per head, show whether the hiring plan fits the growth plan. A plan that adds ten people while revenue grows 2% needs an explanation.',
  `Worked example: 10 staff all year plus 2 hired at the start of month 7. Head-months = 10 × 12 + 2 × 6 = 132. At $60,000 salary, base payroll = 132 × $5,000 = $660,000. With a 20% burden, total cost = $792,000.`],
 kc:[
  ['Head-months are:','The sum of headcount over each month',['Total salary','Number of managers','Months in a year'],'The base for payroll cost.'],
  ['A hire starting in month 4 costs:','Nothing before month 4',['A full year','Half a year always','Nothing ever'],'Cost starts when they start.'],
  ['Payroll burden covers:','Employer taxes, benefits and pension',['Revenue','Depreciation','Interest'],'Costs on top of salary.'],
  ['A raise in month 7 affects:','Only head-months from month 7',['The whole year','Only month 1','Nothing'],'Apply from the effective month.'],
  ['Revenue per head helps check:','Whether hiring fits growth',['The tax rate','Cash balance','Share price'],'A productivity test.'],
  ['Fully loaded cost per head equals:','Salary × (1 + burden rate)',['Salary ÷ burden','Salary − burden','Burden only'],'Includes on-costs.']],
 case:{title:'Pinewood Digital (fictional)',scenario:'Pinewood starts the year with 10 staff. It hires 3 people starting in month 4 and 2 starting in month 8. Average salary is $80,000, payroll burden is 22%, and revenue for the year is $2,100,000. A 4% raise applies to everyone from month 7. Round to whole dollars.',
  items:[['Head-months over the year',hm,'10 × 12 + 3 × 9 + 2 × 5.'],['Base payroll before burden ($)',R(base,0),'157 × $80,000 ÷ 12.'],['Total payroll with burden ($)',R(total,0),'Base × 1.22.'],['Year-end headcount',endHc,'10 + 3 + 2.'],['Payroll as % of revenue (%)',P(total/rev),'Total payroll ÷ $2,100,000.'],['Revenue per head at year end ($)',rev/endHc,'$2,100,000 ÷ 15.'],['Head-months from month 7 onward',hmAfter,'Headcount months 7 to 12.'],['Extra payroll cost from the 4% raise, with burden ($)',R(extra,0),'Head-months from month 7 × monthly salary × 4% × 1.22.']],
  w:['In 100 words or fewer: the CEO plans five more hires but revenue is flat. What would you tell them using these figures?',[['finding',2,'States payroll share would rise and revenue per head would fall.'],['numbers',2,'Uses correct figures from the model.'],['alternatives',2,'Suggests timing hires to revenue or contractors.']]]},
 x:{brief:'Build a 12-month headcount and payroll model in Excel. Put starting headcount, hire months and numbers, salary, burden and raise month in blue inputs. For each month calculate headcount (using IF to add hires), monthly salary cost, burden and total. Add head-months, annual payroll, payroll as a percentage of revenue and revenue per head. Then change salary to $85,000 and note total payroll; restore $80,000.',
   acc:`Total payroll with burden is ${$(total)} and year-end headcount is ${endHc}.`,key:{sheet:'Model',cells:[{cell:'B20',label:'Total payroll with burden',expected:total},{cell:'B22',label:'Year-end headcount',expected:endHc}]},scenario:{salary:85000,expectedPayroll:hm*85000/12*(1+burden)}},
 exam:{title:'Payroll arithmetic',items:[
  ['8 staff all year plus 2 hired from month 7. Head-months?',108,'8 × 12 + 2 × 6.'],
  ['Salary $60,000 a year. Base payroll ($)?',540000,'108 × $5,000.'],
  ['Burden 20%. Total payroll ($)?',648000,'$540,000 × 1.2.'],
  ['Revenue $1,620,000. Payroll as % of revenue (%)?',40,'$648,000 ÷ $1,620,000.']],
  w:['In 75 words or fewer: why do you cost new hires from their start month rather than for the whole year?',[['accuracy',2,'Explains they are not paid before they start.'],['effect',2,'Notes this avoids overstating payroll in the first year.']]]}});
}

// ---------- Day 66 ----------
{ const openPpe=400000, openDep=80000, life=5; const capex=[100000,120000,150000]; const dep=[], ppe=[]; let net=openPpe; capex.forEach((c,i)=>{ let d=openDep; for(let j=0;j<=i;j++) d+=capex[j]/life; dep.push(d); net=net+c-d; ppe.push(net); });
add(66,'Capex and depreciation waterfalls',{kind:'F',skills:['mod.capex_waterfall'],
 obj:['Build a depreciation waterfall by capex vintage.','Roll net PP&E forward from capex and depreciation.','Relate capex intensity to depreciation.'],
 teach:[
  'Depreciation in a forecast should reflect the assets the company actually owns. A single percentage of revenue ignores when each asset was bought. A waterfall schedule tracks each year of capex (a vintage) separately and adds up the depreciation each vintage produces in each forecast year.',
  'The layout is a triangle. Rows are vintages: existing assets, year-1 capex, year-2 capex, and so on. Columns are forecast years. Each vintage depreciates by (cost ÷ life) in every year after it is bought (or from the year of purchase, depending on convention, which you must state). Totals by column give total depreciation.',
  'Existing assets depreciate on their remaining schedule: if opening net PP&E of $400,000 has five years of life left, it generates $80,000 a year. Do not forget that existing assets stop depreciating once fully written off.',
  'Net PP&E rolls forward as opening + capex − depreciation. This ties the schedule to the balance sheet, and the capex figure ties it to the cash flow statement. Capex ÷ depreciation above 1 means the asset base is growing; below 1 means it is shrinking.',
  'Choose a convention and say what it is: full-year depreciation in the year of purchase, half-year, or from the next year. It changes timing slightly but not the total over the asset\'s life. Consistency matters more than which you choose.',
  `Worked example: opening net PP&E $100 depreciating at $20 a year; year-1 capex $50 with a five-year life (full-year convention). Year-1 depreciation = 20 + 10 = $30. Closing net PP&E = 100 + 50 − 30 = $120.`],
 kc:[
  ['A depreciation waterfall tracks:','Each year of capex separately',['Only total capex','Revenue','Tax'],'Vintages depreciate on their own schedules.'],
  ['Net PP&E rolls forward as:','Opening + capex − depreciation',['Opening − capex + depreciation','Opening + depreciation','Capex only'],'Additions less the charge.'],
  ['Capex above depreciation means the asset base is:','Growing',['Shrinking','Unchanged','Zero'],'More is added than used up.'],
  ['Existing assets in a waterfall depreciate:','On their remaining schedule',['Forever','Never','All in year one'],'Until fully written off.'],
  ['The depreciation convention should be:','Stated and applied consistently',['Changed each year','Hidden','Ignored'],'Readers must know it.'],
  ['Depreciation affects the cash flow statement through:','The add-back in operating cash flow',['Financing','Investing only','Nothing'],'It is a non-cash charge.']],
 case:{title:'Copperfield Printing capex plan (fictional)',scenario:'Copperfield has opening net PP&E of $400,000, depreciating at $80,000 a year for five more years. It plans capex of $100,000, $120,000 and $150,000 in years 1 to 3. New assets have a five-year life with full-year depreciation in the year of purchase. Round to whole dollars.',
  items:[['Year 1 depreciation ($)',dep[0],'$80,000 + $100,000 ÷ 5.'],['Year 2 depreciation ($)',dep[1],'$80,000 + $20,000 + $120,000 ÷ 5.'],['Year 3 depreciation ($)',dep[2],'$80,000 + $20,000 + $24,000 + $150,000 ÷ 5.'],['Net PP&E at the end of year 1 ($)',ppe[0],'$400,000 + $100,000 − $100,000.'],['Net PP&E at the end of year 2 ($)',ppe[1],'$400,000 + $120,000 − $124,000.'],['Net PP&E at the end of year 3 ($)',ppe[2],'$396,000 + $150,000 − $154,000.'],['Capex ÷ depreciation in year 3 (x)',R(150000/dep[2]),'$150,000 ÷ $154,000.'],['Depreciation on the year-1 vintage in each year (annual $)',capex[0]/life,'$100,000 ÷ 5.']],
  w:['In 100 words or fewer: the FP&A lead models depreciation as 5% of revenue. Explain why the waterfall is better and when the two would differ most.',[['reason',2,'Explains the waterfall ties depreciation to the actual asset base and timing.'],['difference',2,'Identifies lumpy capex or aging assets as when they differ.'],['numbers',2,'Uses correct figures from the schedule.']]]},
 x:{brief:'Build a depreciation waterfall in Excel. Put opening net PP&E, the annual depreciation on existing assets, capex by year and the asset life in blue inputs. Build a triangle with one row per capex vintage and one column per year, using IF to start depreciation in the right year. Sum depreciation by year, then roll forward net PP&E and calculate capex divided by depreciation. Then change the asset life to 4 years and note the year-3 depreciation; restore 5.',
   acc:`Year 3 depreciation is ${$(dep[2])} and year 3 net PP&E is ${$(ppe[2])}.`,key:{sheet:'Model',cells:[{cell:'E12',label:'Year 3 depreciation',expected:dep[2]},{cell:'E16',label:'Year 3 net PP&E',expected:ppe[2]}]},scenario:{life:4,expectedYear3Depreciation:80000+(capex[0]+capex[1]+capex[2])/4}},
 exam:{title:'Waterfall arithmetic',items:[
  ['Existing assets depreciate $50,000 a year; year-1 capex $60,000 with a 6-year life, full-year convention. Year 1 depreciation ($)?',60000,'$50,000 + $60,000 ÷ 6.'],
  ['Year-2 capex $90,000 over 6 years. Year 2 depreciation ($)?',75000,'$50,000 + $10,000 + $15,000.'],
  ['Opening net PP&E $300,000. Net PP&E after year 1 ($)?',300000,'$300,000 + $60,000 − $60,000.'],
  ['Capex ÷ depreciation in year 2 (x)?',R(90000/75000),'$90,000 ÷ $75,000.']],
  w:['In 75 words or fewer: what does capex above depreciation tell you about a business?',[['growth',2,'Says the asset base is growing.'],['context',2,'Notes it may signal expansion or catch-up investment.']]]}});
}

// ---------- Day 67 ----------
{ const rev=[1000,1100,1210], cp=.60, dso=45,dio=60,dpo=40; const ar=rev.map(r=>f.round(r*dso/365,3)), inv=rev.map(r=>f.round(r*cp*dio/365,3)), ap=rev.map(r=>f.round(r*cp*dpo/365,3)); const nwc=rev.map((r,i)=>ar[i]+inv[i]-ap[i]); const nwc0=900*0+ (1000/1.1)*(dso/365)+((1000/1.1)*cp*dio/365)-((1000/1.1)*cp*dpo/365); const d1=nwc[0]-nwc0, d2=nwc[1]-nwc[0];
add(67,'Working capital schedules from day counts',{kind:'F',skills:['mod.wc_schedule'],
 obj:['Forecast receivables, inventory and payables from DSO, DIO and DPO.','Calculate the change in working capital for the cash flow.','Test how a change in a day count releases cash.'],
 teach:[
  'In a forecast, working capital balances should be driven by revenue and cost, not typed. The standard method uses day counts: receivables = revenue × DSO ÷ 365; inventory = COGS × DIO ÷ 365; payables = COGS × DPO ÷ 365.',
  'Each balance rises with its driver. When revenue grows 10% and the day counts stay constant, receivables, inventory and payables all grow 10%. Net working capital grows with them, and the increase is a use of cash in operating cash flow.',
  'The cash flow effect each year = net working capital this year − net working capital last year. A positive change is cash out. This is why fast-growing, profitable businesses can run short of cash, and why the working capital schedule must feed the cash flow statement directly.',
  'Day counts are also the levers. Cutting DSO by 5 days releases 5 days of revenue; cutting DIO releases days of COGS; raising DPO delays cash out. Model them as inputs and test the sensitivity of cash to each.',
  'Anchor day counts to history and seasonality. If year-end balances are unusually low or high, an average over the year gives a fairer base. State your assumption about whether the forecast uses year-end or average balances.',
  `Worked example: revenue $730, COGS 60%, DSO 45, DIO 60, DPO 40. Receivables $90, inventory $72, payables $48, net working capital $114. If revenue grows 10% with constant day counts, net working capital rises to $125.40, a $11.40 use of cash.`],
 kc:[
  ['Receivables in a forecast equal:','Revenue × DSO ÷ 365',['COGS × DSO ÷ 365','Revenue × 365','DSO ÷ revenue'],'DSO is measured on revenue.'],
  ['Inventory is forecast from:','COGS × DIO ÷ 365',['Revenue × DIO ÷ 365','Net income × DIO','DIO ÷ 365'],'Inventory is at cost.'],
  ['An increase in net working capital is:','A use of cash',['A source of cash','Revenue','Depreciation'],'More cash is tied up.'],
  ['Cutting DSO by 5 days releases:','Five days of revenue in cash',['Five days of COGS','Nothing','Five days of profit'],'Customers pay sooner.'],
  ['Constant day counts and 10% growth mean working capital grows:','About 10%',['0%','50%','−10%'],'Balances scale with drivers.'],
  ['Day counts should be anchored to:','History and seasonality',['Hope','A peer\'s guess','Zero'],'Evidence-based assumptions.']],
 case:{title:'Ashford Distribution (fictional)',scenario:'Ashford forecasts revenue of $1,000, $1,100 and $1,210 ($000) in years 1 to 3, with COGS at 60% of revenue. DSO 45 days, DIO 60 days, DPO 40 days. Year 0 revenue was $909.09 ($000) with the same day counts. Use 365 days. Round to 2 decimals.',
  items:[['Year 1 receivables ($000)',R(ar[0]),'$1,000 × 45 ÷ 365.'],['Year 1 inventory ($000)',R(inv[0]),'$600 × 60 ÷ 365.'],['Year 1 payables ($000)',R(ap[0]),'$600 × 40 ÷ 365.'],['Year 1 net working capital ($000)',R(nwc[0]),'Receivables + inventory − payables.'],['Increase in net working capital in year 1 ($000)',R(d1),'Year 1 minus year 0 net working capital.'],['Increase in net working capital in year 2 ($000)',R(d2),'Year 2 minus year 1 net working capital.'],['Year 3 net working capital ($000)',R(nwc[2]),'Year 3 receivables + inventory − payables.'],['Cash released in year 1 if DSO were 40 days instead of 45 ($000)',R(1000*5/365),'5 × $1,000 ÷ 365.']],
  w:['In 100 words or fewer: explain to the CFO why Ashford\'s cash flow lags profit and which lever you would test first.',[['mechanism',2,'Explains growth in revenue increases working capital.'],['lever',2,'Chooses a lever such as DSO or DPO and quantifies it.'],['risk',2,'Notes a trade-off such as customer or supplier relations.']]]},
 x:{brief:'Build a working capital schedule in Excel for three years. Put revenue, COGS percentage, DSO, DIO, DPO and days in year in blue inputs. Calculate receivables, inventory, payables and net working capital by year from the day counts, then the change in net working capital (with year 0 included). Add a sensitivity row for DSO of 40, 45 and 50 days. Then change DSO to 40 days and note year 1 cash released; restore 45.',
   acc:`Year 1 net working capital is ${R(nwc[0])} ($000) and the year 1 increase is ${R(d1)}.`,key:{sheet:'Model',cells:[{cell:'C12',label:'Year 1 net working capital',expected:nwc[0],tolerance:{abs:0.05}},{cell:'C14',label:'Year 1 increase in NWC',expected:d1,tolerance:{abs:0.05}}]},scenario:{dso:40,expectedYear1Nwc:nwc[0]-1000*5/365}},
 exam:{title:'Day-count balances',items:[
  ['Revenue $3,650, DSO 36. Receivables?',360,'$3,650 × 36 ÷ 365.'],
  ['COGS $2,190, DIO 50. Inventory?',R(2190*50/365),'$2,190 × 50 ÷ 365.'],
  ['COGS $2,190, DPO 30. Payables?',180,'$2,190 × 30 ÷ 365.'],
  ['Net working capital?',R(360+R(2190*50/365)-180),'$360 + $300 − $180.']],
  w:['In 75 words or fewer: why does working capital absorb cash when revenue grows?',[['balances',2,'Explains receivables and inventory grow with sales.'],['payables',2,'Notes payables offset only part of the increase.']]]}});
}

// ---------- Day 68 ----------
{ const rate=.08, mand=100, minC=50, sweepPct=.5; let open=1000, cash=100; const cfPre=[380,400,420]; const y=[]; for(const cf of cfPre){ const interest=open*rate; const after=cf-interest; const avail=cash+after; const t=f.termLoanSweep({opening:open,rate,mandatory:mand,cashAvailable:avail,minCash:minC,sweepPct}); const cashEnd=avail-t.mandatory-t.sweep; y.push({...t,cashEnd,avail}); open=t.closing; cash=cashEnd; }
  const noSweepInt2=(1000-mand)*rate; const saved=noSweepInt2-y[1].interest;
add(68,'Debt schedules: amortization and cash sweeps',{kind:'F',skills:['mod.debt_schedule'],
 obj:['Build a term loan schedule with mandatory repayment.','Add a cash sweep of surplus cash above a minimum balance.','Measure the interest saved by sweeping.'],
 teach:[
  'A debt schedule tracks each loan: opening balance, repayments, closing balance and interest. It links three statements: interest goes to the income statement, repayments go to financing cash flow, and the closing balance goes to the balance sheet.',
  'Mandatory repayment (scheduled amortization) is fixed by the loan agreement. Beyond that, many loans include a cash sweep: a percentage of surplus cash, after the minimum cash balance and scheduled repayments, must be used to prepay debt. Surplus cash = cash available − mandatory repayment − minimum cash.',
  'Sweep = sweep percentage × surplus cash, limited to the balance left after mandatory repayment. Closing balance = opening − mandatory − sweep. Cash at year end = cash available − mandatory − sweep. A model must never let cash fall below the minimum or debt below zero.',
  'Interest on the opening balance is the simplest convention and avoids circularity. It slightly overstates interest when repayments happen during the year, but it makes the model stable and auditable. Average-balance interest is more accurate but circular, as the next lessons show.',
  'Sweeps reduce interest in later years. Compare the interest with and without the sweep to quantify the benefit, and remember a sweep reduces cash available for dividends or investment. Lenders like sweeps because they pull debt down faster.',
  `Worked example: loan $100 at 10%, mandatory $10, opening cash $20, cash flow after interest $50, minimum cash $15, 50% sweep. Cash available $70; surplus 70 − 10 − 15 = $45; sweep $22.50. Closing debt $67.50; ending cash $37.50.`],
 kc:[
  ['Surplus cash for a sweep equals:','Cash available − mandatory repayment − minimum cash',['Cash available + minimum cash','Net income','Revenue − cost'],'What is left after obligations and the buffer.'],
  ['Closing debt equals:','Opening − mandatory − sweep',['Opening + interest','Opening × rate','Sweep only'],'Repayments reduce the balance.'],
  ['Interest on the opening balance:','Avoids circularity',['Is always exact','Ignores debt','Is illegal'],'It is a standard simplification.'],
  ['A cash sweep helps lenders by:','Reducing debt faster',['Raising interest','Reducing equity','Deferring repayments'],'More surplus cash goes to repayment.'],
  ['A model should never allow:','Cash below the minimum or negative debt',['Interest expense','Repayments','Positive cash'],'Floors and caps protect integrity.'],
  ['Debt repayments appear in:','Financing cash flow',['Operating cash flow','Revenue','Investing cash flow'],'They are returns to lenders.']],
 case:{title:'Stonebridge Holdings loan (fictional)',scenario:'Stonebridge has a $1,000 term loan at 8% interest on the opening balance; mandatory repayment $100 a year; opening cash $100; minimum cash $50; a 50% cash sweep of surplus cash. Cash flow before interest is $380, $400 and $420 in years 1 to 3. All figures in $000. Round to 2 decimals.',
  items:[['Year 1 interest ($000)',R(y[0].interest),'$1,000 × 8%.'],['Year 1 cash available before repayments ($000)',R(y[0].avail),'$100 + $380 − $80.'],['Year 1 sweep ($000)',R(y[0].sweep),'50% × ($400 − $100 − $50).'],['Year 1 closing debt ($000)',R(y[0].closing),'$1,000 − $100 − $125.'],['Year 1 ending cash ($000)',R(y[0].cashEnd),'$400 − $100 − $125.'],['Year 2 interest ($000)',R(y[1].interest),'$775 × 8%.'],['Interest saved in year 2 versus no sweep ($000)',R(saved),'($900 − $775) × 8%.'],['Year 3 closing debt ($000)',R(y[2].closing),'Opening − mandatory − sweep in year 3.']],
  w:['In 100 words or fewer: the owner wants a dividend of $100 in year 2. Use the schedule to explain the trade-off with the sweep.',[['trade-off',2,'Explains dividends compete with the sweep for surplus cash.'],['numbers',2,'Uses correct cash and sweep figures.'],['decision',2,'Recommends an approach respecting the minimum cash and lender terms.']]]},
 x:{brief:'Build a three-year term loan schedule with a cash sweep in Excel. Put the opening loan, rate, mandatory repayment, opening cash, minimum cash, sweep percentage and pre-interest cash flows in blue inputs. For each year calculate interest, cash available, mandatory repayment, surplus, sweep (with MIN and MAX so cash never falls below minimum and debt never below zero), closing debt and ending cash. Then change the sweep to 100% and note year 3 closing debt; restore 50%.',
   acc:`Year 1 closing debt is ${R(y[0].closing)} and year 3 closing debt is ${R(y[2].closing)} ($000).`,key:{sheet:'Model',cells:[{cell:'C14',label:'Year 1 closing debt',expected:y[0].closing,tolerance:{abs:0.05}},{cell:'E14',label:'Year 3 closing debt',expected:y[2].closing,tolerance:{abs:0.05}}]},scenario:{sweepPct:1,expectedYear3Debt:(()=>{ let o=1000,c=100; for(const cf of cfPre){ const i=o*rate; const av=c+cf-i; const t=f.termLoanSweep({opening:o,rate,mandatory:mand,cashAvailable:av,minCash:minC,sweepPct:1}); c=av-t.mandatory-t.sweep; o=t.closing; } return o; })()}},
 exam:{title:'Sweep arithmetic',items:[
  ['Loan $500 at 10%; interest on opening balance ($)?',50,'$500 × 10%.'],
  ['Cash available $300; mandatory $50; minimum cash $40. Surplus ($)?',210,'$300 − $50 − $40.'],
  ['50% sweep. Sweep amount ($)?',105,'50% × $210.'],
  ['Closing debt ($)?',345,'$500 − $50 − $105.']],
  w:['In 75 words or fewer: why does a sweep reduce interest in later years?',[['balance',2,'Explains a lower balance carries less interest.'],['compounding',2,'Notes the effect builds over several years.']]]}});
}

// ---------- Day 69 ----------
{ const rate=.09, minC=25; let cash=40, rev=0; const opcf=[-60,40,90]; const y=[]; for(const o of opcf){ const interest=rev*rate; const cf=o-interest; const r=f.revolver({openCash:cash,openRevolver:rev,cfBefore:cf,minCash:minC}); y.push({interest,...r}); cash=r.cashEnd; rev=r.closing; } const totalInt=y.reduce((a,b)=>a+b.interest,0);
add(69,'The revolver and minimum cash',{kind:'F',skills:['mod.revolver'],
 obj:['Model a revolver that draws when cash is short and repays when there is surplus.','Keep a minimum cash balance.','Calculate revolver interest and peak borrowing.'],
 teach:[
  'A revolving credit facility (revolver) is the plug that keeps a model from showing negative cash. When cash flow would take cash below the minimum balance, the company draws on the revolver; when there is surplus cash, it repays the revolver first.',
  'The logic runs in four steps. Cash before revolver = opening cash + cash flow (after interest). Draw = MAX(0, minimum cash − cash before revolver). Repay = MIN(opening revolver, MAX(0, cash before revolver − minimum cash)). Closing revolver = opening + draw − repay, and ending cash = cash before revolver + draw − repay.',
  'Interest on the revolver is usually charged on the opening balance in a simple model, which avoids circularity. Interest is part of cash flow, so it affects the next period\'s draw or repayment. Remember a commitment fee on the unused portion is often charged too.',
  'Peak revolver balance matters: it must not exceed the facility size (the commitment). If the model shows a draw above the commitment, the company has a funding gap and needs more capital or a smaller plan.',
  'A revolver sits above term debt in the cash flow waterfall and usually below mandatory repayments. Order matters: mandatory repayments first, then revolver repayment, then sweeps and dividends from what is left.',
  `Worked example: opening cash $10, minimum cash $5, cash flow −$20. Cash before revolver = −$10. Draw = 5 − (−10) = $15. Ending cash $5, revolver $15. Next year cash flow +$30 with 10% interest of $1.50: cash flow $28.50, cash before revolver = $33.50, repay $15, ending cash $18.50.`],
 kc:[
  ['A revolver is drawn when:','Cash would fall below the minimum',['Cash is high','Revenue rises','Taxes are paid'],'It plugs shortfalls.'],
  ['Revolver repayment equals:','The lesser of the revolver balance and surplus cash',['The whole facility','Always zero','Net income'],'Pay down what you can.'],
  ['If a draw exceeds the commitment:','The company has a funding gap',['The model is wrong only','Nothing happens','Cash is infinite'],'More capital is needed.'],
  ['Revolver interest is usually based on:','The opening balance in a simple model',['Revenue','Next year\'s balance','Equity'],'It avoids circularity.'],
  ['In the cash waterfall, mandatory repayments come:','Before revolver repayment',['After dividends','After sweeps','Never'],'Contractual obligations first.'],
  ['Ending cash with a revolver should:','Not fall below the minimum cash',['Be negative','Equal zero','Equal debt'],'The revolver ensures it.']],
 case:{title:'Brookside Contracting working capital line (fictional)',scenario:'Brookside starts with $40 of cash and no revolver. Minimum cash is $25 and the revolver costs 9% on the opening balance. Cash flow before interest is −$60 in year 1, +$40 in year 2 and +$90 in year 3 ($000). Round to 2 decimals.',
  items:[['Year 1 draw ($000)',R(y[0].draw),'$25 − ($40 − $60).'],['Year 1 closing revolver ($000)',R(y[0].closing),'0 + $45 − 0.'],['Year 2 interest ($000)',R(y[1].interest),'$45 × 9%.'],['Year 2 repayment ($000)',R(y[1].repay),'Surplus cash above $25 after interest.'],['Year 2 closing revolver ($000)',R(y[1].closing),'$45 − repayment.'],['Year 3 interest ($000)',R(y[2].interest),'Year 2 closing revolver × 9%.'],['Year 3 ending cash ($000)',R(y[2].cashEnd),'Cash before revolver less the repayment.'],['Total interest over three years ($000)',R(totalInt),'0 + year 2 + year 3 interest.']],
  w:['In 100 words or fewer: the bank has offered a $40 revolver. Is that enough for Brookside\'s plan? Use the schedule.',[['test',2,'Compares the $45 peak draw with the $40 commitment.'],['conclusion',2,'Concludes the facility is $5 short.'],['options',2,'Suggests a larger facility, lower minimum cash or smaller plan.']]]},
 x:{brief:'Build a revolver schedule in Excel for three years. Put opening cash, minimum cash, the revolver rate and the pre-interest cash flows in blue inputs. For each year calculate interest on the opening revolver, cash flow after interest, cash before revolver, draw with MAX, repayment with MIN and MAX, closing revolver and ending cash. Add the peak balance and a flag when it exceeds a commitment input. Then change the minimum cash to $15 and note the year 1 draw; restore $25.',
   acc:`Year 1 draw is ${R(y[0].draw)} and year 3 ending cash is ${R(y[2].cashEnd)} ($000).`,key:{sheet:'Model',cells:[{cell:'C12',label:'Year 1 draw',expected:y[0].draw,tolerance:{abs:0.05}},{cell:'E16',label:'Year 3 ending cash',expected:y[2].cashEnd,tolerance:{abs:0.05}}]},scenario:{minCash:15,expectedYear1Draw:35}},
 exam:{title:'Revolver arithmetic',items:[
  ['Opening cash $30, minimum cash $20, cash flow −$50. Cash before revolver?',-20,'$30 − $50.'],
  ['Draw needed?',40,'$20 − (−$20).'],
  ['Next year, cash flow after interest +$70; opening revolver $40; opening cash $20. Cash before revolver?',90,'$20 + $70.'],
  ['Repayment?',40,'Lesser of $40 and ($90 − $20).']],
  w:['In 75 words or fewer: why do models use a revolver instead of letting cash go negative?',[['realism',2,'Explains negative cash is not possible in practice.'],['funding',2,'Notes the revolver shows funding needs and interest cost.']]]}});
}

// ---------- Day 70 ----------
{ const open=1000, r=.10, cf=300; const i0=open*r; const rep0=cf-i0; const close0=open-rep0; const i1=r*(open+close0)/2; const rep1=cf-i1; const close1=open-rep1; const i2=r*(open+close1)/2; const Iexact=(r*open-r/2*cf)/(1-r/2); const repExact=cf-Iexact; const closeExact=open-repExact;
add(70,'Interest, averages and circular references',{kind:'F',skills:['mod.circularity'],
 obj:['Calculate interest on the average balance and see why it is circular.','Solve the circularity by iteration and algebraically.','Choose between opening-balance and average-balance conventions.'],
 teach:[
  'Interest on the average of opening and closing debt is more accurate than interest on the opening balance when repayments happen through the year. But it creates a loop: interest reduces cash flow, cash flow determines repayment, repayment sets the closing balance, and closing balance determines the average and hence interest.',
  'Excel flags this as a circular reference. It can be handled by turning on iterative calculation, which repeats the loop until the numbers stop changing, or by solving the circularity algebraically. Either way, the model needs a circuit-breaker switch that can reset the loop if an error gets trapped.',
  'The loop converges quickly because each pass changes interest by only a fraction (rate ÷ 2) of the previous change. With a 10% rate the correction factor is 5% per pass, so a few iterations are enough for cents-level accuracy. A bigger rate or a bigger share of cash going to repayment slows convergence.',
  'For a full-sweep loan the closed form is: interest = (rate × opening − rate ÷ 2 × cash flow before interest and repayment) ÷ (1 − rate ÷ 2). Many analysts use the opening-balance convention precisely because it needs no loop and is easy to audit; the difference is usually small.',
  'The practical rule: use opening-balance interest unless the accuracy gain is material to the decision. If you use averages, add a circuit-breaker, check convergence, and document it. A circular model that is trusted by nobody is worse than a simple one that everyone understands.',
  `Worked example: loan $100 at 10%, cash flow before interest $30, all used to repay. Opening-balance interest $10; repay $20; closing $80. Average-balance interest = 10% × (100 + 80) ÷ 2 = $9; repay $21; closing $79; interest then $8.95. It converges near $8.95.`],
 kc:[
  ['Average-balance interest creates a circular reference because:','Interest affects repayment, which affects the closing balance used for interest',['Excel dislikes averages','Interest is tax deductible','Rates change daily'],'The loop feeds itself.'],
  ['Iterative calculation:','Repeats the loop until values stop changing',['Deletes the loop','Stops Excel','Doubles the debt'],'It solves circular models.'],
  ['A circuit-breaker switch is used to:','Reset the loop if an error gets trapped',['Increase interest','Hide errors','Print the model'],'Errors can persist in circular models.'],
  ['The opening-balance convention is popular because it:','Avoids circularity and is easy to audit',['Is always more accurate','Raises profit','Reduces debt'],'Simplicity has value.'],
  ['The loop converges faster when:','Interest rates are lower',['Rates are higher','Debt is larger','Cash flow is negative'],'The correction factor is rate ÷ 2.'],
  ['If accuracy gain from averages is immaterial, you should:','Use the opening-balance convention',['Always use circularity','Remove interest','Ignore debt'],'Prefer the simpler model.']],
 case:{title:'Fairmont Logistics loan (fictional)',scenario:'Fairmont has a $1,000 loan at 10%. All $300 of cash flow before interest is used to repay the loan after paying interest. Compare opening-balance and average-balance interest. Round to 2 decimals.',
  items:[['Interest on the opening balance ($)',i0,'$1,000 × 10%.'],['Repayment under the opening-balance method ($)',rep0,'$300 − $100.'],['Closing balance under the opening-balance method ($)',close0,'$1,000 − $200.'],['Interest on the average of opening and that closing balance (iteration 1) ($)',R(i1),'10% × ($1,000 + $800) ÷ 2.'],['Closing balance after iteration 1 ($)',R(close1),'$1,000 − ($300 − $90).'],['Interest in iteration 2 ($)',R(i2),'10% × ($1,000 + $790) ÷ 2.'],['Converged interest from the algebraic solution ($)',R(Iexact),'($100 − $15) ÷ 0.95.'],['Converged closing balance ($)',R(closeExact),'$1,000 − ($300 − converged interest).']],
  w:['In 100 words or fewer: should Fairmont\'s model use average-balance interest? Weigh accuracy against the cost of circularity.',[['accuracy',2,'Quantifies the small difference between the methods.'],['risk',2,'Describes circularity risk and the need for a circuit-breaker.'],['recommendation',2,'Makes a clear recommendation with a reason.']]]},
 x:{brief:'Build both interest conventions in Excel. Put the opening loan, rate and cash flow before interest in blue inputs. Calculate the opening-balance version, then an average-balance version using the algebraic closed form (no circular reference). Also build an iteration table showing five passes converging to the closed form. Add a difference row. Then change the rate to 12% and note the difference between methods; restore 10%.',
   acc:`Converged interest is ${R(Iexact)} and the converged closing balance is ${R(closeExact)}.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Converged interest',expected:Iexact,tolerance:{abs:0.01}},{cell:'B13',label:'Converged closing balance',expected:closeExact,tolerance:{abs:0.01}}]},scenario:{rate:.12,expectedInterest:(.12*open-.06*cf)/(1-.06)}},
 exam:{title:'Average-balance interest',items:[
  ['Loan $500 at 8%. Opening-balance interest ($)?',40,'$500 × 8%.'],
  ['Closing balance after repaying $100. Average balance ($)?',450,'($500 + $400) ÷ 2.'],
  ['Interest on the average balance ($)?',36,'$450 × 8%.'],
  ['Difference between the two interest figures ($)?',4,'$40 − $36.']],
  w:['In 75 words or fewer: why add a circuit-breaker to a circular model?',[['trapped errors',2,'Explains errors can become locked in the loop.'],['reset',2,'Notes the switch lets you clear and restart.']]]}});
}

// ---------- Day 71 ----------
{ const pre=[-200000,80000,150000,220000]; const t=.25; const full=f.nolSchedule(pre,t,0,1); const lim=f.nolSchedule(pre,t,0,.8); const totFull=full.reduce((a,b)=>a+b.tax,0); const noNol=pre.filter(x=>x>0).reduce((a,b)=>a+b,0)*t;
add(71,'Tax schedules and net operating losses',{kind:'F',skills:['mod.nol'],
 obj:['Carry forward net operating losses (NOLs) to reduce later tax.','Apply a percentage limit on how much income a NOL can offset.','Calculate the cash tax saved by a NOL.'],
 teach:[
  'When a company makes a taxable loss, tax law usually lets it carry that loss forward and deduct it from future profits. The accumulated unused losses are the NOL balance, an asset in practice because it reduces future cash tax.',
  'In a forecast the schedule has four lines: opening NOL, additions (a loss adds to the balance), usage (offset against taxable profit) and closing NOL. In a loss year there is no tax and the NOL grows. In a profit year, taxable income = pre-tax income − NOL used, and tax = taxable income × rate.',
  'Many jurisdictions limit how much of each year\'s profit a NOL can offset, for example 80% in the US for post-2017 losses. With a limit, NOL used = MIN(opening NOL, limit × pre-tax income). The total tax over the life is the same if the NOL is eventually used, but payment is pushed later.',
  'NOLs have value only if the company earns profits to absorb them, and they can be restricted after a change of ownership. In acquisitions, the limitation rules matter greatly for valuing a loss-making target.',
  'In a three-statement model the book tax expense may include deferred tax effects, while the cash tax follows this schedule. Keep the cash tax schedule separate and clearly labeled so the cash flow statement picks up the right amount.',
  `Worked example: pre-tax income −$100, then $60, then $80; tax 25%. Year 1: tax 0, NOL $100. Year 2: use $60, tax 0, NOL $40. Year 3: use $40, taxable $40, tax $10, NOL 0. Total tax $10 versus $35 without the NOL, a saving of $25 = 25% × $100.`],
 kc:[
  ['A NOL carryforward:','Reduces taxable income in future profitable years',['Increases tax','Is paid in cash','Has no value'],'It shelters later profit.'],
  ['In a loss year, tax payable is:','Zero and the NOL balance rises',['Positive','Refunded always','Doubled'],'The loss is carried forward.'],
  ['With an 80% limit, NOL used equals:','MIN(opening NOL, 80% × pre-tax income)',['100% of income always','Zero','Opening NOL × 80%'],'The cap applies to each year\'s income.'],
  ['The tax saved by a fully used NOL equals:','NOL × tax rate',['NOL ÷ tax rate','NOL + tax rate','Revenue × rate'],'Each dollar of loss saves tax at the rate.'],
  ['A limit on NOL use mainly changes:','The timing of cash tax',['The total loss','The revenue','The interest rate'],'Payment is deferred, not lost.'],
  ['Ownership changes can:','Restrict use of NOLs',['Create more NOLs','Eliminate tax','Cancel debt'],'Anti-abuse rules apply.']],
 case:{title:'Harlow Biotech tax schedule (fictional)',scenario:'Harlow\'s pre-tax income over four years is −$200,000, $80,000, $150,000 and $220,000. The tax rate is 25% and the opening NOL is zero. First assume NOLs can offset 100% of taxable income, then an 80% limit. Round to whole dollars.',
  items:[['NOL balance at the end of year 1 ($)',full[0].nolEnd,'The year-1 loss.'],['Year 2 tax with a 100% offset ($)',full[1].tax,'$80,000 income is fully sheltered.'],['Year 3 tax with a 100% offset ($)',full[2].tax,'($150,000 − $120,000) × 25%.'],['Year 4 tax with a 100% offset ($)',full[3].tax,'$220,000 × 25%.'],['Total tax over the four years with the NOL ($)',totFull,'$0 + $0 + $7,500 + $55,000.'],['Total tax without any NOL benefit ($)',noNol,'($80,000 + $150,000 + $220,000) × 25%.'],['Tax saved by the NOL ($)',noNol-totFull,'$200,000 × 25%.'],['Year 2 tax with an 80% limit ($)',lim[1].tax,'(80,000 − 64,000) × 25%.']],
  w:['In 100 words or fewer: an acquirer is valuing Harlow\'s NOL. What is it worth, what limits that value, and what would you ask?',[['value',2,'States the nominal value as NOL times the tax rate and notes it is received over time.'],['limits',2,'Mentions profit availability, annual limits and ownership-change rules.'],['question',2,'Asks about forecast profits or restrictions.']]]},
 x:{brief:'Build an NOL schedule in Excel. Put the pre-tax income for four years, the tax rate, opening NOL and the offset limit in blue inputs. For each year calculate NOL added, NOL used (with MIN and MAX), closing NOL, taxable income and cash tax. Add total tax with and without NOL and the tax saved. Then change the limit to 80% and note the year 2 tax; restore 100%.',
   acc:`Total tax with the NOL is ${$(totFull)} and tax saved is ${$(noNol-totFull)}.`,key:{sheet:'Model',cells:[{cell:'B18',label:'Total tax with NOL',expected:totFull},{cell:'B20',label:'Tax saved',expected:noNol-totFull}]},scenario:{limit:.8,expectedYear2Tax:lim[1].tax}},
 exam:{title:'NOL arithmetic',items:[
  ['Pre-tax income: −$80,000, then $50,000, then $60,000; rate 30%. NOL after year 1 ($)?',80000,'The year-1 loss.'],
  ['Year 2 tax with full offset ($)?',0,'$50,000 is sheltered.'],
  ['Year 3 tax ($)?',R(30000*.30,0),'($60,000 − $30,000) × 30%.'],
  ['Tax saved by the NOL ($)?',24000,'$80,000 × 30%.']],
  w:['In 75 words or fewer: why is a NOL worth less than its face value?',[['time value',2,'Explains it is used over several years so is discounted.'],['risk',2,'Notes profits may not arrive or limits may apply.']]]}});
}

// ---------- Day 72 ----------
{ const cases={Base:{g:.08,m:.15,p:.5},Up:{g:.12,m:.17,p:.25},Down:{g:.03,m:.12,p:.25}}; const out={}; for(const [k,v] of Object.entries(cases)){ const rev=1000*Math.pow(1+v.g,3); out[k]={rev,ebit:rev*v.m}; } const ev=f.expectedValue(Object.entries(cases).map(([k,v])=>[v.p,out[k].ebit]));
add(72,'Scenario switches and cases',{kind:'F',skills:['mod.scenarios'],
 obj:['Build base, upside and downside cases controlled by one switch.','Calculate outputs under each case.','Compute a probability-weighted result.'],
 teach:[
  'Decisions rarely depend on one forecast. A scenario switch lets a model run several coherent sets of assumptions, typically base, upside and downside, by changing a single cell. Everything else in the model updates.',
  'The method is a small table of assumptions with one column per case and a selector cell that picks the live column, using CHOOSE or INDEX. The live case feeds the model; the table stays untouched. This keeps all assumptions in one place and avoids copying the model three times.',
  'A scenario should change the few drivers that really differ (growth, margin, capex), and they should move together in a way that tells a story: a recession case has slower growth and lower margins. Avoid scenarios made by changing every input a little.',
  'Because only the live case is calculated, summarizing all cases at once needs a data table or a pasted-values output table. A common alternative is to calculate each case in parallel in simple models, as we do here, so the comparison is visible.',
  'If probabilities can be justified, the probability-weighted result gives an expected value. Be explicit that probabilities are judgments and show the range as well as the average; a decision-maker needs to see the downside, not only the mean.',
  `Worked example: base case EBIT $100 (50%), upside $140 (25%), downside $60 (25%). Expected EBIT = 0.5 × 100 + 0.25 × 140 + 0.25 × 60 = $100. The downside is 40% below base and the upside 40% above.`],
 kc:[
  ['A scenario switch is:','A single cell that selects which set of assumptions is live',['A macro','A printed report','A password'],'It drives CHOOSE or INDEX.'],
  ['Scenarios should change:','The few drivers that really differ, together',['Every input a little','Nothing','Only formatting'],'A coherent story.'],
  ['The probability-weighted result is:','The sum of probability × outcome',['The highest outcome','The lowest outcome','The median'],'An expected value.'],
  ['Probabilities in scenarios are:','Judgments that should be disclosed',['Facts','Hidden','Always equal'],'Be transparent.'],
  ['A decision-maker should see:','The range as well as the average',['Only the average','Only the best case','No numbers'],'Downside matters.'],
  ['Keeping all assumptions in one table helps:','Audit and avoid copying the model',['Hide inputs','Add errors','Slow Excel'],'One place to review.']],
 case:{title:'Cedar Ridge Foods scenarios (fictional)',scenario:'Cedar Ridge has revenue of $1,000 ($000). Base: growth 8%, EBIT margin 15%, probability 50%. Upside: 12%, 17%, 25%. Downside: 3%, 12%, 25%. Year 3 revenue = $1,000 × (1 + growth)³. Round to 2 decimals.',
  items:[['Base year 3 revenue ($000)',R(out.Base.rev),'$1,000 × 1.08³.'],['Upside year 3 revenue ($000)',R(out.Up.rev),'$1,000 × 1.12³.'],['Downside year 3 revenue ($000)',R(out.Down.rev),'$1,000 × 1.03³.'],['Base year 3 EBIT ($000)',R(out.Base.ebit),'Base revenue × 15%.'],['Upside year 3 EBIT ($000)',R(out.Up.ebit),'Upside revenue × 17%.'],['Downside year 3 EBIT ($000)',R(out.Down.ebit),'Downside revenue × 12%.'],['Probability-weighted year 3 EBIT ($000)',R(ev),'0.5 × base + 0.25 × upside + 0.25 × downside.'],['Downside EBIT versus base (%)',P(out.Down.ebit/out.Base.ebit-1),'Downside EBIT ÷ base EBIT − 1.']],
  w:['In 100 words or fewer: the board asks for one number. What do you give them and why would you also show the range?',[['number',2,'Gives a number such as the probability-weighted EBIT with its basis.'],['range',2,'Explains the range shows downside risk.'],['caveat',2,'Notes probabilities are judgments.']]]},
 x:{brief:'Build a scenario switch in Excel. Put the three cases (growth, margin, probability) in a blue assumptions table with a selector cell (1 = Base, 2 = Up, 3 = Down). Use CHOOSE to pull the live assumptions into a three-year revenue and EBIT calculation. Also calculate all three cases side by side and the probability-weighted EBIT. Then switch to the downside case and note year 3 EBIT; restore the base case.',
   acc:`Base year 3 EBIT is ${R(out.Base.ebit)} and probability-weighted EBIT is ${R(ev)} ($000).`,key:{sheet:'Model',cells:[{cell:'B14',label:'Base year 3 EBIT',expected:out.Base.ebit,tolerance:{abs:0.05}},{cell:'B20',label:'Probability-weighted EBIT',expected:ev,tolerance:{abs:0.05}}]},scenario:{selector:3,expectedYear3Ebit:out.Down.ebit}},
 exam:{title:'Scenario arithmetic',items:[
  ['Base EBIT $200 (60%), upside $260 (20%), downside $100 (20%). Probability-weighted EBIT?',192,'0.6 × 200 + 0.2 × 260 + 0.2 × 100.'],
  ['Downside versus base (%)?',-50,'$100 ÷ $200 − 1.'],
  ['Upside versus base (%)?',30,'$260 ÷ $200 − 1.'],
  ['Probabilities sum to (%)?',100,'60 + 20 + 20.']],
  w:['In 75 words or fewer: why should scenarios tell a coherent story?',[['coherence',2,'Explains drivers move together in a realistic way.'],['credibility',2,'Notes it makes the cases easier to defend.']]]}});
}

// ---------- Day 73 (consulting) ----------
{ const parts=[['Inputs and structure',6],['Revenue build',12],['Cost build',10],['Three statements',14],['Debt schedule',10],['Scenarios',8],['Review and testing',10],['Documentation',6]]; const hrs=parts.reduce((a,b)=>a+b[1],0); const rate=150; const fee=hrs*rate; const fee2=fee*1.2; const cut=10+8; const hrs2=hrs-cut; const fee3=hrs2*rate*1.2; const wk=hrs/38; const benefit=2400000*.01; const bcr=benefit/fee2;
add(73,'Scoping a client model',{kind:'C',skills:['con.model_scoping'],
 obj:['Turn a client request into a scoped model with hours and fees.','Choose what to include and exclude and say so.','Compare the cost of the model with the value of the decision it supports.'],
 teach:[
  'A client who asks for "a financial model" has not yet asked for anything specific. The first piece of consulting work is scoping: what decision will the model support, who will use it, and what does it have to do for that decision? A model without a decision is a hobby.',
  'List the components needed: structure and inputs, revenue build, cost build, statements, debt, scenarios, testing and documentation. Estimate hours for each from experience, add a review and testing allowance of about 10 to 15% of build, and a contingency for client changes (often 20%).',
  'State what is out of scope. If the model will not include tax detail, monthly granularity or integration with the ERP, say so in writing. Scope creep is the main cause of fixed-fee models running over budget.',
  'Offer options. A lean version with fewer components, a standard version, and a full version let the client choose based on value. Show what each excludes so that the choice is informed.',
  'Compare cost with value. If the model supports a $2.4 million decision and improves it by 1%, it is worth $24,000. A model costing $13,680 clears that bar; one costing $60,000 does not. Link the fee to the decision the model supports.',
  `Worked example: build estimate 80 hours at $100 an hour is $8,000; a 20% contingency makes it $9,600. If the decision is worth $500,000 and the model improves it by 3%, the benefit is $15,000, a benefit-cost ratio of 1.56.`],
 kc:[
  ['The first step in scoping a model is to ask:','What decision the model will support',['Which font to use','How many sheets','Who built the last one'],'Purpose drives scope.'],
  ['Scope creep is best controlled by:','Writing down what is out of scope',['Avoiding the client','Adding more work','Ignoring requests'],'Clear boundaries.'],
  ['Offering options (lean, standard, full) helps the client:','Choose based on value',['Pay more','Avoid decisions','Skip the model'],'They see what each includes.'],
  ['A contingency in estimates covers:','Client changes and unknowns',['Profit','Tax','Printing'],'Models change.'],
  ['The value of a model can be estimated from:','The decision it improves',['Its page count','The font','The sheet names'],'Link cost to benefit.'],
  ['A benefit-cost ratio above 1 means:','Benefits exceed the cost',['Costs exceed benefits','No benefit','A tie'],'It clears the bar.']],
 case:{title:'Scoping the Northgate Energy model (fictional)',scenario:'Northgate wants a financial model to support a $2,400,000 investment decision. Estimated hours: inputs and structure 6; revenue build 12; cost build 10; three statements 14; debt schedule 10; scenarios 8; review and testing 10; documentation 6. Fee rate $150 an hour; contingency 20%. A lean option drops the debt schedule and scenarios. Round to whole dollars; hours to 2 decimals.',
  items:[['Total hours for the full model',hrs,'6 + 12 + 10 + 14 + 10 + 8 + 10 + 6.'],['Base fee ($)',fee,'76 × $150.'],['Fee with 20% contingency ($)',fee2,'$11,400 × 1.2.'],['Weeks of work at 38 hours a week',R(wk),'76 ÷ 38.'],['Hours in the lean option',hrs2,'76 − 10 − 8.'],['Fee for the lean option with contingency ($)',fee3,'58 × $150 × 1.2.'],['Value of a 1% improvement to the $2,400,000 decision ($)',benefit,'1% × $2,400,000.'],['Benefit-cost ratio of the full model (x)',R(bcr),'$24,000 ÷ $13,680.']],
  w:['In 100 words or fewer: recommend which option to propose to Northgate and what you would write as out of scope.',[['recommendation',2,'Recommends an option with a reason tied to value or risk.'],['scope',2,'Lists specific exclusions.'],['numbers',2,'Uses correct hours, fees or ratio.']]]},
 x:{brief:'Build a model scoping calculator in Excel. List components with hours in blue inputs, an include flag (1 or 0) for each, the hourly rate, contingency percentage and working hours per week. Calculate total hours with SUMPRODUCT, fee, fee with contingency and weeks. Add a value block: decision size, improvement percentage, benefit and benefit-cost ratio. Then switch off the debt schedule and scenarios and note the fee; restore them.',
   acc:`Total hours are ${hrs} and the fee with contingency is ${$(fee2)}.`,key:{sheet:'Model',cells:[{cell:'B14',label:'Total hours',expected:hrs},{cell:'B17',label:'Fee with contingency',expected:fee2}]},scenario:{includeDebtAndScenarios:0,expectedFee:fee3}},
 exam:{title:'Scoping arithmetic',items:[
  ['A model needs 40 hours at $120 an hour. Base fee ($)?',4800,'40 × $120.'],
  ['With 20% contingency ($)?',5760,'$4,800 × 1.2.'],
  ['Decision worth $300,000 improved by 2%. Benefit ($)?',6000,'2% × $300,000.'],
  ['Benefit-cost ratio (x)?',R(6000/5760),'$6,000 ÷ $5,760.']],
  w:['In 75 words or fewer: why define what is out of scope?',[['scope creep',2,'Explains it prevents unpaid extra work.'],['expectations',2,'Notes it aligns the client\'s expectations.']]]}});
}

// ---------- Day 74 ----------
{ const inv=1000,cf1=250,yrs=5; const npvF=(r,g)=>{ let s=-inv; for(let t=1;t<=yrs;t++) s+=cf1*Math.pow(1+g,t-1)/Math.pow(1+r,t); return s; }; const rs=[.08,.10,.12], gs=[0,.05,.10]; const grid=f.sensitivityGrid(npvF,gs,rs); const flat=grid.flat(); const rng=Math.max(...flat)-Math.min(...flat); const be=f.goalSeek(g=>npvF(.10,g),-0.5,0.5,0);
add(74,'Sensitivity tables and break-even inputs',{kind:'F',skills:['mod.sensitivity'],
 obj:['Build a two-way sensitivity grid on NPV.','Read the range and see which variable matters more.','Find the break-even value of an input.'],
 teach:[
  'A sensitivity table shows how an output changes when one or two inputs change over a range. It answers the question every decision-maker asks: "what if we are wrong about this?" The usual layout is a grid with one input down the side, one across the top, and the output in every cell.',
  'In Excel this is a data table, which recalculates the model for each pair of inputs. The grid can also be built by writing the output formula directly in each cell when the model is simple enough. Either way, the center cell must equal the base case, which is a built-in check.',
  'Read the grid for shape. If the output swings widely across one axis and barely across the other, the first variable is the one to research and monitor. Color cells that give a loss (NPV below zero) so the boundary is visible.',
  'Break-even analysis asks the reverse: what value of an input makes the output exactly zero? Find it by goal seek, or by solving the formula. For an NPV, the break-even growth rate or break-even cost tells the decision-maker how much room for error there is.',
  'Do not overload the table. Two variables chosen for their uncertainty and importance are better than a dozen. State the ranges and why they were chosen: ranges should be wide enough to be uncomfortable but still plausible.',
  `Worked example: project costs $100 and yields $30 a year for 5 years. At 10% NPV = $13.72; at 8% NPV = $19.78; at 12% NPV = $8.14. The sensitivity to rate is about $5.6 per two points. The break-even rate (the IRR) is 15.2%.`],
 kc:[
  ['A two-way sensitivity table varies:','Two inputs and shows one output',['One output only','Three outputs only','The model structure'],'Rows and columns are the two inputs.'],
  ['The center of the grid should equal:','The base case',['Zero','The maximum','The average'],'A built-in check.'],
  ['A wide swing along one axis means:','That variable matters more',['The variable is irrelevant','The model is broken','The grid is wrong'],'Focus research there.'],
  ['Break-even analysis finds the input value that makes:','The output exactly zero',['The output largest','Revenue zero','Cost zero'],'The decision flips there.'],
  ['Sensitivity ranges should be:','Wide enough to be uncomfortable but plausible',['Extremely narrow','Impossible','Hidden'],'Test real uncertainty.'],
  ['Too many variables in one table:','Makes it unreadable',['Improves clarity','Is required','Reduces errors'],'Choose the important ones.']],
 case:{title:'Maplewood Greenhouse project (fictional)',scenario:'Maplewood invests $1,000 and expects cash flow of $250 in year 1 growing at g a year for 5 years, discounted at r. Base case: r 10%, g 5%. Grid: r of 8%, 10%, 12% and g of 0%, 5%, 10%. All figures in $000. Round to 2 decimals.',
  items:[['NPV at r = 10%, g = 5% ($000)',R(npvF(.10,.05)),'Sum of discounted cash flows minus $1,000.'],['NPV at r = 8%, g = 0% ($000)',R(npvF(.08,0)),'$250 × annuity factor at 8% minus $1,000.'],['NPV at r = 12%, g = 0% ($000)',R(npvF(.12,0)),'$250 × annuity factor at 12% minus $1,000.'],['NPV at r = 8%, g = 10% ($000)',R(npvF(.08,.10)),'Highest corner of the grid.'],['NPV at r = 12%, g = 10% ($000)',R(npvF(.12,.10)),'Growing flows at the higher rate.'],['Range of the grid: highest minus lowest NPV ($000)',R(rng),'Maximum minus minimum across all nine cells.'],['Change in NPV when r rises from 10% to 12% at g = 5% ($000)',R(npvF(.12,.05)-npvF(.10,.05)),'NPV at 12% minus NPV at 10%.'],['Break-even growth rate at r = 10% (%)',P(be),'The g that makes NPV zero, found by goal seek.']],
  w:['In 100 words or fewer: which variable matters more for this decision, and how would you present the grid to the investment committee?',[['finding',2,'Identifies the more influential variable using the grid.'],['presentation',2,'Describes highlighting the negative-NPV zone and the base case.'],['action',2,'Suggests what to verify or monitor.']]]},
 x:{brief:'Build a two-way sensitivity grid in Excel. Put the investment, year-1 cash flow, number of years, base discount rate and base growth in blue inputs. Write an NPV formula (using the growing-annuity formula or a helper row) and build a 3×3 grid of NPV for the three discount rates and three growth rates by writing the formula in each cell. Check the center cell against the base case. Add conditional formatting for negative cells. Then change the base growth to 0% and confirm the center cell changes; restore 5%.',
   acc:`Base NPV is ${R(npvF(.10,.05))} and the grid range is ${R(rng)} ($000).`,key:{sheet:'Model',cells:[{cell:'C14',label:'Base-case NPV (grid center)',expected:npvF(.10,.05),tolerance:{abs:0.05}},{cell:'B20',label:'Range of the grid',expected:rng,tolerance:{abs:0.05}}]},scenario:{baseGrowth:0,expectedCenter:npvF(.10,0)}},
 exam:{title:'Sensitivity arithmetic',items:[
  ['Invest $100; $30 a year for 5 years at 10%. NPV?',R(f.pvAnnuity(30,.10,5)-100),'$30 × 3.7908 − $100.'],
  ['Same at 8%. NPV?',R(f.pvAnnuity(30,.08,5)-100),'$30 × 3.9927 − $100.'],
  ['Same at 12%. NPV?',R(f.pvAnnuity(30,.12,5)-100),'$30 × 3.6048 − $100.'],
  ['Range of those three NPVs?',R((f.pvAnnuity(30,.08,5)-100)-(f.pvAnnuity(30,.12,5)-100)),'Highest minus lowest.']],
  w:['In 75 words or fewer: why must the center of a sensitivity table equal the base case?',[['check',2,'Explains it confirms the grid is wired correctly.'],['trust',2,'Notes mismatches reveal errors.']]]}});
}

// ---------- Day 75 ----------
{ const inv=800000,vol=20000,uc=30,fixed=120000,yrs=6,r=.10; const af=f.pvAnnuity(1,r,yrs); const cfNeed=inv/af; const pNeed=uc+(cfNeed+fixed)/vol; const npvAt=(p)=>-inv+((p-uc)*vol-fixed)*af; const p100=f.goalSeek(p=>npvAt(p),20,100,100000); const volNeed=(50-uc)>0?(cfNeed+fixed)/(50-uc):null; const irrAt48=f.irr([-inv,...Array(yrs).fill((48-uc)*vol-fixed)]); const mos=(48-pNeed)/48;
add(75,'Goal seek: solving for the input you need',{kind:'F',skills:['mod.goal_seek'],
 obj:['Solve for the price or volume that makes NPV zero.','Use annuity factors to check a goal-seek result.','Express a result as headroom against the break-even.'],
 teach:[
  'Goal seek reverses the model: instead of choosing inputs and reading the output, you fix the output you need (for example NPV = 0 or IRR = 15%) and solve for one input. It answers "how low can price go?" or "how many units must we sell?"',
  'In Excel, Data > What-If Analysis > Goal Seek changes one input cell until a target cell reaches a value. Because it overwrites the input with a typed number, always note the result and restore the base case, or better, solve the equation algebraically and keep the model clean.',
  'For a project with level annual cash flow, the algebra is short. Required annual cash flow = investment ÷ annuity factor. Annual cash flow = (price − unit cost) × volume − fixed costs, so required price = unit cost + (required cash flow + fixed costs) ÷ volume.',
  'The break-even input is a measure of headroom. If the forecast price is $48 and the break-even price is $45.18, price can fall about 6% before the project stops creating value. Express headroom as a percentage of the forecast, because it is easy to communicate.',
  'Goal seek finds one solution for one variable. If the model has several linked inputs, state which are held constant. Always sense-check the result: a break-even price below unit cost or a negative volume means the target cannot be reached with that lever.',
  `Worked example: invest $100, six-year life, 10% rate, annuity factor 4.3553. Required annual cash flow = $22.96. With volume 10, unit cost $5 and fixed cost $10, required price = 5 + (22.96 + 10) ÷ 10 = $8.30.`],
 kc:[
  ['Goal seek changes:','One input until an output hits a target',['All inputs','The output formula','The sheet name'],'It solves for one input.'],
  ['Required annual cash flow for NPV = 0 equals:','Investment ÷ annuity factor',['Investment × annuity factor','Investment − factor','Revenue ÷ cost'],'The level payment that repays the investment.'],
  ['After using goal seek you should:','Record the result and restore the base case',['Leave the changed input','Delete the model','Hide it'],'Goal seek overwrites the input.'],
  ['Headroom against break-even is best shown as:','A percentage of the forecast value',['A raw number only','A color','A date'],'Easy to communicate.'],
  ['A break-even price below unit cost means:','The target cannot be reached via price alone',['The project is excellent','The model is perfect','Revenue is zero'],'Check the lever.'],
  ['The annuity factor at 10% for 6 years is about:','4.36',['6.00','0.10','1.77'],'Sum of six discount factors.']],
 case:{title:'Summit Valve plant investment (fictional)',scenario:'Summit invests $800,000 in a six-year project at 10%. Volume is 20,000 units a year, unit cost $30, fixed costs $120,000 a year. The planned price is $48. Round to 2 decimals.',
  items:[['Annuity factor at 10% for 6 years',R(af,4),'(1 − 1.10⁻⁶) ÷ 0.10.'],['Required annual cash flow for NPV = 0 ($)',R(cfNeed,0),'$800,000 ÷ 4.3553.'],['Break-even price for NPV = 0 ($)',R(pNeed),'$30 + (required cash flow + $120,000) ÷ 20,000.'],['Price needed for an NPV of $100,000 ($)',R(p100),'Solve NPV = $100,000 for price.'],['Break-even volume at a $50 price (units)',R(volNeed,0),'(required cash flow + fixed) ÷ ($50 − $30).'],['IRR at the planned $48 price (%)',P(irrAt48),'IRR of −$800,000 then six equal cash flows.'],['NPV at the planned $48 price ($)',R(npvAt(48),0),'Annual cash flow × annuity factor − investment.'],['Price headroom: how far $48 can fall to the break-even (%)',P(mos),'($48 − break-even) ÷ $48.']],
  w:['In 100 words or fewer: explain to the plant manager what the break-even price means and why you would still add a margin.',[['meaning',2,'Explains break-even is the price at which NPV is zero.'],['numbers',2,'Uses the correct figures.'],['margin',2,'Explains the cushion for forecast error.']]]},
 x:{brief:'Build a goal-seek helper in Excel. Put the investment, volume, unit cost, fixed costs, life, rate and planned price in blue inputs. Calculate the annuity factor, required annual cash flow, break-even price (algebraically), break-even volume at the planned price, NPV and IRR at the planned price and price headroom. Check the break-even price by temporarily using it in the NPV formula and confirming NPV is zero. Then change the discount rate to 12% and note the break-even price; restore 10%.',
   acc:`Break-even price is $${R(pNeed)} and headroom is ${P(mos)}%.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Break-even price',expected:pNeed,tolerance:{abs:0.01}},{cell:'B15',label:'NPV at the planned price',expected:npvAt(48),tolerance:{abs:1}}]},scenario:{rate:.12,expectedBreakEvenPrice:uc+(inv/f.pvAnnuity(1,.12,yrs)+fixed)/vol}},
 exam:{title:'Break-even arithmetic',items:[
  ['Invest $60,000 over 5 years at 10%; annuity factor 3.7908. Required annual cash flow ($)?',R(60000/3.7908,0),'$60,000 ÷ 3.7908.'],
  ['Volume 3,000, unit cost $10, fixed costs $5,000. Break-even price ($)?',R(10+(R(60000/3.7908,0)+5000)/3000),'$10 + (cash flow + $5,000) ÷ 3,000.'],
  ['Planned price $20. Headroom (%)?',R((20-(10+(R(60000/3.7908,0)+5000)/3000))/20*100),'(20 − break-even) ÷ 20.'],
  ['Break-even volume at $20 (units)?',R((R(60000/3.7908,0)+5000)/(20-10),0),'(cash flow + $5,000) ÷ ($20 − $10).']],
  w:['In 75 words or fewer: why record the goal-seek result and restore the base case?',[['overwrite',2,'Explains goal seek overwrites the input with a typed number.'],['integrity',2,'Notes this keeps the model\'s base case clean.']]]}});
}

// ---------- Day 76 ----------
{ const cac=300, arpa=50, gm=.8, ch=.04; const gp=arpa*gm; const ltv=gp/ch; const gp12=gp*(1-Math.pow(1-ch,12))/ch; let cum=0, mBe=null; for(let t=1;t<=60;t++){ cum+=gp*Math.pow(1-ch,t-1); if(cum>=cac){mBe=t;break;} }
add(76,'Unit economics: LTV, CAC and cohort payback',{kind:'F',skills:['mod.unit_economics'],
 obj:['Calculate lifetime value, LTV to CAC and simple payback.','Build a cohort gross profit curve with churn.','Find the month a cohort pays back its acquisition cost.'],
 teach:[
  'Unit economics ask whether one customer is worth more than it costs to win. Customer acquisition cost (CAC) = sales and marketing spend ÷ new customers. Gross profit per customer per month = average revenue per account (ARPA) × gross margin.',
  'Lifetime value (LTV) = monthly gross profit ÷ monthly churn. With 4% churn, the expected customer life is 1 ÷ 0.04 = 25 months, and LTV is 25 months of gross profit. LTV to CAC above about 3 is a common benchmark for a healthy subscription business, though it depends on growth and capital.',
  'Simple payback = CAC ÷ monthly gross profit per customer. It ignores churn and is optimistic. A cohort view is better: start with 100% of customers and multiply by (1 − churn) each month. Cumulative gross profit per original customer = sum of monthly gross profit × survival.',
  'The cohort payback month is the first month cumulative gross profit reaches CAC. Because customers leave, it is later than the simple payback, and if churn is high enough the cohort never pays back even though simple payback looks fine.',
  'Use unit economics to decide how much to spend. If LTV to CAC is high and payback is short, growth spending creates value and is limited by cash. If it is low, scaling acquisition only scales losses.',
  `Worked example: CAC $100, ARPA $25, gross margin 80%, churn 5%. Gross profit $20 a month. LTV = 20 ÷ 0.05 = $400; LTV to CAC 4.0. Simple payback 5 months. The cohort needs a little longer because 5% of customers leave each month.`],
 kc:[
  ['CAC equals:','Sales and marketing spend ÷ new customers',['Revenue ÷ customers','Profit ÷ cost','Churn ÷ price'],'The cost to win one customer.'],
  ['LTV in a subscription model equals:','Monthly gross profit ÷ monthly churn',['Revenue × churn','CAC ÷ price','Margin ÷ revenue'],'Gross profit over the expected life.'],
  ['Simple payback is optimistic because it:','Ignores churn',['Includes churn','Uses revenue','Doubles CAC'],'Customers leave before paying back.'],
  ['Expected customer life at 4% monthly churn is:','25 months',['4 months','40 months','100 months'],'1 ÷ 0.04.'],
  ['LTV to CAC around 3 is:','A common healthy benchmark',['Always disastrous','Required by law','Impossible'],'A rule of thumb.'],
  ['If churn is very high, a cohort may:','Never pay back its CAC',['Always pay back faster','Have no revenue','Double in size'],'Survival shrinks gross profit.']],
 case:{title:'Clearwater Analytics subscription (fictional)',scenario:'Clearwater spends $60,000 a month on acquisition and wins 200 customers, so CAC is $300. ARPA is $50 a month, gross margin 80%, monthly churn 4%. Round to 2 decimals.',
  items:[['CAC ($)',cac,'$60,000 ÷ 200.'],['Monthly gross profit per customer ($)',gp,'$50 × 80%.'],['LTV ($)',ltv,'$40 ÷ 0.04.'],['LTV to CAC (x)',R(ltv/cac),'$1,000 ÷ $300.'],['Expected customer life (months)',1/ch,'1 ÷ 0.04.'],['Simple payback (months)',R(cac/gp),'$300 ÷ $40.'],['Cumulative gross profit per original customer after 12 months ($)',R(gp12),'$40 × [1 − 0.96¹²] ÷ 0.04.'],['Cohort payback month (month number)',mBe,'First month cumulative gross profit reaches $300.']],
  w:['In 100 words or fewer: the CEO wants to double marketing spend. Use the unit economics to say when that makes sense and what to watch.',[['economics',2,'Uses LTV to CAC and payback to judge profitability.'],['limits',2,'Notes that doubling spend may raise CAC and need cash.'],['watch',2,'Names churn or CAC trend as the metric to watch.']]]},
 x:{brief:'Build a unit economics model in Excel. Put CAC (or spend and new customers), ARPA, gross margin and churn in blue inputs. Calculate gross profit per customer, LTV, LTV to CAC, expected life and simple payback. Build a 24-month cohort table with survival, monthly gross profit and cumulative gross profit, and find the payback month with MATCH. Then change churn to 6% and note the payback month; restore 4%.',
   acc:`LTV is ${$(ltv)} and the cohort payback month is ${mBe}.`,key:{sheet:'Model',cells:[{cell:'B12',label:'LTV',expected:ltv},{cell:'B18',label:'Cohort payback month',expected:mBe}]},scenario:{churn:.06,expectedPayback:(()=>{ let c=0; for(let t=1;t<=60;t++){ c+=gp*Math.pow(.94,t-1); if(c>=cac) return t; } return null; })()}},
 exam:{title:'Unit economics',items:[
  ['CAC $200; ARPA $40; gross margin 75%. Monthly gross profit ($)?',30,'$40 × 75%.'],
  ['Churn 5% a month. LTV ($)?',600,'$30 ÷ 0.05.'],
  ['LTV to CAC (x)?',3,'$600 ÷ $200.'],
  ['Simple payback (months)?',R(200/30),'$200 ÷ $30.']],
  w:['In 75 words or fewer: why can simple payback look fine when a business is still unhealthy?',[['churn',2,'Explains simple payback ignores customers leaving.'],['cohort',2,'Suggests a cohort view to test it.']]]}});
}

// ---------- Day 77 ----------
{ const ebit=1000,t=.25,da=200,capex=260,dn=40; const fcf=f.fcff({ebit,tax:t,da,capex,dNwc:dn}); const e1=ebit*(1-t)+da+capex-dn; const over=e1-fcf; const r=.10,g=.02; const valueOver=over*(1+g)/(r-g); const nopatBad=ebit-(ebit+da)*t; const e2=nopatBad+da-capex-dn; const e3=ebit*(1-t)+da-capex; const e4=ebit*(1-t)+da+capex;
add(77,'Auditing a model: finding and sizing errors',{kind:'F',skills:['mod.audit'],
 obj:['Find common formula and sign errors with simple tests.','Size the effect of an error on cash flow and value.','Use trace and check techniques to locate problems.'],
 teach:[
  'Studies of real spreadsheets find errors in most of them, and many are material. Auditing is a skill in its own right: you inspect someone else\'s model, find what is wrong, and say how much it matters. The question is not only "is there an error?" but "how big is it?"',
  'Start with the structure: are inputs separate, are units labeled, do totals tie? Then test formulas: look for inconsistent formulas across a row, hard-coded numbers inside formulas, ranges that stop short, links to the wrong period, and sign errors. Excel\'s trace precedents and dependents help follow a number back to its source.',
  'Test the logic with extreme values: set growth to zero, price to zero, or revenue to double and check the output behaves. Recompute the headline result independently with a simple calculation outside the model. If the two disagree, find out why.',
  'Size each error by changing one thing at a time: the effect on free cash flow, then on value. A sign error on capex that adds $260 instead of subtracting it changes free cash flow by twice the capex, $520, and in a perpetuity valuation at 10% and 2% growth that is worth thousands.',
  'Report findings in order of impact. Give location, what is wrong, the corrected figure and the effect. Separate errors (wrong) from judgments (debatable) and from presentation issues, so the owner knows what must be fixed first.',
  `Worked example: correct free cash flow is $100. A sign error on capex of $30 gives $160 (overstated by $60). At 10% and 2% growth, the overstatement is worth 60 × 1.02 ÷ 0.08 = $765 of value.`],
 kc:[
  ['Auditing a model asks:','Is there an error, and how big is it?',['Who built it?','What font was used?','How long is it?'],'Materiality matters.'],
  ['A useful independent test is to:','Recompute the headline result outside the model',['Delete the model','Hide formulas','Change the colors'],'Disagreement reveals errors.'],
  ['Extreme-value testing means:','Setting inputs to zero or double to see if outputs behave',['Entering text','Using macros','Printing'],'Logic breaks at the extremes.'],
  ['Errors should be reported in order of:','Impact',['Alphabet','Location only','Author'],'Fix the biggest first.'],
  ['A capex sign error that adds capex instead of subtracting it:','Overstates cash flow by twice the capex',['Has no effect','Understates cash flow','Cancels out'],'The swing is double.'],
  ['Trace precedents helps by:','Showing which cells feed a number',['Deleting cells','Changing formats','Printing'],'Follow the source.']],
 case:{title:'Auditing the Delta Rail valuation model (fictional)',scenario:'Delta Rail\'s model: EBIT $1,000; tax 25%; D&A $200; capex $260; increase in working capital $40; free cash flow = NOPAT + D&A − capex − change in working capital. Discount rate 10%, growth 2%. Found errors (apply one at a time): (A) capex added instead of subtracted; (B) tax applied to EBITDA instead of EBIT; (C) working capital change omitted. Round to whole dollars.',
  items:[['Correct free cash flow ($)',fcf,'$750 + $200 − $260 − $40.'],['Free cash flow with error A ($)',e1,'$750 + $200 + $260 − $40.'],['Overstatement from error A ($)',over,'$1,170 − $650.'],['Value effect of error A in a perpetuity at 10% and 2% ($)',valueOver,'$520 × 1.02 ÷ 0.08.'],['Free cash flow with error B ($)',e2,'(EBIT − tax on EBITDA) + D&A − capex − change in working capital.'],['Effect of error B on free cash flow ($; negative)',e2-fcf,'Free cash flow with error B − correct.'],['Free cash flow with error C ($)',e3,'$750 + $200 − $260.'],['Free cash flow with errors A and C together ($)',e4,'$750 + $200 + $260.']],
  w:['In 100 words or fewer: how would you report these three findings to the owner and in what order?',[['order',2,'Orders by impact starting with the capex sign error.'],['content',2,'Gives location, correction and effect for each.'],['tone',2,'Separates facts from judgments and offers next steps.']]]},
 x:{brief:'Build an error-impact table in Excel. Put EBIT, tax rate, D&A, capex, change in working capital, discount rate and growth in blue inputs. Calculate the correct free cash flow and the free cash flow under each of the three errors using switch inputs (1 = error on). Calculate the overstatement or understatement and the perpetuity value effect of each. Then turn on error B only and note the value effect; restore all switches to zero.',
   acc:`Correct free cash flow is ${$(fcf)} and the value effect of error A is ${$(valueOver)}.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Correct free cash flow',expected:fcf},{cell:'B16',label:'Value effect of error A',expected:valueOver}]},scenario:{errorB:1,expectedFcf:e2}},
 exam:{title:'Error sizing',items:[
  ['Correct free cash flow $200. A sign error on capex of $50 gives $300. Overstatement ($)?',100,'$300 − $200.'],
  ['Value effect at 10% and 2% growth ($)?',R(100*1.02/.08,0),'$100 × 1.02 ÷ 0.08.'],
  ['Omitting a working capital increase of $15 changes free cash flow by ($)?',15,'The increase is a use of cash.'],
  ['Free cash flow if that increase is omitted from $200 ($)?',215,'$200 + $15.']],
  w:['In 75 words or fewer: why size an error as well as report it?',[['materiality',2,'Explains size shows whether it matters.'],['prioritization',2,'Notes it tells the owner what to fix first.']]]}});
}

// ---------- Day 78 (consulting) ----------
{ const f1=[['Hard-coded growth rate',120000,.8],['Inconsistent formula across a row',40000,.5],['Tax missing on interest income',300000,.2],['Unit mismatch in cost lines',900000,.1]]; const el=f1.map(([n,i,p])=>i*p); const tot=el.reduce((a,b)=>a+b,0); const top2=(el[0]+el[3])/tot; const hrs=40; const alloc=hrs*el[0]/tot;
add(78,'Reviewing a client\'s model: risk-based review',{kind:'C',skills:['con.model_review'],
 obj:['Rate findings by impact and likelihood.','Rank findings by expected loss.','Allocate limited review time to the highest-risk areas.'],
 teach:[
  'A client hands you a model and asks you to review it in two days. You cannot check every cell. A risk-based review spends time where an error would hurt most: it rates each issue by how large the damage would be and how likely it is.',
  'For each finding or risk area, estimate the impact (the dollars at stake if it is wrong) and the likelihood (the chance it is actually wrong). Expected loss = impact × likelihood. Rank by expected loss and review in that order.',
  'Likelihood comes from evidence: formulas that change across a row, hard-coded numbers, lack of checks, a complex section built by several people, and no documentation all raise it. A clean, tested, simple section lowers it.',
  'Allocate hours in proportion to expected loss, with a floor for basic checks everywhere. A low-likelihood, high-impact item, such as a unit mismatch that would swamp the result, still deserves a targeted test. A quick check can retire it cheaply.',
  'Report clearly: what you reviewed, what you did not, what you found with quantified effects, and what you recommend. Be explicit about scope so the client does not assume a clean opinion on the whole model.',
  `Worked example: finding A impact $100, likelihood 50%, expected loss $50; finding B impact $400, likelihood 5%, expected loss $20. Review A first. With 10 hours to spend, A gets 10 × 50 ÷ 70 = 7.1 hours.`],
 kc:[
  ['Expected loss equals:','Impact × likelihood',['Impact + likelihood','Impact ÷ likelihood','Likelihood only'],'The risk-weighted size.'],
  ['A risk-based review spends time:','Where an error would cost most',['Evenly on every cell','On formatting','On the title page'],'Focus on expected loss.'],
  ['Hard-coded numbers in formulas make an error:','More likely',['Less likely','Impossible','Harmless'],'They hide assumptions.'],
  ['A low-likelihood, high-impact risk:','Still deserves a quick targeted test',['Can be ignored always','Needs a full rebuild','Is a certainty'],'A cheap check can retire it.'],
  ['A review report should state:','What was and was not reviewed',['Only good news','Nothing about scope','The reviewer\'s salary'],'Scope prevents false assurance.'],
  ['Hours should be allocated:','In proportion to expected loss',['Equally','Randomly','To the first sheet only'],'Resources follow risk.']],
 case:{title:'Reviewing the Westbrook Capital model (fictional)',scenario:'Westbrook\'s model has four risk areas. Hard-coded growth rate: impact $120,000, likelihood 80%. Inconsistent formula across a row: $40,000, 50%. Tax missing on interest income: $300,000, 20%. Unit mismatch in cost lines: $900,000, 10%. You have 40 review hours. Round to whole dollars; hours to 2 decimals.',
  items:[...f1.map(([n,i,p],k)=>[`Expected loss of "${n}" ($)`,el[k],`$${i.toLocaleString('en-US')} × ${p*100}%.`]),['Total expected loss ($)',tot,'$96,000 + $20,000 + $60,000 + $90,000.'],['Share of expected loss in the hard-coded growth and unit mismatch items (%)',P(top2),'($96,000 + $90,000) ÷ $266,000.'],['Hours allocated to the hard-coded growth item',R(alloc),'40 × $96,000 ÷ $266,000.'],['Hours allocated to the inconsistent formula item',R(hrs*el[1]/tot),'40 × $20,000 ÷ $266,000.']],
  w:['In 100 words or fewer: which two items do you review first, and how do you handle the low-likelihood unit mismatch?',[['prioritization',2,'Names the highest expected-loss items and justifies with numbers.'],['unit mismatch',2,'Suggests a quick, targeted unit test rather than ignoring it.'],['reporting',2,'Notes how scope and findings will be reported.']]]},
 x:{brief:'Build a risk-based review planner in Excel. List four risk areas with impact and likelihood in blue inputs. Calculate expected loss, share of total, rank with RANK, and hours allocated from a total-hours input. Add a floor input (minimum hours per area) and recalculate. Then change the unit mismatch likelihood to 20% and note the new ranking; restore 10%.',
   acc:`Total expected loss is ${$(tot)} and hours on the hard-coded growth item are ${R(alloc)}.`,key:{sheet:'Model',cells:[{cell:'E10',label:'Total expected loss',expected:tot},{cell:'F6',label:'Hours on hard-coded growth item',expected:alloc,tolerance:{abs:0.05}}]},scenario:{unitMismatchLikelihood:.2,expectedLoss:180000}},
 exam:{title:'Expected loss',items:[
  ['Impact $200,000; likelihood 25%. Expected loss ($)?',50000,'$200,000 × 25%.'],
  ['Second item: $50,000 at 60%. Expected loss ($)?',30000,'$50,000 × 60%.'],
  ['Total expected loss ($)?',80000,'$50,000 + $30,000.'],
  ['With 16 hours, hours on the first item?',10,'16 × $50,000 ÷ $80,000.']],
  w:['In 75 words or fewer: why not review every cell equally?',[['time',2,'Explains time is limited.'],['risk',2,'Notes review effort should follow expected loss.']]]}});
}

// ---------- Day 79 (communication) ----------
{ const inputs=64, documented=48; const undoc=inputs-documented; const pct=documented/inputs; const mins=5; const docTime=undoc*mins/60; const handover=6, handoverDoc=2; const saved=handover-handoverDoc; const rate=90; const costDoc=docTime*rate, benefit=saved*rate; const net=benefit-costDoc;
add(79,'Documenting a model for handover',{kind:'M',skills:['com.documentation'],
 obj:['List what a model handover pack must contain.','Measure documentation coverage of inputs.','Estimate the time cost and saving of documenting.'],
 teach:[
  'A model that only its author understands is a risk. Documentation turns a model into something a client can use and another analyst can maintain. It is a communication task: write for the person who opens this file in a year with no one to ask.',
  'A good handover pack has five parts: purpose and scope (what decision, what is excluded); structure (a map of sheets and how data flows); an assumptions register (each input, value, unit, source and date); a change log (version, date, what changed, who); and instructions (how to update, run scenarios and read checks).',
  'Measure coverage. If a model has 64 inputs and 48 have a documented source, coverage is 75%. The 16 undocumented inputs are where a future reviewer will lose time or guess. Aim for every input having a unit, a source and an owner.',
  'Keep documentation close to the model: in a Read-me sheet inside the workbook and in cell notes for unusual formulas. Documents stored elsewhere get out of date. Use plain language and short sentences, and show one worked example of changing a scenario.',
  'Documenting takes time, but handovers without it take longer and produce mistakes. A few minutes per undocumented input is a small cost compared with hours saved when someone new picks up the model, or when a reviewer asks "where did this number come from?"',
  `Worked example: 40 inputs, 30 documented, so coverage is 75% and 10 inputs are missing. At 6 minutes each that is 1 hour. A handover that takes 5 hours without documentation and 2 with it saves 3 hours.`],
 kc:[
  ['An assumptions register lists:','Each input with value, unit, source and date',['Only totals','Only formulas','Only charts'],'It is the audit trail.'],
  ['A change log records:','Version, date, what changed and who',['Revenue','Share price','Passwords'],'It shows model history.'],
  ['Documentation should be kept:','Close to the model, such as a Read-me sheet',['In someone\'s memory','On a separate drive only','Nowhere'],'Separate documents go stale.'],
  ['Documentation coverage equals:','Documented inputs ÷ total inputs',['Total inputs ÷ sheets','Sheets ÷ formulas','Time ÷ cost'],'It shows how complete it is.'],
  ['The audience for documentation is:','Someone opening the model with no one to ask',['The author only','Nobody','The printer'],'Write for a stranger.'],
  ['A handover pack should include:','Purpose, structure, assumptions, changes and instructions',['Only the model','Only a chart','Only a summary slide'],'Five core parts.']],
 case:{title:'Handover of the Elmwood Capital model (fictional)',scenario:'The Elmwood model has 64 inputs; 48 have a documented source. Documenting each missing input takes about 5 minutes. A new analyst took 6 hours to learn the undocumented model; with a handover pack the estimate is 2 hours. Analyst cost is $90 an hour. Round to 2 decimals.',
  items:[['Inputs with no documented source',undoc,'64 − 48.'],['Documentation coverage (%)',P(pct),'48 ÷ 64.'],['Time to document the missing inputs (hours)',R(docTime),'16 × 5 ÷ 60.'],['Cost of documenting ($)',R(costDoc),'1.33 hours × $90.'],['Hours saved in the handover',saved,'6 − 2.'],['Value of the time saved ($)',benefit,'4 × $90.'],['Net benefit of documenting ($)',R(net),'$360 − $120.'],['Benefit-cost ratio (x)',R(benefit/costDoc),'$360 ÷ $120.']],
  w:['Write the contents page for a model handover pack (five headings, one line each) for the Elmwood model.',[['completeness',2,'Includes purpose, structure, assumptions, change log and instructions.'],['clarity',2,'Each line says what the reader will find.'],['audience',2,'Written for a newcomer with plain language.']]]},
 x:{brief:'Build a documentation tracker in Excel. List 10 sample inputs with value, unit, source and owner columns in blue input cells. Calculate documentation coverage with COUNTA or COUNTIF, count the missing items, estimate the time at an input rate per item, and add a value block comparing handover hours with and without documentation. Add conditional formatting for blank sources. Then fill in two missing sources and note the coverage change; restore the blanks.',
   acc:`Coverage is ${P(pct)}% and the benefit-cost ratio is ${R(benefit/costDoc)}.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Coverage (as a decimal)',expected:pct,tolerance:{abs:0.001}},{cell:'B16',label:'Net benefit',expected:net,tolerance:{abs:0.05}}]},scenario:{documentedAfterFix:50,expectedCoverage:50/64}},
 exam:{title:'Documentation arithmetic',items:[
  ['40 inputs; 30 documented. Coverage (%)?',75,'30 ÷ 40.'],
  ['Missing inputs?',10,'40 − 30.'],
  ['At 6 minutes each, hours to document?',1,'10 × 6 ÷ 60.'],
  ['Handover hours saved: 5 hours reduced to 2. Hours saved?',3,'5 − 2.']],
  w:['In 75 words or fewer: why keep documentation inside the workbook?',[['access',2,'Explains it travels with the file.'],['currency',2,'Notes separate documents become outdated.']]]}});
}

// ---------- Day 80 (consulting) ----------
{ const inv=450000, rev=180000, sav=70000, ongoing=40000, t=.25, yrs=5, r=.10; const pre=rev+sav-ongoing; const dep=inv/yrs; const at=pre*(1-t)+dep*t; const npv=f.pvAnnuity(at,r,yrs)-inv; const irr=f.irr([-inv,...Array(yrs).fill(at)]); const pb=inv/at; const pi=f.pvAnnuity(at,r,yrs)/inv; const low=pre*.8*(1-t)+dep*t; const npvLow=f.pvAnnuity(low,r,yrs)-inv; const shortfall=1-(inv/f.pvAnnuity(1,r,yrs)-dep*t)/(1-t)/pre;
add(80,'Building a business case',{kind:'C',skills:['con.business_case'],
 obj:['Structure an investment business case: problem, options, numbers, risks and recommendation.','Compute after-tax cash flows, NPV, IRR and payback for an option.','Test how much benefit can be lost before the case fails.'],
 teach:[
  'A business case persuades a decision-maker to commit money. It is not a model with a cover page; it is an argument supported by numbers. The structure is: the problem or opportunity, the options (including doing nothing), the financial case for the preferred option, the risks, and a clear recommendation with next steps.',
  'Always include a do-nothing baseline. Benefits are measured against what would happen without the investment, not against zero. If doing nothing means losing customers, avoided losses are a benefit.',
  'Financial case: list the one-off costs and the annual benefits and ongoing costs by year. Convert to after-tax cash flows, remembering that depreciation is not a cash cost but gives a tax shield. Then calculate NPV at the required return, IRR, payback and profitability index.',
  'Test the case. Show a downside (for example benefits 20% lower) and the break-even: how much of the benefit can be lost before NPV falls to zero. A case that survives a plausible downside is convincing; one that does not should be reframed or stopped.',
  'Finish with a recommendation, the decision requested, the owner and the next 90 days. Decision-makers read the first page; put the conclusion, the key numbers and the ask there.',
  `Worked example: invest $100, five-year life, annual pre-tax benefit $40, tax 25%. After-tax benefit $30; depreciation tax shield 20 × 25% = $5; annual cash flow $35. At 10%, NPV = 35 × 3.7908 − 100 = $32.68. Payback 2.9 years.`],
 kc:[
  ['A business case should include:','Options, numbers, risks and a recommendation',['Only a chart','Only the cost','A list of names'],'It is an argument supported by numbers.'],
  ['The baseline for benefits is:','Doing nothing',['Zero always','The competitor','Last year\'s budget'],'Measure against what would happen otherwise.'],
  ['Depreciation affects cash flow through:','The tax shield',['Revenue','Interest','Dividends'],'It is non-cash but reduces tax.'],
  ['A downside test shows:','Whether the case survives lower benefits',['The author\'s name','The font','The date'],'Robustness.'],
  ['The first page should contain:','Conclusion, key numbers and the ask',['Methodology only','A glossary','Appendices'],'Decision-makers read it first.'],
  ['Break-even benefit shortfall tells the reader:','How much benefit can be lost before NPV is zero',['The tax rate','The loan size','The share price'],'It shows headroom.']],
 case:{title:'Business case for Orchard Hill\'s new packing line (fictional)',scenario:'Investment $450,000, five-year life, straight-line depreciation to zero. Annual benefits: extra revenue contribution $180,000 and cost savings $70,000; ongoing costs $40,000. Tax 25%; required return 10%. Round to whole dollars; percentages to 2 decimals.',
  items:[['Annual pre-tax net benefit ($)',pre,'$180,000 + $70,000 − $40,000.'],['Annual depreciation ($)',dep,'$450,000 ÷ 5.'],['Annual after-tax cash flow ($)',at,'$210,000 × 75% + $90,000 × 25%.'],['NPV at 10% ($)',R(npv,0),'Annual cash flow × annuity factor − $450,000.'],['IRR (%)',P(irr),'Rate where NPV is zero.'],['Payback (years)',R(pb),'$450,000 ÷ $180,000.'],['Profitability index (x)',R(pi),'PV of cash flows ÷ $450,000.'],['NPV if the pre-tax benefit is 20% lower ($)',R(npvLow,0),'Recompute with a pre-tax benefit of $168,000.']],
  w:['In 100 words or fewer: write the recommendation paragraph for the board, including the key numbers and the main risk.',[['recommendation',2,'States a clear recommendation and decision requested.'],['numbers',2,'Uses the NPV, IRR or payback correctly.'],['risk',2,'Names the main risk and the downside result.']]]},
 x:{brief:'Build a business case model in Excel. Put the investment, life, revenue benefit, savings, ongoing cost, tax rate and discount rate in blue inputs. Calculate pre-tax benefit, depreciation, after-tax cash flow, and a year-by-year cash flow row with NPV, IRR, payback and profitability index. Add a benefit-reduction input and show NPV under the downside. Then set the reduction to 20% and note the NPV; restore 0%.',
   acc:`NPV is ${$(npv)} and IRR is ${P(irr)}%.`,key:{sheet:'Model',cells:[{cell:'B16',label:'NPV',expected:npv,tolerance:{abs:1}},{cell:'B17',label:'IRR (as a decimal)',expected:irr,tolerance:{abs:0.0005}}]},scenario:{benefitReduction:.2,expectedNpv:npvLow}},
 exam:{title:'Business case arithmetic',items:[
  ['Invest $100,000 over 5 years; pre-tax benefit $40,000; tax 25%. After-tax benefit ($)?',30000,'$40,000 × 75%.'],
  ['Depreciation tax shield per year ($)?',5000,'$20,000 × 25%.'],
  ['Annual cash flow ($)?',35000,'$30,000 + $5,000.'],
  ['NPV at 10% ($)?',R(35000*3.790787-100000,0),'$35,000 × 3.7908 − $100,000.']],
  w:['In 75 words or fewer: why include a do-nothing option?',[['baseline',2,'Explains benefits are relative to what happens otherwise.'],['avoided loss',2,'Notes avoided losses can be a benefit.']]]}});
}

// ---------- Day 81 ----------
{ const ann=1200, idx=[.8,.9,1.0,1.3]; const q=idx.map(i=>ann/4*i); const sum=q.reduce((a,b)=>a+b,0); const share=q[3]/sum; const ratio=q[3]/q[0]; const next=ann*1.10; const q4n=next/4*idx[3]; const mean=ann/4;
add(81,'Seasonality and period roll-ups',{kind:'F',skills:['mod.seasonality'],
 obj:['Spread an annual forecast across periods with seasonal indices.','Check that the periods add back to the annual total.','Read peak and trough effects on revenue.'],
 teach:[
  'Many businesses earn unevenly through the year: retailers peak at the end of the year, landscapers in summer, heating firms in winter. A forecast that spreads revenue evenly misses the cash squeezes and the staffing peaks that matter most.',
  'A seasonal index is a period\'s revenue divided by the average period. If the average quarter is $300 and the fourth quarter is $390, its index is 1.30. The indices across a year must average 1.00, so four quarterly indices must sum to 4.',
  'To forecast, take the annual figure, divide by the number of periods, and multiply by each period\'s index. Indices come from history: average several years of the ratio of each period to its year\'s average, so one odd year does not distort them.',
  'Always add the periods back and compare with the annual target. The check catches indices that do not sum correctly. Then roll monthly or quarterly values up with SUM or SUMIFS on a year column so the annual view stays linked to the detail.',
  'Seasonality matters most for cash and capacity. A business with a strong fourth quarter builds inventory and borrows in the third. Use the seasonal profile in the working capital and revolver schedules, not only in the revenue line.',
  `Worked example: annual revenue $400; quarterly indices 0.7, 0.9, 1.0, 1.4 (sum 4.0). Average quarter $100, so quarters are $70, $90, $100 and $140, which add to $400. The peak quarter is 35% of the year and twice the trough.`],
 kc:[
  ['A seasonal index is:','A period\'s value divided by the average period',['Revenue × cost','Annual ÷ 12 only','The tax rate'],'It shows how far a period departs from average.'],
  ['Four quarterly indices should sum to:','4',['1','12','100'],'They average 1.00.'],
  ['Indices should be estimated from:','Several years of history',['One year only','Guesswork','The budget'],'It smooths one-off years.'],
  ['After spreading an annual figure you should:','Add the periods back and compare with the annual total',['Delete the annual figure','Ignore the total','Round to zero'],'The sum check catches errors.'],
  ['Seasonality matters most for:','Cash, inventory and capacity',['Font choice','Sheet colors','Naming'],'Peaks drive borrowing and staffing.'],
  ['An even monthly spread of a seasonal business:','Hides cash squeezes',['Reveals them','Is always right','Lowers tax'],'The peak and trough vanish.']],
 case:{title:'Redwood Garden Supply seasonality (fictional)',scenario:'Redwood expects annual revenue of $1,200 ($000). Quarterly seasonal indices are 0.8, 0.9, 1.0 and 1.3. Next year revenue is forecast to grow 10% with the same indices. Round to 2 decimals.',
  items:[['Average quarterly revenue ($000)',mean,'$1,200 ÷ 4.'],['Q1 revenue ($000)',q[0],'$300 × 0.8.'],['Q2 revenue ($000)',q[1],'$300 × 0.9.'],['Q3 revenue ($000)',q[2],'$300 × 1.0.'],['Q4 revenue ($000)',q[3],'$300 × 1.3.'],['Sum of the four quarters ($000)',sum,'240 + 270 + 300 + 390.'],['Q4 share of annual revenue (%)',P(share),'$390 ÷ $1,200.'],['Next year Q4 revenue at 10% growth ($000)',R(q4n),'$1,320 ÷ 4 × 1.3.']],
  w:['In 100 words or fewer: the owner asks why you did not simply divide the year by four. Explain what that would miss.',[['cash',2,'Explains peak and trough effects on cash or borrowing.'],['capacity',2,'Notes staffing, stock or capacity at the peak.'],['check',2,'Mentions the periods must still sum to the annual total.']]]},
 x:{brief:'Build a seasonality model in Excel. Put annual revenue, four quarterly indices and a growth rate in blue inputs. Check that the indices sum to 4. Calculate quarterly revenue, the sum check against the annual total, the peak quarter share and the peak to trough ratio. Add a second year with growth. Then change the Q4 index to 1.4 and Q1 to 0.7 and note the Q4 revenue; restore the originals.',
   acc:`Q4 revenue is ${R(q[3])} and the Q4 share is ${P(share)}%.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Q4 revenue',expected:q[3]},{cell:'B14',label:'Q4 share of year (decimal)',expected:share,tolerance:{abs:0.0005}}]},scenario:{q4Index:1.4,q1Index:.7,expectedQ4:300*1.4}},
 exam:{title:'Seasonality arithmetic',items:[
  ['Annual revenue $400; indices 0.7, 0.9, 1.0, 1.4. Average quarter ($)?',100,'$400 ÷ 4.'],
  ['Q4 revenue ($)?',140,'$100 × 1.4.'],
  ['Q4 share of the year (%)?',35,'$140 ÷ $400.'],
  ['Peak to trough ratio (x)?',2,'$140 ÷ $70.']],
  w:['In 75 words or fewer: why must the indices average one?',[['total',2,'Explains the periods must add back to the annual figure.'],['meaning',2,'Notes the index measures departure from average.']]]}});
}

// ---------- Day 82 (consulting) ----------
{ const list=100, volDisc=.08, rebate=.03, freight=2, termsDisc=.01, cost=58, vol=10000; const inv=list*(1-volDisc); const reb=inv*rebate; const terms=inv*termsDisc; const pocket=inv-reb-terms-freight; const leak=list-pocket; const leakPct=leak/list; const gm=(pocket-cost)/pocket; const profit=(pocket-cost)*vol; const profitNoRebate=(pocket+reb-cost)*vol; const rebCost=reb*vol; const listGm=(list-cost)/list;
add(82,'Pricing and the discount waterfall',{kind:'C',skills:['con.pricing'],
 obj:['Walk from list price to pocket price through each discount.','Measure margin and profit at the pocket price.','Judge which discounts to change and what each costs.'],
 teach:[
  'A client believes it sells at $100 because that is the list price. Customers rarely pay list. Invoice discounts, rebates, payment-term discounts and freight allowances each take a slice. What is left is the pocket price, and that is what pays costs.',
  'A price waterfall starts at list and subtracts each item in the order it applies: volume discount off list, then rebate and early-payment discount off the invoice price, then freight. Percentages applying to the invoice price do not apply to list, so order matters.',
  'Margin must be measured at the pocket price. A unit cost of $58 against a list of $100 looks like a 42% margin, but against a pocket price of $86.32 the margin is about 33%. Many firms discover that their best-looking customers are their least profitable.',
  'Look for leakage: discounts that are given by habit, rebates that no longer change behavior, or concessions that vary widely between similar customers. Ask what each discount buys. A rebate that costs $27,600 a year should produce volume the customer would not otherwise give.',
  'Recommend changes by effect on profit, not by size. Removing a small discount that nobody values can be worth more than renegotiating a large one. Test the volume reaction honestly, because raising pocket price can lose some sales.',
  `Worked example: list $50; volume discount 10% gives $45; rebate 2% is $0.90; freight $1. Pocket price = 45 − 0.90 − 1 = $43.10. Leakage is $6.90 or 13.8% of list. At unit cost $30, margin is 30.4% against 40% at list.`],
 kc:[
  ['The pocket price is:','What the seller keeps after all discounts and allowances',['The list price','The cost','The invoice price only'],'It is the real price.'],
  ['Percentage discounts after the volume discount apply to:','The invoice price, not list',['List price','Cost','Profit'],'Order matters.'],
  ['Margin should be measured at:','The pocket price',['The list price','Revenue guesses','The competitor\'s price'],'It reflects what is actually received.'],
  ['Price leakage refers to:','Value lost through discounts and allowances',['Water damage','Tax paid','Shipping delays'],'The gap between list and pocket.'],
  ['Before removing a rebate you should ask:','What it buys and how customers would react',['Who invented it','What color it is','Nothing'],'Volume may fall.'],
  ['The best-looking customers at list price may:','Be the least profitable at pocket price',['Always be best','Pay no discounts','Have no cost'],'Discounts differ by customer.']],
 case:{title:'Lakeshore Fasteners pricing review (fictional)',scenario:'Lakeshore\'s list price is $100. The customer gets a volume discount of 8% off list, a rebate of 3% of the invoice price, an early-payment discount of 1% of the invoice price and a freight allowance of $2 a unit. Unit cost is $58 and annual volume is 10,000 units. Round to 2 decimals.',
  items:[['Invoice price after the volume discount ($)',inv,'$100 × (1 − 0.08).'],['Rebate per unit ($)',reb,'3% × $92.'],['Early-payment discount per unit ($)',terms,'1% × $92.'],['Pocket price ($)',R(pocket),'$92 − $2.76 − $0.92 − $2.'],['Total leakage per unit ($)',R(leak),'$100 − pocket price.'],['Leakage as a share of list (%)',P(leakPct),'Leakage ÷ $100.'],['Gross margin at the pocket price (%)',P(gm),'(pocket price − $58) ÷ pocket price.'],['Annual gross profit at the pocket price ($)',R(profit,0),'(pocket price − $58) × 10,000.']],
  w:['In 100 words or fewer: the customer asks to keep the rebate and add a further 2% volume discount. What do you recommend and what would you want to see first?',[['analysis',2,'Uses pocket price and margin effect to judge the request.'],['recommendation',2,'Gives a clear stance such as trading discounts for volume commitments.'],['evidence',2,'Asks for volume, price elasticity or competitor data.']]]},
 x:{brief:'Build a price waterfall in Excel. Put list price, volume discount percent, rebate percent, early-payment percent, freight per unit, unit cost and volume in blue inputs. Calculate each step from list to pocket price, the leakage in dollars and percent of list, margin at list and at pocket, and annual gross profit. Add the annual cost of the rebate. Then set the rebate to 0% and note the new pocket price and profit; restore 3%.',
   acc:`Pocket price is $${R(pocket)} and annual gross profit is ${$(profit)}.`,key:{sheet:'Model',cells:[{cell:'B14',label:'Pocket price',expected:pocket,tolerance:{abs:0.01}},{cell:'B20',label:'Annual gross profit',expected:profit,tolerance:{abs:5}}]},scenario:{rebate:0,expectedPocketPrice:pocket+reb,expectedProfit:profitNoRebate}},
 exam:{title:'Waterfall arithmetic',items:[
  ['List $50; volume discount 10%. Invoice price ($)?',45,'$50 × 0.9.'],
  ['Rebate 2% of invoice ($)?',0.9,'2% × $45.'],
  ['Freight $1. Pocket price ($)?',43.1,'$45 − $0.90 − $1.'],
  ['Leakage as a share of list (%)?',13.8,'($50 − $43.10) ÷ $50.']],
  w:['In 75 words or fewer: why measure margin at the pocket price?',[['reality',2,'Explains it reflects what the seller actually receives.'],['decisions',2,'Notes list-price margin overstates profitability.']]]}});
}

// ---------- Day 83 (communication) ----------
{ const v1=120, steps=[['Higher price',30],['Lower volume',-25],['Higher unit cost',-18],['Lower capex',12]]; const v2=v1+steps.reduce((a,s)=>a+s[1],0); const chg=v2-v1; const pct=chg/v1; const big=steps.reduce((m,s)=>Math.abs(s[1])>Math.abs(m[1])?s:m); const pos=steps.filter(s=>s[1]>0).reduce((a,s)=>a+s[1],0); const neg=steps.filter(s=>s[1]<0).reduce((a,s)=>a+s[1],0); const slides=Math.floor(10/2);
add(83,'Presenting model outputs',{kind:'M',skills:['com.model_outputs'],
 obj:['Lead a model presentation with the answer and the decision.','Build a bridge that explains a change between model versions.','Choose how many numbers to show.'],
 teach:[
  'Clients do not want to see the model. They want the answer, how sure you are, and what they should do. A presentation of model outputs starts with the conclusion in one sentence, then shows only the evidence that supports it.',
  'Pick one headline metric (NPV, cash at the low point, or EBITDA in year 3) and give a range around it. Support it with three or four numbers at most. Every extra number competes with the one that matters. Keep the rest in an appendix.',
  'When the model changes between versions, show a bridge: start with the old value, add each driver\'s effect, and end at the new value. A bridge from NPV $120 to $119 that lists price +30, volume −25, cost −18 and capex +12 lets the client see why the answer moved, and it must add exactly.',
  'Label charts so the message is the title: "Cash falls to $4 in September" beats "Monthly cash". Order bars by size, show units, and mark the base case. Avoid dual axes and decorative effects.',
  'Time matters. Plan about two minutes per slide, so a ten-minute slot holds five slides. State the main risk and the next step before you finish, and leave time for questions. Be ready to show the model if asked, but do not lead with it.',
  `Worked example: NPV was $50. Price rose (+$20), volume fell (−$8), costs rose (−$6). New NPV = 50 + 20 − 8 − 6 = $56, a 12% increase. The biggest driver is price. The one-sentence message: "The higher price more than offsets weaker volume and costs, lifting NPV 12%."`],
 kc:[
  ['A model presentation should start with:','The answer and the decision',['The formulas','The sheet list','An apology'],'Lead with the conclusion.'],
  ['A bridge between two versions must:','Add exactly from old value to new value',['Be approximate','Skip small items','Use colors only'],'Each driver\'s effect sums to the change.'],
  ['A chart title is best written as:','The message the chart shows',['The data range','The sheet name','A date'],'Say what to see.'],
  ['Slides in a 10-minute slot at two minutes each:','5',['2','20','10'],'10 ÷ 2.'],
  ['Extra numbers on a slide:','Compete with the number that matters',['Always help','Are required','Reduce risk'],'Show few, relevant numbers.'],
  ['Detailed backup numbers belong:','In an appendix',['In the title','Nowhere','On every slide'],'Available if asked.']],
 case:{title:'Presenting the Granite Ridge model update (fictional)',scenario:'Version 1 of the model gave an NPV of $120 ($000). Version 2 includes four changes: higher price (+$30), lower volume (−$25), higher unit cost (−$18) and lower capex (+$12). You have a ten-minute slot and plan two minutes per slide. Round to 2 decimals.',
  items:[['Version 2 NPV ($000)',v2,'$120 + $30 − $25 − $18 + $12.'],['Change in NPV ($000)',chg,'$119 − $120.'],['Percentage change in NPV (%)',P(pct),'−$1 ÷ $120.'],['Sum of positive drivers ($000)',pos,'$30 + $12.'],['Sum of negative drivers ($000)',neg,'−$25 − $18.'],['Largest driver by size ($000, with sign)',big[1],'Price at +$30 is largest in absolute terms.'],['Slides that fit in the ten-minute slot',slides,'10 ÷ 2.'],['Check: positive + negative drivers equal the change ($000)',pos+neg,'$42 − $43 = −$1, the change in NPV.']],
  w:['Write the one-sentence headline and two supporting bullets for the opening slide of the Granite Ridge update.',[['headline',2,'States the answer including the NPV direction and size.'],['support',2,'Bullets name the biggest drivers with numbers.'],['clarity',2,'Plain, short and without jargon.']]]},
 x:{brief:'Build an NPV bridge in Excel. Put the starting NPV and the four driver effects in blue inputs. Calculate the ending NPV, the change, the percentage change, the sum of positive and negative drivers and the largest driver by absolute value using INDEX and MATCH. Add a check cell that confirms the drivers sum to the change. Then change the price effect to +$20 and note the ending NPV; restore +$30.',
   acc:`Ending NPV is ${v2} and the change is ${P(pct)}%.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Ending NPV',expected:v2},{cell:'B12',label:'Percentage change (decimal)',expected:pct,tolerance:{abs:0.0005}}]},scenario:{priceEffect:20,expectedEnding:v2-10}},
 exam:{title:'Bridge arithmetic',items:[
  ['NPV $50; price +$20; volume −$8; costs −$6. New NPV ($)?',56,'$50 + $20 − $8 − $6.'],
  ['Change in NPV ($)?',6,'$56 − $50.'],
  ['Percentage change (%)?',12,'$6 ÷ $50.'],
  ['Slides in a 15-minute slot at 3 minutes each?',5,'15 ÷ 3.']],
  w:['In 75 words or fewer: why lead with the conclusion?',[['attention',2,'Explains busy readers want the answer first.'],['support',2,'Notes the evidence then supports it.']]]}});
}

// ---------- Day 84 (consulting) ----------
{ const sc=[['Strong',.25,1400],['Base',.5,1150],['Weak',.25,800]]; const ev=f.expectedValue(sc.map(s=>[s[1],s[2]])); const varr=sc.reduce((a,s)=>a+s[1]*Math.pow(s[2]-ev,2),0); const sd=Math.sqrt(varr); const budget=1200; const pBelow=sc.filter(s=>s[2]<budget).reduce((a,s)=>a+s[1],0); const gap=ev-budget; const shortfallEv=sc.reduce((a,s)=>a+s[1]*Math.max(budget-s[2],0),0);
add(84,'Probability-weighted forecasts for a client',{kind:'C',skills:['con.prob_forecast'],
 obj:['Compute an expected value and spread from scenario probabilities.','Find the chance of missing a budget.','Advise how to present a range instead of one number.'],
 teach:[
  'A client asks for next year\'s EBITDA. A single number sounds precise but hides risk. A probability-weighted forecast gives scenarios, their probabilities, and an expected value, so the client sees both the central view and the spread.',
  'Expected value = sum of probability × outcome. The spread can be measured with the standard deviation: square each outcome\'s distance from the mean, weight by probability, add, then take the square root. A wider spread means a less certain forecast.',
  'The probability of missing a target is the sum of the probabilities of scenarios below it. If only the weak scenario is below budget and carries 25%, there is a one-in-four chance of a miss. The expected shortfall weights the size of each miss as well.',
  'Be careful with the probabilities: they are judgments, usually rounder than the evidence supports. Ask the client for their view, show how the answer changes if the weak scenario is 35% instead of 25%, and say which probabilities matter most.',
  'Present a range with the expected value, not instead of it: "Expected EBITDA is $1,125,000, with a 75% chance of falling below the $1,200,000 budget." Then say what would move the probabilities and what the client could do about the downside.',
  `Worked example: scenarios $100 (30%), $80 (50%), $50 (20%). Expected value = 30 + 40 + 10 = $80. Budget $90: only the $80 and $50 scenarios miss, so the probability of a miss is 70%.`],
 kc:[
  ['Expected value equals:','Sum of probability × outcome',['Highest outcome','Average of the two extremes','Lowest outcome'],'Probability-weighted average.'],
  ['The standard deviation of scenarios measures:','Spread around the expected value',['The tax rate','The central value','The budget'],'A wider spread means more uncertainty.'],
  ['The chance of missing a target is:','The sum of probabilities of scenarios below it',['Always 50%','Zero','The highest probability'],'Add the relevant scenarios.'],
  ['Scenario probabilities are:','Judgments that should be tested',['Facts','Irrelevant','Fixed by law'],'Show how answers change.'],
  ['A forecast should be presented as:','A range with the expected value',['A single number only','A range only','Nothing'],'Both center and spread.'],
  ['Expected shortfall adds:','The size of each miss',['The tax','The date','The interest'],'It weights misses by their size.']],
 case:{title:'Forecast for Sandstone Logistics (fictional)',scenario:'Sandstone\'s EBITDA scenarios ($000): strong $1,400 (25%), base $1,150 (50%), weak $800 (25%). The budget is $1,200. Round to 2 decimals.',
  items:[['Expected EBITDA ($000)',ev,'0.25 × 1,400 + 0.5 × 1,150 + 0.25 × 800.'],['Expected EBITDA versus budget ($000)',gap,'$1,125 − $1,200.'],['Variance of EBITDA',R(varr),'Sum of probability × squared distance from the mean.'],['Standard deviation of EBITDA ($000)',R(sd),'Square root of the variance.'],['Probability of falling below the budget (%)',P(pBelow),'Base and weak scenarios are below $1,200.'],['Expected shortfall against the budget ($000)',R(shortfallEv),'0.5 × $50 + 0.25 × $400.'],['Weak scenario shortfall against the budget ($000)',budget-800,'$1,200 − $800.'],['Expected EBITDA if the weak scenario is 35% and base 40% ($000)',R(.25*1400+.4*1150+.35*800),'0.25 × 1,400 + 0.40 × 1,150 + 0.35 × 800.']],
  w:['In 100 words or fewer: tell the CFO how to present the forecast to the board, including the budget risk.',[['range',2,'Shows the expected value with a range.'],['risk',2,'States the probability of missing the budget with numbers.'],['action',2,'Suggests what could reduce the downside.']]]},
 x:{brief:'Build a probability-weighted forecast in Excel. Put the three scenarios, their probabilities (with a check that they sum to 100%) and the budget in blue inputs. Calculate expected EBITDA with SUMPRODUCT, variance, standard deviation, the probability of missing the budget with SUMIF and the expected shortfall. Then change the weak scenario to 35% and base to 40% and note the expected EBITDA; restore the originals.',
   acc:`Expected EBITDA is ${R(ev)} and the chance of missing budget is ${P(pBelow)}%.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Expected EBITDA',expected:ev,tolerance:{abs:0.05}},{cell:'B16',label:'Probability of missing budget (decimal)',expected:pBelow,tolerance:{abs:0.001}}]},scenario:{weakProb:.35,baseProb:.4,expectedEbitda:.25*1400+.4*1150+.35*800}},
 exam:{title:'Expected value arithmetic',items:[
  ['Scenarios $100 (30%), $80 (50%), $50 (20%). Expected value ($)?',80,'30 + 40 + 10.'],
  ['Budget $90. Probability of a miss (%)?',70,'50% + 20%.'],
  ['Shortfall in the $50 scenario ($)?',40,'$90 − $50.'],
  ['Expected shortfall ($)?',R(.5*10+.2*40),'0.5 × $10 + 0.2 × $40.']],
  w:['In 75 words or fewer: why show a range as well as the expected value?',[['risk',2,'Explains the range shows downside risk.'],['decisions',2,'Notes it supports better planning.']]]}});
}

// ---------- Day 85 (consulting) ----------
{ const staff=12, hrs=1800, target=.75, demand=18400, rate=140, hire=95000; const cap=staff*hrs; const billCap=cap*target; const utilD=f.utilization(demand,cap); const short=demand-billCap; const perHire=hrs*target; const need=short/perHire; const hires=Math.ceil(need); const addRev=short*rate; const net=addRev-hires*hire; const newCap=(staff+hires)*hrs*target;
add(85,'Capacity planning and utilization',{kind:'C',skills:['con.capacity'],
 obj:['Calculate capacity, billable capacity and utilization for a team.','Size a hiring need from a demand forecast.','Weigh the cost of extra people against the revenue they would serve.'],
 teach:[
  'In a service business the product is people\'s time. Capacity planning asks whether the team can deliver the work that is expected, and what to do if it cannot. It links the sales forecast to hiring and to margin.',
  'Capacity hours = people × available hours each. Not all of that can be billed: training, administration and leave take a share. Billable capacity = capacity hours × target utilization. Utilization = billable hours ÷ capacity hours, and a typical consulting target is 70 to 80%.',
  'Compare billable capacity with forecast demand. If demand is 18,400 hours and billable capacity is 16,200, the shortfall is 2,200 hours. Dividing by the billable hours one new person adds (1,800 × 75% = 1,350) gives the number of hires: 1.63, so two, because people come whole.',
  'Count the economics. Revenue from serving the shortfall = shortfall hours × rate. Cost = hires × loaded cost. If revenue exceeds cost, hiring pays on the numbers; if demand is uncertain, a temporary contractor or overtime may be safer than a permanent hire.',
  'Do not plan to 100% utilization. A team running at 90% or above has no room for sickness, sales effort or quality control, and burnout follows. Equally, utilization far below target means idle capacity that destroys margin.',
  `Worked example: 5 people × 1,800 hours = 9,000 hours; target 80% gives 7,200 billable hours. Demand 8,100 hours is a shortfall of 900; one hire adds 1,440 hours, so one hire covers it. At $100 an hour, the revenue served is $90,000.`],
 kc:[
  ['Capacity hours equal:','People × available hours each',['Revenue ÷ price','Hours ÷ people','Cost × rate'],'Total time available.'],
  ['Billable capacity equals:','Capacity hours × target utilization',['Capacity ÷ target','Demand × rate','Cost ÷ hours'],'Part of the time can be billed.'],
  ['Utilization equals:','Billable hours ÷ capacity hours',['Capacity ÷ billable','Revenue ÷ cost','Cost ÷ revenue'],'Share of time billed.'],
  ['Hires needed are found by dividing the shortfall by:','Billable hours one new person adds',['Total capacity','The rate','The cost'],'Then round up to whole people.'],
  ['Planning to 100% utilization is:','Unwise because there is no slack',['Ideal','Required','Cheaper always'],'Sickness and sales time remain.'],
  ['If demand is uncertain, a safer option may be:','Contractors or overtime',['A permanent hire always','Closing the office','Raising prices only'],'Flexibility limits risk.']],
 case:{title:'Capacity plan for Pinecrest Advisory (fictional)',scenario:'Pinecrest has 12 consultants with 1,800 available hours each. Target utilization is 75%. The pipeline forecasts 18,400 billable hours. The blended rate is $140 an hour and a new consultant costs $95,000 a year loaded. Round to 2 decimals.',
  items:[['Capacity hours',cap,'12 × 1,800.'],['Billable capacity hours at 75%',billCap,'21,600 × 75%.'],['Utilization required to deliver the forecast demand (%)',P(utilD),'18,400 ÷ 21,600.'],['Shortfall in billable hours',short,'18,400 − 16,200.'],['Billable hours one new consultant adds',perHire,'1,800 × 75%.'],['Hires needed before rounding',R(need),'2,200 ÷ 1,350.'],['Hires needed after rounding up',hires,'1.63 rounds up to 2.'],['Net contribution of hiring to serve the shortfall ($)',net,'2,200 × $140 − 2 × $95,000.']],
  w:['In 100 words or fewer: recommend how Pinecrest should respond to the demand forecast and what risk you would flag.',[['recommendation',2,'Recommends hiring, contractors or a mix with a reason.'],['numbers',2,'Uses the shortfall, hires or utilization correctly.'],['risk',2,'Flags demand uncertainty or burnout at high utilization.']]]},
 x:{brief:'Build a capacity planner in Excel. Put the number of consultants, available hours, target utilization, forecast demand, rate and loaded cost per hire in blue inputs. Calculate capacity hours, billable capacity, required utilization, shortfall, billable hours per hire, hires needed (with ROUNDUP) and net contribution. Add a check that new billable capacity exceeds demand. Then change demand to 20,000 hours and note the hires needed; restore 18,400.',
   acc:`Hires needed are ${hires} and net contribution is ${$(net)}.`,key:{sheet:'Model',cells:[{cell:'B12',label:'Shortfall hours',expected:short},{cell:'B15',label:'Hires needed after rounding',expected:hires}]},scenario:{demand:20000,expectedHires:Math.ceil((20000-billCap)/perHire)}},
 exam:{title:'Capacity arithmetic',items:[
  ['5 people × 1,800 hours. Capacity hours?',9000,'5 × 1,800.'],
  ['Target 80%. Billable capacity hours?',7200,'9,000 × 80%.'],
  ['Demand 8,100 hours. Shortfall hours?',900,'8,100 − 7,200.'],
  ['One hire adds 1,440 billable hours. Hires needed?',1,'900 ÷ 1,440 rounds up to 1.']],
  w:['In 75 words or fewer: why not plan a team to run at full capacity?',[['slack',2,'Explains the need for time for sickness, selling or quality.'],['burnout',2,'Notes risk of burnout or missed deadlines.']]]}});
}

// ---------- Day 86 (communication) ----------
{ const rev=1000, vc=600, fx=300; const prof=rev-vc-fx; const price=(rev*1.05-vc-fx)-prof; const volume=((rev-vc)*1.05-fx)-prof; const vcE=(rev-vc*1.05-fx)-prof; const fxE=(rev-vc-fx*1.05)-prof; const eqVol=price/(rev-vc); const comb=rev*1.05*.95-vc*.95-fx; const combPct=(comb-prof)/prof;
add(86,'Explaining a model to someone who does not build models',{kind:'M',skills:['com.explain_model'],
 obj:['Translate model sensitivities into plain statements a client can act on.','Use rules of thumb and equivalences instead of formulas.','Check that a plain statement still matches the numbers.'],
 teach:[
  'Your client owns a business, not a spreadsheet. They need to know what the model says, what drives it and what to do, in words they use every day. If they have to learn Excel to understand your advice, the advice is lost.',
  'Replace mechanics with consequences. Not "profit is a function of the price input" but "a 5% price rise adds $50 of profit, half as much again as today\'s profit." Express effects in the client\'s own terms: dollars, jobs or weeks of cash.',
  'Use equivalences to build intuition. If a 5% price rise gives $50 and the contribution per 1% of volume is $4, then the same $50 needs a 12.5% increase in volume. Clients remember "a price rise is worth two and a half times as much as a sales push of the same size."',
  'Rank the drivers. Show which of price, volume, variable cost and fixed cost moves profit most, and say so in one line. People can act on three priorities; they cannot act on a table of twelve.',
  'Check every plain-language sentence against the model before you say it. An analogy that sounds good but gives a different number from the model will be repeated to the board, and when it is wrong, you will be too. Keep one simple example ready for the likely question.',
  `Worked example: revenue $200, variable cost $120, fixed cost $50, profit $30. A 5% price rise adds $10 (a third of profit). A 5% volume rise adds $4. So price matters 2.5 times as much as volume. Plain version: "Raising price 5% is worth as much as selling 12.5% more."`],
 kc:[
  ['Plain-language explanations should focus on:','Consequences in the client\'s terms',['Formulas','Cell references','Software features'],'Say what it means for them.'],
  ['An equivalence helps because it:','Builds intuition from a familiar comparison',['Adds jargon','Hides numbers','Shortens the model'],'It makes sizes comparable.'],
  ['Ranking the drivers helps the client:','Know which levers matter most',['Stop thinking','Ignore costs','Skip decisions'],'People act on a few priorities.'],
  ['Before using an analogy you should:','Check it against the model\'s numbers',['Assume it is right','Hide it','Publish it'],'Wrong analogies get repeated.'],
  ['A client who must learn Excel to follow you:','Will probably lose your advice',['Understands better','Trusts more','Saves time'],'Translate instead.'],
  ['Express effects in:','Dollars, jobs or weeks of cash',['Cell addresses','Named ranges','Macros'],'The client\'s own units.']],
 case:{title:'Explaining the Bayview Cafe model to its owner (fictional)',scenario:'Bayview\'s model: revenue $1,000, variable costs $600, fixed costs $300, profit $100 ($000). You will explain four sensitivities of 5%: price up, volume up, variable cost up, fixed cost up (price rise assumed not to change volume). Round to 2 decimals.',
  items:[['Profit today ($000)',prof,'$1,000 − $600 − $300.'],['Profit change from a 5% price rise ($000)',price,'Revenue rises $50; costs unchanged.'],['Profit change from a 5% volume rise ($000)',volume,'Contribution $400 × 5%.'],['Profit change from a 5% variable cost rise ($000)',vcE,'$600 × 5% = $30 more cost.'],['Profit change from a 5% fixed cost rise ($000)',fxE,'$300 × 5% = $15 more cost.'],['Price rise of 5% as a share of today\'s profit (%)',P(price/prof),'$50 ÷ $100.'],['Volume rise needed to match the 5% price rise (%)',P(eqVol),'$50 ÷ $400.'],['Profit if price rises 5% and volume falls 5% ($000)',comb,'Revenue $997.5, variable cost $570, fixed cost $300.']],
  w:['Write three plain sentences for the owner that rank the four levers and give one equivalence. No jargon or cell references.',[['ranking',2,'Ranks price first and gives dollar effects.'],['equivalence',2,'Gives a correct equivalence such as price versus volume.'],['plain language',2,'Avoids jargon and speaks to the owner\'s world.']]]},
 x:{brief:'Build a plain-language sensitivity sheet in Excel. Put revenue, variable cost, fixed cost and a test percentage (5%) in blue inputs. Calculate profit and the profit change from a test percentage change in price, volume, variable cost and fixed cost, rank them with RANK, and calculate the volume rise that equals the price effect. Add a sentence cell that builds a text line with TEXT and concatenation, such as "A 5% price rise adds $50". Then change the test percentage to 10% and note the price effect; restore 5%.',
   acc:`A 5% price rise adds ${price} and an equal volume effect needs ${P(eqVol)}% more volume.`,key:{sheet:'Model',cells:[{cell:'B10',label:'Price effect on profit',expected:price},{cell:'B14',label:'Volume rise equal to the price effect (decimal)',expected:eqVol,tolerance:{abs:0.0005}}]},scenario:{testPct:.10,expectedPriceEffect:100}},
 exam:{title:'Sensitivity arithmetic',items:[
  ['Revenue $200, variable $120, fixed $50. Profit ($)?',30,'$200 − $120 − $50.'],
  ['Profit change from a 5% price rise ($)?',10,'5% × $200.'],
  ['Profit change from a 5% volume rise ($)?',4,'Contribution $80 × 5%.'],
  ['Volume rise equal to the price effect (%)?',12.5,'$10 ÷ $80.']],
  w:['In 75 words or fewer: why check an analogy against the model?',[['accuracy',2,'Explains an analogy must reproduce the real numbers.'],['trust',2,'Notes wrong figures damage credibility.']]]}});
}

// ---------- Day 87 project: Harbor Foods integrated model ----------
export function harbor(scn='Base',cogsOverride=null){
  const S={Base:{g:[.08,.07,.06],cogs:.62},Up:{g:[.12,.10,.08],cogs:.60},Down:{g:[.02,.01,.02],cogs:.68}}[scn];
  const cogsPct=cogsOverride??S.cogs, opexPct=.20, daPct=.10, capexPct=.07, arPct=.1125, invPct=.14, apPct=.11, rT=.07, rR=.09, tax=.25, mand=50000, minCash=60000, sweepPct=.5, payout=.20;
  let rev=1600000, cash=80000, ar=180000, inv=140000, ppe=700000, ap=110000, rvl=0, term=450000, paid=300000, re=240000; const out=[];
  for(const gr of S.g){ rev*=1+gr; const cogs=rev*cogsPct, opex=rev*opexPct, ebitda=rev-cogs-opex, da=ppe*daPct, ebit=ebitda-da, int=term*rT+rvl*rR, ebt=ebit-int, tx=Math.max(0,ebt)*tax, ni=ebt-tx, div=Math.max(0,ni)*payout;
    const ar1=rev*arPct, inv1=cogs*invPct, ap1=cogs*apPct; const cfo=ni+da-(ar1-ar)-(inv1-inv)+(ap1-ap); const capex=rev*capexPct; const m=Math.min(term,mand);
    const rv=f.revolver({openCash:cash,openRevolver:rvl,cfBefore:cfo-capex-div-m,minCash}); const sweep=Math.min(term-m,Math.max(0,rv.cashEnd-minCash)*sweepPct);
    cash=rv.cashEnd-sweep; ppe=ppe+capex-da; term=term-m-sweep; rvl=rv.closing; re=re+ni-div; ar=ar1; inv=inv1; ap=ap1;
    const assets=cash+ar+inv+ppe, le=ap+rvl+term+paid+re;
    out.push({rev,ebitda,ebit,int,ni,cfo,capex,draw:rv.draw,sweep,cash,rvl,term,assets,check:assets-le,nd:term+rvl-cash,nd_ebitda:(term+rvl-cash)/ebitda,fcf:cfo-capex}); }
  return out;
}
{ const b=harbor('Base'), u=harbor('Up'), d=harbor('Down'), b2=harbor('Base',.64); const ev=.5*b[2].ni+.25*u[2].ni+.25*d[2].ni;
add(87,'Module 3 project: an integrated model with debt and scenarios',{kind:'F',skills:['mod.project'],
 obj:['Build an integrated three-statement forecast with a term loan, cash sweep and revolver.','Run base, upside and downside cases with a scenario switch.','Prove the model with balance checks across all cases.'],
 teach:[
  'This project brings the module together. You will build a three-year integrated forecast for a small food distributor with a term loan that is repaid from surplus cash, a revolver that draws when cash would fall below a minimum, and three scenarios selected by one switch.',
  'Set out the assumptions in blue input cells: scenario table (growth and COGS percentage for base, upside and downside), operating expense, depreciation and capex percentages, working capital drivers, interest rates on the term loan and revolver, tax, mandatory repayment, minimum cash, sweep percentage and dividend payout.',
  'Build the income statement down to net income, using interest on opening balances. Compute working capital balances from drivers, then cash flow from operations. Cash flow before financing = operations − capex − dividends − mandatory repayment. Feed that into the revolver: draw if cash would fall below the minimum, repay if there is surplus.',
  'After the revolver, apply the sweep: a share of cash above the minimum goes to prepay the term loan, limited by what is outstanding. Closing cash, revolver and term loan then flow to the balance sheet, together with the PP&E and retained earnings roll-forwards.',
  'Test the model before analyzing it. The balance check must be zero in every year and every scenario. Cash must never fall below the minimum while the revolver is available. Then summarize results: EBITDA, net income, net debt to EBITDA and free cash flow under each case, and a probability-weighted net income.',
  `Worked example of the debt mechanics: opening cash $80, cash flow before financing −$45, minimum cash $60. Cash would be $35, so the revolver draws $25. In a later year with surplus $40 above minimum and a 50% sweep, $20 prepays the term loan.`],
 kc:[
  ['The revolver draws when:','Cash would fall below the minimum',['Cash is high','Profit is high','Debt is zero'],'It tops cash up to the minimum.'],
  ['The sweep applies to:','A share of cash above the minimum',['All cash always','Revenue','Dividends'],'Surplus cash prepays the loan.'],
  ['A scenario switch should change:','The assumption set while the structure stays the same',['The formulas','The balance sheet layout','The sheet order'],'One model, several cases.'],
  ['The balance check must be zero:','In every year and every scenario',['Only in the base case','Only in year 1','Never'],'Cases can break links.'],
  ['Interest on opening balances avoids:','A circular reference',['Tax','Depreciation','Dividends'],'It keeps the model simple.'],
  ['Net debt includes:','Term loan and revolver less cash',['Only cash','Equity','Payables'],'Debt less cash.']],
 case:{title:'Harbor Foods integrated model (fictional)',scenario:'Opening balance sheet: cash $80,000; receivables $180,000; inventory $140,000; PP&E $700,000; payables $110,000; revolver $0; term loan $450,000; paid-in capital $300,000; retained earnings $240,000. Year 0 revenue $1,600,000. Base: growth 8%, 7%, 6%, COGS 62%. Upside: 12%, 10%, 8%, COGS 60%. Downside: 2%, 1%, 2%, COGS 68%. Operating expenses 20%; depreciation 10% of opening PP&E; capex 7% of revenue; receivables 11.25% of revenue; inventory 14% and payables 11% of COGS. Term loan 7%, revolver 9% (both on opening balances); tax 25%; mandatory repayment $50,000; minimum cash $60,000; 50% cash sweep; dividends 20% of net income. Round to whole dollars.',
  items:[['Base year 1 revenue ($)',R(b[0].rev,0),'$1,600,000 × 1.08.'],['Base year 1 net income ($)',R(b[0].ni,0),'(EBIT − interest) × 75%.'],['Base year 3 ending cash ($)',R(b[2].cash,0),'Cash after revolver and sweep.'],['Base year 3 term loan balance ($)',R(b[2].term,0),'Opening less mandatory repayments and sweeps.'],['Base year 3 net debt ÷ EBITDA (x)',R(b[2].nd_ebitda),'(Term loan + revolver − cash) ÷ EBITDA.'],['Upside year 3 EBITDA ($)',R(u[2].ebitda,0),'Revenue × (1 − 60% − 20%).'],['Downside year 1 revolver draw ($)',R(d[0].draw,0),'Draw needed to keep cash at the minimum.'],['Downside year 3 net income ($)',R(d[2].ni,0),'Downside net income after interest and tax.'],['Probability-weighted year 3 net income, 50% / 25% / 25% ($)',R(ev,0),'0.5 × base + 0.25 × upside + 0.25 × downside.'],['Largest absolute balance check across all years and cases ($)',0,'Assets minus liabilities and equity.']],
  w:['Write a three-sentence summary for the lender: lead with the conclusion, give two numbers, and name the assumption that matters most.',[['conclusion',2,'Leads with a view on debt capacity or cash.'],['numbers',2,'Uses two correct figures from the model.'],['driver',2,'Names the key assumption such as COGS or growth.']]]},
 x:{brief:'Build the Harbor Foods model in Excel with a scenario switch (1 Base, 2 Upside, 3 Downside) using CHOOSE. Inputs in blue. Build the income statement, working capital, roll-forwards, cash flow before financing, revolver (draw and repay with minimum cash), term loan with mandatory repayment and 50% sweep, cash flow statement and balance sheet for years 1 to 3. Include a balance check that equals zero. Add net debt to EBITDA and free cash flow. Then switch to the downside and note year 3 net income; restore the base case.',
   acc:`Base year 3 ending cash is ${$(b[2].cash)} and the balance check is zero.`,key:{sheet:'Model',cells:[{cell:'E40',label:'Base year 3 ending cash',expected:b[2].cash},{cell:'E41',label:'Base year 3 balance check',expected:0,tolerance:{abs:0.5}}]},scenario:{selector:3,expectedYear3NetIncome:d[2].ni}},
 exam:{title:'Debt mechanics',items:[
  ['Opening cash $80,000; cash flow before financing −$45,000; minimum cash $60,000. Revolver draw ($)?',25000,'$60,000 − $35,000.'],
  ['Cash above minimum is $40,000 with a 50% sweep. Prepayment ($)?',20000,'$40,000 × 50%.'],
  ['Term loan $300,000 less $50,000 mandatory and $20,000 sweep. Closing balance ($)?',230000,'$300,000 − $50,000 − $20,000.'],
  ['Term loan $230,000, revolver $25,000, cash $60,000. Net debt ($)?',195000,'$230,000 + $25,000 − $60,000.']],
  w:['In 75 words or fewer: list three checks that prove an integrated model with debt is working.',[['checks',2,'Names checks such as balance, minimum cash and debt roll-forward.'],['why',2,'Explains what each protects against.']]]}});
}
