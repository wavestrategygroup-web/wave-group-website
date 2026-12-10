// Day 1 pilot lesson. SERVER-SIDE ONLY: contains answer keys. Lives in api/_content so it is never served as a static file.
// All content is original. Atlas Distribution and Beacon Supply are fictional companies.
import {profitability,ebitdaBridge,breakEvenPrice} from '../../academy/engine/sim.mjs';
import {growth} from '../../academy/engine/grading.mjs';

const atlas25={units:100000,price:50,unitCost:30,fixed:500000+200000+300000};
const atlas26={units:125000,price:48,unitCost:34,fixed:600000+250000+350000};
const A=profitability(atlas25),B=profitability(atlas26),br=ebitdaBridge(atlas25,atlas26);
const beacon1={units:80000,price:40,unitCost:24,fixed:700000}, beacon2={units:90000,price:38,unitCost:26,fixed:760000};
const E1=profitability(beacon1),E2=profitability(beacon2);

const mc=(id,q,options,answer,why)=>({id,type:'choice',prompt:q,options,answer,why,points:1});
const num=(id,prompt,expected,why,extra={})=>({id,type:'numeric',prompt,expected,why,points:1,...extra});

export const day1={
  id:'d001',day:1,module:1,kind:'F',title:'Business profitability',minutes:60,version:1,
  objectives:['Calculate revenue, COGS, gross profit, EBITDA, and the margins.','Separate fixed from variable costs and explain operating leverage.','Distinguish EBITDA from cash flow and from gross profit.','Diagnose why profit fell when revenue grew, and recommend actions.'],
  teaches:['profit.income_statement','profit.margins','profit.cost_behavior','profit.diagnosis'],
  requires:[],
  sections:[
   {id:'s1',title:'The profit ladder',minutes:20,body:[
    'Revenue is units sold multiplied by price. Cost of goods sold (COGS) is the direct cost of the units sold. Gross profit is revenue minus COGS. EBITDA subtracts the remaining operating expenses (salaries, rent, other) from gross profit. It is earnings before interest, taxes, depreciation, and amortization.',
    'A margin is a profit divided by revenue. Gross margin = gross profit ÷ revenue. EBITDA margin = EBITDA ÷ revenue. Margins let you compare years and companies of different sizes.',
    'Fixed costs stay roughly the same when volume changes (rent, salaries). Variable costs move with volume (materials per unit). When fixed costs are large, profit moves by more than revenue in both directions. This is operating leverage.',
    'EBITDA is not cash flow. It ignores capital spending, changes in working capital, interest, and taxes. A company can report healthy EBITDA and still run short of cash.',
    'Worked example: 1,000 units at $20 with a unit cost of $12 and fixed costs of $5,000. Revenue = $20,000. COGS = $12,000. Gross profit = $8,000 (40% margin). EBITDA = 8,000 − 5,000 = $3,000 (15% margin).']}],
  components:[
   {id:'kc',title:'Knowledge check',type:'closed',points:10,items:[
     mc('k1','Gross profit equals:',['Revenue minus operating expenses','Revenue minus COGS','EBITDA minus COGS','Revenue minus taxes'],1,'Gross profit is revenue less the direct cost of the units sold.'),
     mc('k2','What does EBITDA subtract that gross profit does not?',['COGS','Operating expenses such as salaries and rent','Revenue','Nothing'],1,'EBITDA takes gross profit and subtracts operating expenses.'),
     mc('k3','Which cost is most likely fixed?',['Materials per unit','Sales commissions','Annual office rent','Packaging per order'],2,'Rent does not change with units sold in the short run.'),
     mc('k4','Which cost is most likely variable?',['Insurance premium','Materials used per unit','Manager salary','Lease payment'],1,'Materials scale with the number of units made.'),
     mc('k5','Price falls while units and unit cost stay the same. Gross margin:',['Rises','Falls','Is unchanged','Cannot be known'],1,'Revenue falls but COGS does not, so the gross profit share of revenue shrinks.'),
     mc('k6','Operating leverage is highest when a business has:',['Mostly variable costs','Large fixed costs relative to variable costs','No revenue','No competitors'],1,'High fixed costs make profit swing by more than revenue.'),
     mc('k7','Why is EBITDA not the same as cash flow?',['It includes taxes','It ignores capex, working capital, interest and taxes','It is always larger than revenue','It only counts cash sales'],1,'Those items use cash but sit outside EBITDA.'),
     mc('k8','Gross margin is calculated as:',['Gross profit ÷ revenue','Revenue ÷ gross profit','EBITDA ÷ COGS','COGS ÷ units'],0,'A margin is a profit divided by revenue.'),
     mc('k9','Revenue is $2.0m and COGS is $1.2m. What is the gross margin?',['20%','30%','40%','60%'],2,'Gross profit is $0.8m, which is 40% of $2.0m.'),
     mc('k10','Revenue rose 20% but EBITDA fell. A plausible cause is:',['Unit costs and fixed costs grew faster than gross profit','Revenue cannot affect EBITDA','Taxes fell','Depreciation rose'],0,'If costs rise faster than the extra gross profit, EBITDA can fall even as sales grow.')]},
   {id:'case',title:'Integrated case: Atlas Distribution (fictional)',type:'closed',points:20,
    data:{years:['2025','2026'],units:[100000,125000],price:[50,48],unitCost:[30,34],salaries:[500000,600000],rent:[200000,250000],otherOpex:[300000,350000],assumptions:'All units produced are sold. No D&A is included in these costs.'},
    items:[
     num('c1','2025 revenue ($)',A.revenue,'100,000 × $50.'),num('c2','2026 revenue ($)',B.revenue,'125,000 × $48.'),
     num('c3','2025 gross profit ($)',A.grossProfit,'Revenue $5.0m minus COGS $3.0m.'),num('c4','2026 gross profit ($)',B.grossProfit,'Revenue $6.0m minus COGS $4.25m.'),
     num('c5','2025 gross margin (%)',A.grossMargin*100,'$2.0m ÷ $5.0m.',{tolerance:{abs:0.05}}),num('c6','2026 gross margin (%)',B.grossMargin*100,'$1.75m ÷ $6.0m.',{tolerance:{abs:0.05}}),
     num('c7','2025 EBITDA ($)',A.ebitda,'Gross profit $2.0m minus operating expenses $1.0m.'),num('c8','2026 EBITDA ($)',B.ebitda,'Gross profit $1.75m minus operating expenses $1.2m.'),
     num('c9','2025 EBITDA margin (%)',A.ebitdaMargin*100,'$1.0m ÷ $5.0m.',{tolerance:{abs:0.05}}),num('c10','2026 EBITDA margin (%)',B.ebitdaMargin*100,'$0.55m ÷ $6.0m.',{tolerance:{abs:0.05}}),
     num('c11','Revenue growth 2025 to 2026 (%)',growth(B.revenue,A.revenue).value*100,'$6.0m ÷ $5.0m − 1.',{tolerance:{abs:0.05}}),num('c12','EBITDA growth 2025 to 2026 (%)',growth(B.ebitda,A.ebitda).value*100,'$0.55m ÷ $1.0m − 1.',{tolerance:{abs:0.05}}),
     num('c13','EBITDA bridge: volume effect ($). Use 2025 unit economics.',br.volume,'25,000 extra units × ($50 − $30).'),
     num('c14','EBITDA bridge: unit cost effect ($). Use 2026 volume.',br.unitCost,'−($34 − $30) × 125,000.')],
    rubric:{id:'case_written',type:'written',points:6,prompt:'In 150 words or fewer: (1) why did EBITDA fall although revenue grew, (2) recommend three actions, and (3) what is the risk of simply raising the price back?',criteria:[
      {id:'diagnosis',max:2,descriptor:'Identifies that price fell and unit cost and fixed costs rose faster than volume added gross profit, using numbers from the bridge.'},
      {id:'actions',max:2,descriptor:'Three distinct, specific actions linked to the diagnosis (for example unit cost, pricing, fixed cost discipline).'},
      {id:'pricing_risk',max:2,descriptor:'Explains that a higher price may reduce volume, so the gain depends on demand, and names how to test it.'}]},
    bridgeKey:{volume:br.volume,price:br.price,unitCost:br.unitCost,opex:br.opex}},
   {id:'excel',title:'Excel task',type:'excel',points:10,
    brief:'Build the Atlas income statement for 2025 and 2026 in Excel with cell-linked formulas. Inputs in blue, formulas in black, currency with comma separators, section headings and a subtotal border. Then change the 2026 price from $48 to $52, note the EBITDA, and restore $48. The checker reads fixed cells, so put these on a sheet named "Model": 2026 revenue in cell C10; 2025 EBITDA in cell B16; 2026 EBITDA in cell C16.',
    xlsxKey:{sheet:'Model',cells:[{cell:'C10',label:'2026 revenue',expected:B.revenue},{cell:'B16',label:'2025 EBITDA',expected:A.ebitda},{cell:'C16',label:'2026 EBITDA',expected:B.ebitda}]},
    rubric:[{id:'accuracy',max:4,descriptor:'Revenue, gross profit, EBITDA and margins are correct.'},{id:'formulas',max:3,descriptor:'Outputs are formulas that reference input cells. Growth is a formula such as =C18/B18-1, not a typed number. Zero prior periods are handled.'},{id:'formatting',max:2,descriptor:'Blue inputs, black formulas, consistent currency and percentage formats.'},{id:'scenario',max:1,descriptor:'EBITDA depends on the price input so changing price changes EBITDA.'}],
    scenarioKey:{price:52,expectedEbitda:profitability({...atlas26,price:52}).ebitda}},
   {id:'exam',title:'Final exam: Beacon Supply (fictional), closed notes',type:'closed',points:10,timeLimitMinutes:10,
    data:{years:['Year 1','Year 2'],units:[80000,90000],price:[40,38],unitCost:[24,26],fixed:[700000,760000]},
    items:[
     num('e1','Year 2 gross profit ($)',E2.grossProfit,'Revenue $3.42m minus COGS $2.34m.'),
     num('e2','Year 2 gross margin (%)',E2.grossMargin*100,'$1.08m ÷ $3.42m.',{tolerance:{abs:0.05}}),
     num('e3','Year 2 EBITDA ($)',E2.ebitda,'Gross profit $1.08m minus fixed expenses $0.76m.'),
     num('e4','EBITDA growth Year 1 to Year 2 (%)',growth(E2.ebitda,E1.ebitda).value*100,'$0.32m ÷ $0.58m − 1.',{tolerance:{abs:0.05}}),
     num('e5','Revenue growth Year 1 to Year 2 (%)',growth(E2.revenue,E1.revenue).value*100,'$3.42m ÷ $3.2m − 1.',{tolerance:{abs:0.05}}),
     num('e6','Year 2 price at which EBITDA is exactly zero, holding volume and costs constant ($ per unit)',breakEvenPrice(beacon2),'($2.34m COGS + $0.76m fixed) ÷ 90,000 units.',{tolerance:{abs:0.02}})],
    rubric:{id:'exam_written',type:'written',points:4,prompt:'In 100 words or fewer: explain what drove the change in EBITDA and give one recommendation.',criteria:[
      {id:'reasoning',max:2,descriptor:'Correctly attributes the decline to the lower price and higher unit and fixed costs outweighing volume growth.'},
      {id:'recommendation',max:2,descriptor:'A specific, defensible recommendation with a stated trade-off.'}]}}
  ]
};
export const lessons={d001:day1};
