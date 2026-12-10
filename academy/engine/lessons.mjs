import {gradeNumeric,gradeChoice,gradeRubric,aggregate} from './grading.mjs';
import {XLSX} from './xlsx.mjs';
// Learner-safe view: removes every answer key, tolerance, explanation and bridge/scenario key.
export function publicView(lesson){
  const strip=it=>{const {answer,expected,why,tolerance,source,...rest}=it;return rest;};
  return {id:lesson.id,day:lesson.day,module:lesson.module??Math.ceil(lesson.day/30),kind:lesson.kind||'F',review:!!lesson.review,title:lesson.title,minutes:lesson.minutes,objectives:lesson.objectives,teaches:lesson.teaches,sections:lesson.sections,
    components:lesson.components.map(c=>{const {items,rubric,bridgeKey,scenarioKey,xlsxKey,...rest}=c;return {...rest,...(c.type==='excel'?{xlsx:xlsxKey?{sheet:xlsxKey.sheet,cells:xlsxKey.cells.map(({cell,label})=>({cell,label}))}:null,scenarioLabel:XLSX.scenarioLabel(scenarioKey)}:{}),items:items?.map(strip),rubric:rubric?{id:rubric.id,prompt:rubric.prompt,points:rubric.points,criteria:rubric.criteria}:(Array.isArray(c.rubric)?c.rubric:undefined)};})};
}
// Grades the auto-gradable part of one component. Written answers are returned as pending review (human or validated AI) with the rubric.
export function gradeComponent(lesson,componentId,answers){
  const comp=lesson.components.find(c=>c.id===componentId); if(!comp) throw new Error('Unknown component');
  if(comp.type!=='closed') throw new Error('Component is not auto-gradable');
  const results=[]; let earned=0,possible=0;
  for(const it of comp.items){
    const r=it.type==='choice'?gradeChoice(answers?.[it.id],it):gradeNumeric(answers?.[it.id],it);
    earned+=r.earned;possible+=r.possible;
    results.push({id:it.id,correct:r.correct,earned:r.earned,possible:r.possible,explanation:it.why,...(it.type==='numeric'?{expected:it.expected,yourAnswer:r.value??null}:{correctOption:it.options[it.answer]})});
  }
  const out={componentId,auto:{earned,possible},results};
  if(comp.rubric?.criteria){ const text=String(answers?.[comp.rubric.id]||'').trim(); out.written={id:comp.rubric.id,status:text?'pending_review':'not_submitted',possible:comp.rubric.points,criteria:comp.rubric.criteria,wordCount:text?text.split(/\s+/).length:0}; }
  return out;
}
export {gradeRubric,aggregate};

// Grades an uploaded Excel workbook against the lesson's hidden cell key and scenario key.
export async function gradeExcelUpload(lesson,bytes,scenarioAnswer){
  const comp=lesson.components.find(c=>c.type==='excel'); if(!comp) throw new Error('This lesson has no Excel task');
  if(!comp.xlsxKey) throw new Error('This Excel task has no automatic check');
  const insp=await XLSX.inspect(bytes,comp.xlsxKey.sheet);
  return XLSX.grade(comp.xlsxKey,comp.scenarioKey||null,insp,scenarioAnswer);
}
