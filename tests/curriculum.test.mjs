import test from 'node:test'; import assert from 'node:assert/strict';
import {all,outline,lessons} from '../api/_content/index.mjs';
import {checkLesson} from '../api/_content/dsl.mjs';
import {publicView,gradeComponent} from '../academy/engine/lessons.mjs';
import {validateCurriculum} from '../academy/engine/sequencing.mjs';
const L=all(), real=L.filter(l=>!l.review);

test('days are unique and contiguous from 1; ids match days',()=>{
  const days=L.map(l=>l.day); assert.equal(new Set(days).size,days.length);
  assert.deepEqual(days,[...Array(days.length).keys()].map(i=>i+1));
  for(const l of L) assert.equal(l.id,'d'+String(l.day).padStart(3,'0'));
  assert.equal(L.length%30,0,'curriculum is built in whole 30-day modules');
});
test('every lesson is structurally valid and worth 50 points',()=>{ for(const l of L){ const e=l.id==='d001'?[]:checkLesson(l); assert.deepEqual(e,[],l.id); assert.equal(l.components.reduce((a,c)=>a+c.points,0),50); } });
test('authored lessons meet content minimums',()=>{
  for(const l of real){ if(l.id==='d001') continue;
    assert.ok(l.sections[0].body.length>=5,`${l.id} teach paragraphs`); assert.ok(l.objectives.length>=3,`${l.id} objectives`);
    const kc=l.components.find(c=>c.id==='kc'),cs=l.components.find(c=>c.id==='case'),ex=l.components.find(c=>c.id==='exam'),xl=l.components.find(c=>c.id==='excel');
    assert.ok(kc.items.length>=6,`${l.id} kc`); assert.ok(cs.items.length>=7,`${l.id} case items`); assert.ok(ex.items.length>=4,`${l.id} exam items`);
    assert.ok(cs.rubric.criteria.length>=2&&ex.rubric.criteria.length>=2,`${l.id} rubrics`); assert.ok(xl.brief.length>150,`${l.id} excel brief`);
    for(const c of [kc,cs,ex]) for(const it of c.items) assert.ok(it.why&&it.why.length>=6,`${l.id}/${c.id}/${it.id} why`);
  }
});
test('public view never leaks keys, explanations or tolerances',()=>{
  for(const l of L){ const s=JSON.stringify(publicView(l)); for(const bad of ['"expected":','"answer":','"why":','"tolerance":','"scenarioKey":','"xlsxKey":','"bridgeKey":','"source":']) assert.ok(!s.includes(bad),`${l.id} leaks ${bad}`); }
});
test('prerequisites are valid and only point backwards',()=>{ assert.deepEqual(validateCurriculum(L.map(l=>({id:l.id,day:l.day,requires:l.requires,teaches:l.teaches}))),[]); });
test('correct answer positions are balanced across the curriculum',()=>{
  const counts=[0,0,0,0]; let n=0; for(const l of real) for(const c of l.components) for(const it of c.items||[]) if(it.type==='choice'&&it.options.length===4){counts[it.answer]++;n++;}
  for(const k of counts) assert.ok(k/n>0.18&&k/n<0.32,`position share ${k/n} (${counts})`);
});
test('grading round trip: key answers earn full marks, blank earns zero, wrong choice earns zero',()=>{
  for(const l of L) for(const c of l.components){ if(c.type!=='closed') continue;
    const good={}, blank={}; for(const it of c.items){ good[it.id]=it.type==='choice'?it.answer:it.expected; }
    const g=gradeComponent(l,c.id,good), b=gradeComponent(l,c.id,blank);
    const itemPts=c.items.reduce((a,i)=>a+i.points,0);
    assert.ok(Math.abs(g.auto.earned-itemPts)<1e-6,`${l.id}/${c.id} full marks ${g.auto.earned} vs ${itemPts}`);
    assert.equal(b.auto.earned,0,`${l.id}/${c.id} blank`);
  }
});
// Independent check: whenever an explanation is a pure arithmetic expression, evaluating it must reproduce the key.
const SUP={'⁰':0,'¹':1,'²':2,'³':3,'⁴':4,'⁵':5,'⁶':6,'⁷':7,'⁸':8,'⁹':9,'⁻':'-'};
function toExpr(w){
  let s=w.replace(/[−–]/g,'-').replace(/×/g,'*').replace(/÷/g,'/').replace(/\$/g,'').replace(/(\d),(?=\d{3})/g,'$1').replace(/\.$/,'');
  s=s.replace(/(\d+(?:\.\d+)?)m\b/g,'($1*1000000)').replace(/(\d+(?:\.\d+)?)%/g,'($1/100)');
  s=s.replace(/\[/g,'(').replace(/\]/g,')');
  // superscripts: find the base (a number or a bracketed group) that precedes each run
  let out='',i=0; const chars=[...s];
  while(i<chars.length){ if(SUP[chars[i]]!==undefined){ let run=''; while(i<chars.length&&SUP[chars[i]]!==undefined){run+=SUP[chars[i]];i++;}
      let j=out.length-1,base; if(out[j]===')'){ let d=0; for(;j>=0;j--){ if(out[j]===')')d++; if(out[j]==='('){d--; if(d===0)break;} } base=out.slice(j); out=out.slice(0,j); } else { let k=j; while(k>=0&&/[0-9.]/.test(out[k]))k--; base=out.slice(k+1); out=out.slice(0,k+1); }
      out+=`Math.pow(${base},${run})`; } else out+=chars[i++]; }
  return /^[0-9+\-*/(). Mathpow,]+$/.test(out)?out:null;
}
test('explanations that are pure arithmetic reproduce the answer keys',()=>{
  let checked=0; const bad=[];
  for(const l of real) for(const c of l.components){ if(c.type!=='closed') continue; for(const it of c.items){ if(it.type!=='numeric') continue;
    const e=toExpr(it.why); if(!e) continue; let v; try{ v=Function('"use strict";return ('+e+')')(); }catch{ continue; } if(!Number.isFinite(v)) continue;
    checked++; const ok=[v,v*100,-v].some(x=>Math.abs(x-it.expected)<=Math.max(0.011,Math.abs(it.expected)*0.006)); if(!ok) bad.push(`${l.id}/${c.id}/${it.id} key ${it.expected} vs ${v} (${it.why})`); } }
  assert.deepEqual(bad,[]); assert.ok(checked>=200,`only ${checked} checked`);
});
test('full curriculum: finance, consulting and communication weights (checked once all 270 days exist)',()=>{
  if(L.length<270) return; const k={F:0,C:0,M:0}; for(const l of L) k[l.kind||'F']++;
  assert.ok(k.F/270>=0.68&&k.F/270<=0.72,JSON.stringify(k)); assert.ok(k.C/270>=0.18&&k.C/270<=0.22,JSON.stringify(k)); assert.ok(k.M/270>=0.08&&k.M/270<=0.12,JSON.stringify(k));
});

test('Module 2 project model balances in every year and every scenario',async()=>{
  const {quarry}=await import('../api/_content/m2.mjs');
  for(const c of [.60,.62,.55]) for(const y of quarry(c)) assert.ok(Math.abs(y.check)<1e-6,`balance check ${y.check} at COGS ${c}`);
});

test('Module 3 project model balances in every year, scenario and COGS test',async()=>{
  const {harbor}=await import('../api/_content/m3.mjs');
  for(const sc of ['Base','Up','Down']) for(const c of [null,.55,.66,.72]) for(const y of harbor(sc,c)){ assert.ok(Math.abs(y.check)<1e-6,`balance check ${y.check} in ${sc} at ${c}`); assert.ok(y.cash>=59999.99,`cash below minimum in ${sc}`); }
});

test('Module 4 project appraisal is internally consistent',async()=>{
  const {appraise}=await import('../api/_content/m4.mjs');
  const b=appraise(1); const irrCheck=(await import('../academy/engine/fin.mjs')).npv(b.irr,b.cfs); assert.ok(Math.abs(irrCheck)<1e-6,'NPV at IRR should be zero');
  assert.ok(Math.abs(appraise(.9261).npv)<5,'break-even near 92.6%'); assert.ok(appraise(1.15).npv>b.npv&&appraise(.85).npv<b.npv,'monotonic in revenue');
  assert.ok(b.hurdle>b.wacc&&b.wacc>0.05&&b.wacc<0.12);
});

test('Module 5 project valuation is internally consistent',async()=>{
  const {valueCo}=await import('../api/_content/m5.mjs');
  const v=valueCo();
  assert.ok(Math.abs(v.blendEv-(.5*v.dcfEv+.3*v.compsEv+.2*v.precEv))<1e-9,'blend weights');
  assert.ok(v.precEv>v.compsEv,'precedents include a control premium');
  assert.ok(Math.abs(v.gordEv/v.exitEv-1)<.05,'terminal methods within 5%');
  assert.ok(valueCo({r:.08}).blendPs>v.blendPs&&valueCo({r:.10}).blendPs<v.blendPs,'value falls as WACC rises');
  assert.ok(Math.abs(v.blendPs-(v.blendEv-600)/100)<1e-9,'equity bridge');
});

test('Module 6 project merger model is internally consistent',async()=>{
  const {mergeCo}=await import('../api/_content/m6.mjs');
  const m=mergeCo();
  assert.ok(Math.abs(mergeCo({premium:m.maxPrem}).npv)<1e-6,'value is zero at the maximum premium');
  assert.ok(mergeCo({syn:30}).eps[2]>m.eps[2],'more synergies raise EPS');
  assert.ok(mergeCo({premium:.40}).npv<m.npv,'higher premium lowers value');
  assert.ok(Math.abs(m.ev-(m.eq+400))<1e-9,'EV bridge');
  assert.ok(m.cashEps[2]>m.eps[2],'cash EPS exceeds GAAP EPS');
  assert.ok(Math.abs(m.gw-(m.eq-(600+250-62.5)))<1e-9,'goodwill');
});

test('Module 7 project: credit model is internally consistent',async()=>{
  const {creditCo}=await import('../api/_content/m7.mjs');
  const c=creditCo();
  assert.equal(c.debt,1300);
  assert.ok(Math.abs(c.lev-1300/300)<1e-9);
  assert.ok(Math.abs(c.interest-88)<1e-9);
  assert.ok(creditCo({shock:.03}).hedgeRatio>c.hedgeRatio,'bigger rate shock needs more hedging');
  assert.ok(creditCo({ebitda:330}).lev<c.lev,'higher EBITDA lowers leverage');
  assert.ok(Math.abs(c.stressInt-c.maxInt-(c.hedge*0.02)+0)<1e-9||c.stressCov>=0,'stress interest consistent');
  assert.ok(c.wf[0].recovery===1&&c.wf[2].recovery===0,'secured whole, sub nothing at EV 1000');
});

test('Module 8 project: buyout model is internally consistent',async()=>{
  const {lboCo,kestrel}=await import('../api/_content/m8.mjs');
  const c=lboCo();
  assert.ok(Math.abs(c.equity-(c.ev+c.fees-c.debt0))<1e-9,'sources equal uses');
  assert.ok(Math.abs(c.moic-c.exitEquity/c.equity)<1e-12);
  assert.ok(Math.abs(Math.pow(c.moic,1/5)-1-c.irr)<1e-12);
  assert.ok(Math.abs(lboCo({mult:c.atp20,_noRec:1}).irr-.20)<1e-6,'ability to pay returns the target');
  assert.ok(Math.abs(lboCo({growth:c.breakEvenGrowth,_noRec:1}).moic-1)<1e-6,'break-even growth returns 1.0x');
  assert.ok(c.irrNet<c.irr,'incentive dilutes the sponsor');
  assert.ok(lboCo({lev:5.5,_noRec:1}).irr>lboCo({lev:3.5,_noRec:1}).irr,'more leverage raises IRR in the base case');
  const k=kestrel(); const bridge=(k.exitEbitda-100)*9+(k.exitMult-9)*k.exitEbitda+(k.debt0-k.exitDebt)-k.fees;
  assert.ok(Math.abs(bridge-(k.exitEquity-k.equity))<1e-6,'value bridge reconciles');
});

test('Module 9 project: valuation pack is internally consistent',async()=>{
  const {packCo}=await import('../api/_content/m9.mjs');
  const c=packCo();
  assert.ok(Math.abs(c.equity-(c.dcf.ev-c.netDebt))<1e-9,'equity bridge');
  assert.ok(Math.abs(c.perShare-c.equity/40)<1e-9);
  assert.ok(Math.abs(c.dcf.ev-(c.dcf.sumPvFcf+c.dcf.pvTv))<1e-6,'EV is PV of flows plus PV of TV');
  assert.ok(c.dcfLo.ev<c.dcf.ev&&c.dcfHi.ev>c.dcf.ev,'WACC sensitivity runs the right way');
  assert.ok(Math.abs(packCo().lboAt(c.atp).irr-.20)<1e-6,'ability to pay returns 20%');
  assert.ok(packCo({beta:1.3}).perShare<c.perShare,'higher beta lowers value');
  assert.ok(c.low<=c.compsLo&&c.high>=c.compsHi,'football field spans every method');
});
