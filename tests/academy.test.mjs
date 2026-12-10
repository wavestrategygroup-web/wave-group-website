import test from 'node:test'; import assert from 'node:assert/strict';
import {profitability,ebitdaBridge,breakEvenPrice} from '../academy/engine/sim.mjs';
import {parseNumber,gradeNumeric,gradeChoice,gradeRubric,aggregate,letterGrade,growth} from '../academy/engine/grading.mjs';
import {updateSkill,newSkill,nextAction,reviewDue} from '../academy/engine/skills.mjs';
import {validateCurriculum,nextLesson,lessonStatus,proposeSkip} from '../academy/engine/sequencing.mjs';
import {publicView,gradeComponent} from '../academy/engine/lessons.mjs';
import {day1,lessons} from '../api/_content/day1.mjs';
const near=(a,b,t=1e-6)=>assert.ok(Math.abs(a-b)<=t,`${a} vs ${b}`);

test('Atlas answer key from the curriculum brief',()=>{
  const a=profitability({units:100000,price:50,unitCost:30,fixed:1e6}), b=profitability({units:125000,price:48,unitCost:34,fixed:1.2e6});
  assert.equal(a.revenue,5e6);assert.equal(b.revenue,6e6);assert.equal(a.cogs,3e6);assert.equal(b.cogs,4.25e6);
  assert.equal(a.grossProfit,2e6);assert.equal(b.grossProfit,1.75e6);near(a.grossMargin,.4);near(b.grossMargin,.291666667,1e-6);
  assert.equal(a.ebitda,1e6);assert.equal(b.ebitda,550000);near(a.ebitdaMargin,.2);near(b.ebitdaMargin,.0916667,1e-6);
  near(growth(b.revenue,a.revenue).value,.2);near(growth(b.ebitda,a.ebitda).value,-.45);
});
test('EBITDA bridge matches brief and reconciles',()=>{
  const br=ebitdaBridge({units:100000,price:50,unitCost:30,fixed:1e6},{units:125000,price:48,unitCost:34,fixed:1.2e6});
  assert.deepEqual([br.volume,br.price,br.unitCost,br.opex],[500000,-250000,-500000,-200000]);assert.ok(br.reconciles);assert.equal(br.actualChange,-450000);
});
test('Price scenario $52 gives EBITDA $1.05m',()=>{ assert.equal(profitability({units:125000,price:52,unitCost:34,fixed:1.2e6}).ebitda,1050000); });
test('Simulator validates inputs and handles zero revenue',()=>{
  assert.throws(()=>profitability({units:-1,price:1,unitCost:1,fixed:0}),RangeError);assert.throws(()=>profitability({units:NaN,price:1,unitCost:1,fixed:0}),RangeError);
  assert.equal(profitability({units:0,price:10,unitCost:5,fixed:100}).ebitdaMargin,null);
});
test('parseNumber handles common learner formats',()=>{
  assert.equal(parseNumber('$5,000,000'),5e6);assert.equal(parseNumber('5m'),5e6);assert.equal(parseNumber('250k'),250000);assert.equal(parseNumber('(250)'),-250);assert.equal(parseNumber('-45%'),-45);
  assert.ok(Number.isNaN(parseNumber('abc')));assert.ok(Number.isNaN(parseNumber('')));assert.ok(Number.isNaN(parseNumber('1e5x')));
});
test('numeric grading uses explicit tolerance',()=>{
  assert.ok(gradeNumeric('5,000,000',{expected:5e6}).correct);assert.ok(gradeNumeric('4990000',{expected:5e6}).correct);assert.ok(!gradeNumeric('4900000',{expected:5e6}).correct);
  assert.ok(gradeNumeric('29.17',{expected:29.1667,tolerance:{abs:.05}}).correct);assert.ok(!gradeNumeric('29.3',{expected:29.1667,tolerance:{abs:.05}}).correct);
  assert.equal(gradeNumeric('x',{expected:1}).reason,'not_a_number');
});
test('growth never reports a misleading figure for zero prior',()=>{ assert.equal(growth(10,0).value,null); assert.equal(growth(10,0).reason,'prior_period_zero_or_missing'); });
test('rubric rejects impossible marks; totals are points weighted',()=>{
  const c=[{id:'a',max:2},{id:'b',max:3}];
  assert.throws(()=>gradeRubric(c,{a:3,b:1}));assert.throws(()=>gradeRubric(c,{a:1}));assert.equal(gradeRubric(c,{a:1,b:2.5}).earned,3.5);
  const ag=aggregate([{earned:9,possible:10},{earned:18,possible:20},{earned:8.5,possible:10},{earned:8,possible:10}]);
  near(ag.earned,43.5);assert.equal(ag.possible,50);near(ag.pct,87);assert.equal(ag.letter,'B');
});
test('letter grade boundaries',()=>{ for(const [p,l] of [[100,'A+'],[95,'A+'],[94.99,'A'],[90,'A'],[89.99,'B'],[80,'B'],[79.99,'C'],[70,'C'],[69.99,'F']]) assert.equal(letterGrade(p),l,p); });
test('decision rules and critical prerequisite override',()=>{
  assert.equal(nextAction(92),'accelerate');assert.equal(nextAction(92,{reasoningCorrect:false}),'continue_with_targeted_review');assert.equal(nextAction(85),'continue_with_targeted_review');assert.equal(nextAction(79),'reinforce');assert.equal(nextAction(98,{criticalFailed:true}),'remediate_prerequisite');
});
test('skills: levels move one step, mastery needs delayed retention, weak results are reviewed tomorrow',()=>{
  let s=updateSkill(newSkill(),{pct:70,independent:true,reasoningCorrect:true,date:'2027-01-04'});assert.equal(s.level,1);
  s=updateSkill(s,{pct:92,independent:true,reasoningCorrect:true,date:'2027-01-05'});assert.equal(s.level,2);
  s=updateSkill(s,{pct:95,independent:true,reasoningCorrect:true,date:'2027-01-06'});s=updateSkill(s,{pct:95,independent:true,reasoningCorrect:true,date:'2027-01-07'});assert.equal(s.level,4);
  s=updateSkill(s,{pct:99,independent:true,reasoningCorrect:true,date:'2027-01-08'});assert.equal(s.level,4,'no mastery without delay');
  s=updateSkill(s,{pct:96,independent:true,reasoningCorrect:true,date:'2027-02-10'});assert.equal(s.level,5);
  let w=updateSkill({...s,level:3},{pct:50,independent:true,reasoningCorrect:false,date:'2027-03-01'});assert.equal(w.level,2);assert.equal(w.nextReview,'2027-03-02');
  assert.deepEqual(reviewDue({g:{nextReview:'2027-03-02',level:2},h:{nextReview:'2027-03-09',level:3}},'2027-03-05').map(x=>x.id),['g']);
});
test('curriculum validation catches bad prerequisites',()=>{
  assert.deepEqual(validateCurriculum([{id:'a',day:1,teaches:['x']},{id:'b',day:2,teaches:['y'],requires:[{skill:'x',min:1}]}]),[]);
  assert.ok(validateCurriculum([{id:'a',day:1,requires:[{skill:'x',min:1}],teaches:[]},{id:'b',day:2,teaches:['x']}]).length>0);
  assert.ok(validateCurriculum([{id:'a',day:1,requires:[{skill:'nope',min:1}]}]).length>0);
  assert.ok(validateCurriculum([{id:'a',day:1},{id:'a',day:2}]).length>0);
});
test('sequencing serves one lesson, never doubles up, locks on unmet prerequisites, records skips',()=>{
  const ls=[{id:'a',day:1,teaches:['x']},{id:'b',day:2,teaches:['y'],requires:[{skill:'x',min:2,critical:true}]},{id:'c',day:3,teaches:['z']}];
  assert.equal(nextLesson(ls,{},{}).lesson.id,'a');
  let n=nextLesson(ls,{x:{level:1}},{a:{complete:true}});assert.equal(n.lesson.id,'b');assert.equal(n.status,'locked');assert.equal(n.unmet[0].critical,true);
  assert.equal(nextLesson(ls,{x:{level:2}},{a:{complete:true}}).status,'available');
  assert.equal(proposeSkip(ls[2],{z:{level:3}}).allowed,false);const sk=proposeSkip(ls[2],{z:{level:4}});assert.ok(sk.allowed&&sk.record.reason.includes('z'));
});
test('Day 1 content: key matches brief, public view leaks nothing',()=>{
  const exp=Object.fromEntries(day1.components.find(c=>c.id==='case').items.map(i=>[i.id,i.expected]));
  assert.equal(exp.c1,5e6);assert.equal(exp.c2,6e6);assert.equal(exp.c7,1e6);assert.equal(exp.c8,550000);near(exp.c12,-45);assert.equal(exp.c13,500000);assert.equal(exp.c14,-500000);
  assert.equal(day1.components.find(c=>c.id==='excel').scenarioKey.expectedEbitda,1050000);
  const total=day1.components.reduce((a,c)=>a+c.points,0);assert.equal(total,50);
  for(const c of day1.components.filter(c=>c.type==='closed')){ const items=c.items.reduce((a,i)=>a+i.points,0)+(c.rubric?.points||0); assert.equal(items,c.points,c.id); }
  const json=JSON.stringify(publicView(day1)); for(const leak of ['"expected"','"answer"','"why"','bridgeKey','scenarioKey','tolerance','expectedEbitda']) assert.ok(!json.includes(leak),leak);
  assert.ok(json.includes('Atlas Distribution'));
});
test('grading API logic: all-correct, all-wrong, blanks, and key release only after submission',()=>{
  const c=day1.components.find(c=>c.id==='case');
  const good=Object.fromEntries(c.items.map(i=>[i.id,String(i.expected)])); const r=gradeComponent(day1,'case',good);
  assert.equal(r.auto.earned,14);assert.equal(r.auto.possible,14);assert.equal(r.written.status,'not_submitted');
  const r2=gradeComponent(day1,'case',{...good,case_written:'EBITDA fell because unit cost rose.'});assert.equal(r2.written.status,'pending_review');
  assert.equal(gradeComponent(day1,'case',{}).auto.earned,0);
  const kc=day1.components.find(c=>c.id==='kc');const ans=Object.fromEntries(kc.items.map(i=>[i.id,i.answer]));assert.equal(gradeComponent(day1,'kc',ans).auto.earned,10);
  assert.throws(()=>gradeComponent(day1,'excel',{}));assert.throws(()=>gradeComponent(day1,'nope',{}));
  const ex=day1.components.find(c=>c.id==='exam');const eg=Object.fromEntries(ex.items.map(i=>[i.id,String(i.expected)]));assert.equal(gradeComponent(day1,'exam',eg).auto.earned,6);
  near(ex.items.find(i=>i.id==='e6').expected,34.4444444,1e-6);near(ex.items.find(i=>i.id==='e4').expected,-44.827586,1e-5);
});
test('handler returns 405, 400 and 200',async()=>{
  const {default:h}=await import('../api/academy/grade.js'); const mk=(m,b)=>{let o={};return [{method:m,body:b},{setHeader(){},status(c){o.c=c;return this},json(j){o.j=j;return this}},o];};
  let [rq,rs,o]=mk('GET');await h(rq,rs);assert.equal(o.c,405);
  [rq,rs,o]=mk('POST',{});await h(rq,rs);assert.equal(o.c,400);
  [rq,rs,o]=mk('POST',{lessonId:'d001',componentId:'kc',answers:{k1:1}});await h(rq,rs);assert.equal(o.c,200);assert.equal(o.j.auto.earned,1);
  [rq,rs,o]=mk('POST',{lessonId:'d001',componentId:'excel',answers:{}});await h(rq,rs);assert.equal(o.c,400);
});
