// Deterministic finance functions used for every displayed result. Simplified: all units sold, no D&A in costs.
const num=(x,name,{min=0}={})=>{ if(typeof x!=='number'||!Number.isFinite(x)) throw new RangeError(`${name} must be a finite number`); if(x<min) throw new RangeError(`${name} must be at least ${min}`); return x; };
export function profitability({units,price,unitCost,fixed}){
  num(units,'units'); num(price,'price'); num(unitCost,'unitCost'); num(fixed,'fixed');
  const revenue=units*price, cogs=units*unitCost, grossProfit=revenue-cogs, ebitda=grossProfit-fixed;
  return {revenue,cogs,grossProfit,grossMargin:revenue?grossProfit/revenue:null,fixed,ebitda,ebitdaMargin:revenue?ebitda/revenue:null};
}
// Volume uses previous unit economics; price and unit cost use current volume (as specified in the curriculum brief).
export function ebitdaBridge(prev,cur){
  const a=profitability(prev), b=profitability(cur);
  const volume=(cur.units-prev.units)*(prev.price-prev.unitCost);
  const price=(cur.price-prev.price)*cur.units;
  const unitCost=-(cur.unitCost-prev.unitCost)*cur.units;
  const opex=-(cur.fixed-prev.fixed);
  const sum=volume+price+unitCost+opex, actual=b.ebitda-a.ebitda;
  return {volume,price,unitCost,opex,total:sum,actualChange:actual,reconciles:Math.abs(sum-actual)<1e-6};
}
// Break-even price at fixed volume and costs.
export function breakEvenPrice({units,unitCost,fixed}){ return units>0?(units*unitCost+fixed)/units:null; }
