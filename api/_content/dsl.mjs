// Authoring helpers. SERVER-SIDE ONLY (contains answer keys). Every lesson is 50 points:
// knowledge check 10, case 20 (14 numeric + 6 written), Excel task 10, closed-notes exam 10 (6 numeric + 4 written).
// Multiple choice is authored as [question, CORRECT, [wrong, wrong, wrong], why]; options are shuffled deterministically here, so answer indexes cannot be mistyped and positions stay balanced.
function rng(seed){ let a=seed>>>0; return ()=>{ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
export function shuffled(arr,seed){ const r=rng(seed),a=arr.map((v,i)=>({v,i})); for(let i=a.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
const mcItem=(id,[q,right,wrong,why],seed,points)=>{
  const opts=[right,...wrong]; const sh=shuffled(opts,seed*7919+id.length*31+id.charCodeAt(id.length-1));
  return {id,type:'choice',prompt:q,options:sh.map(o=>o.v),answer:sh.findIndex(o=>o.i===0),why,points};
};
const numItem=(id,[prompt,expected,why,tol],points)=>({id,type:'numeric',prompt,expected:Math.round(expected*1e6)/1e6,why,points,...(tol?{tolerance:tol}:{})});
const crit=(list)=>list.map(([id,max,descriptor])=>({id,max,descriptor}));
const DEFAULT_XL=(acc)=>[
  {id:'accuracy',max:4,descriptor:acc||'Key outputs match the expected values.'},
  {id:'formulas',max:3,descriptor:'Outputs are live formulas that reference input cells, not typed numbers. Zero or missing denominators are handled.'},
  {id:'formatting',max:2,descriptor:'Inputs in blue, formulas in black, consistent number formats, clear labels and units.'},
  {id:'scenario',max:1,descriptor:'Changing the scenario input changes the outputs, and the original value is restored.'}];
const sum=(a,f)=>a.reduce((s,x)=>s+f(x),0);
const WK={ F:'finance', C:'consulting', M:'communication' };

// spec: {kind:'F'|'C'|'M', skills:[ids], minutes?, obj:[...], teach:[...], kc:[[q,right,[w,w,w],why]...6-10],
//        case:{title,scenario,data?,items:[[prompt,expected,why,tol?]...],w:[prompt,[[id,max,desc]...]] },
//        x:{brief,acc?,key?:{sheet,cells:[{cell,label,expected,tolerance?}]},scenario?:{text,expected}},
//        exam:{title,items:[[prompt,expected,why,tol?]...],w:[prompt,[[id,max,desc]...]]} }
export function L(day,title,spec){
  const id='d'+String(day).padStart(3,'0'); const module=Math.ceil(day/30);
  const nKc=spec.kc.length, kcPts=10/nKc;
  const kcItems=spec.kc.map((q,i)=>mcItem('k'+(i+1),q,day*100+i,kcPts));
  const cs=spec.case, cPts=14/cs.items.length;
  const caseItems=cs.items.map((it,i)=>numItem('c'+(i+1),it,cPts));
  const ex=spec.exam, ePts=6/ex.items.length;
  const examItems=ex.items.map((it,i)=>numItem('e'+(i+1),it,ePts));
  const rub=(rid,prompt,pts,list)=>({id:rid,type:'written',points:pts,prompt,criteria:crit(list)});
  const xlRubric=DEFAULT_XL(spec.x.acc);
  return {
    id,day,module,title,kind:spec.kind||'F',minutes:60,version:1,
    objectives:spec.obj,teaches:spec.skills,requires:[],
    sections:[{id:'s1',title:'Learn',minutes:20,body:spec.teach}],
    components:[
      {id:'kc',title:'Knowledge check',type:'closed',points:10,items:kcItems},
      {id:'case',title:'Case: '+cs.title,type:'closed',points:20,...(cs.data||cs.scenario?{data:{...(cs.data||{}),...(cs.scenario?{assumptions:cs.scenario}:{})}}:{}),items:caseItems,rubric:rub('case_written',cs.w[0],6,cs.w[1])},
      {id:'excel',title:'Excel task',type:'excel',points:10,brief:spec.x.brief+(spec.x.key?` The checker reads fixed cells, so put these on a sheet named "${spec.x.key.sheet}": ${spec.x.key.cells.map(c=>`${c.label} in cell ${c.cell}`).join('; ')}.`:''),rubric:xlRubric,...(spec.x.key||spec.x.scenario?{xlsxKey:spec.x.key,scenarioKey:spec.x.scenario}:{})},
      {id:'exam',title:'Closed-notes exam: '+ex.title,type:'closed',points:10,timeLimitMinutes:10,items:examItems,rubric:rub('exam_written',ex.w[0],4,ex.w[1])}
    ]
  };
}
// Review and module-exam days are generated from items students have already met, so every key stays code-verified.
export function reviewDay(day,label,lessonsInModule,{groupsProblems,groupsExam}={}){
  const id='d'+String(day).padStart(3,'0'), module=Math.ceil(day/30), r=rng(day*104729);
  const isExam=label==='exam';
  const nProb=groupsProblems??(isExam?3:2), nExam=groupsExam??1, kcN=isExam?15:10;
  const pick=(pool,n)=>{ const a=[...pool]; const out=[]; while(out.length<n&&a.length) out.push(a.splice(Math.floor(r()*a.length),1)[0]); return out; };
  // multiple-choice items are self-contained and sampled one by one; numeric exam items chain context ("same company"), so whole exam sets are used.
  const kcPool=lessonsInModule.flatMap(l=>l.components.find(c=>c.id==='kc').items.map(it=>({it,l})));
  const groups=lessonsInModule.filter(l=>!l.components.some(c=>c.id==='exam'&&c.data));
  const probG=pick(groups,nProb), examG=pick(groups.filter(l=>!probG.includes(l)),nExam);
  const kcSel=pick(kcPool,kcN);
  const flat=(gs)=>gs.flatMap(l=>l.components.find(c=>c.id==='exam').items.map(it=>({it,l})));
  const mk=(sel,prefix,total)=>{ const per=total/sel.length; return sel.map(({it,l},i)=>({...it,id:prefix+(i+1),points:per,source:l.id})); };
  const kcPts=isExam?15:10, probPts=isExam?25:20, exPts=isExam?10:20;
  const days=lessonsInModule.map(l=>l.day);
  return {
    id,day,module,title:isExam?`Module ${module} exam`:`Module ${module} review ${label}`,kind:'F',minutes:60,version:1,review:true,
    objectives:[isExam?'Show what you can do without notes across everything in this module.':'Retrieve what you learned earlier in this module, mixed together, the way an exam or interview would.'],
    teaches:[],requires:[],
    sections:[{id:'s1',title:'How this day works',minutes:5,body:[isExam?'This is a closed-notes exam over the whole module. Work every question by hand or in Excel. Answers are shown only after you submit each section.':'Today mixes questions from across the module. Work them from memory first, then check. Anything you miss comes back in your reviews.',`Lessons covered: days ${Math.min(...days)} to ${Math.max(...days)}.`,'Numeric questions come in short sets that share one scenario, so read the first question of each set carefully.']}],
    components:[
      {id:'kc',title:'Mixed knowledge check',type:'closed',points:kcPts,items:mk(kcSel,'k',kcPts)},
      {id:'case',title:'Mixed problems',type:'closed',points:probPts,items:mk(flat(probG),'c',probPts)},
      {id:'exam',title:isExam?'Timed section':'Second set',type:'closed',points:exPts,timeLimitMinutes:isExam?20:10,items:mk(flat(examG),'e',exPts)}
    ]
  };
}
export const kindCounts=(lessons)=>lessons.reduce((a,l)=>{a[l.kind]=(a[l.kind]||0)+1;return a;},{});
export const checkLesson=(l)=>{
  const errs=[]; const pts=c=>sum(c.items||[],i=>i.points);
  for(const c of l.components){
    if(c.type==='closed'){ if(Math.abs(pts(c)-(c.rubric?c.points-c.rubric.points:c.points))>1e-9) errs.push(`${l.id}/${c.id}: item points ${pts(c)} != expected`); }
    if(c.rubric&&c.type==='written'){}
    if(c.rubric?.criteria&&Math.abs(sum(c.rubric.criteria,k=>k.max)-c.rubric.points)>1e-9) errs.push(`${l.id}/${c.id}: rubric max != points`);
    if(c.type==='excel'&&Math.abs(sum(c.rubric,k=>k.max)-c.points)>1e-9) errs.push(`${l.id}/${c.id}: excel rubric != points`);
    for(const it of c.items||[]){
      if(it.type==='choice'&&(!(it.answer>=0&&it.answer<it.options.length)||new Set(it.options).size!==it.options.length)) errs.push(`${l.id}/${c.id}/${it.id}: bad options`);
      if(it.type==='numeric'&&!Number.isFinite(it.expected)) errs.push(`${l.id}/${c.id}/${it.id}: non-finite key`);
    }
  }
  if(Math.abs(sum(l.components,c=>c.points)-50)>1e-9) errs.push(`${l.id}: total points != 50`);
  return errs;
};
