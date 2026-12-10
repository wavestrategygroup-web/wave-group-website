// Module 1: Financial foundations (days 1-30). Day 1 lives in day1.mjs. All companies are fictional. All keys are computed from academy/engine/fin.mjs.
import {L} from './dsl.mjs';
import * as f from '../../academy/engine/fin.mjs';
const R=(x,d=2)=>f.round(x,d), P=(x,d=2)=>f.round(x*100,d), $=n=>'$'+Math.round(n).toLocaleString('en-US');
export const lessons=[];
const add=(...a)=>lessons.push(L(...a));

// ---------- Day 2 ----------
{ const s=f.incomeStatement({rev:800000,cogs:440000,opex:280000,da:30000,interest:20000,taxRate:.25});
  const n=f.incomeStatement({rev:880000,cogs:484000,opex:294000,da:30000,interest:20000,taxRate:.25});
  const n30=f.incomeStatement({rev:880000,cogs:484000,opex:294000,da:30000,interest:20000,taxRate:.30});
  const e=f.incomeStatement({rev:2400000,cogs:1500000,opex:500000,da:100000,interest:50000,taxRate:.30});
  const e2=f.incomeStatement({rev:2400000,cogs:1500000,opex:500000,da:150000,interest:50000,taxRate:.30});
add(2,'The income statement, line by line',{kind:'F',skills:['fnd.income_statement'],
 obj:['Build an income statement from revenue down to net income.','Tell EBITDA, EBIT, pre-tax income and net income apart.','Explain what depreciation, interest and tax do to profit.'],
 teach:[
  'The income statement answers one question: over a period of time, did the business make money? It starts with revenue at the top and subtracts costs line by line until it reaches net income at the bottom. Because it covers a period (a quarter or a year), it is a movie, not a snapshot.',
  'The order matters. Revenue minus cost of goods sold (COGS) is gross profit. Gross profit minus operating expenses (salaries, rent, marketing and so on) is EBITDA. Subtract depreciation and amortization (D&A) and you have EBIT, also called operating profit. Subtract interest and you have pre-tax income, or EBT. Subtract tax and you have net income.',
  'Each subtotal tells you something different. Gross profit shows whether the product itself is profitable. EBITDA shows the profit from running the business before accounting for the age of its equipment and how it is financed. EBIT adds the cost of using up long-lived assets. Net income is what belongs to the owners after lenders and the tax authority have been paid.',
  'Depreciation spreads the cost of an asset over its useful life. If a $300,000 oven lasts ten years, the income statement records $30,000 each year, even though the cash left the bank once. That is why D&A reduces profit but is not a cash payment in the period.',
  'Tax is a percentage of pre-tax income, not of revenue. If pre-tax income is negative, there is no tax in this simple model. Margins are every profit line divided by revenue: gross margin, EBITDA margin, EBIT margin and net margin. Watching how margins shrink from top to bottom shows where the money goes.',
  'Worked example: revenue $1,000, COGS $600, operating expenses $250, D&A $50, interest $30, tax rate 25%. Gross profit $400. EBITDA $150. EBIT $100. EBT $70. Tax $17.50. Net income $52.50, a net margin of 5.25%.'],
 kc:[
  ['Gross profit equals:','Revenue minus COGS',['Revenue minus operating expenses','EBITDA minus D&A','Revenue minus tax'],'Gross profit is what is left after the direct cost of the goods sold.'],
  ['EBIT is calculated as:','EBITDA minus depreciation and amortization',['EBITDA minus interest','Gross profit minus tax','Net income plus tax'],'D&A is subtracted from EBITDA to reach operating profit (EBIT).'],
  ['Which line comes immediately after EBIT?','Interest expense',['Cost of goods sold','Net income','Revenue'],'Interest is deducted from EBIT to get pre-tax income.'],
  ['Tax in this model is calculated on:','Pre-tax income',['Revenue','Gross profit','EBITDA'],'Tax is a percentage of pre-tax income (EBT).'],
  ['Why does depreciation reduce profit even though no cash leaves the business that year?','It spreads the cost of an asset over the years it is used',['It is paid in cash to the tax authority','It is a loan repayment','It is a dividend to owners'],'The cash was spent when the asset was bought. Depreciation matches that cost to the years the asset helps earn revenue.'],
  ['A company has positive EBITDA and a net loss. Which explanation is possible?','D&A, interest and tax together exceed EBITDA',['Revenue was negative','COGS was added to profit','Gross margin was above 100%'],'Big D&A or interest charges can wipe out EBITDA.'],
  ['The income statement covers:','A period of time',['A single date','Only cash movements','Only assets'],'It shows performance across a quarter or year, unlike the balance sheet, which is a snapshot.']],
 case:{title:'Northfield Bakery (fictional)',scenario:'Northfield Bakery sells bread and pastry. Last year: revenue $800,000, COGS $440,000, operating expenses $280,000, depreciation $30,000, interest $20,000, tax rate 25%. Round percentages to 2 decimals.',
  items:[['Gross profit ($)',s.grossProfit,'$800,000 − $440,000.'],['Gross margin (%)',P(s.grossMargin),'$360,000 ÷ $800,000.'],['EBITDA ($)',s.ebitda,'$360,000 − $280,000.'],['EBIT ($)',s.ebit,'EBITDA $80,000 − D&A $30,000.'],['Pre-tax income, EBT ($)',s.ebt,'EBIT $50,000 − interest $20,000.'],['Income tax ($)',s.tax,'25% × $30,000.'],['Net income ($)',s.ni,'$30,000 − $7,500.'],['Net margin (%)',P(s.netMargin),'$22,500 ÷ $800,000 = 2.8125%.']],
  w:['In 100 words or fewer: Northfield has a 10% EBITDA margin but a net margin under 3%. Explain the gap and say which line you would investigate first.',[['gap',2,'Explains the gap using D&A, interest and tax, with numbers from the case.'],['priority',2,'Names a specific line to investigate first and gives a reason.'],['clarity',2,'Concise and clear, answer first.']]]},
 x:{brief:'Build Northfield\'s income statement in Excel. Put labels in column A, last year in column B and next year in column C, with rows 4 to 14 in this order: Revenue, COGS, Gross profit, Operating expenses, EBITDA, D&A, EBIT, Interest, Pre-tax income, Tax, Net income. Next year: revenue grows 10%, COGS stays the same percentage of revenue, operating expenses grow 5%, D&A and interest are unchanged, and the tax rate is 25%. Put the growth and tax assumptions in blue input cells. Then change the tax rate to 30%, note net income, and restore 25%.',
   acc:'Next-year net income in C14 is $39,000; gross profit, EBITDA and EBIT also match.',key:{sheet:'Model',cells:[{cell:'B14',label:'Last year net income',expected:s.ni},{cell:'C6',label:'Next year gross profit',expected:n.grossProfit},{cell:'C8',label:'Next year EBITDA',expected:n.ebitda},{cell:'C14',label:'Next year net income',expected:n.ni}]},scenario:{taxRate:.30,expectedNetIncome:n30.ni}},
 exam:{title:'Income statement',items:[
  ['Revenue $2,400,000; COGS $1,500,000; operating expenses $500,000; D&A $100,000; interest $50,000; tax rate 30%. What is EBITDA ($)?',e.ebitda,'$2.4m − $1.5m − $0.5m.'],
  ['Same company: what is EBIT ($)?',e.ebit,'EBITDA $400,000 − D&A $100,000.'],
  ['Same company: what is net income ($)?',e.ni,'EBT $250,000, tax 30% = $75,000, so net income $175,000.'],
  ['Same company: what is the EBITDA margin (%)?',P(e.ebitdaMargin),'$400,000 ÷ $2,400,000.'],
  ['Same company, but D&A rises by $50,000 and nothing else changes. What is the new net income ($)?',e2.ni,'EBIT $250,000, EBT $200,000, tax $60,000, net income $140,000.']],
  w:['In 75 words or fewer: how can a company have positive EBITDA and still report a net loss? Give a numeric example.',[['reasoning',2,'Explains that D&A, interest or other charges below EBITDA can exceed it.'],['example',2,'Gives a correct numeric example where the net result is negative.']]]}});
}

// ---------- Day 3 ----------
{ const A={cash:60000,ar:70000,inv:50000,ppe:320000}, Lb={ap:40000,accr:20000,debt:200000};
  const ca=A.cash+A.ar+A.inv, ta=ca+A.ppe, cl=Lb.ap+Lb.accr, tl=cl+Lb.debt, eq=ta-tl;
add(3,'The balance sheet: what a company owns and owes',{kind:'F',skills:['fnd.balance_sheet'],
 obj:['Classify items as assets, liabilities or equity.','Use assets = liabilities + equity to find a missing number.','Calculate working capital, net debt and simple balance sheet ratios.'],
 teach:[
  'The balance sheet is a snapshot of a company on one date. It lists what the company owns (assets), what it owes (liabilities) and what is left for the owners (equity). The two sides always balance: assets equal liabilities plus equity.',
  'Assets are ordered by how quickly they turn into cash. Current assets, such as cash, accounts receivable (money customers owe) and inventory, are expected to become cash within a year. Long-term assets, such as property, plant and equipment (PP&E), are used for many years. PP&E is shown net of accumulated depreciation.',
  'Liabilities are ordered by when they fall due. Current liabilities, such as accounts payable (money owed to suppliers), accrued expenses and the part of debt due within a year, must be paid soon. Long-term liabilities include bank loans and bonds due later.',
  'Equity is the residual: assets minus liabilities. It includes money the owners put in (share capital) and profits the company has kept (retained earnings). If a company loses money, retained earnings fall and so does equity.',
  'Three quick measures come straight from the balance sheet. Working capital is current assets minus current liabilities. Net debt is total debt minus cash. The current ratio is current assets divided by current liabilities; above 1 means current assets cover current bills.',
  'Worked example: cash $20, receivables $30, inventory $50, PP&E $200; payables $40, debt $100. Total assets are $300. Total liabilities are $140. Equity is $160. Working capital is $100 − $40 = $60. Net debt is $100 − $20 = $80.'],
 kc:[
  ['The accounting equation is:','Assets = liabilities + equity',['Assets = liabilities − equity','Equity = assets + liabilities','Liabilities = assets + equity'],'Everything the company owns is financed by lenders (liabilities) or owners (equity).'],
  ['Which of these is a current asset?','Accounts receivable',['Bank loan due in five years','Retained earnings','Share capital'],'Receivables are expected to turn into cash within a year.'],
  ['Accounts payable is:','A current liability',['A current asset','Equity','Revenue'],'It is money owed to suppliers, usually due within weeks.'],
  ['Equity equals:','Assets minus liabilities',['Assets plus liabilities','Revenue minus costs','Cash minus debt'],'Equity is the residual claim of the owners.'],
  ['A company\'s net debt is:','Total debt minus cash',['Total debt plus cash','Current assets minus current liabilities','Equity minus debt'],'Net debt measures debt after using cash on hand.'],
  ['A current ratio of 0.8 means:','Current assets do not fully cover current liabilities',['The company is highly profitable','Debt is zero','Equity is negative'],'Below 1 means short-term bills exceed short-term assets.'],
  ['The balance sheet shows a company:','On one date',['Over a full year','Only on payday','Only after tax'],'It is a snapshot, not a period.']],
 case:{title:'Northfield Bakery balance sheet (fictional)',scenario:'At year end, Northfield has cash $60,000; receivables $70,000; inventory $50,000; net PP&E $320,000; payables $40,000; accrued expenses $20,000; bank debt $200,000 (all long-term). Round ratios to 2 decimals.',
  items:[['Current assets ($)',ca,'$60,000 + $70,000 + $50,000.'],['Total assets ($)',ta,'$180,000 + $320,000.'],['Current liabilities ($)',cl,'$40,000 + $20,000.'],['Total liabilities ($)',tl,'$60,000 + $200,000.'],['Owners\' equity ($)',eq,'Assets $500,000 − liabilities $260,000.'],['Working capital ($)',ca-cl,'$180,000 − $60,000.'],['Net debt ($)',f.netDebt(Lb.debt,A.cash),'$200,000 − $60,000.'],['Current ratio (x)',R(f.currentRatio(ca,cl)),'$180,000 ÷ $60,000.'],['Debt-to-equity (x)',R(f.debtToEquity(Lb.debt,eq)),'$200,000 ÷ $240,000.']],
  w:['In 100 words or fewer: is Northfield financially safe in the short term? Use two numbers from the balance sheet.',[['conclusion',2,'Gives a clear answer, supported by liquidity (current ratio or working capital).'],['evidence',2,'Uses two correct numbers from the case.'],['caveat',2,'Notes a limitation, such as inventory not being cash or debt maturity unknown.']]]},
 x:{brief:'Build Northfield\'s balance sheet in Excel with assets in rows 4 to 8 (cash, receivables, inventory, net PP&E, total assets) and liabilities and equity in rows 10 to 16 (payables, accrued expenses, bank debt, total liabilities, equity, total liabilities and equity, check). Total assets and totals must be formulas. Equity is a formula: total assets minus total liabilities. Add a check cell that shows 0 when the sheet balances. Then change cash to $90,000 and confirm the check cell flags the imbalance if equity is typed in instead of calculated; restore cash to $60,000.',
   acc:'Total assets $500,000, total liabilities $260,000 and equity $240,000.',key:{sheet:'Model',cells:[{cell:'B8',label:'Total assets',expected:ta},{cell:'B13',label:'Total liabilities',expected:tl},{cell:'B14',label:'Equity',expected:eq}]}},
 exam:{title:'Balance sheet',items:[
  ['A company has cash $30,000, receivables $45,000, inventory $25,000, PP&E $200,000, payables $35,000 and debt $120,000. What is total assets ($)?',300000,'$30,000 + $45,000 + $25,000 + $200,000.'],
  ['Same company: what is equity ($)?',300000-155000,'Liabilities are $35,000 + $120,000 = $155,000; equity is $300,000 − $155,000.'],
  ['Same company: what is net debt ($)?',90000,'$120,000 − $30,000.'],
  ['Same company: what is working capital ($)? (Assume payables are the only current liability.)',65000,'Current assets $100,000 − current liabilities $35,000.'],
  ['Same company: what is the current ratio (x), to 2 decimals?',R(100000/35000),'$100,000 ÷ $35,000.']],
  w:['In 75 words or fewer: why does the balance sheet always balance?',[['logic',2,'Explains that assets are financed by liabilities or equity, so both sides are two views of the same resources.'],['example',2,'Gives an example, such as buying equipment with a loan, that keeps the equation balanced.']]]}});
}

// ---------- Day 4 ----------
{ const cfo=f.indirectCfo({ni:22500,da:30000,dAr:10000,dInv:5000,dAp:8000}), cfi=-40000, cff=-15000-5000, net=cfo+cfi+cff;
add(4,'The cash flow statement: where the cash went',{kind:'F',skills:['fnd.cash_flow'],
 obj:['Explain why profit and cash differ.','Build operating cash flow from net income using the indirect method.','Separate operating, investing and financing cash flows.'],
 teach:[
  'Profit is not cash. A bakery can sell $50,000 of cakes on credit and record revenue today, yet receive the cash next month. The cash flow statement tracks the actual movement of cash in a period and explains how the cash balance changed.',
  'It has three sections. Cash from operations (CFO) is cash generated by running the business. Cash from investing (CFI) covers buying and selling long-term assets, mainly capital expenditure (capex). Cash from financing (CFF) covers borrowing, repaying debt, issuing shares and paying dividends.',
  'The indirect method starts with net income and adjusts it. First add back non-cash charges such as depreciation, because they reduced profit but not cash. Then adjust for working capital: an increase in receivables or inventory uses cash, so subtract it; an increase in payables delays a payment, so add it.',
  'A useful rule: an increase in an asset is a use of cash, and an increase in a liability is a source of cash. Buying equipment (an asset) is a use. Taking a loan (a liability) is a source.',
  'The three sections add up to the net change in cash. Add that to the opening cash balance to get closing cash, which must match the balance sheet.',
  'Worked example: net income $50, D&A $20, receivables up $15, payables up $5. CFO = 50 + 20 − 15 + 5 = $60. Capex $30 gives CFI of −$30. A $10 loan repayment gives CFF of −$10. Net change in cash is +$20.'],
 kc:[
  ['Why does the cash flow statement add back depreciation?','It reduced profit but no cash left the business',['It is a cash inflow','It is a tax refund','It is a loan'],'Depreciation is a non-cash expense.'],
  ['An increase in accounts receivable during the year:','Reduces operating cash flow',['Increases operating cash flow','Has no effect on cash','Is a financing inflow'],'Customers have not yet paid, so cash is tied up.'],
  ['An increase in accounts payable:','Increases operating cash flow',['Reduces operating cash flow','Is an investing outflow','Reduces net income'],'The company has kept cash by delaying supplier payments.'],
  ['Purchasing a delivery van is classified as:','Investing',['Operating','Financing','Revenue'],'Capex is a cash flow from investing.'],
  ['Paying a dividend is classified as:','Financing',['Operating','Investing','Gross profit'],'Dividends are payments to owners, a financing flow.'],
  ['A company shows a profit but its cash fell. A likely reason is:','Receivables and inventory grew or it spent heavily on capex',['Revenue was zero','Depreciation was negative','Equity is always cash'],'Growth in working capital and capex both use cash.'],
  ['Net change in cash equals:','CFO + CFI + CFF',['CFO − CFI − CFF','Net income only','EBITDA − capex only'],'The three sections together explain the change in cash.']],
 case:{title:'Northfield Bakery cash flow (fictional)',scenario:'Net income $22,500; depreciation $30,000. Receivables rose $10,000, inventory rose $5,000 and payables rose $8,000. Capex was $40,000. The bakery repaid $15,000 of bank debt and paid $5,000 of dividends. Opening cash was $74,500.',
  items:[['Cash from operations ($)',cfo,'22,500 + 30,000 − 10,000 − 5,000 + 8,000.'],['Cash from investing ($)',cfi,'Capex of $40,000 is an outflow.'],['Cash from financing ($)',cff,'−$15,000 − $5,000.'],['Net change in cash ($)',net,'45,500 − 40,000 − 20,000.'],['Closing cash ($)',74500+net,'$74,500 − $14,500.'],['Operating cash flow minus net income ($)',cfo-22500,'$45,500 − $22,500: depreciation and the payables increase outweigh the receivables and inventory build.'],['Free cash flow (CFO minus capex) ($)',cfo-40000,'$45,500 − $40,000.']],
  w:['In 100 words or fewer: Northfield earned a profit but its cash fell. Explain why and suggest one action.',[['explanation',2,'Explains using capex, debt repayment, dividends and working capital with numbers.'],['action',2,'Suggests a specific, realistic action such as slowing capex or collecting receivables faster.'],['clarity',2,'Concise and clear, answer first.']]]},
 x:{brief:'Build Northfield\'s cash flow statement in Excel. Put the inputs (net income, depreciation, changes in receivables, inventory and payables, capex, debt repayment, dividends, opening cash) in blue input cells. Calculate cash from operations, investing and financing, net change in cash and closing cash with formulas. Then change the receivables increase from $10,000 to $25,000, note closing cash, and restore $10,000.',
   acc:'Cash from operations is $45,500 and closing cash is $60,000.',key:{sheet:'Model',cells:[{cell:'B14',label:'Cash from operations',expected:cfo},{cell:'B22',label:'Closing cash',expected:74500+net}]},scenario:{receivablesIncrease:25000,expectedClosingCash:74500+net-15000}},
 exam:{title:'Cash flow',items:[
  ['Net income $90,000; D&A $25,000; receivables up $12,000; inventory down $4,000; payables up $6,000. What is cash from operations ($)?',f.indirectCfo({ni:90000,da:25000,dAr:12000,dInv:-4000,dAp:6000}),'90,000 + 25,000 − 12,000 + 4,000 + 6,000.'],
  ['Same company buys equipment for $60,000. What is cash from investing ($)?',-60000,'Capex is an outflow.'],
  ['Same company borrows $40,000 and pays $10,000 in dividends. What is cash from financing ($)?',30000,'+$40,000 − $10,000.'],
  ['What is the net change in cash ($)?',f.indirectCfo({ni:90000,da:25000,dAr:12000,dInv:-4000,dAp:6000})-60000+30000,'CFO $113,000 − $60,000 + $30,000.'],
  ['If opening cash was $50,000, what is closing cash ($)?',50000+f.indirectCfo({ni:90000,da:25000,dAr:12000,dInv:-4000,dAp:6000})-60000+30000,'$50,000 + $83,000.']],
  w:['In 75 words or fewer: explain the difference between profit and cash flow with one example.',[['difference',2,'Explains that profit includes non-cash items and timing, while cash flow tracks actual cash movements.'],['example',2,'Gives a correct example such as credit sales, depreciation or capex.']]]}});
}

// ---------- Day 5 ----------
{ const open={cash:60000,ar:70000,inv:50000,ppe:320000,ap:40000,accr:20000,debt:200000,cap:100000,re:140000};
  const y={ni:39000,div:9000,da:30000,capex:45000,dAr:8000,dInv:4000,dAp:6000,repay:20000};
  const cfo=f.indirectCfo({ni:y.ni,da:y.da,dAr:y.dAr,dInv:y.dInv,dAp:y.dAp}), cfi=-y.capex, cff=-y.repay-y.div, net=cfo+cfi+cff;
  const c={cash:open.cash+net,ar:open.ar+y.dAr,inv:open.inv+y.dInv,ppe:open.ppe+y.capex-y.da,ap:open.ap+y.dAp,accr:open.accr,debt:open.debt-y.repay,re:f.retainedEarningsEnd(open.re,y.ni,y.div)};
  const ta=c.cash+c.ar+c.inv+c.ppe, tle=c.ap+c.accr+c.debt+open.cap+c.re;
add(5,'How the three statements connect',{kind:'F',skills:['fnd.three_statements'],
 obj:['Roll a balance sheet forward one year using the income statement and cash flow statement.','Explain where net income, depreciation and capex show up on each statement.','Use the balance check to find errors.'],
 teach:[
  'The three statements are not separate documents. They are three views of the same business, and every number flows from one to another. Understanding the links is what turns accounting into a financial model.',
  'Net income flows from the income statement into retained earnings on the balance sheet: closing retained earnings equal opening retained earnings plus net income minus dividends. Net income is also the first line of the cash flow statement.',
  'Depreciation reduces profit on the income statement, is added back on the cash flow statement, and reduces PP&E on the balance sheet. Capex is an outflow on the cash flow statement and increases PP&E. So closing PP&E equals opening PP&E plus capex minus depreciation.',
  'Working capital items link the balance sheet to cash flow. If receivables rise by $8,000, the balance sheet shows $8,000 more receivables and the cash flow statement shows an $8,000 reduction in operating cash flow. Debt repayments reduce debt on the balance sheet and appear in financing cash flow.',
  'Closing cash from the cash flow statement becomes cash on the balance sheet. If everything is linked correctly, total assets equal total liabilities plus equity. If they do not, something is wrong: this balance check is the first test of every model.',
  'Worked example: opening PP&E $100, capex $20, depreciation $10, so closing PP&E $110. Opening retained earnings $50, net income $15, dividends $5, so closing retained earnings $60.'],
 kc:[
  ['Closing retained earnings equal:','Opening retained earnings + net income − dividends',['Opening retained earnings + revenue','Net income + depreciation','Opening retained earnings − net income'],'Profit not paid out stays in the business.'],
  ['Closing PP&E equals:','Opening PP&E + capex − depreciation',['Opening PP&E − capex + depreciation','Opening PP&E + net income','Opening PP&E + dividends'],'Capex adds to the asset and depreciation uses it up.'],
  ['Where does closing cash on the balance sheet come from?','The cash flow statement',['The income statement only','Retained earnings','Accounts payable'],'Opening cash plus the net change in cash from the cash flow statement.'],
  ['An increase in inventory appears as:','A higher asset and a reduction in operating cash flow',['A lower asset and higher cash flow','A financing inflow','A higher liability'],'Cash is tied up in stock.'],
  ['If total assets do not equal liabilities plus equity in a model, you should:','Find the link that was missed or broken',['Plug the difference into cash','Delete the check','Ignore it if it is small'],'An imbalance signals an error; plugging hides it.'],
  ['Debt repayment changes:','Debt on the balance sheet and financing cash flow',['Revenue and COGS','Net income only','Receivables'],'It reduces the debt balance and uses cash.']],
 case:{title:'Roll Northfield forward (fictional)',scenario:'Opening balance sheet: cash $60,000, receivables $70,000, inventory $50,000, PP&E $320,000; payables $40,000, accrued $20,000, debt $200,000, share capital $100,000, retained earnings $140,000. This year: net income $39,000, dividends $9,000, depreciation $30,000, capex $45,000, receivables +$8,000, inventory +$4,000, payables +$6,000, debt repaid $20,000.',
  items:[['Closing retained earnings ($)',c.re,'$140,000 + $39,000 − $9,000.'],['Closing PP&E ($)',c.ppe,'$320,000 + $45,000 − $30,000.'],['Cash from operations ($)',cfo,'39,000 + 30,000 − 8,000 − 4,000 + 6,000.'],['Closing cash ($)',c.cash,'$60,000 + 63,000 − 45,000 − 29,000.'],['Closing total assets ($)',ta,'Cash $49,000 + receivables $78,000 + inventory $54,000 + PP&E $335,000.'],['Closing total liabilities and equity ($)',tle,'Payables $46,000 + accrued $20,000 + debt $180,000 + capital $100,000 + retained earnings $170,000.'],['Balance check: assets minus liabilities and equity ($)',ta-tle,'Both sides equal $516,000, so the check is zero.']],
  w:['In 100 words or fewer: explain how a $45,000 purchase of equipment shows up on each of the three statements this year.',[['statements',2,'Correctly places capex on the cash flow statement, PP&E on the balance sheet, and depreciation (not the purchase) on the income statement.'],['links',2,'Explains that PP&E rises by capex minus depreciation and cash falls by the full purchase price.'],['clarity',2,'Concise and clear.']]]},
 x:{brief:'Build a one-year roll-forward in Excel. Put opening balances and the year\'s activity in blue input cells. Calculate closing receivables, inventory, PP&E, payables, debt and retained earnings with formulas, calculate the cash flow statement, link closing cash to the balance sheet, and add a check row that equals 0. Then change capex to $65,000 without changing anything else and confirm the check still equals 0; restore $45,000.',
   acc:'Closing cash is $49,000, total assets $516,000 and the balance check is 0.',key:{sheet:'Model',cells:[{cell:'B30',label:'Closing cash',expected:c.cash},{cell:'B34',label:'Total assets',expected:ta},{cell:'B40',label:'Balance check',expected:0}]}},
 exam:{title:'Linking the statements',items:[
  ['Opening retained earnings $80,000; net income $30,000; dividends $12,000. Closing retained earnings ($)?',98000,'$80,000 + $30,000 − $12,000.'],
  ['Opening PP&E $250,000; capex $60,000; depreciation $40,000. Closing PP&E ($)?',270000,'$250,000 + $60,000 − $40,000.'],
  ['Receivables rise $15,000 and payables rise $9,000. What is the effect on operating cash flow ($)?',-6000,'−$15,000 + $9,000.'],
  ['Opening debt $300,000; repayment $50,000; new borrowing $20,000. Closing debt ($)?',270000,'$300,000 − $50,000 + $20,000.'],
  ['Opening cash $40,000; CFO $70,000; CFI −$55,000; CFF −$20,000. Closing cash ($)?',35000,'$40,000 + $70,000 − $55,000 − $20,000.']],
  w:['In 75 words or fewer: why is a balance check useful, and why is it wrong to fix an imbalance by adjusting cash?',[['purpose',2,'Explains the check flags broken links or errors.'],['plug',2,'Explains that plugging cash hides the error and makes the model unreliable.']]]}});
}

// ---------- Day 6 ----------
{ const nper=(pvAmt,fvAmt,r)=>Math.log(fvAmt/pvAmt)/Math.log(1+r);
add(6,'The time value of money: future and present value',{kind:'F',skills:['fnd.tvm'],
 obj:['Explain why a dollar today is worth more than a dollar later.','Compute future value and present value of a single cash flow.','Solve for the rate or the number of years.'],
 teach:[
  'A dollar today is worth more than a dollar next year because today\'s dollar can be invested and earn a return, and because waiting carries risk and inflation. This idea, the time value of money, sits underneath almost everything in finance: loans, bonds, valuation, and investment decisions.',
  'Future value (FV) is what money today will grow to. With an annual rate r over n years, FV = PV × (1 + r)^n. The growth compounds: each year\'s interest earns interest in later years. $1,000 at 5% for 3 years is $1,000 × 1.05³ = $1,157.63.',
  'Present value (PV) is the reverse: what a future amount is worth today. PV = FV ÷ (1 + r)^n. The rate used to go backwards is called the discount rate. The higher the rate, or the further away the cash, the smaller the present value.',
  'You can solve for the other variables too. The rate that grows PV into FV over n years is (FV ÷ PV)^(1/n) − 1. The number of years it takes is ln(FV ÷ PV) ÷ ln(1 + r). A quick mental shortcut, the rule of 72, says money doubles in roughly 72 divided by the percentage rate years.',
  'Timing matters in every comparison. You can only compare cash flows by moving them to the same date. Never add dollars from different years directly; discount or compound them first.',
  'Worked example: what is $5,000 received in 4 years worth today at 8%? PV = 5,000 ÷ 1.08⁴ = 5,000 ÷ 1.3605 = $3,675.15.'],
 kc:[
  ['Future value of a single sum is calculated as:','PV × (1 + r)^n',['PV ÷ (1 + r)^n','PV × r × n','PV + r × n'],'Compounding multiplies by (1 + r) each year.'],
  ['Present value of a future amount is calculated as:','FV ÷ (1 + r)^n',['FV × (1 + r)^n','FV × r','FV − r × n'],'Discounting divides by the growth factor.'],
  ['If the discount rate rises, the present value of a future payment:','Falls',['Rises','Stays the same','Becomes negative'],'A higher rate makes later cash less valuable today.'],
  ['The same payment received later has a:','Lower present value',['Higher present value','Same present value','Negative present value'],'More years of discounting reduce its value.'],
  ['Using the rule of 72, money at 6% roughly doubles in:','12 years',['6 years','72 years','36 years'],'72 ÷ 6 = 12.'],
  ['Why should you not add $100 received today and $100 received in five years directly?','They are at different points in time',['They are in different currencies','Because $100 is too small','Because interest is illegal'],'Cash flows must be moved to the same date first.']],
 case:{title:'Saving for a delivery van (fictional)',scenario:'Northfield plans to buy a van in 5 years. Round money to 2 decimals and rates to 2 decimals.',
  items:[['Future value of $20,000 invested today at 6% for 5 years ($)',R(f.fv(20000,.06,5)),'$20,000 × 1.06⁵.'],['Present value of $35,000 needed in 5 years at 6% ($)',R(f.pv(35000,.06,5)),'$35,000 ÷ 1.06⁵.'],['Rate needed to grow $25,000 into $35,000 in 5 years (%)',P(f.cagr(25000,35000,5)),'(35,000 ÷ 25,000)^(1/5) − 1.'],['Years for $20,000 to grow to $35,000 at 6% (years)',R(nper(20000,35000,.06)),'ln(1.75) ÷ ln(1.06).'],['Present value of $35,000 in 5 years at 9% ($)',R(f.pv(35000,.09,5)),'$35,000 ÷ 1.09⁵.'],['Rule of 72: years to double at 9% (years)',R(f.ruleOf72(9)),'72 ÷ 9.'],['Future value of $20,000 at 6% for 10 years ($)',R(f.fv(20000,.06,10)),'$20,000 × 1.06¹⁰.']],
  w:['In 100 words or fewer: your colleague says the van will cost $35,000 in 5 years so you only need to save $35,000 today. Explain the error and what you would say.',[['error',2,'Explains that money today can earn a return, so less than $35,000 is needed.'],['number',2,'Uses the present value figure at an assumed rate.'],['assumption',2,'States the rate assumption and its sensitivity.']]]},
 x:{brief:'Build a future value and present value calculator in Excel. Inputs in blue: amount, rate, years. Compute FV and PV with formulas (not the FV and PV functions on the first pass), then check them against the FV() and PV() functions. Add a table of present values of $35,000 received in 1 to 10 years at 6%. Then change the rate to 9% and note the PV in year 5; restore 6%.',
   acc:'PV of $35,000 in 5 years at 6% is $26,153.20 and FV of $20,000 at 6% for 5 years is $26,764.51.',key:{sheet:'Model',cells:[{cell:'B8',label:'FV',expected:R(f.fv(20000,.06,5))},{cell:'B9',label:'PV',expected:R(f.pv(35000,.06,5))}]},scenario:{rate:.09,expectedPv:R(f.pv(35000,.09,5))}},
 exam:{title:'Time value of money',items:[
  ['What is the future value of $8,000 at 7% for 6 years ($)?',R(f.fv(8000,.07,6)),'$8,000 × 1.07⁶.'],
  ['What is the present value of $12,000 received in 4 years at 5% ($)?',R(f.pv(12000,.05,4)),'$12,000 ÷ 1.05⁴.'],
  ['At what annual rate does $5,000 grow to $8,000 in 8 years (%)?',P(f.cagr(5000,8000,8)),'(8,000 ÷ 5,000)^(1/8) − 1.'],
  ['How many years for money to double at 8% (years), to 2 decimals?',R(nper(1,2,.08)),'ln 2 ÷ ln 1.08.']],
  w:['In 75 words or fewer: explain why present value falls when the discount rate rises.',[['mechanism',2,'Explains that a higher rate means each future dollar is divided by a larger growth factor.'],['intuition',2,'Gives intuition, such as a higher opportunity cost or risk making later cash worth less.']]]}});
}

// ---------- Day 7 ----------
{ add(7,'Annuities and perpetuities',{kind:'F',skills:['fnd.annuities'],
 obj:['Value a stream of equal payments with the annuity formula.','Value a perpetuity and a growing perpetuity.','Tell ordinary annuities from annuities due.'],
 teach:[
  'Many cash flows come as a stream of equal payments: rent, loan repayments, lease payments, a pension. Valuing each payment separately works but is slow. The annuity formula does it in one step.',
  'The present value of an ordinary annuity (payments at the end of each period) is PV = payment × [1 − (1 + r)^−n] ÷ r. The future value is payment × [(1 + r)^n − 1] ÷ r. For an annuity due, where payments are at the start of each period, multiply the ordinary annuity value by (1 + r).',
  'A perpetuity is a payment that continues forever. Its present value is simply payment ÷ r. A perpetuity of $50 a year at 5% is worth $1,000. It seems odd that an infinite stream has a finite value, but distant payments are discounted so heavily they add almost nothing.',
  'A growing perpetuity has a first payment that grows at rate g every year. Its present value is first payment ÷ (r − g), which only works if r is greater than g. This formula is the backbone of terminal value in valuation, which you will use in later modules.',
  'Always check the timing: when is the first payment, and how often are payments made? A monthly payment needs a monthly rate and the number of months. Mixing annual rates with monthly payments is a common error.',
  'Worked example: a lease pays $1,200 a year for 5 years, discount rate 8%. PV = 1,200 × [1 − 1.08⁻⁵] ÷ 0.08 = 1,200 × 3.9927 = $4,791.25.'],
 kc:[
  ['An ordinary annuity pays:','At the end of each period',['At the start of each period','Only once','Forever'],'This is the standard assumption in the formula.'],
  ['The present value of a perpetuity is:','Payment ÷ r',['Payment × r','Payment × n','Payment ÷ n'],'The infinite stream collapses to payment over the rate.'],
  ['The growing perpetuity formula requires that:','The discount rate exceeds the growth rate',['Growth exceeds the discount rate','Payments are monthly','The first payment is zero'],'Otherwise the value would be infinite or negative.'],
  ['To convert an ordinary annuity value to an annuity due, you:','Multiply by (1 + r)',['Divide by (1 + r)','Subtract the payment','Add r'],'Each payment arrives one period earlier.'],
  ['For monthly payments, you should use:','A monthly rate and number of months',['An annual rate and number of years','Any rate you like','Only the number of payments'],'Rate and periods must match the payment frequency.'],
  ['A perpetuity of $100 at 4% is worth:','$2,500',['$400','$4','$25'],'$100 ÷ 0.04 = $2,500.']],
 case:{title:'Leasing a bakery oven (fictional)',scenario:'Northfield is offered an oven lease. Round to 2 decimals.',
  items:[['PV of $6,000 a year for 8 years at 7% (ordinary annuity) ($)',R(f.pvAnnuity(6000,.07,8)),'$6,000 × [1 − 1.07⁻⁸] ÷ 0.07.'],['FV of $6,000 a year for 8 years at 7% ($)',R(f.fvAnnuity(6000,.07,8)),'$6,000 × (1.07⁸ − 1) ÷ 0.07.'],['PV of the same payments if made at the start of each year (annuity due) ($)',R(f.pvAnnuityDue(6000,.07,8)),'Ordinary annuity value × 1.07.'],['PV of a perpetuity of $6,000 a year at 7% ($)',R(f.pvPerpetuity(6000,.07)),'$6,000 ÷ 0.07.'],['PV of a growing perpetuity: first payment $6,000, growth 2%, rate 7% ($)',R(f.pvGrowingPerpetuity(6000,.07,.02)),'$6,000 ÷ (0.07 − 0.02).'],['Monthly rate equal to 7% per year, compounded monthly (%)',R(7/12,4),'7% ÷ 12.'],['PV of $500 a month for 24 months at 12% a year, 1% a month ($)',R(f.pvAnnuity(500,.01,24)),'$500 × [1 − 1.01⁻²⁴] ÷ 0.01.']],
  w:['In 100 words or fewer: the oven can be bought for $40,000 or leased for $6,000 a year for 8 years. What would you need to know to decide, beyond the PV of the lease?',[['value',2,'Compares the PV of lease payments with the purchase price.'],['factors',2,'Names relevant factors such as residual value, maintenance, taxes and financing cost.'],['rate',2,'Notes the discount rate choice drives the answer.']]]},
 x:{brief:'Build an annuity valuation sheet in Excel. Inputs in blue: payment, rate, number of years. Calculate the present value of an ordinary annuity and an annuity due using your own formulas, then verify with the PV function. Add a table of annuity PV for rates 5%, 6%, 7%, 8% and 9%. Then change the number of years to 10 and note the PV at 7%; restore 8.',
   acc:'PV of $6,000 a year for 8 years at 7% is $35,827.79.',key:{sheet:'Model',cells:[{cell:'B8',label:'Ordinary annuity PV',expected:R(f.pvAnnuity(6000,.07,8))},{cell:'B9',label:'Annuity due PV',expected:R(f.pvAnnuityDue(6000,.07,8))}]},scenario:{years:10,expectedPv:R(f.pvAnnuity(6000,.07,10))}},
 exam:{title:'Annuities',items:[
  ['PV of $2,000 a year for 6 years at 6% ($)?',R(f.pvAnnuity(2000,.06,6)),'$2,000 × [1 − 1.06⁻⁶] ÷ 0.06.'],
  ['FV of $2,000 a year for 6 years at 6% ($)?',R(f.fvAnnuity(2000,.06,6)),'$2,000 × (1.06⁶ − 1) ÷ 0.06.'],
  ['PV of a perpetuity of $900 a year at 4.5% ($)?',R(f.pvPerpetuity(900,.045)),'$900 ÷ 0.045.'],
  ['PV of a growing perpetuity: first payment $1,000, growth 3%, rate 8% ($)?',R(f.pvGrowingPerpetuity(1000,.08,.03)),'$1,000 ÷ 0.05.']],
  w:['In 75 words or fewer: why does a perpetuity have a finite value?',[['reasoning',2,'Explains that payments far in the future are discounted so heavily that the total converges.'],['example',2,'Gives or uses a correct example such as $50 at 5% worth $1,000.']]]}});
}

// ---------- Day 8 ----------
{ add(8,'Interest rates: nominal, effective and real',{kind:'F',skills:['fnd.rates'],
 obj:['Convert a nominal rate to an effective annual rate.','Compare loans with different compounding.','Find the real rate after inflation.'],
 teach:[
  'Two loans can both be advertised at 12% and cost different amounts. The reason is compounding frequency. The stated or nominal rate does not tell you the true annual cost until you know how often interest is added.',
  'The effective annual rate (EAR) is the rate you actually earn or pay over a year: EAR = (1 + nominal ÷ m)^m − 1, where m is the number of compounding periods per year. A 12% nominal rate compounded monthly has an EAR of (1.01)^12 − 1 = 12.68%.',
  'More frequent compounding raises the effective rate, with a limit: continuous compounding gives EAR = e^nominal − 1. For decisions, always compare EARs, not nominal rates.',
  'A real interest rate adjusts for inflation. The nominal rate says how many more dollars you have; the real rate says how much more you can buy. The exact relation is (1 + real) = (1 + nominal) ÷ (1 + inflation). With 8% nominal and 3% inflation, the real rate is 4.85%, not exactly 5%.',
  'Good habits: write down the compounding period, convert rates to the period of the cash flows, and keep real and nominal separate. Discounting nominal cash flows at a real rate (or the reverse) is a classic mistake.',
  'Worked example: a card charges 1.5% a month. The EAR is 1.015¹² − 1 = 19.56%, well above the nominal 18% (1.5% × 12).'],
 kc:[
  ['The effective annual rate (EAR) is:','The rate actually earned or paid over a year after compounding',['Always the same as the nominal rate','The monthly rate × 12','The inflation rate'],'EAR includes the effect of compounding.'],
  ['For the same nominal rate, more frequent compounding gives:','A higher EAR',['A lower EAR','The same EAR','A negative EAR'],'Interest earns interest sooner.'],
  ['Which should you use to compare two loans?','EAR',['Nominal rate','Loan size','Lender name'],'EAR puts loans on the same footing.'],
  ['A real interest rate adjusts for:','Inflation',['Taxes only','Compounding','Credit risk'],'It measures purchasing power growth.'],
  ['Nominal cash flows should be discounted using:','A nominal rate',['A real rate','Any rate','The inflation rate alone'],'Keep real with real and nominal with nominal.'],
  ['A card charging 2% a month has an EAR that is:','Above 24%',['Exactly 24%','Below 24%','Zero'],'2% × 12 = 24% is only the nominal rate; compounding makes the EAR higher.']],
 case:{title:'Comparing two loans (fictional)',scenario:'Northfield compares loan offers. Round percentages to 2 decimals.',
  items:[['EAR of 12% nominal compounded monthly (%)',P(f.effectiveRate(.12,12)),'(1 + 0.12/12)¹² − 1.'],['EAR of 12% nominal compounded quarterly (%)',P(f.effectiveRate(.12,4)),'(1 + 0.12/4)⁴ − 1.'],['EAR of 12% nominal compounded daily, 365 days (%)',P(f.effectiveRate(.12,365)),'(1 + 0.12/365)³⁶⁵ − 1.'],['EAR of 12% compounded continuously (%)',P(f.continuousRate(.12)),'e^0.12 − 1.'],['Real rate: 9% nominal, 4% inflation (%)',P(f.realRate(.09,.04)),'(1.09 ÷ 1.04) − 1.'],['EAR of a card at 1.8% per month (%)',P(f.effectiveRate(.018*12,12)),'1.018¹² − 1.'],['Nominal annual rate (monthly rate × 12) of a 1.8% monthly card (%)',21.6,'1.8% × 12.']],
  w:['In 100 words or fewer: Lender A offers 12.0% compounded monthly; Lender B offers 12.2% compounded annually. Which is cheaper and why?',[['answer',2,'Chooses Lender B, because its EAR of 12.20% is lower than Lender A\'s EAR of 12.68%.'],['numbers',2,'Shows both EARs.'],['takeaway',2,'States the general lesson to compare EARs.']]]},
 x:{brief:'Build an interest-rate converter in Excel. Inputs in blue: nominal rate and compounding periods per year. Calculate the EAR with your own formula and verify with the EFFECT function. Add a table of EARs for compounding annually, semi-annually, quarterly, monthly and daily at 12%. Add inflation as an input and calculate the real rate. Then change the nominal rate to 18% and note the monthly EAR; restore 12%.',
   acc:'EAR at 12% compounded monthly is 12.68%; real rate at 9% nominal and 4% inflation is 4.81%.',key:{sheet:'Model',cells:[{cell:'B8',label:'EAR',expected:f.effectiveRate(.12,12),tolerance:{abs:0.0001}},{cell:'B12',label:'Real rate',expected:f.realRate(.09,.04),tolerance:{abs:0.0001}}]},scenario:{nominal:.18,expectedEar:f.effectiveRate(.18,12)}},
 exam:{title:'Interest rates',items:[
  ['EAR of 10% compounded semi-annually (%)?',P(f.effectiveRate(.10,2)),'(1.05)² − 1.'],
  ['EAR of 6% compounded monthly (%), to 2 decimals?',P(f.effectiveRate(.06,12)),'(1.005)¹² − 1.'],
  ['Real rate with 7% nominal and 2% inflation (%)?',P(f.realRate(.07,.02)),'1.07 ÷ 1.02 − 1.'],
  ['A card charges 1.25% per month. What is the EAR (%)?',P(f.effectiveRate(.15,12)),'1.0125¹² − 1.']],
  w:['In 75 words or fewer: why should real cash flows be discounted at a real rate?',[['consistency',2,'Explains that cash flows and rates must both include (or both exclude) inflation.'],['consequence',2,'Explains the error that results from mixing them, such as undervaluing or overvaluing.']]]}});
}

// ---------- Day 9 ----------
{ const P0=120000, r=.06/12, n=120, pay=f.pmt(P0,r,n), sch=f.loanSchedule(P0,r,n), pay15=f.pmt(P0,r,180);
add(9,'Loans and amortization',{kind:'F',skills:['fnd.loans'],
 obj:['Calculate the level payment on an amortizing loan.','Split each payment into interest and principal.','Read a loan balance after any number of payments.'],
 teach:[
  'Most business and mortgage loans are amortizing: the borrower makes equal payments each period, and each payment covers the interest owed plus some principal. Early payments are mostly interest; later payments are mostly principal.',
  'The level payment is the payment that makes the present value of all payments equal to the amount borrowed. Using the annuity formula, payment = loan × r ÷ [1 − (1 + r)^−n], where r is the rate per payment period and n is the number of payments.',
  'To build a schedule, take the opening balance each period. Interest is the balance times the periodic rate. Principal repaid is the payment minus interest. The closing balance is the opening balance minus principal. The last payment brings the balance to zero.',
  'A longer term lowers the payment but raises total interest, because the balance stays outstanding longer. This trade-off is behind many financing decisions: cash flow now versus total cost.',
  'Always convert the rate to the period of the payments. A 6% annual rate with monthly payments is 0.5% a month. Total interest paid equals total payments minus the amount borrowed.',
  'Worked example: a $10,000 loan at 12% a year, paid monthly for 12 months. The monthly rate is 1%. The payment is $888.49. The first month\'s interest is $100, so $788.49 of principal is repaid, and the balance falls to $9,211.51.'],
 kc:[
  ['In an amortizing loan, each payment covers:','Interest owed plus some principal',['Only principal','Only interest','Only fees'],'Payments reduce the balance over time.'],
  ['Interest in a month equals:','Opening balance × monthly rate',['Payment × rate','Original loan × rate for all months','Closing balance ÷ n'],'Interest accrues on what is still owed.'],
  ['As the loan ages, the interest part of each payment:','Falls',['Rises','Stays the same','Becomes negative'],'The balance falls, so interest falls.'],
  ['Extending the term of a loan usually:','Lowers the payment and raises total interest',['Raises both','Lowers both','Does not change either'],'More time means smaller payments but more interest.'],
  ['For monthly payments on a 6% annual loan, the rate to use is:','0.5% per month',['6% per month','12% per month','0.06% per month'],'Divide the annual rate by 12 for a nominal monthly rate.'],
  ['The balance after the final scheduled payment is:','Zero',['The original loan','The last interest charge','Negative'],'A fully amortizing loan is repaid by the last payment.']],
 case:{title:'Equipment loan (fictional)',scenario:'Northfield borrows $120,000 for equipment at 6% a year, repaid in 120 equal monthly payments. Round money to 2 decimals.',
  items:[['Monthly payment ($)',R(pay),'$120,000 × 0.005 ÷ [1 − 1.005⁻¹²⁰].'],['Interest in month 1 ($)',R(sch[0].interest),'$120,000 × 0.5%.'],['Principal repaid in month 1 ($)',R(sch[0].principal),'Payment minus month-1 interest.'],['Balance after month 1 ($)',R(sch[0].balance),'$120,000 minus month-1 principal.'],['Balance after 12 payments ($)',R(sch[11].balance),'From the amortization schedule.'],['Total interest over the life of the loan ($)',R(pay*n-P0),'Payment × 120 minus $120,000.'],['Monthly payment if the term were 15 years ($)',R(pay15),'$120,000 × 0.005 ÷ [1 − 1.005⁻¹⁸⁰].'],['Extra total interest from the 15-year term versus 10 years ($)',R(pay15*180-P0-(pay*n-P0)),'Total interest at 15 years minus total interest at 10 years.']],
  w:['In 100 words or fewer: should Northfield choose the 10-year or 15-year term? State what you would check first.',[['trade-off',2,'Explains the payment versus total interest trade-off with numbers.'],['recommendation',2,'Gives a clear recommendation tied to cash flow and risk.'],['check',2,'Names a sensible first check such as monthly free cash flow, prepayment terms or equipment life.']]]},
 x:{brief:'Build a loan amortization schedule in Excel for 120 months. Inputs in blue: loan amount, annual rate, term in years. Calculate the monthly payment with your own formula and verify with PMT. Build the schedule with columns for month, opening balance, payment, interest, principal and closing balance, all as formulas, and a check that the final balance is zero. Then change the term to 15 years and note the payment; restore 10 years.',
   acc:'Monthly payment is $1,332.25 and the balance after 12 payments is $110,967.33.',key:{sheet:'Model',cells:[{cell:'B8',label:'Monthly payment',expected:R(pay)}]},scenario:{years:15,expectedPayment:R(pay15)}},
 exam:{title:'Loans',items:[
  ['A $50,000 loan at 8% a year is repaid in 60 equal monthly payments. What is the monthly payment ($)?',R(f.pmt(50000,.08/12,60)),'$50,000 × (0.08/12) ÷ [1 − (1 + 0.08/12)⁻⁶⁰].'],
  ['Same loan: how much interest is in the first payment ($)?',R(50000*.08/12),'$50,000 × 0.6667%.'],
  ['Same loan: total interest paid over 60 months ($)?',R(f.pmt(50000,.08/12,60)*60-50000),'Payment × 60 − $50,000.'],
  ['A $30,000 loan at 12% a year over 12 months. What is the monthly payment ($)?',R(f.pmt(30000,.01,12)),'$30,000 × 0.01 ÷ [1 − 1.01⁻¹²].']],
  w:['In 75 words or fewer: why does most of the early payment on a long loan go to interest?',[['mechanism',2,'Explains interest is charged on the large outstanding balance.'],['consequence',2,'Explains that principal repayment accelerates later, and what that means for early prepayment.']]]}});
}

// ---------- Day 10 ----------
{ const cfs=[-250000,80000,90000,100000,70000];
add(10,'Net present value',{kind:'F',skills:['fnd.npv'],
 obj:['Calculate NPV for a project with uneven cash flows.','Apply the NPV decision rule.','Test how the answer changes with the discount rate.'],
 teach:[
  'Net present value is the main tool for deciding whether an investment creates value. NPV discounts every cash flow, inflow and outflow, back to today at a rate that reflects the risk of the project, then adds them up.',
  'The formula is NPV = sum of cash flow in year t ÷ (1 + r)^t, with the initial investment (a negative number) at year 0. A positive NPV means the project earns more than the required return and adds value. A negative NPV means it earns less.',
  'The decision rule is simple: accept projects with NPV above zero and reject those below. If you must choose between projects, pick the one with the higher NPV. Because NPV is in dollars of value today, it can be added across projects.',
  'The discount rate is the required return, often the company\'s cost of capital adjusted for project risk. NPV falls as the rate rises. If a conclusion flips at a rate you think is plausible, the project is fragile.',
  'Use cash flows, not accounting profit. Include capex and working capital, exclude depreciation as an expense (it is not cash) but include its tax effect when relevant, and ignore sunk costs that cannot be recovered.',
  'Worked example: invest $100, receive $60 in year 1 and $60 in year 2, rate 10%. NPV = −100 + 60 ÷ 1.10 + 60 ÷ 1.10² = −100 + 54.55 + 49.59 = +$4.13. Accept.'],
 kc:[
  ['A project with a positive NPV:','Earns more than the required return and adds value',['Always has the highest cash flows','Should be rejected','Has an IRR of zero'],'Positive NPV means value creation at the chosen rate.'],
  ['NPV discounts cash flows using:','The required return for the project\'s risk',['The inflation rate only','The loan rate only','Zero'],'The discount rate reflects the opportunity cost of capital.'],
  ['When the discount rate rises, the NPV of a typical project:','Falls',['Rises','Stays the same','Becomes infinite'],'Later inflows lose more value.'],
  ['Which should be excluded from project cash flows?','Sunk costs already spent',['Capex','Working capital investment','Cash revenue'],'Sunk costs cannot be changed by the decision.'],
  ['When choosing between two projects you can only do one of, you should generally pick:','The higher NPV',['The lower NPV','The shorter project','The larger investment'],'NPV measures total value created.'],
  ['The initial investment in an NPV calculation is entered as:','A negative cash flow at time 0',['A positive cash flow','A year 1 flow','Zero'],'It is cash leaving the business today.']],
 case:{title:'A new production line (fictional)',scenario:'Northfield considers a $250,000 production line. Expected cash flows: $80,000, $90,000, $100,000 and $70,000 in years 1 to 4. Required return 10%. Round to 2 decimals.',
  items:[['PV of the year-1 cash flow ($)',R(f.pv(80000,.10,1)),'$80,000 ÷ 1.10.'],['PV of all four inflows ($)',R(f.npv(.10,cfs)+250000),'Sum of discounted inflows.'],['NPV at 10% ($)',R(f.npv(.10,cfs)),'PV of inflows minus $250,000.'],['NPV at 15% ($)',R(f.npv(.15,cfs)),'Same flows at 15%.'],['NPV at 20% ($)',R(f.npv(.20,cfs)),'Same flows at 20%.'],['Profitability index at 10% (x)',R(f.profitabilityIndex(.10,cfs),3),'PV of inflows ÷ investment.'],['NPV at 10% if year 4 cash flow falls to $40,000 ($)',R(f.npv(.10,[-250000,80000,90000,100000,40000])),'Lower year-4 inflow reduces PV.']],
  w:['In 100 words or fewer: should Northfield invest? State the decision, the rate at which it changes, and one risk.',[['decision',2,'Gives a clear decision consistent with the NPV at 10%.'],['sensitivity',2,'Notes how NPV changes with the discount rate, using the 15% or 20% figures.'],['risk',2,'Names a specific risk to the cash flow forecast.']]]},
 x:{brief:'Build an NPV model in Excel. Inputs in blue: discount rate and the cash flows for years 0 to 4. Calculate the discounted cash flow for each year with your own formula, sum them for NPV, and verify with the NPV function (remember NPV() assumes the first cash flow is at the end of year 1). Add a data table or a row showing NPV at 8%, 10%, 12%, 15% and 20%. Then change the year-4 cash flow to $40,000 and note NPV; restore $70,000.',
   acc:'NPV at 10% is $20,049.86.',key:{sheet:'Model',cells:[{cell:'B12',label:'NPV at 10%',expected:R(f.npv(.10,cfs))}]},scenario:{year4:40000,expectedNpv:R(f.npv(.10,[-250000,80000,90000,100000,40000]))}},
 exam:{title:'NPV',items:[
  ['Invest $40,000 today for cash flows of $15,000, $20,000 and $18,000 in years 1 to 3 at 9%. What is the NPV ($)?',R(f.npv(.09,[-40000,15000,20000,18000])),'Discount each inflow and subtract $40,000.'],
  ['Same project at 14%: NPV ($)?',R(f.npv(.14,[-40000,15000,20000,18000])),'Higher rate, lower NPV.'],
  ['Invest $100 for $60 in each of years 1 and 2 at 10%: NPV ($)?',R(f.npv(.10,[-100,60,60])),'−100 + 54.55 + 49.59.'],
  ['Invest $100 and receive $115 in one year at 8%. What is the NPV ($)?',R(f.npv(.08,[-100,115])),'$115 ÷ 1.08 − $100.']],
  w:['In 75 words or fewer: why is NPV a better decision measure than adding up cash flows?',[['time',2,'Explains cash flows at different dates must be discounted to compare them.'],['risk',2,'Explains the discount rate brings in risk and the required return.']]]}});
}

// ---------- Day 11 ----------
{ const A=[-250000,80000,90000,100000,70000], B=[-100000,30000,35000,40000,45000];
add(11,'Internal rate of return',{kind:'F',skills:['fnd.irr'],
 obj:['Explain IRR as the rate that makes NPV zero.','Use IRR against a required return.','Spot situations where IRR can mislead.'],
 teach:[
  'The internal rate of return (IRR) is the discount rate that makes a project\'s NPV equal to zero. It is the project\'s own annual return. If the IRR is higher than the required return, the project adds value; if lower, it does not.',
  'There is no formula for IRR with uneven cash flows. You find it by trial and error, which is what Excel\'s IRR function and a financial calculator do. Test your answer: if you discount the cash flows at the IRR, NPV should be about zero.',
  'IRR is popular because it gives a single percentage that is easy to communicate: "this project returns 18%". But it has weaknesses. It assumes cash flows are reinvested at the IRR itself, which can be unrealistic. It can give no answer or several answers when cash flows change sign more than once. And it ignores the scale of the investment.',
  'For a standard project (money out first, then money in), IRR and NPV agree on accept/reject decisions. They can disagree when ranking mutually exclusive projects. When they disagree, NPV is the safer guide because it measures total value created.',
  'Always compare IRR with a hurdle rate: the minimum return the company needs. A 14% IRR is excellent against a 10% hurdle and poor against a 20% one.',
  'Worked example: invest $100 and receive $60 in each of years 1 and 2. The IRR is 13.07%. At a 10% hurdle accept; at a 15% hurdle reject. At 13.07% the NPV is zero.'],
 kc:[
  ['IRR is the discount rate at which:','NPV equals zero',['Revenue equals cost','Payback equals one year','Cash flow equals profit'],'This is the definition of IRR.'],
  ['A project should be accepted on IRR if:','IRR exceeds the required return',['IRR is below the required return','IRR is exactly 5%','IRR is negative'],'It then earns more than needed.'],
  ['IRR may be unreliable when:','Cash flows change sign several times',['There is a single outflow then inflows','The project is profitable','The rate is 10%'],'Multiple sign changes can create multiple or no IRRs.'],
  ['For mutually exclusive projects, if NPV and IRR disagree, you should generally trust:','NPV',['IRR','Payback','The smaller project'],'NPV measures total value created.'],
  ['A hurdle rate is:','The minimum acceptable return',['The loan interest rate','The tax rate','The inflation rate'],'Projects must beat it.'],
  ['Discounting a project\'s cash flows at its IRR gives an NPV of:','About zero',['The highest NPV','A negative number always','The initial investment'],'By definition.']],
 case:{title:'Comparing two investments (fictional)',scenario:'Project A is the production line from the previous lesson: −$250,000 then $80,000, $90,000, $100,000, $70,000. Project B costs $100,000 and returns $30,000, $35,000, $40,000 and $45,000. Round percentages to 2 decimals.',
  items:[['IRR of Project A (%)',P(f.irr(A)),'The rate at which NPV = 0.'],['IRR of Project B (%)',P(f.irr(B)),'The rate at which NPV = 0.'],['NPV of Project A at its own IRR ($)',0,'By definition, zero.',{abs:1}],['NPV of Project B at 10% ($)',R(f.npv(.10,B)),'Discount B at 10%.'],['NPV of Project A at 10% ($)',R(f.npv(.10,A)),'Discount A at 10%.'],['IRR of Project A minus the 10% hurdle (percentage points)',R(P(f.irr(A))-10),'IRR less hurdle.'],['Maximum price Northfield could pay today for B\'s inflows and still earn 10% ($)',R(f.npv(.10,B)+100000),'PV of the inflows at 10%.']],
  w:['In 100 words or fewer: Project B has the higher IRR but Project A the higher NPV at 10%. If you can only do one, which would you choose and why?',[['choice',2,'Chooses based on NPV (the project with higher NPV), consistent with the numbers.'],['reason',2,'Explains NPV measures total value while IRR ignores scale.'],['check',2,'Notes a check such as capital limits or reinvestment assumptions.']]]},
 x:{brief:'Build an IRR calculator in Excel. Put the cash flows for Project A and B in blue input cells. Calculate IRR with the IRR function, then prove it by showing that the NPV at the IRR is zero. Build a table of NPV at 0%, 5%, 10%, 15%, 20% and 25% for both projects and add a line chart. Then change the year-4 cash flow of Project A to $40,000 and note the IRR; restore $70,000.',
   acc:'IRR of Project A is about 13.68%.',key:{sheet:'Model',cells:[{cell:'B10',label:'IRR A',expected:f.irr(A),tolerance:{abs:0.0005}},{cell:'C10',label:'IRR B',expected:f.irr(B),tolerance:{abs:0.0005}}]},scenario:{year4:40000,expectedIrr:f.irr([-250000,80000,90000,100000,40000])}},
 exam:{title:'IRR',items:[
  ['Invest $100 and receive $60 in each of years 1 and 2. What is the IRR (%)?',P(f.irr([-100,60,60])),'The rate where NPV = 0.'],
  ['Invest $1,000 and receive $1,300 in 3 years with nothing in between. What is the IRR (%)?',P(f.cagr(1000,1300,3)),'(1,300 ÷ 1,000)^(1/3) − 1.'],
  ['Invest $50,000 and receive $20,000, $25,000 and $30,000 in years 1 to 3. IRR (%)?',P(f.irr([-50000,20000,25000,30000])),'Solve for NPV = 0.'],
  ['With a hurdle rate of 12%, the IRR of the previous project exceeds the hurdle by how many percentage points?',R(P(f.irr([-50000,20000,25000,30000]))-12),'IRR minus 12.']],
  w:['In 75 words or fewer: give one weakness of IRR and how you would handle it.',[['weakness',2,'Identifies a valid weakness (reinvestment assumption, multiple IRRs, scale).'],['handling',2,'Explains using NPV or comparing at the hurdle rate.']]]}});
}

// ---------- Day 12 ----------
{ add(12,'Payback, and choosing between projects',{kind:'F',skills:['fnd.payback'],
 obj:['Calculate payback and discounted payback.','Compare projects with NPV, IRR and payback.','Handle projects of different sizes.'],
 teach:[
  'Payback is how long it takes to recover the initial investment from cash flows. It is easy to explain and shows liquidity risk: how long is the money at risk? A project that pays back in 2 years is less exposed than one that pays back in 8.',
  'Payback has weaknesses. It ignores cash flows after the payback date, and the simple version ignores the time value of money. Discounted payback fixes the second problem by using discounted cash flows, but still ignores later flows.',
  'To compute payback, add up cumulative cash flow year by year. In the year the total turns positive, interpolate: whole years before plus the unrecovered amount divided by that year\'s cash flow.',
  'When projects are mutually exclusive, compare them with NPV, check IRR, and use payback as a risk indicator. When capital is limited and you can pick many projects, rank by profitability index (PV of inflows ÷ investment) to get the most value per dollar.',
  'Scale matters: a small project can have a very high IRR but add little value. A larger project with a lower IRR may add more dollars. Remember, a company\'s goal is to maximize value, not percentage return.',
  'Worked example: invest $100; cash flows $40, $50, $60. Cumulative: −60, −10, +50. Payback is 2 + 10 ÷ 60 = 2.17 years.'],
 kc:[
  ['Payback period measures:','Time to recover the initial investment',['Total profit','The discount rate','Value created'],'It shows how fast the cash returns.'],
  ['A weakness of simple payback is that it:','Ignores cash flows after the payback date',['Uses discounting','Requires an IRR','Needs a tax rate'],'Late cash flows do not count.'],
  ['Discounted payback differs from simple payback because it:','Uses discounted cash flows',['Ignores the initial investment','Uses profits','Adds inflation'],'It adjusts for the time value of money.'],
  ['With limited capital, projects can be ranked by:','Profitability index',['Payback only','Project name','Alphabetical order'],'It measures value created per dollar invested.'],
  ['Two mutually exclusive projects: A has the higher IRR, B has the higher NPV. A company maximizing value should choose:','B',['A','Neither','Both'],'NPV measures total value.'],
  ['Payback is best seen as an indicator of:','Liquidity and risk exposure',['Total value','Cost of capital','Tax'],'Quick recovery lowers exposure.']],
 case:{title:'Which expansion first? (fictional)',scenario:'Northfield can do only one: Project S costs $100,000 and returns $130,000 in one year. Project L costs $400,000 and returns $500,000 in one year. Required return 10%. Also, a third project, T: −$90,000, then $40,000, $50,000, $60,000.',
  items:[['NPV of S at 10% ($)',R(f.npv(.10,[-100000,130000])),'$130,000 ÷ 1.10 − $100,000.'],['NPV of L at 10% ($)',R(f.npv(.10,[-400000,500000])),'$500,000 ÷ 1.10 − $400,000.'],['IRR of S (%)',P(f.irr([-100000,130000])),'$130,000 ÷ $100,000 − 1.'],['IRR of L (%)',P(f.irr([-400000,500000])),'$500,000 ÷ $400,000 − 1.'],['Payback of T (years)',R(f.payback([-90000,40000,50000,60000])),'Cumulative flows are −$50,000 after year 1 and exactly $0 after year 2, so payback is 2.0 years.'],['Discounted payback of T at 10% (years)',R(f.discountedPayback(.10,[-90000,40000,50000,60000])),'Uses discounted flows.'],['Profitability index of T at 10% (x)',R(f.profitabilityIndex(.10,[-90000,40000,50000,60000]),3),'PV of inflows ÷ investment.']],
  w:['In 100 words or fewer: S has the higher IRR and L the higher NPV. Which would you choose and why? What would change your answer?',[['choice',2,'Chooses L based on NPV if only one can be done.'],['reasoning',2,'Explains value in dollars versus percentage return.'],['change',2,'Names what would change the answer such as capital limits or the chance to do both.']]]},
 x:{brief:'Build a project comparison in Excel for projects S, L and T. Inputs in blue. For each project calculate NPV, IRR, payback, discounted payback and profitability index with formulas, and add a ranking cell that picks the highest-NPV project. Then change the discount rate to 25% and see whether the ranking changes; restore 10%.',
   acc:'NPV of S is $18,181.82 and NPV of L is $54,545.45 at 10%.',key:{sheet:'Model',cells:[{cell:'B12',label:'NPV S',expected:R(f.npv(.10,[-100000,130000]))},{cell:'C12',label:'NPV L',expected:R(f.npv(.10,[-400000,500000]))}]},scenario:{rate:.25,expectedNpvL:R(f.npv(.25,[-400000,500000]))}},
 exam:{title:'Payback and ranking',items:[
  ['Invest $60,000; cash flows $20,000, $25,000, $30,000. Payback (years), to 2 decimals?',R(f.payback([-60000,20000,25000,30000])),'Cumulative: −40,000; −15,000; +15,000, so 2 + 15,000 ÷ 30,000.'],
  ['Same project: discounted payback at 10% (years), to 2 decimals?',R(f.discountedPayback(.10,[-60000,20000,25000,30000])),'Using discounted flows.'],
  ['Same project: profitability index at 10% (x), to 3 decimals?',R(f.profitabilityIndex(.10,[-60000,20000,25000,30000]),3),'PV inflows ÷ $60,000.'],
  ['Project P: NPV $12,000 on a $50,000 investment. Project Q: NPV $15,000 on a $120,000 investment. What is Project P\'s NPV per dollar invested (x)?',R(12000/50000,2),'$12,000 ÷ $50,000.']],
  w:['In 75 words or fewer: when is payback a useful measure and when is it misleading?',[['useful',2,'Explains it indicates liquidity or risk and is simple to communicate.'],['misleading',2,'Explains it ignores flows after payback and, in simple form, the time value of money.']]]}});
}

// ---------- Day 13 (consulting) ----------
{ const y25={cust:8000,visits:12,ticket:9,cogs:.35,fixed:400000}, y26={cust:7200,visits:11.5,ticket:9.5,cogs:.38,fixed:410000};
  const calc=y=>{const rev=y.cust*y.visits*y.ticket, gp=rev*(1-y.cogs); return {rev,gp,profit:gp-y.fixed};};
  const a=calc(y25),b=calc(y26);
  const eCust=(y26.cust-y25.cust)*y25.visits*y25.ticket, eVis=y26.cust*(y26.visits-y25.visits)*y25.ticket, eTick=y26.cust*y26.visits*(y26.ticket-y25.ticket);
add(13,'Structuring a problem: issue trees',{kind:'C',skills:['con.issue_trees'],
 obj:['Break a business question into parts that do not overlap and leave nothing out (MECE).','Build a profit tree and find which branch explains a change.','Choose where to dig first.'],
 teach:[
  'Consultants and analysts start with structure. A vague question like "why are profits down?" is unanswerable until it is broken into smaller questions that can each be tested with data. The tool for that is the issue tree.',
  'A good tree is MECE: mutually exclusive (branches do not overlap) and collectively exhaustive (together they cover everything). Profit = revenue − costs is MECE. "Price problems" and "competitor problems" is not, because the two overlap.',
  'Profit trees are the workhorse. Profit splits into revenue and costs. Revenue splits into volume × price, and volume can split further, for example customers × visits per customer. Costs split into variable (per unit) and fixed. Every branch is a number you can measure.',
  'After building the tree, quantify each branch before forming opinions. Compare this year with last year and find the biggest movers. Then prioritize: dig into the branch that explains most of the change and is within the client\'s control.',
  'To split a change in revenue between branches, move one driver at a time. Customer effect = change in customers × old visits × old ticket. Visit effect = new customers × change in visits × old ticket. Ticket effect = new customers × new visits × change in ticket. The three effects add up exactly to the total change.',
  'Worked example: revenue = customers × ticket. Customers fall from 100 to 90, ticket rises from $10 to $11. Revenue goes from $1,000 to $990. Customer effect: −10 × $10 = −$100. Ticket effect: 90 × $1 = +$90. Total −$10.'],
 kc:[
  ['MECE stands for:','Mutually exclusive, collectively exhaustive',['Measured every cost evenly','Mostly efficient, clearly explained','Market, equity, cost and earnings'],'Branches should not overlap and should cover everything.'],
  ['Which split of "profit" is MECE?','Revenue and costs',['Sales and marketing','Revenue and growth','Price and brand'],'Profit is exactly revenue minus costs.'],
  ['Why quantify each branch before deciding where to dig?','To find which branch explains most of the change',['To make the tree look complete','To avoid talking to the client','To remove the need for a hypothesis'],'Numbers focus effort on the biggest drivers.'],
  ['Revenue can be split into:','Volume × price',['Volume + price','Price − cost','Volume ÷ price'],'Revenue is the product of units and price.'],
  ['A tree with overlapping branches risks:','Double counting some causes and missing others',['Being too simple','Being too accurate','Having no costs'],'Overlaps blur which cause is which.'],
  ['After building a profit tree, the next step is usually to:','Compare the branches against last year or a benchmark',['Rewrite the tree','Present to the client immediately','Delete the largest branch'],'Comparison reveals where the issue is.']],
 case:{title:'Harbor Café profit tree (fictional)',scenario:'Harbor Café says profit has fallen sharply. 2025: 8,000 customers, 12 visits a year each, average ticket $9, cost of goods 35% of revenue, fixed costs $400,000. 2026: 7,200 customers, 11.5 visits, ticket $9.50, cost of goods 38%, fixed costs $410,000. Round percentages to 2 decimals.',
  items:[['2025 revenue ($)',a.rev,'8,000 × 12 × $9.'],['2026 revenue ($)',b.rev,'7,200 × 11.5 × $9.50.'],['2025 profit ($)',a.profit,'Revenue × (1 − 35%) − $400,000.'],['2026 profit ($)',b.profit,'Revenue × (1 − 38%) − $410,000.'],['Customer-count effect on revenue ($)',eCust,'(7,200 − 8,000) × 12 × $9.'],['Visit-frequency effect on revenue ($)',eVis,'7,200 × (11.5 − 12) × $9.'],['Ticket effect on revenue ($)',eTick,'7,200 × 11.5 × ($9.50 − $9).'],['Change in profit (%)',P(b.profit/a.profit-1),'(2026 profit ÷ 2025 profit) − 1.']],
  w:['In 100 words or fewer: using the numbers, say which branch of the tree you would investigate first and why.',[['priority',2,'Picks a branch (for example customer count or cost of goods) supported by the quantified effects.'],['evidence',2,'Cites at least two correct numbers.'],['next step',2,'Names a concrete next analysis or question for the client.']]]},
 x:{brief:'Build the Harbor Café profit tree in Excel. Inputs for both years in blue cells; calculate revenue, gross profit and profit with formulas. Add a bridge table that splits the change in revenue into customer, visit and ticket effects and a check cell showing the three effects sum to the total change. Then change 2026 customers to 8,000 and watch the customer effect go to zero; restore 7,200.',
   acc:'2026 revenue is $786,600 and the three revenue effects sum to −$77,400.',key:{sheet:'Model',cells:[{cell:'C6',label:'2026 revenue',expected:b.rev},{cell:'C14',label:'Customer effect',expected:eCust}]},scenario:{customers:8000,expectedCustomerEffect:0}},
 exam:{title:'Profit trees',items:[
  ['Revenue = customers × ticket. Customers fall from 500 to 450 and ticket rises from $20 to $22. What is the change in revenue ($)?',450*22-500*20,'New revenue $9,900 − old revenue $10,000.'],
  ['Same data: customer effect (change in customers × old ticket) ($)?',-50*20,'−50 × $20.'],
  ['Same data: ticket effect (new customers × change in ticket) ($)?',450*2,'450 × $2.'],
  ['A business has revenue $1,000,000, variable costs 60% of revenue and fixed costs $300,000. What is profit ($)?',1000000*.4-300000,'$400,000 gross profit − $300,000.']],
  w:['In 75 words or fewer: give one example of a non-MECE split of "why are sales down?" and fix it.',[['flaw',2,'Gives a split with overlap or gaps and explains why.'],['fix',2,'Replaces it with a MECE structure such as volume vs price or customers vs frequency vs ticket.']]]}});
}

// ---------- Day 14 ----------
{ const rev=[1.20,1.32,1.45,1.52,1.71,1.88].map(x=>x*1e6); // 2021-2026
add(14,'Growth, percentages and CAGR',{kind:'F',skills:['fnd.growth'],
 obj:['Calculate year-over-year growth and compound annual growth.','Tell percent change from percentage-point change.','Project a number forward at a growth rate.'],
 teach:[
  'Growth is how analysts describe change. Year-over-year (YoY) growth is the percent change from one year to the next: (this year ÷ last year) − 1. If revenue goes from $1.20m to $1.32m, growth is 10%.',
  'Over several years, a single average is more useful. The compound annual growth rate (CAGR) is the constant yearly rate that takes you from the start value to the end value: CAGR = (end ÷ start)^(1/years) − 1. Note that years means the number of growth periods, not the number of data points. Six annual figures have five periods.',
  'Do not average yearly growth rates and call it CAGR. Growing 50% then falling 50% averages to 0% but leaves you 25% down. CAGR handles compounding properly.',
  'A percentage-point change is different from a percent change. If a margin moves from 20% to 25%, it rose by 5 percentage points, which is a 25% increase in the margin. Use "points" when comparing two percentages.',
  'To project forward, multiply by (1 + growth) for each year. To work out what growth is needed, rearrange the CAGR formula. Always say which base year you are using.',
  'Worked example: revenue grows from $100 to $161.05 in 5 years. CAGR = (1.6105)^(1/5) − 1 = 10%. Projecting $100 at 10% for 5 years gives the same $161.05.'],
 kc:[
  ['Year-over-year growth is calculated as:','(This year ÷ last year) − 1',['This year − last year','Last year ÷ this year','(This year + last year) ÷ 2'],'Change relative to the starting value.'],
  ['CAGR is:','The constant annual rate that connects start to end value',['The average of yearly growth rates','The largest yearly growth','The last year\'s growth'],'It accounts for compounding.'],
  ['Six annual revenue figures (2021 to 2026) span how many growth periods?','5',['6','7','4'],'Periods are the gaps between data points.'],
  ['A margin rising from 20% to 25% is:','5 percentage points',['5% growth only','25 percentage points','0.25 points'],'Subtract percentages to get percentage points.'],
  ['Growth of +50% then −50% leaves a value that is:','25% below the start',['Unchanged','50% below','25% above'],'1.5 × 0.5 = 0.75.'],
  ['Averaging yearly growth rates is a poor substitute for CAGR because it:','Ignores compounding',['Is too accurate','Uses too many years','Needs a tax rate'],'It can overstate or mislead.']],
 case:{title:'Harbor Café revenue history (fictional)',scenario:'Revenue by year, 2021 to 2026: $1.20m, $1.32m, $1.45m, $1.52m, $1.71m, $1.88m. Round percentages to 2 decimals.',
  items:[['YoY growth in 2022 (%)',P(rev[1]/rev[0]-1),'$1.32m ÷ $1.20m − 1.'],['YoY growth in 2026 (%)',P(rev[5]/rev[4]-1),'$1.88m ÷ $1.71m − 1.'],['Total growth 2021 to 2026 (%)',P(rev[5]/rev[0]-1),'$1.88m ÷ $1.20m − 1.'],['CAGR 2021 to 2026 (%)',P(f.cagr(rev[0],rev[5],5)),'(1.88 ÷ 1.20)^(1/5) − 1.'],['CAGR 2024 to 2026 (%)',P(f.cagr(rev[3],rev[5],2)),'(1.88 ÷ 1.52)^(1/2) − 1.'],['2027 revenue if growth equals the 2021–2026 CAGR ($)',R(rev[5]*(1+f.cagr(rev[0],rev[5],5)),0),'$1.88m × (1 + CAGR).'],['Margin rises from 14% to 17.5%. Percentage-point change?',3.5,'17.5 − 14.']],
  w:['In 100 words or fewer: a manager says "growth is slowing". Using the numbers, say whether you agree.',[['claim',2,'Takes a clear position supported by the YoY figures.'],['evidence',2,'Uses at least two correct growth figures.'],['caveat',2,'Notes a caveat such as the base effect or small sample.']]]},
 x:{brief:'Build a growth analysis in Excel. Put the six years of revenue in blue input cells. Calculate YoY growth for each year, the total growth, CAGR with your own formula (checked against RRI or the POWER function), and a 2027 to 2029 projection at the CAGR. Add a column chart of revenue and a line for YoY growth. Then change 2026 revenue to $2.00m and note the CAGR; restore $1.88m.',
   acc:'CAGR 2021 to 2026 is 9.39%.',key:{sheet:'Model',cells:[{cell:'B12',label:'CAGR',expected:f.cagr(rev[0],rev[5],5),tolerance:{abs:0.0005}}]},scenario:{rev2026:2000000,expectedCagr:f.cagr(rev[0],2000000,5)}},
 exam:{title:'Growth',items:[
  ['Revenue grows from $4.0m to $5.5m over 4 years. What is the CAGR (%)?',P(f.cagr(4e6,5.5e6,4)),'(5.5 ÷ 4)^(1/4) − 1.'],
  ['A company earned $80 last year and $92 this year. Growth (%)?',15,'$92 ÷ $80 − 1.'],
  ['Revenue of $300,000 grows at 12% a year. What is it after 3 years ($)?',R(fv(300000,.12,3)),'$300,000 × 1.12³.'],
  ['Revenue falls 20% then rises 25%. What is the net change (%)?',0,'0.8 × 1.25 = 1.0.']],
  w:['In 75 words or fewer: explain why CAGR is better than the average of yearly growth rates.',[['compounding',2,'Explains CAGR reflects compounding so it matches start and end values.'],['example',2,'Gives an example such as +50% then −50%.']]]}});
}
function fv(a,r,n){ return f.fv(a,r,n); }

// ---------- Day 15 ----------
{ const d={ni:150000,rev:2000000,assets:1500000,equity:600000,ebit:260000,ic:1100000,tax:.25}; const dp=f.dupont({ni:d.ni,rev:d.rev,assets:d.assets,equity:d.equity});
add(15,'Profitability and return ratios',{kind:'F',skills:['fnd.return_ratios'],
 obj:['Calculate margins, ROE, ROA and ROIC.','Break ROE into its drivers with DuPont analysis.','Interpret ratios against a benchmark.'],
 teach:[
  'Ratios turn financial statements into comparable numbers. Profitability ratios ask how much profit a business earns on its sales and on the money invested in it.',
  'Margins are profit lines divided by revenue: gross margin, EBITDA margin, EBIT margin and net margin. Return ratios compare profit with the capital used: return on equity (ROE) is net income ÷ equity, return on assets (ROA) is net income ÷ total assets, and return on invested capital (ROIC) is after-tax operating profit (EBIT × (1 − tax rate)) ÷ invested capital (debt plus equity, less excess cash).',
  'DuPont analysis breaks ROE into three parts: net margin × asset turnover × equity multiplier. Net margin is net income ÷ revenue (profitability). Asset turnover is revenue ÷ assets (efficiency). The equity multiplier is assets ÷ equity (leverage). Multiplying them gives net income ÷ equity.',
  'DuPont shows why two companies with the same ROE can be very different: one may have thin margins and high leverage, the other fat margins and little debt. Higher leverage lifts ROE but also raises risk.',
  'A ratio means little by itself. Compare it with the company\'s own history, its competitors and the industry. Use average balances when you can, because assets and equity change during the year.',
  'Worked example: net income $10, revenue $100, assets $200, equity $80. Net margin 10%, asset turnover 0.5x, equity multiplier 2.5x. ROE = 10% × 0.5 × 2.5 = 12.5%, which equals $10 ÷ $80.'],
 kc:[
  ['ROE is calculated as:','Net income ÷ equity',['Net income ÷ revenue','EBIT ÷ assets','Revenue ÷ equity'],'Profit earned on owners\' capital.'],
  ['ROIC uses profit measured:','After tax, before interest',['After interest and tax','Before depreciation','As revenue'],'It measures the return to all capital providers.'],
  ['The DuPont identity is:','ROE = net margin × asset turnover × equity multiplier',['ROE = net margin + turnover + multiplier','ROE = EBIT ÷ revenue','ROE = assets ÷ equity'],'The three drivers multiply to ROE.'],
  ['Increasing leverage (more debt, less equity) tends to:','Raise ROE and raise risk',['Lower ROE and risk','Have no effect','Lower revenue'],'Equity multiplier rises, but fixed interest obligations increase.'],
  ['Asset turnover measures:','Revenue generated per dollar of assets',['Profit per dollar of revenue','Debt per dollar of equity','Tax paid per dollar'],'It is an efficiency measure.'],
  ['A ratio is most useful when compared with:','History and peers',['Nothing','Only the stock price','Only the CEO\'s opinion'],'Context makes it meaningful.']],
 case:{title:'Harbor Café returns (fictional)',scenario:'Harbor Café: net income $150,000; revenue $2,000,000; total assets $1,500,000; equity $600,000; EBIT $260,000; invested capital $1,100,000; tax rate 25%. Round percentages and ratios to 2 decimals.',
  items:[['Net margin (%)',P(dp.netMargin),'$150,000 ÷ $2,000,000.'],['Asset turnover (x)',R(dp.assetTurnover),'$2,000,000 ÷ $1,500,000.'],['Equity multiplier (x)',R(dp.equityMultiplier),'$1,500,000 ÷ $600,000.'],['ROE (%)',P(dp.roe),'$150,000 ÷ $600,000.'],['ROA (%)',P(f.roa(d.ni,d.assets)),'$150,000 ÷ $1,500,000.'],['ROIC (%)',P(f.roic(d.ebit,d.tax,d.ic)),'$260,000 × 0.75 ÷ $1,100,000.'],['ROE check: net margin × turnover × multiplier (%)',P(dp.netMargin*dp.assetTurnover*dp.equityMultiplier),'Equals ROE.']],
  w:['In 100 words or fewer: an investor says "ROE of 25% is great". Use DuPont to explain what else you would want to know.',[['dupont',2,'Uses the three DuPont drivers.'],['leverage',2,'Raises leverage as a source of high ROE and the associated risk.'],['benchmark',2,'Suggests comparing with peers or history.']]]},
 x:{brief:'Build a DuPont model in Excel. Inputs in blue: net income, revenue, assets, equity, EBIT, invested capital, tax rate. Calculate the three DuPont drivers, ROE, ROA and ROIC with formulas, and a check that net margin × turnover × multiplier equals ROE. Then change equity to $900,000 (less leverage) and note ROE; restore $600,000.',
   acc:'ROE is 25.00%, ROA 10.00% and ROIC 17.73%.',key:{sheet:'Model',cells:[{cell:'B12',label:'ROE',expected:dp.roe,tolerance:{abs:0.0005}},{cell:'B14',label:'ROIC',expected:f.roic(d.ebit,d.tax,d.ic),tolerance:{abs:0.0005}}]},scenario:{equity:900000,expectedRoe:150000/900000}},
 exam:{title:'Return ratios',items:[
  ['Net income $60,000; revenue $800,000; assets $500,000; equity $200,000. ROE (%)?',30,'$60,000 ÷ $200,000.'],
  ['Same company: net margin (%)?',7.5,'$60,000 ÷ $800,000.'],
  ['Same company: asset turnover (x)?',1.6,'$800,000 ÷ $500,000.'],
  ['Same company: equity multiplier (x)?',2.5,'$500,000 ÷ $200,000.']],
  w:['In 75 words or fewer: two companies both have a 15% ROE. One has 3% net margin, the other 12%. What does DuPont say about them?',[['drivers',2,'Explains that the low-margin firm must have high turnover or leverage to reach the same ROE.'],['implication',2,'Notes differences in risk or business model.']]]}});
}

// ---------- Day 16 ----------
{ const q={cash:90000,ar:140000,inv:120000,cl:210000,debt:520000,eq:480000,ebitda:260000,ebit:180000,interest:36000};
add(16,'Liquidity and leverage ratios',{kind:'F',skills:['fnd.credit_ratios'],
 obj:['Calculate current, quick and cash ratios.','Measure leverage with debt-to-equity, net debt to EBITDA and interest coverage.','Judge whether a company can pay its debts.'],
 teach:[
  'Liquidity asks: can the company pay its bills in the next year? Leverage asks: how much debt does it carry relative to what it earns and owns? Lenders and credit analysts care about both.',
  'Liquidity ratios compare short-term assets with short-term liabilities. The current ratio is current assets ÷ current liabilities. The quick ratio strips out inventory, which can be slow to sell: (cash + receivables) ÷ current liabilities. The cash ratio uses only cash.',
  'Leverage ratios come in two types. Balance-sheet ratios include debt-to-equity (debt ÷ equity) and net debt ÷ EBITDA (net debt is debt minus cash). Coverage ratios measure how easily earnings pay for the debt: interest coverage is EBIT ÷ interest expense, and EBITDA ÷ interest is similar.',
  'Rules of thumb vary by industry. A current ratio below 1 is a warning sign for most businesses. Net debt ÷ EBITDA above 4x is considered highly leveraged outside capital-intensive sectors. Interest coverage below 2x leaves little room for a bad year.',
  'Remember that ratios are snapshots. A company can look liquid on the balance sheet date and still have trouble if big payments fall due the week after. Always check debt maturities and cash flow forecasts.',
  'Worked example: cash $20, receivables $30, inventory $50, current liabilities $60. Current ratio 100 ÷ 60 = 1.67x. Quick ratio 50 ÷ 60 = 0.83x.'],
 kc:[
  ['The quick ratio excludes inventory because:','It can be slow to convert to cash',['It is a liability','It is always zero','It is not an asset'],'The quick ratio is a stricter test of liquidity.'],
  ['Net debt is:','Debt minus cash',['Debt plus cash','Debt minus equity','Cash minus equity'],'Cash can be used to pay down debt.'],
  ['Interest coverage is:','EBIT ÷ interest expense',['Interest ÷ EBIT','Net income ÷ revenue','Debt ÷ EBITDA'],'How many times earnings cover interest.'],
  ['A rising net debt ÷ EBITDA ratio, all else equal, means:','Higher leverage',['Lower leverage','Better liquidity','Higher margins'],'Debt is growing relative to earnings.'],
  ['A current ratio below 1 suggests:','Current liabilities exceed current assets',['Large cash balances','No debt','High profitability'],'The firm may struggle to meet near-term bills.'],
  ['Which ratio is a coverage ratio?','EBIT ÷ interest',['Debt ÷ equity','Current assets ÷ current liabilities','Revenue ÷ assets'],'Coverage ratios compare earnings with payment obligations.']],
 case:{title:'Harbor Café credit check (fictional)',scenario:'Harbor Café has cash $90,000; receivables $140,000; inventory $120,000; current liabilities $210,000; debt $520,000; equity $480,000; EBITDA $260,000; EBIT $180,000; interest expense $36,000. Round to 2 decimals.',
  items:[['Current ratio (x)',R(f.currentRatio(q.cash+q.ar+q.inv,q.cl)),'$350,000 ÷ $210,000.'],['Quick ratio (x)',R(f.quickRatio(q.cash,q.ar,q.cl)),'($90,000 + $140,000) ÷ $210,000.'],['Cash ratio (x)',R(q.cash/q.cl),'$90,000 ÷ $210,000.'],['Debt-to-equity (x)',R(f.debtToEquity(q.debt,q.eq)),'$520,000 ÷ $480,000.'],['Net debt ($)',f.netDebt(q.debt,q.cash),'$520,000 − $90,000.'],['Net debt ÷ EBITDA (x)',R(f.netDebt(q.debt,q.cash)/q.ebitda),'$430,000 ÷ $260,000.'],['Interest coverage (x)',R(f.interestCoverage(q.ebit,q.interest)),'$180,000 ÷ $36,000.']],
  w:['In 100 words or fewer: would you lend Harbor Café $200,000 more? State your answer and the two ratios that drive it.',[['decision',2,'Gives a clear answer consistent with the ratios.'],['ratios',2,'Uses two correct ratios as evidence.'],['conditions',2,'Names a condition or risk, such as covenants or seasonality.']]]},
 x:{brief:'Build a credit dashboard in Excel. Inputs in blue. Calculate current, quick and cash ratios, debt-to-equity, net debt, net debt ÷ EBITDA and interest coverage with formulas. Add a status cell for each ratio using IF that returns "OK" or "Watch" against thresholds you set in blue input cells. Then increase debt by $200,000 and note how net debt ÷ EBITDA and the status change; restore the original debt.',
   acc:'Net debt ÷ EBITDA is 1.65x and interest coverage is 5.00x.',key:{sheet:'Model',cells:[{cell:'B14',label:'Net debt / EBITDA',expected:f.netDebt(q.debt,q.cash)/q.ebitda,tolerance:{abs:0.01}},{cell:'B15',label:'Interest coverage',expected:f.interestCoverage(q.ebit,q.interest),tolerance:{abs:0.01}}]},scenario:{extraDebt:200000,expectedLeverage:f.netDebt(q.debt+200000,q.cash)/q.ebitda}},
 exam:{title:'Credit ratios',items:[
  ['Cash $50,000; receivables $80,000; inventory $90,000; current liabilities $110,000. Current ratio (x), 2 decimals?',R(220000/110000),'$220,000 ÷ $110,000.'],
  ['Same company: quick ratio (x), 2 decimals?',R(130000/110000),'($50,000 + $80,000) ÷ $110,000.'],
  ['Debt $400,000, cash $100,000, EBITDA $150,000. Net debt ÷ EBITDA (x)?',2,'$300,000 ÷ $150,000.'],
  ['EBIT $90,000 and interest $30,000. Interest coverage (x)?',3,'$90,000 ÷ $30,000.']],
  w:['In 75 words or fewer: why can a company with a high current ratio still run into trouble?',[['reason',2,'Explains current assets may be illiquid (inventory) or debts may fall due before assets convert.'],['example',2,'Gives an example such as slow-moving inventory or a loan maturing next week.']]]}});
}

// ---------- Day 17 ----------
{ const w={rev:3650000,cogs:2555000,ar:450000,inv:420000,ap:210000};
  const dsoV=f.dso(w.ar,w.rev), dioV=f.dio(w.inv,w.cogs), dpoV=f.dpo(w.ap,w.cogs), ccc=f.cashConversionCycle(dsoV,dioV,dpoV), nwc=w.ar+w.inv-w.ap;
add(17,'Working capital and the cash conversion cycle',{kind:'F',skills:['fnd.working_capital'],
 obj:['Calculate DSO, DIO, DPO and the cash conversion cycle.','Find how much cash is tied up in working capital.','Estimate the cash released by improving a day count.'],
 teach:[
  'Working capital is the money a business has tied up in day-to-day operations. Operating working capital is receivables plus inventory minus payables. Every dollar in it is a dollar that cannot be used elsewhere, so growing businesses often run short of cash even when profitable.',
  'Three day counts describe how long cash is stuck. Days sales outstanding (DSO) = receivables ÷ revenue × 365 is how long customers take to pay. Days inventory outstanding (DIO) = inventory ÷ COGS × 365 is how long stock sits. Days payable outstanding (DPO) = payables ÷ COGS × 365 is how long the company takes to pay suppliers.',
  'The cash conversion cycle (CCC) is DSO + DIO − DPO. It is the number of days between paying cash for inputs and collecting cash from customers. A shorter cycle means less funding is needed. A negative cycle, as at some supermarkets and online retailers, means suppliers effectively finance the business.',
  'To convert days into dollars, remember one day of revenue is revenue ÷ 365 and one day of COGS is COGS ÷ 365. Cutting DSO by 10 days frees up ten days of revenue in cash. Stretching DPO also frees cash, but pushing suppliers too far damages relationships.',
  'Use the same base consistently: receivables against revenue, inventory and payables against COGS. For seasonal businesses, year-end balances can flatter the picture, so use averages when you can.',
  'Worked example: revenue $730, receivables $60. DSO = 60 ÷ 730 × 365 = 30 days. One day of revenue is $2. Cutting DSO to 20 days releases 10 × $2 = $20 of cash.'],
 kc:[
  ['DSO measures:','How long customers take to pay',['How long the company takes to pay suppliers','How long inventory sits','How long a loan lasts'],'It is receivables expressed in days of revenue.'],
  ['The cash conversion cycle equals:','DSO + DIO − DPO',['DSO − DIO + DPO','DIO + DPO − DSO','DSO + DIO + DPO'],'Days cash is tied up: collect and hold, less the credit suppliers give.'],
  ['A shorter cash conversion cycle generally means:','Less cash is tied up in operations',['More cash is tied up','Lower revenue','Higher taxes'],'The business converts inputs to cash faster.'],
  ['DIO is calculated using inventory and:','COGS',['Revenue','Net income','Equity'],'Inventory is recorded at cost, so compare with cost of goods sold.'],
  ['A company can raise cash by stretching DPO, but the risk is:','Damaging supplier relationships',['Lower revenue','Higher inventory','Negative profit'],'Suppliers may tighten terms.'],
  ['A profitable growing business can still run out of cash because:','Receivables and inventory growth absorb cash',['Profit is always zero','Taxes are not paid','Revenue is not recorded'],'Growth requires funding for working capital.']],
 case:{title:'Harbor Wholesale (fictional)',scenario:'Harbor Wholesale: revenue $3,650,000; COGS $2,555,000; receivables $450,000; inventory $420,000; payables $210,000. Use 365 days. Round to 2 decimals.',
  items:[['DSO (days)',R(dsoV),'$450,000 ÷ $3,650,000 × 365.'],['DIO (days)',R(dioV),'$420,000 ÷ $2,555,000 × 365.'],['DPO (days)',R(dpoV),'$210,000 ÷ $2,555,000 × 365.'],['Cash conversion cycle (days)',R(ccc),'45 + 60 − 30.'],['Operating working capital ($)',nwc,'$450,000 + $420,000 − $210,000.'],['Cash released if DSO falls from 45 to 35 days ($)',R(10*w.rev/365),'10 days × $10,000 of revenue per day.'],['Cash tied up by each extra day of inventory ($)',R(w.cogs/365),'$2,555,000 ÷ 365.'],['Annual financing cost of working capital at 8% ($)',R(nwc*.08),'$660,000 × 8%.']],
  w:['In 100 words or fewer: Harbor Wholesale needs cash. Which of the three day counts would you work on first and why?',[['choice',2,'Picks one lever (for example DSO or DIO) and justifies with the numbers.'],['quantification',2,'Quantifies the cash released with a correct calculation.'],['risk',2,'Names a risk or trade-off of the change.']]]},
 x:{brief:'Build a working capital model in Excel. Inputs in blue: revenue, COGS, receivables, inventory, payables and days in year. Calculate DSO, DIO, DPO, CCC and operating working capital with formulas. Add target day counts in blue cells and calculate the cash released by moving to them. Then set the DSO target to 35 days and note cash released; restore to current.',
   acc:'CCC is 75 days and operating working capital is $660,000.',key:{sheet:'Model',cells:[{cell:'B12',label:'CCC',expected:ccc,tolerance:{abs:0.05}},{cell:'B13',label:'Working capital',expected:nwc}]},scenario:{targetDso:35,expectedCash:R(10*w.rev/365)}},
 exam:{title:'Working capital',items:[
  ['Revenue $1,825,000 and receivables $150,000. DSO (days)?',R(f.dso(150000,1825000)),'$150,000 ÷ $1,825,000 × 365.'],
  ['COGS $1,095,000 and inventory $180,000. DIO (days)?',R(f.dio(180000,1095000)),'$180,000 ÷ $1,095,000 × 365.'],
  ['COGS $1,095,000 and payables $90,000. DPO (days)?',R(f.dpo(90000,1095000)),'$90,000 ÷ $1,095,000 × 365.'],
  ['Using the three results above, what is the cash conversion cycle (days)?',R(f.cashConversionCycle(f.dso(150000,1825000),f.dio(180000,1095000),f.dpo(90000,1095000))),'DSO + DIO − DPO.']],
  w:['In 75 words or fewer: why can a fast-growing profitable company face a cash shortage?',[['mechanism',2,'Explains growth ties up cash in receivables and inventory.'],['example',2,'Gives a numeric or concrete example.']]]}});
}

// ---------- Day 18 ----------
{ const price=25, vc=15, fixed=240000, cm=price-vc, beU=f.breakEvenUnits(fixed,price,vc);
add(18,'Break-even and contribution margin',{kind:'F',skills:['fnd.breakeven'],
 obj:['Calculate contribution margin and break-even volume.','Find the volume needed for a target profit.','Measure margin of safety and operating leverage.'],
 teach:[
  'Contribution margin is what each unit contributes toward fixed costs and profit after covering its own variable cost: price minus variable cost per unit. The contribution margin ratio is contribution divided by price.',
  'Break-even volume is the number of units at which profit is exactly zero: fixed costs ÷ contribution margin per unit. Break-even revenue is fixed costs ÷ contribution margin ratio. Beyond break-even, every extra unit adds its contribution margin to profit.',
  'For a target profit, add the target to fixed costs: units needed = (fixed costs + target profit) ÷ contribution margin per unit. This turns a goal into a volume you can plan sales around.',
  'Margin of safety is how far sales can fall before the business loses money: (actual units − break-even units) ÷ actual units. A big margin of safety means a resilient business. Degree of operating leverage (DOL) is total contribution ÷ operating profit; it tells you how much profit changes for each 1% change in volume. Businesses with high fixed costs have high DOL.',
  'Price changes shift everything: a lower price reduces the contribution per unit and raises break-even volume, sometimes dramatically. Always test whether a discount can plausibly bring enough extra volume to pay for itself.',
  'Worked example: price $20, variable cost $12, fixed costs $16,000. Contribution $8, break-even 2,000 units. At 3,000 units, profit = 3,000 × $8 − $16,000 = $8,000. Margin of safety = (3,000 − 2,000) ÷ 3,000 = 33%.'],
 kc:[
  ['Contribution margin per unit is:','Price minus variable cost per unit',['Price minus fixed cost','Revenue minus profit','Price divided by cost'],'It is what each unit contributes to fixed costs and profit.'],
  ['Break-even volume is:','Fixed costs ÷ contribution margin per unit',['Fixed costs ÷ price','Variable costs ÷ units','Profit ÷ units'],'Units needed for contribution to equal fixed costs.'],
  ['If price falls and costs stay the same, break-even volume:','Rises',['Falls','Stays the same','Becomes zero'],'Contribution per unit shrinks.'],
  ['Margin of safety shows:','How far sales can fall before a loss',['Maximum profit','Total fixed cost','The tax rate'],'It compares actual to break-even volume.'],
  ['A business with high fixed costs has:','High operating leverage',['Low operating leverage','No leverage','No profit'],'Profit is very sensitive to volume.'],
  ['The volume needed for a target profit is:','(Fixed costs + target profit) ÷ contribution per unit',['Target profit ÷ price','Fixed costs ÷ target profit','Target profit × contribution'],'The target is added to the costs to be covered.']],
 case:{title:'Pantry Box break-even (fictional)',scenario:'Pantry Box sells meal kits at $25 each. Variable cost is $15 per kit. Fixed costs are $240,000 a year. Round to 2 decimals.',
  items:[['Contribution margin per kit ($)',cm,'$25 − $15.'],['Contribution margin ratio (%)',P(cm/price),'$10 ÷ $25.'],['Break-even volume (kits)',beU,'$240,000 ÷ $10.'],['Break-even revenue ($)',beU*price,'24,000 × $25.'],['Kits needed for a $100,000 profit',(fixed+100000)/cm,'($240,000 + $100,000) ÷ $10.'],['Profit at 30,000 kits ($)',30000*cm-fixed,'30,000 × $10 − $240,000.'],['Margin of safety at 30,000 kits (%)',P((30000-beU)/30000),'(30,000 − 24,000) ÷ 30,000.'],['Break-even volume if the price is cut 10% to $22.50 (kits)',f.breakEvenUnits(fixed,22.5,vc),'$240,000 ÷ $7.50.']],
  w:['In 100 words or fewer: marketing proposes a 10% price cut to grow volume. What would you tell them, using the numbers?',[['analysis',2,'Uses the break-even change (24,000 to 32,000 kits) to show the volume hurdle.'],['judgment',2,'Gives a view on whether the extra volume is plausible and what evidence is needed.'],['recommendation',2,'Makes a clear recommendation or test plan.']]]},
 x:{brief:'Build a break-even model in Excel. Inputs in blue: price, variable cost per unit, fixed costs, target profit and actual units. Calculate contribution margin, ratio, break-even units and revenue, units for target profit, profit, margin of safety and degree of operating leverage with formulas. Add a data table showing profit for volumes from 10,000 to 40,000 in steps of 5,000 and a chart. Then change the price to $22.50 and note break-even units; restore $25.',
   acc:'Break-even is 24,000 kits and margin of safety at 30,000 kits is 20%.',key:{sheet:'Model',cells:[{cell:'B10',label:'Break-even units',expected:beU},{cell:'B14',label:'Margin of safety',expected:(30000-beU)/30000,tolerance:{abs:0.0005}}]},scenario:{price:22.5,expectedBreakEven:f.breakEvenUnits(fixed,22.5,vc)}},
 exam:{title:'Break-even',items:[
  ['Price $40, variable cost $24, fixed costs $96,000. Break-even units?',6000,'$96,000 ÷ $16.'],
  ['Same business: profit at 9,000 units ($)?',9000*16-96000,'9,000 × $16 − $96,000.'],
  ['Same business: units needed for a $48,000 profit?',(96000+48000)/16,'($96,000 + $48,000) ÷ $16.'],
  ['Same business: degree of operating leverage at 9,000 units (x)?',R((9000*16)/(9000*16-96000)),'Contribution $144,000 ÷ profit $48,000.']],
  w:['In 75 words or fewer: why does a business with high fixed costs see profits swing more than sales?',[['mechanism',2,'Explains extra volume adds contribution without adding fixed cost (and the reverse).'],['example',2,'Gives a numeric example or the DOL idea.']]]}});
}

// ---------- Day 19 (consulting) ----------
{ const price=40, gm=.55, churn=.05, spend=120000, newC=1500;
  const cacV=f.cac(spend,newC), ltv=f.lifetimeValue(price,gm,churn), ltv8=f.lifetimeValue(price,gm,.08);
add(19,'Unit economics: LTV and CAC',{kind:'C',skills:['con.unit_economics'],
 obj:['Calculate customer acquisition cost, lifetime value and the LTV/CAC ratio.','Estimate payback on acquiring a customer.','Test how churn changes the economics.'],
 teach:[
  'Unit economics ask whether you make money on one customer. Before scaling a business, you want to know that each customer returns more than it costs to win them. This is a standard consulting analysis for subscription and repeat-purchase businesses.',
  'Customer acquisition cost (CAC) is total sales and marketing spend divided by the number of new customers won in the period. Lifetime value (LTV) is the gross profit a customer is expected to produce over their life with the company.',
  'A simple LTV formula for a subscription: LTV = monthly revenue per customer × gross margin ÷ monthly churn rate. The expected lifetime in months is 1 ÷ churn. A 5% monthly churn means the average customer stays 20 months.',
  'The LTV/CAC ratio shows return on acquisition spend. A common rule of thumb is that a healthy business has LTV/CAC of at least 3x. CAC payback, in months, is CAC ÷ (monthly revenue × gross margin). Short paybacks reduce the cash a growing business must fund.',
  'Churn is the most sensitive input. Going from 5% to 8% monthly churn cuts the lifetime from 20 to 12.5 months and LTV by more than a third. Always test the answer at a worse churn rate than your base case.',
  'Worked example: $30 monthly price, 60% gross margin, 5% monthly churn. LTV = 30 × 0.6 ÷ 0.05 = $360. CAC is $90. LTV/CAC is 4x. Payback is 90 ÷ 18 = 5 months.'],
 kc:[
  ['CAC is:','Acquisition spend ÷ new customers won',['Revenue ÷ customers','Profit ÷ customers','Fixed cost ÷ units'],'It measures what it costs to win one customer.'],
  ['LTV in a simple subscription model equals:','Monthly revenue × gross margin ÷ monthly churn',['Monthly revenue × churn','Monthly revenue ÷ margin','CAC × churn'],'Gross profit per month times expected lifetime.'],
  ['Expected customer lifetime with 4% monthly churn is:','25 months',['4 months','40 months','2.5 months'],'1 ÷ 0.04 = 25.'],
  ['A common healthy LTV/CAC benchmark is at least:','3x',['0.3x','1x','30x'],'A rule of thumb for adequate return on acquisition spend.'],
  ['Which input is usually the most sensitive in LTV?','Churn',['Fixed rent','CEO salary','Brand color'],'Small changes in churn change lifetime dramatically.'],
  ['CAC payback is:','CAC ÷ monthly gross profit per customer',['CAC × churn','LTV ÷ CAC','Revenue ÷ CAC'],'Months to earn back the acquisition cost.']],
 case:{title:'Pantry Box customers (fictional)',scenario:'Pantry Box charges $40 a month at a 55% gross margin with 5% monthly churn. Last year it spent $120,000 on marketing and won 1,500 new customers. Round to 2 decimals.',
  items:[['CAC ($)',cacV,'$120,000 ÷ 1,500.'],['Monthly gross profit per customer ($)',price*gm,'$40 × 55%.'],['Expected customer lifetime (months)',1/churn,'1 ÷ 0.05.'],['LTV ($)',ltv,'$22 ÷ 0.05.'],['LTV/CAC (x)',R(ltv/cacV),'$440 ÷ $80.'],['CAC payback (months)',R(cacV/(price*gm)),'$80 ÷ $22.'],['LTV if churn rises to 8% ($)',R(ltv8),'$22 ÷ 0.08.'],['Maximum CAC for a 3x LTV/CAC at 5% churn ($)',R(ltv/3),'$440 ÷ 3.']],
  w:['In 100 words or fewer: the founder wants to double marketing spend. What would you check before agreeing?',[['unit economics',2,'Uses LTV/CAC and payback to judge profitability of growth.'],['sensitivity',2,'Raises sensitivity to churn and to CAC rising as spend scales.'],['funding',2,'Notes the cash needed to fund growth during the payback period.']]]},
 x:{brief:'Build a unit economics model in Excel. Inputs in blue: monthly price, gross margin, monthly churn, marketing spend, new customers. Calculate CAC, monthly gross profit, lifetime, LTV, LTV/CAC and CAC payback with formulas. Add a sensitivity table of LTV/CAC for churn from 3% to 10% and CAC from $60 to $120. Then change churn to 8% and note LTV/CAC; restore 5%.',
   acc:'LTV is $440, CAC $80 and LTV/CAC 5.5x.',key:{sheet:'Model',cells:[{cell:'B10',label:'CAC',expected:cacV},{cell:'B13',label:'LTV',expected:ltv},{cell:'B14',label:'LTV/CAC',expected:ltv/cacV,tolerance:{abs:0.01}}]},scenario:{churn:.08,expectedLtvCac:ltv8/cacV}},
 exam:{title:'Unit economics',items:[
  ['Marketing spend $90,000 wins 600 customers. CAC ($)?',150,'$90,000 ÷ 600.'],
  ['Monthly price $30, gross margin 60%, churn 4%. LTV ($)?',R(f.lifetimeValue(30,.6,.04)),'$18 ÷ 0.04.'],
  ['Same business: LTV/CAC with the $150 CAC (x)?',R(f.lifetimeValue(30,.6,.04)/150),'$450 ÷ $150.'],
  ['Same business: CAC payback (months)?',R(150/18),'$150 ÷ $18.']],
  w:['In 75 words or fewer: why is churn the first assumption to challenge in an LTV calculation?',[['sensitivity',2,'Explains lifetime and LTV are very sensitive to churn.'],['test',2,'Describes testing at higher churn or using cohort data.']]]}});
}

// ---------- Day 20 (communication) ----------
{ const reg=[['North',420,468],['South',380,361],['East',250,300],['West',150,171]]; const t0=reg.reduce((a,r)=>a+r[1],0), t1=reg.reduce((a,r)=>a+r[2],0);
add(20,'Writing for decision-makers: answer first',{kind:'M',skills:['com.answer_first'],
 obj:['Lead with the answer, then the support.','Turn a table of numbers into a headline with the right figures.','Write a short summary a busy executive can act on.'],
 teach:[
  'Decision-makers read the first sentence and decide whether to keep going. The most common mistake in business writing is to build up to the conclusion. Do the reverse: state the answer first, then give the reasons, then the detail. This is sometimes called the pyramid principle or bottom line up front.',
  'A good summary has three parts. First, the answer or recommendation. Second, two or three supporting points, each backed by a number. Third, the decision or action you need and by when. If the reader stops after the first paragraph, they should still know what to do.',
  'Choose the numbers that matter. A headline needs the size of the change, the direction and the cause: "Revenue rose 11% to $1.1m, driven by East." Do not list every figure. Rounding helps: "about $1.1m" is easier to read than "$1,100,000", unless precision matters.',
  'Prefer plain, active language. Replace "it was observed that sales declined" with "sales fell". Cut hedges and filler. Put the cause next to the effect. Use "because" and "so" to connect numbers to meaning.',
  'Write for one reader. Ask: what does this person already know, what do they need to decide, and what will they do next? A board member and an analyst need different summaries of the same analysis.',
  'Worked example. Weak: "We reviewed regional performance across four regions and noted several trends." Strong: "Revenue grew 8.3% to $1.30m, led by East (+20%) and North (+11%); South fell 5%. We recommend fixing South before expanding."'],
 kc:[
  ['In answer-first writing, the first sentence should:','State the conclusion or recommendation',['Describe the method','Thank the reader','Give background history'],'The reader should get the answer immediately.'],
  ['A strong headline number includes:','Size, direction and cause of the change',['Every figure in the table','Only the date','The method used'],'It answers what happened and why.'],
  ['Which sentence is stronger?','Sales fell 8% because two stores closed.',['It was observed that sales were lower.','Sales may have possibly changed.','There were some store changes.'],'Specific, active and causal.'],
  ['A good executive summary ends with:','The decision or action needed',['An apology','A list of every assumption','A new topic'],'It tells the reader what to do next.'],
  ['Rounding numbers in a summary is usually:','Helpful for readability unless precision matters',['Always wrong','Illegal','Only for small numbers'],'Rounded figures are easier to take in.'],
  ['Before writing, you should ask:','What does this reader need to decide?',['How long can I make it?','Which font is best?','What is the maximum word count?'],'The reader\'s decision shapes the message.']],
 case:{title:'Regional sales summary (fictional)',scenario:'Harbor Wholesale revenue by region, in $ thousands, 2025 then 2026: North 420 → 468; South 380 → 361; East 250 → 300; West 150 → 171. Round percentages to 1 decimal.',
  items:[['Total revenue 2025 ($ thousands)',t0,'420 + 380 + 250 + 150.'],['Total revenue 2026 ($ thousands)',t1,'468 + 361 + 300 + 171.'],['Total growth (%)',R(P(t1/t0-1),1),'1,300 ÷ 1,200 − 1.'],['North growth (%)',R(P(468/420-1),1),'468 ÷ 420 − 1.'],['South growth (%)',R(P(361/380-1),1),'361 ÷ 380 − 1.'],['East growth (%)',R(P(300/250-1),1),'300 ÷ 250 − 1.'],['East\'s share of the total revenue increase (%)',R(P(50/100),1),'East added $50k of the $100k increase.']],
  w:['Write a summary of three sentences or fewer for the CEO. Start with the answer, include at least two numbers and end with a recommendation.',[['answer first',2,'The first sentence states the conclusion, not the method.'],['numbers',2,'Uses at least two correct, relevant figures.'],['action',2,'Ends with a specific recommendation or decision request.']]]},
 x:{brief:'Build a one-sheet summary in Excel. Put the regional revenue in blue input cells. Calculate total, growth for each region and each region\'s share of the increase with formulas. Then write a headline cell that is built with a formula, for example ="Revenue "&IF(growth>=0,"rose ","fell ")&TEXT(ABS(growth),"0.0%")&" to $"&TEXT(total,"#,##0")&"k", so it updates when the numbers change. Change East 2026 to 250 and watch the headline update; restore 300.',
   acc:'Total growth is 8.3%; the headline updates with the data.',key:{sheet:'Model',cells:[{cell:'B10',label:'Total 2026',expected:t1},{cell:'C10',label:'Total growth',expected:t1/t0-1,tolerance:{abs:0.0005}}]},scenario:{east2026:250,expectedGrowth:(468+361+250+171)/1200-1}},
 exam:{title:'Headlines from numbers',items:[
  ['Revenue rose from $2.50m to $2.80m. Growth (%)?',12,'$2.80m ÷ $2.50m − 1.'],
  ['Of the $0.30m increase, product A added $0.24m. What share of the increase came from A (%)?',80,'$0.24m ÷ $0.30m.'],
  ['Profit margin rose from 8% to 10.4%. By how many percentage points?',2.4,'10.4 − 8.'],
  ['Costs fell from $900,000 to $855,000. Change (%)?',-5,'$855,000 ÷ $900,000 − 1.']],
  w:['In 75 words or fewer: rewrite this weak opening so it is answer-first: "We looked at customer data for the last three years and found various patterns, one of which is that retention has been declining."',[['answer first',2,'States the conclusion first (retention is declining) with a figure or specific claim.'],['clarity',2,'Concise, active and specific.']]]}});
}

// ---------- Day 21 (consulting) ----------
{ const hh=180000, own=.85, buy=.12, freq=3, price=120; const top=f.marketSize(hh,own,buy,freq,price);
  const bottom=40*4*250*price; const need=400000;
add(21,'Market sizing',{kind:'C',skills:['con.market_sizing'],
 obj:['Estimate a market from the top down and the bottom up.','Triangulate two estimates and judge which to trust.','Turn a market size into a share a business needs to survive.'],
 teach:[
  'Market sizing answers "how big is the opportunity?" using logic and a few reasonable assumptions, not a database. It is a staple of consulting interviews and real client work, because a good estimate shows whether an idea is worth pursuing.',
  'The top-down method starts with a large population and narrows it with percentages: households × share that own the product × share that buy the service × purchases per year × price. Each factor should be something you could check or at least defend.',
  'The bottom-up method starts from the supply side or from a single unit and scales up: number of providers × jobs each can do × price. A taxi market, for instance, can be sized from the number of cars on the road and the rides each makes.',
  'Always triangulate. Two independent methods that land within a factor of two of each other give you confidence. When they differ widely, look for the assumption that is off, and decide which method rests on firmer ground.',
  'Round the numbers to make the arithmetic easy and state your assumptions out loud so others can challenge them. Then connect the market to the decision: what share would the business need to cover its costs, and is that realistic?',
  'Worked example: a city has 100,000 households, 80% have cars, 10% pay for washing, twice a year at $50. Market = 100,000 × 0.8 × 0.10 × 2 × $50 = $800,000 a year.'],
 kc:[
  ['A top-down market estimate starts with:','A large population narrowed by percentages',['A single customer','The company\'s profit','The competitor\'s logo'],'You filter down to the buying group.'],
  ['A bottom-up estimate starts with:','A unit such as a provider or a job, scaled up',['The total population','The stock price','A government report only'],'It builds from capacity or one customer.'],
  ['Why triangulate?','Two independent estimates that agree increase confidence',['It removes the need for assumptions','It always gives the exact answer','It is required by law'],'Agreement or disagreement tells you how reliable the estimate is.'],
  ['When two estimates differ by a factor of five, you should:','Check which assumption is off',['Average them without thinking','Ignore both','Choose the bigger one'],'Large gaps point to a flawed assumption.'],
  ['Stating assumptions aloud is important because it:','Lets others challenge and refine them',['Slows the analysis','Removes the need for numbers','Impresses the reader with jargon'],'Transparent assumptions can be tested.'],
  ['The final step of a market sizing is usually to:','Link the market size to the decision, such as required market share',['Add more digits','Stop at the total','Change the question'],'The size matters only for what it implies.']],
 case:{title:'Mobile car detailing in a city (fictional)',scenario:'Estimate the annual market for mobile car detailing. City: 180,000 households; 85% own a car; 12% of car owners pay for detailing; 3 times a year; $120 per job. Bottom-up: 40 detailers, 4 jobs a day, 250 working days a year, $120 per job. A new business has $400,000 of annual costs to cover. Round to whole dollars.',
  items:[['Households owning a car',hh*own,'180,000 × 85%.'],['Households buying detailing',hh*own*buy,'153,000 × 12%.'],['Jobs per year (top-down)',hh*own*buy*freq,'18,360 × 3.'],['Top-down market ($)',top,'55,080 jobs × $120.'],['Bottom-up market ($)',bottom,'40 × 4 × 250 × $120.'],['Top-down divided by bottom-up (x)',R(top/bottom),'$6.61m ÷ $4.80m.'],['Market share needed to earn $400,000 of revenue, using the bottom-up market (%)',R(P(need/bottom)),'$400,000 ÷ $4.8m.'],['Share needed using the top-down market (%)',R(P(need/top)),'$400,000 ÷ $6.61m.']],
  w:['In 100 words or fewer: the two estimates differ. Which would you trust and what would you check next?',[['judgment',2,'Chooses an estimate and justifies it (for example supply-based is capped by today\'s capacity).'],['assumption',2,'Identifies a specific assumption to test.'],['implication',2,'Connects to the share needed and whether that is plausible.']]]},
 x:{brief:'Build a market sizing model in Excel with two tabs of logic on one sheet: top-down and bottom-up. Inputs in blue. Calculate both market sizes, the ratio between them, and the share needed to reach a revenue target with formulas. Add a sensitivity table of the top-down market for the share who buy (8% to 16%) and the frequency (2 to 4 times). Then change the share who buy to 8% and note the top-down market; restore 12%.',
   acc:'Top-down market is $6,609,600 and bottom-up is $4,800,000.',key:{sheet:'Model',cells:[{cell:'B10',label:'Top-down',expected:top},{cell:'B16',label:'Bottom-up',expected:bottom}]},scenario:{buyShare:.08,expectedTopDown:f.marketSize(hh,own,.08,freq,price)}},
 exam:{title:'Market sizing',items:[
  ['A town has 50,000 households; 60% would buy a service; they buy 4 times a year at $25. Market ($)?',f.marketSize(50000,.6,4,25),'50,000 × 0.6 × 4 × $25.'],
  ['10 shops each serve 30 customers a day, 300 days a year, at $6. Annual market ($)?',10*30*300*6,'10 × 30 × 300 × $6.'],
  ['A market is $2.4m. A business needs $180,000 of revenue. Required share (%)?',7.5,'$180,000 ÷ $2.4m.'],
  ['Estimate A is $3.0m and estimate B is $1.5m. A divided by B (x)?',2,'$3.0m ÷ $1.5m.']],
  w:['In 75 words or fewer: why is a bottom-up estimate a useful check on a top-down one?',[['independence',2,'Explains they use different logic so agreement builds confidence.'],['example',2,'Gives an example of an assumption exposed by the comparison.']]]}});
}

// ---------- Day 22 (consulting) ----------
{ const q1={price:40,gm:.55,churn:.04,cac:80}, q3={price:40,gm:.52,churn:.07,cac:110};
  const l1=f.lifetimeValue(q1.price,q1.gm,q1.churn), l3=f.lifetimeValue(q3.price,q3.gm,q3.churn);
add(22,'Hypothesis-driven diagnosis',{kind:'C',skills:['con.hypotheses'],
 obj:['State a hypothesis and the evidence that would prove it wrong.','Use numbers to accept or reject each hypothesis quickly.','Reach an answer-first conclusion with a next step.'],
 teach:[
  'Consultants do not collect all the data and then look for an answer. They form a hypothesis early, a testable guess about the answer, and use data to confirm or kill it. This is faster, because it tells you which analysis to run next.',
  'A good hypothesis is specific and falsifiable. "Profit fell because customers are leaving faster" can be tested: compare churn before and after. "Things are getting worse" cannot be tested. For each hypothesis, write down what you would expect to see in the data if it were true.',
  'Work through a short list of hypotheses in order of likelihood and ease of testing. For a profit decline in a subscription business the usual suspects are: fewer customers (acquisition), losing customers faster (churn), lower price or mix, higher cost per unit, and higher fixed costs. A profit tree helps you cover the list without overlap.',
  'Let the numbers kill weak hypotheses. If churn is unchanged, move on. If CAC has risen 40%, dig in: is it channel mix, competition, or the product? Each answer leads to a new, sharper hypothesis until the cause is clear enough to act on.',
  'End with an answer, not a pile of analysis: the likely cause, the size of its impact, how confident you are, and what you would do or check next. State what you could not test.',
  'Worked example: hypothesis, "sales fell because of price". Test: compare price in both years. Price is the same, so reject. New hypothesis: "volume fell because a key customer left". Test: sales by customer.'],
 kc:[
  ['A good hypothesis is:','Specific and testable',['Vague and broad','Always correct','Impossible to disprove'],'You must be able to prove it wrong.'],
  ['Hypothesis-driven work is faster because it:','Tells you which analysis to run first',['Avoids all data','Guarantees the answer','Replaces the client'],'It focuses effort.'],
  ['If the data contradicts a hypothesis, you should:','Drop or revise it',['Ignore the data','Hide the result','Collect more data until it fits'],'Let evidence decide.'],
  ['A profit tree helps hypothesis work by:','Covering the possible causes without overlap',['Making the answer longer','Replacing numbers','Removing the need for judgment'],'It organizes the list of hypotheses.'],
  ['A strong conclusion states:','The cause, its size, your confidence and the next step',['Only the data you collected','A list of all tests','Just the final number'],'It is an actionable answer.'],
  ['"Customers are leaving faster" is testable by comparing:','Churn before and after',['The CEO\'s tone','Office rent','Logo color'],'It predicts a specific change in churn.']],
 case:{title:'Why Pantry Box\'s economics got worse (fictional)',scenario:'Q1: price $40, gross margin 55%, monthly churn 4%, CAC $80. Q3: price $40, gross margin 52%, churn 7%, CAC $110. Hypotheses: (1) price fell; (2) margin fell; (3) churn rose; (4) CAC rose. Round to 2 decimals.',
  items:[['Q1 LTV ($)',R(l1),'$40 × 55% ÷ 4%.'],['Q3 LTV ($)',R(l3),'$40 × 52% ÷ 7%.'],['Change in LTV (%)',P(l3/l1-1),'Q3 LTV ÷ Q1 LTV − 1.'],['Q1 LTV/CAC (x)',R(l1/q1.cac),'$550 ÷ $80.'],['Q3 LTV/CAC (x)',R(l3/q3.cac),'LTV ÷ $110.'],['Change in CAC (%)',P(q3.cac/q1.cac-1),'$110 ÷ $80 − 1.'],['Q3 LTV if churn had stayed at 4% (margin 52%) ($)',R(q3.price*q3.gm/q1.churn),'$40 × 52% ÷ 4%.']],
  w:['In 100 words or fewer: which hypothesis explains most of the deterioration, and what would you do next?',[['diagnosis',2,'Identifies churn as the dominant driver using the numbers.'],['rejections',2,'Explicitly rejects at least one hypothesis (for example price) with evidence.'],['next step',2,'Proposes a concrete next analysis such as churn by cohort or by acquisition channel.']]]},
 x:{brief:'Build a hypothesis test sheet in Excel. Put Q1 and Q3 inputs in blue cells. Calculate LTV, LTV/CAC and the percentage change in each driver with formulas. Add a column that uses IF to mark each hypothesis "Supported" or "Rejected" when the driver changes by more than a threshold you set in a blue cell. Then set Q3 churn to 4% and watch the LTV and verdicts change; restore 7%.',
   acc:'Q3 LTV is $297.14, down 46% from $550.',key:{sheet:'Model',cells:[{cell:'C8',label:'Q3 LTV',expected:l3},{cell:'D8',label:'LTV change',expected:l3/l1-1,tolerance:{abs:0.0005}}]},scenario:{q3Churn:.04,expectedLtv:R(q3.price*q3.gm/.04)}},
 exam:{title:'Testing hypotheses',items:[
  ['Last year price $50, this year $50. Units fell from 10,000 to 8,500. Revenue change (%)?',-15,'8,500 ÷ 10,000 − 1 at constant price.'],
  ['Unit cost rose from $30 to $33. Change (%)?',10,'$33 ÷ $30 − 1.'],
  ['A branch lost 120 of its 1,500 customers. Churn (%)?',8,'120 ÷ 1,500.'],
  ['Marketing spend was $60,000 for 400 customers last year and $90,000 for 450 this year. Change in CAC (%)?',P((90000/450)/(60000/400)-1),'$200 ÷ $150 − 1.']],
  w:['In 75 words or fewer: turn "profits are down" into one testable hypothesis and name the data that would confirm or refute it.',[['testable',2,'States a specific, falsifiable hypothesis.'],['evidence',2,'Names the specific data and result that would confirm or refute it.']]]}});
}

// ---------- Day 23 (communication) ----------
{ const s=[['Q1',100],['Q2',108],['Q3',121],['Q4',131]]; const idx=[[1,100],[2,100*1.08],[3,100*1.21],[4,100*1.31]];
  const cat=[['Product A',46],['Product B',30],['Product C',16],['Other',8]];
add(23,'Charts that make a point',{kind:'M',skills:['com.charts'],
 obj:['Pick the right chart for the message.','Write a chart title that states the takeaway.','Prepare data for a chart: indexing, shares and changes.'],
 teach:[
  'A chart is not decoration. It exists to make one point quickly. Before drawing anything, write the point in a sentence ("East drove all of the growth"), then choose the chart that shows that point most clearly.',
  'Match the chart to the message. Use a line chart for change over time, a bar chart to compare categories, a stacked bar or a waterfall to show how parts build to a total or a change, and a scatter plot to show a relationship between two measures. Avoid pie charts with more than a handful of slices, and avoid 3D effects.',
  'Make the honest choices. Bar charts must start at zero, because the bar length encodes the value. Line charts may start higher but should label the axis. Compare like with like, keep units and time periods consistent, and show the source.',
  'Use the title to state the takeaway rather than describe the chart. "Revenue by quarter" is a label. "Revenue grew 31% in a year, led by Q3" is a message. Remove clutter: gridlines, extra colors and legends you do not need. Highlight the bar or line that matters in one color and mute the rest.',
  'Often the data needs preparing first. Index several series to 100 at a start date to compare growth on one scale. Convert to shares to show mix. Show changes (bridges) when the story is about what moved.',
  'Worked example: revenue by quarter is 100, 108, 121, 131. Indexed to Q1 = 100, the series is 100, 108, 121, 131. Growth Q1 to Q4 is 31%. A good title: "Revenue up 31% in a year, with growth accelerating in Q3".'],
 kc:[
  ['Which chart best shows change over time?','Line chart',['Pie chart','Scatter plot','Stacked pie'],'Lines show trends across time.'],
  ['Bar charts should start at zero because:','The length of the bar represents the value',['It looks nicer','It saves space','Colors need it'],'A truncated bar exaggerates differences.'],
  ['The best chart title is usually:','A sentence stating the takeaway',['The data source only','A description of the axes','The date'],'It tells the reader what to see.'],
  ['Indexing several series to 100 helps you:','Compare growth on a common scale',['Hide the data','Convert to dollars','Remove outliers'],'It aligns different starting points.'],
  ['Which chart best shows how parts build up a total change?','Waterfall (bridge)',['Pie','Line','Radar'],'It shows each contribution step by step.'],
  ['Highlighting one series in color and muting others:','Directs attention to the point',['Hides the key message','Is misleading by definition','Breaks the data'],'Emphasis helps the reader.']],
 case:{title:'Preparing data for a chart (fictional)',scenario:'Harbor Wholesale quarterly revenue ($ thousands): Q1 100, Q2 108, Q3 121, Q4 131. Product mix this year: A 46, B 30, C 16, Other 8 ($ thousands). Round to 1 decimal.',
  items:[['Index of Q2 (Q1 = 100)',idx[1][1],'108 ÷ 100 × 100.'],['Index of Q4 (Q1 = 100)',idx[3][1],'131 ÷ 100 × 100.'],['Growth Q3 to Q4 (%)',R(P(131/121-1),1),'131 ÷ 121 − 1.'],['Growth Q2 to Q3 (%)',R(P(121/108-1),1),'121 ÷ 108 − 1.'],['Total product revenue ($ thousands)',100,'46 + 30 + 16 + 8.'],['Share of product A (%)',46,'46 ÷ 100.'],['Share of A and B combined (%)',76,'(46 + 30) ÷ 100.']],
  w:['Write a chart title (one sentence) and one-sentence takeaway for a line chart of the quarterly revenue, for a CEO audience.',[['takeaway',2,'The title states a conclusion with size, direction or acceleration.'],['accuracy',2,'Numbers and wording are consistent with the data.'],['clarity',2,'Short, plain and active.']]]},
 x:{brief:'Build a chart in Excel from the quarterly revenue and product mix data. Put data in blue input cells. Calculate the index (Q1 = 100), QoQ growth and shares with formulas. Create a line chart of the index with the title written as a takeaway, no gridlines, one highlighted series color and labeled axes, and a bar chart of the mix starting at zero. Then change Q4 to 140 and check the chart title still matches (update it); restore 131.',
   acc:'Q4 index is 131 and A is 46% of the mix.',key:{sheet:'Model',cells:[{cell:'C8',label:'Q4 index',expected:131},{cell:'E4',label:'A share',expected:.46,tolerance:{abs:0.0005}}]},scenario:{q4:140,expectedIndex:140}},
 exam:{title:'Chart data',items:[
  ['Series: 80, 88, 96. Index to the first value = 100. What is the third value?',120,'96 ÷ 80 × 100.'],
  ['Parts: 30, 45, 25. What share is the second part (%)?',45,'45 ÷ 100.'],
  ['A bar chart shows 52 and 55, but the axis starts at 50. By roughly what factor does the second bar look taller than the first (x), to 1 decimal?',2.5,'(55 − 50) ÷ (52 − 50) = 2.5, versus an honest ratio of 1.06.'],
  ['Sales went from 200 to 250. Growth (%)?',25,'250 ÷ 200 − 1.']],
  w:['In 75 words or fewer: explain why a truncated axis on a bar chart is misleading.',[['mechanism',2,'Explains bar length encodes value, so truncation exaggerates differences.'],['example',2,'Uses a numeric or concrete example.']]]}});
}

// ---------- Day 24 (consulting) ----------
{ const price=25, vc=15; const cmr=(price-vc)/price;
  const reqCut=.10/(cmr-.10), allowRise=.10/(cmr+.10);
add(24,'Pricing decisions: what volume do you need?',{kind:'C',skills:['con.pricing'],
 obj:['Calculate the volume change needed to justify a price change.','Use price elasticity to estimate the effect of a price move.','Recommend a price test.'],
 teach:[
  'Pricing is the fastest lever on profit, and the most misunderstood. A price cut feels like it should bring more customers, but each unit sold at a lower price earns less. The question is always: how much extra volume do we need to break even on the change?',
  'The required volume change for a price change is Δvolume% = −Δprice% ÷ (contribution margin ratio + Δprice%). With a 40% contribution margin, a 10% price cut needs +33% volume just to keep profit the same. A 10% price rise can lose 20% of volume before profit falls.',
  'Price elasticity of demand is the percent change in volume divided by the percent change in price. If cutting price by 10% raises volume by 15%, elasticity is −1.5. Demand is elastic when elasticity is below −1 (volume moves more than price) and inelastic when it is between −1 and 0.',
  'Elasticity tells you the revenue effect, but profit depends on margin. A cut that raises revenue can still reduce profit if the margin per unit falls too much. Always translate the volume change into profit.',
  'Estimates of elasticity are uncertain. The consulting answer is usually a test: change price in a few stores or for a sample of customers, measure the response, then decide. Also consider competitors, brand, and customers who anchor on the old price.',
  'Worked example: price $20, variable cost $12 (CM ratio 40%). A 5% cut needs +14.3% volume (5% ÷ (40% − 5%)). Check: new price $19, contribution $7. Volume must rise by $8 ÷ $7 − 1 = 14.3%.'],
 kc:[
  ['A price cut increases profit only if:','The extra volume more than offsets the lower contribution per unit',['Revenue rises slightly','Competitors cut too','Costs are fixed'],'Profit depends on contribution, not just volume.'],
  ['With a high contribution margin, a price cut needs:','Less extra volume to break even',['More extra volume','No extra volume','Negative volume'],'A bigger margin cushions a cut.'],
  ['Price elasticity is:','% change in volume ÷ % change in price',['% change in price ÷ % change in cost','Revenue ÷ price','Profit ÷ volume'],'It measures responsiveness.'],
  ['Demand with elasticity of −2 is:','Elastic',['Inelastic','Perfectly fixed','Impossible'],'Volume moves proportionally more than price.'],
  ['The best way to learn how customers react to a new price is usually to:','Run a controlled price test',['Guess','Copy a competitor','Survey the CEO'],'Evidence beats opinion.'],
  ['A price increase of 10% is profitable as long as volume falls by less than:','The break-even volume loss',['10%','100%','The price'],'It depends on the contribution margin ratio.']],
 case:{title:'Pantry Box pricing (fictional)',scenario:'A meal kit sells at $25 with variable cost $15. Current volume is 30,000 kits a year and fixed costs are $240,000. Round percentages to 1 decimal.',
  items:[['Contribution margin ratio (%)',P(cmr),'($25 − $15) ÷ $25.'],['Volume increase needed to break even on a 10% price cut (%)',R(P(reqCut),1),'10% ÷ (40% − 10%).'],['Volume loss allowed before a 10% price rise reduces profit (%)',R(P(allowRise),1),'10% ÷ (40% + 10%).'],['Current profit ($)',30000*10-240000,'30,000 × $10 − $240,000.'],['Profit after a 10% cut if volume rises 20% ($)',R(36000*7.5-240000,0),'36,000 × $7.50 − $240,000.'],['Elasticity if a 10% price cut raises volume by 15%',-1.5,'+15% ÷ −10%.'],['Profit after a 10% rise if volume falls 15% ($)',R(25500*12.5-240000,0),'25,500 × $12.50 − $240,000.']],
  w:['In 100 words or fewer: marketing wants a 10% price cut. Recommend what to do, using the numbers.',[['analysis',2,'Uses the 33% break-even volume increase (or the profit comparison).'],['recommendation',2,'Gives a clear recommendation such as testing a smaller change or raising price.'],['test',2,'Describes a practical price test and what result would change the decision.']]]},
 x:{brief:'Build a pricing model in Excel. Inputs in blue: price, variable cost, current volume, fixed costs, price change % and volume change %. Calculate contribution, profit before and after, the break-even volume change for the price change, and elasticity with formulas. Add a data table of profit for price changes −15% to +15% and volume responses −30% to +30%. Then set the price change to −10% and volume change to +20% and note profit; restore to 0.',
   acc:'Profit after a 10% cut with +20% volume is $30,000.',key:{sheet:'Model',cells:[{cell:'B12',label:'Break-even volume change',expected:reqCut,tolerance:{abs:0.0005}}]},scenario:{priceChange:-.10,volumeChange:.20,expectedProfit:36000*7.5-240000}},
 exam:{title:'Pricing',items:[
  ['Price $50, variable cost $30. Contribution margin ratio (%)?',40,'($50 − $30) ÷ $50.'],
  ['Same product: volume increase needed to break even on a 5% price cut (%), to 1 decimal?',R(P(.05/(.40-.05)),1),'5% ÷ (40% − 5%).'],
  ['Same product: volume loss allowed on a 5% price rise (%), to 1 decimal?',R(P(.05/(.40+.05)),1),'5% ÷ (40% + 5%).'],
  ['A 4% price cut raises volume 6%. Elasticity?',-1.5,'6% ÷ −4%.']],
  w:['In 75 words or fewer: why can a price cut that raises revenue still reduce profit?',[['mechanism',2,'Explains contribution per unit falls so extra volume may not offset it.'],['example',2,'Gives a numeric example.']]]}});
}

// ---------- Day 25 (consulting) ----------
{ const ini=[['Online ordering',90000,52000,5,.9],['New oven line',150000,60000,5,1],['Loyalty app',60000,30000,4,.7],['Second location',250000,95000,6,.8]];
  const r=.10; const val=ini.map(([n,cost,ben,yrs,p])=>({n,cost,ben,yrs,p,npv:f.pvAnnuity(ben*p,r,yrs)-cost}));
  const idx=val.map(v=>({...v,pi:(v.npv+v.cost)/v.cost}));
add(25,'Prioritizing initiatives',{kind:'C',skills:['con.prioritization'],
 obj:['Compare initiatives on a common financial basis.','Adjust benefits for the probability of success.','Pick the best set under a budget limit.'],
 teach:[
  'Clients rarely lack ideas; they lack the money and attention to do all of them. A consultant\'s job is often to rank the options and recommend a short list. A scoring grid of impact against effort is a good start; a financial comparison is better.',
  'Put every initiative on the same footing. Estimate the up-front cost, the annual benefit and the number of years the benefit lasts. Discount at the company\'s required return to get NPV, so a $10,000 benefit next year and a $10,000 benefit in year five are treated honestly.',
  'Adjust for risk. Multiply the benefit by the probability of success to get an expected benefit. An initiative with a big headline benefit but a 50% chance of working may rank below a modest, near-certain one.',
  'When budget is limited, rank by value per dollar rather than by NPV alone. The profitability index (PV of benefits ÷ cost) shows which projects deliver the most for each dollar. Then fill the budget from the top, checking that you are not splitting a project that cannot be done in part.',
  'Look beyond the numbers before recommending: dependencies (does one project need another?), capacity of the team, strategic fit and what would change your ranking. Say which assumptions the ranking is most sensitive to.',
  'Worked example: initiative costs $100 and delivers $40 a year for 4 years with 80% likelihood, discount rate 10%. Expected benefit $32. PV = 32 × 3.1699 = $101.44. NPV = $1.44, PI = 1.01. Marginal.'],
 kc:[
  ['Why discount initiative benefits?','To compare benefits that arrive in different years fairly',['To make them look smaller','Because it is required by law','To avoid estimating them'],'Time value matters for comparison.'],
  ['Adjusting a benefit for probability of success gives:','An expected benefit',['A guaranteed benefit','The cost','The discount rate'],'Probability-weighted benefit.'],
  ['With a limited budget, a useful ranking measure is:','Profitability index',['Project name','Largest cost','Fewest employees'],'Value per dollar of cost.'],
  ['A project that depends on another being completed first has a:','Dependency to consider in the ranking',['Higher NPV automatically','Lower cost automatically','No risk'],'The order of work matters.'],
  ['Before recommending, you should state:','Which assumptions the ranking is most sensitive to',['Only the highest NPV','The consultant\'s fee','The color theme'],'Sensitivity builds trust and shows what to monitor.'],
  ['An initiative with a 50% chance of success and $100 benefit has an expected benefit of:','$50',['$100','$150','$0'],'Probability × benefit.']],
 case:{title:'Northfield\'s growth options (fictional)',scenario:'Required return 10%. Online ordering: cost $90,000, benefit $52,000 a year for 5 years, 90% likelihood. New oven line: $150,000, $60,000 a year for 5 years, 100%. Loyalty app: $60,000, $30,000 a year for 4 years, 70%. Second location: $250,000, $95,000 a year for 6 years, 80%. Budget $300,000. Round to whole dollars; PI to 2 decimals.',
  items:[...idx.map(v=>[`NPV of ${v.n} using the expected benefit ($)`,R(v.npv,0),`${v.n}: PV of expected benefit minus cost.`]),...idx.map(v=>[`Profitability index of ${v.n} (x)`,R(v.pi),`${v.n}: PV of expected benefit ÷ cost.`]).slice(0,3)],
  w:['In 100 words or fewer: recommend which initiatives to fund within the $300,000 budget and say what could change your mind.',[['selection',2,'Selects a set within the budget consistent with NPV and profitability index.'],['reasoning',2,'Explains the ranking logic using at least two numbers.'],['sensitivity',2,'Names a specific assumption that could change the ranking.']]]},
 x:{brief:'Build an initiative ranking in Excel. Put cost, annual benefit, years and probability in blue input cells for each initiative. Calculate expected benefit, PV of benefits, NPV and profitability index with formulas (use the PV function and also verify with your own formula), then rank with RANK. Add a budget cell and a column showing whether each project fits when funded in rank order. Then change the loyalty app probability to 100% and see if the ranking changes; restore 70%.',
   acc:'NPV of the new oven line is $77,447 (to the nearest dollar).',key:{sheet:'Model',cells:[{cell:'F8',label:'NPV oven line',expected:R(idx[1].npv,0),tolerance:{abs:1}}]},scenario:{loyaltyProbability:1,expectedNpv:R(f.pvAnnuity(30000,r,4)-60000,0)}},
 exam:{title:'Ranking initiatives',items:[
  ['Cost $80,000; benefit $30,000 a year for 4 years; probability 100%; rate 10%. NPV ($)?',R(f.pvAnnuity(30000,.10,4)-80000,0),'$30,000 × 3.1699 − $80,000.'],
  ['Same project but a 60% chance of success. NPV ($)?',R(f.pvAnnuity(18000,.10,4)-80000,0),'Expected benefit $18,000 a year.'],
  ['Same 60% project: profitability index (x), 2 decimals?',R(f.pvAnnuity(18000,.10,4)/80000),'PV of expected benefit ÷ cost.'],
  ['Expected benefit of a $200,000 benefit with a 35% chance ($)?',70000,'0.35 × $200,000.']],
  w:['In 75 words or fewer: why might you reject a high-NPV project?',[['reasons',2,'Names reasons such as risk, dependency, capacity or budget.'],['example',2,'Gives a concrete example.']]]}});
}

// ---------- Day 26 (communication) ----------
{ const sc=[['Downside',.25,-20000],['Base',.50,45000],['Upside',.25,110000]]; const ev=f.expectedValue(sc.map(([,p,v])=>[p,v]));
add(26,'Communicating uncertainty: scenarios and ranges',{kind:'M',skills:['com.uncertainty'],
 obj:['Present a base case with downside and upside scenarios.','Compute a probability-weighted value.','Explain the one assumption that matters most.'],
 teach:[
  'Every forecast is wrong in some way. Good communicators do not hide that; they show how wrong it could be and what it would mean. A single number invites false precision. A range, with a clear base case, builds trust.',
  'The standard format is three scenarios: downside, base and upside. Define each by changing the few assumptions that matter most, not everything at once. Give each scenario a short name and describe in one line what would have to be true.',
  'To summarize, quote the base case first, then the range: "Base case NPV $45,000, ranging from −$20,000 to +$110,000." If you can justify probabilities, compute the probability-weighted value: the sum of each scenario\'s probability times its value.',
  'Say which assumption drives the result. A sensitivity analysis, changing one input at a time, shows which variable moves the answer most. Present that driver clearly: "The decision hinges on retention. At 80% the project loses money."',
  'Be honest about what you do not know and what would change the recommendation. This is not weakness; it tells the reader what to monitor. End with the decision and the trigger, for example "Proceed, and revisit if retention falls below 85% after six months".',
  'Worked example: downside −$10 (25%), base $30 (50%), upside $80 (25%). Expected value = 0.25 × −10 + 0.5 × 30 + 0.25 × 80 = $32.50. The range is −$10 to +$80.'],
 kc:[
  ['A good way to present a forecast is:','A base case with downside and upside scenarios',['A single number with no context','The upside only','The downside only'],'It shows the range of outcomes.'],
  ['Expected value is:','The probability-weighted sum of outcomes',['The highest outcome','The most likely outcome only','The average of two outcomes'],'Weights reflect likelihood.'],
  ['A sensitivity analysis shows:','Which input moves the result most',['Who wrote the model','The tax rate','The final decision'],'It ranks drivers.'],
  ['When defining scenarios you should change:','The few assumptions that matter most',['Every assumption at once','Nothing','Only the labels'],'Keep the scenarios understandable.'],
  ['A good ending to an uncertainty summary is:','A decision and the trigger that would change it',['An apology','More assumptions','A new topic'],'It makes the uncertainty actionable.'],
  ['Presenting only the base case:','Can give false precision',['Is always best','Shows the range','Is required'],'It hides risk.']],
 case:{title:'Presenting the second-location decision (fictional)',scenario:'Three scenarios for the second-location NPV: Downside (25%): −$20,000. Base (50%): $45,000. Upside (25%): $110,000. The project breaks even if retention of loyalty customers is 80%. Round to whole dollars.',
  items:[['Probability-weighted NPV ($)',ev,'0.25 × −20,000 + 0.50 × 45,000 + 0.25 × 110,000.'],['Range: upside minus downside ($)',130000,'$110,000 − (−$20,000).'],['Probability of a negative NPV (%)',25,'Only the downside is negative.'],['Probability-weighted NPV if the downside probability is 40% and base 40% ($)',f.expectedValue([[.4,-20000],[.4,45000],[.2,110000]]),'0.4 × −20,000 + 0.4 × 45,000 + 0.2 × 110,000.'],['NPV change from base to downside (%)',R(P(-20000/45000-1),1),'−$20,000 ÷ $45,000 − 1.'],['NPV change from base to upside (%)',R(P(110000/45000-1),1),'$110,000 ÷ $45,000 − 1.'],['Base-case NPV divided by the downside loss (x)',R(45000/20000,2),'$45,000 ÷ $20,000.']],
  w:['Write a three-sentence summary for the owner: lead with the recommendation, give the base case and range, and name the trigger that would change your view.',[['answer first',2,'Leads with a clear recommendation.'],['range',2,'Gives the base case and the range with correct figures.'],['trigger',2,'Names a specific assumption or trigger that would change the decision.']]]},
 x:{brief:'Build a scenario summary in Excel. Put the three scenarios, their NPVs and probabilities in blue input cells. Calculate the probability-weighted NPV, the range and the probability of a loss with formulas, and a check that probabilities sum to 100%. Add a text cell that builds the summary sentence from the numbers using TEXT and concatenation. Then change the downside probability to 40% (base 40%, upside 20%) and watch the summary change; restore the original.',
   acc:'Probability-weighted NPV is $50,000.',key:{sheet:'Model',cells:[{cell:'B10',label:'Expected NPV',expected:ev}]},scenario:{probs:[.4,.4,.2],expectedNpv:f.expectedValue([[.4,-20000],[.4,45000],[.2,110000]])}},
 exam:{title:'Expected values',items:[
  ['Outcomes: −$10 (30%), $20 (50%), $60 (20%). Expected value ($)?',f.expectedValue([[.3,-10],[.5,20],[.2,60]]),'−3 + 10 + 12.'],
  ['Base $200k, downside $120k. Change from base to downside (%)?',-40,'$120k ÷ $200k − 1.'],
  ['Probabilities 20%, 50%, 30%. Do they sum to 100%? Enter their total (%).',100,'20 + 50 + 30.'],
  ['A project loses $50,000 with 40% probability and gains $80,000 with 60% probability. Expected value ($)?',f.expectedValue([[.4,-50000],[.6,80000]]),'−20,000 + 48,000.']],
  w:['In 75 words or fewer: why should a forecast be presented as a range rather than one number?',[['uncertainty',2,'Explains forecasts are uncertain and a single number gives false precision.'],['action',2,'Explains a range helps the reader decide and know what to monitor.']]]}});
}

// ---------- Day 27: Module 1 project ----------
{ const growth=[.10,.08,.06]; const base=800000;
  const modelNpv=(cp)=>{ let rv=base,ox=280000,nw=.15*base; const fl=[0]; for(let i=0;i<3;i++){ rv*=1+growth[i]; ox*=1.05; const is=f.incomeStatement({rev:rv,cogs:rv*cp,opex:ox,da:30000,interest:20000,taxRate:.25}); const n=.15*rv; fl.push(is.ni+30000-30000-(n-nw)); nw=n; } return f.npv(.10,fl); }; let rev=[base], res=[]; 
  const cogsPct=.55; let opex=280000, nwcPrev=.15*base; const da=30000, capex=30000, interest=20000, tax=.25;
  for(let i=0;i<3;i++){ const r=rev[i]*(1+growth[i]); rev.push(r); opex*=1.05; const is=f.incomeStatement({rev:r,cogs:r*cogsPct,opex,da,interest,taxRate:tax}); const nwc=.15*r; const dN=nwc-nwcPrev; nwcPrev=nwc; const fcf=is.ni+da-capex-dN; res.push({is,fcf,rev:r}); }
  const npv3=f.npv(.10,[0,...res.map(x=>x.fcf)]);
add(27,'Module 1 project: a three-year small-business model',{kind:'F',skills:['fnd.project'],
 obj:['Pull the module together in one working model.','Project an income statement and free cash flow for three years.','Value the cash flows and check the key ratios.'],
 teach:[
  'Today you build, end to end, the kind of model an analyst makes in the first week on a job: a small three-year projection with an income statement, cash flow and a few checks. Every skill from this module appears: statements, working capital, discounting, ratios, and clear presentation.',
  'Start with assumptions. Put every driver in its own blue input cell and label the units: revenue growth by year, COGS as a percentage of revenue, operating expense growth, depreciation, capex, interest, tax rate and working capital as a percentage of revenue. Never type a number into a formula that belongs in an input cell.',
  'Build the income statement down to net income for each year. Then free cash flow: net income plus depreciation, minus capex, minus the increase in working capital. Working capital grows with revenue, so growth uses cash.',
  'Discount the free cash flows at the required return to get the value of the three years of cash flow. This is not the value of the whole business (it ignores everything after year 3), but it is a clean first valuation exercise and prepares you for the full DCF later in the course.',
  'Add checks and a summary. Check that margins and growth rates look sensible, that signs are right, and that totals tie. Then write two sentences that tell a reader what the model says and what matters most. A model nobody can read is not finished.',
  'Worked example: revenue $100 growing 10%; COGS 55%; opex $28 growing 5%; D&A $3; interest $2; tax 25%. Year 1 revenue $110, gross profit $49.5, opex $29.4, EBITDA $20.1, EBIT $17.1, EBT $15.1, tax $3.78, net income $11.33.'],
 kc:[
  ['In a model, assumptions should be:','In their own labeled input cells',['Typed inside formulas','Hidden in comments','Rounded to zero'],'Visible inputs make a model auditable and flexible.'],
  ['Free cash flow in this model equals:','Net income + D&A − capex − increase in working capital',['Net income + capex','Revenue − COGS','EBITDA − tax only'],'It adjusts profit for non-cash items and investment.'],
  ['When revenue grows, working capital usually:','Increases and uses cash',['Falls and releases cash','Is unaffected','Becomes negative'],'More receivables and inventory are needed.'],
  ['Discounting the free cash flows gives:','The present value of those cash flows',['The profit margin','Revenue growth','The tax bill'],'Cash in different years is moved to today.'],
  ['A reasonable model check is:','Do margins, signs and totals make sense?',['Is the font nice?','Is the file small?','Is the color blue?'],'Sense checks catch errors.'],
  ['A finished model should include:','A short summary a reader can act on',['Only raw numbers','No labels','Hidden sheets'],'Communication is part of the work.']],
 case:{title:'Northfield three-year model (fictional)',scenario:'Base revenue $800,000, growing 10%, 8% and 6% in years 1 to 3. COGS 55% of revenue. Operating expenses start at $280,000 and grow 5% a year. D&A $30,000, capex $30,000 and interest $20,000 each year. Tax 25%. Working capital is 15% of revenue (opening $120,000). Required return 10%. Round to whole dollars.',
  items:[...res.map((x,i)=>[`Year ${i+1} revenue ($)`,R(x.rev,0),`Prior year × (1 + ${growth[i]*100}%).`]),...res.map((x,i)=>[`Year ${i+1} EBITDA ($)`,R(x.is.ebitda,0),'Revenue × 45% − operating expenses.']),...res.map((x,i)=>[`Year ${i+1} net income ($)`,R(x.is.ni,0),'(EBITDA − D&A − interest) × 75%.']),...res.map((x,i)=>[`Year ${i+1} free cash flow ($)`,R(x.fcf,0),'Net income + D&A − capex − increase in working capital.']),['NPV of the three years of free cash flow at 10% ($)',R(npv3,0),'Discount each year\'s free cash flow and add.'],['Year 3 interest coverage (EBIT ÷ interest) (x)',R(res[2].is.ebit/interest),'Year 3 EBIT ÷ $20,000.']],
  w:['Write a three-sentence summary of the model for the owner: lead with the answer, give two numbers, and name the assumption that matters most.',[['answer first',2,'Leads with a conclusion about the business\'s trajectory.'],['numbers',2,'Uses two correct figures from the model.'],['driver',2,'Names the most important assumption (such as growth or COGS %) and why.']]]},
 x:{brief:'Build the full Northfield three-year model in Excel on one sheet. Inputs in blue (growth by year, COGS %, opex growth, D&A, capex, interest, tax, working capital %, discount rate). Rows: revenue, COGS, gross profit, operating expenses, EBITDA, D&A, EBIT, interest, pre-tax income, tax, net income, working capital, change in working capital, free cash flow, discount factor, present value, NPV. Add margin and growth ratio rows, a sense-check row, a one-line summary built with a formula, and a chart of EBITDA and free cash flow. Then change COGS to 57% and note the NPV; restore 55%.',
   acc:'Year 3 net income and the NPV of three years of free cash flow match the key.',key:{sheet:'Model',cells:[{cell:'E16',label:'Year 3 net income',expected:res[2].is.ni},{cell:'B30',label:'NPV',expected:npv3}]},scenario:{cogsPct:.57,expectedNpv:R(modelNpv(.57),0)}},
 exam:{title:'Integrated check',items:[
  ['Revenue $500,000, COGS 60%, operating expenses $120,000, D&A $20,000, interest $10,000, tax 25%. Net income ($)?',f.incomeStatement({rev:500000,cogs:300000,opex:120000,da:20000,interest:10000,taxRate:.25}).ni,'EBT $50,000; tax $12,500; net income $37,500.'],
  ['Same business: free cash flow if capex is $25,000 and working capital rises $6,000 ($)?',37500+20000-25000-6000,'Net income + D&A − capex − increase in working capital.'],
  ['Discount that one year of free cash flow at 10% ($)?',R(26500/1.1),'$26,500 ÷ 1.10.'],
  ['EBIT ÷ interest for the business (x)?',R(60000/10000),'$60,000 ÷ $10,000.']],
  w:['In 75 words or fewer: list three checks you would run before sending a model to a client.',[['checks',2,'Names at least three sensible checks (balance, signs, margins, inputs separated, sensitivity).'],['reasoning',2,'Explains why each matters.']]]}});
}
