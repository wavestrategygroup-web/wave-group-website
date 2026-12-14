// POST /api/academy/grade  { lessonId, componentId, answers }
// Stateless Phase 1 grader: deterministic numeric/choice grading with answer keys held server-side. Keys are returned only AFTER submission.
// Persistence (attempts, scores, skills) is added when the database is connected; see docs/ACADEMY_PLAN.md.
import {lessons} from '../_content/index.mjs';
import {gradeComponent} from '../../academy/engine/lessons.mjs';
export default async function handler(req,res){
  if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({error:'Method not allowed'});}
  const {lessonId,componentId,answers}=req.body||{};
  const lesson=typeof lessonId==='string'&&Object.hasOwn(lessons,lessonId)?lessons[lessonId]:null;
  if(!lesson||typeof componentId!=='string'||typeof answers!=='object'||answers===null) return res.status(400).json({error:'lessonId, componentId and answers are required.'});
  try{ return res.status(200).json(gradeComponent(lesson,componentId,answers)); }
  catch(e){ const internal=e instanceof TypeError||e instanceof RangeError||e instanceof ReferenceError||e instanceof SyntaxError; if(internal) console.error('grader',e); return res.status(400).json({error:internal?'That answer could not be checked. Please try again.':String(e.message).slice(0,200)}); }
}
