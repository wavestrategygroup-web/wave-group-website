// POST /api/academy/excel  { lessonId, file: <base64 .xlsx>, scenario: "<typed result>" }
// Grades the Excel task: reads the saved cell values, checks formulas and formatting, and checks the scenario answer.
// The workbook is parsed as data and never executed. Nothing is stored.
import {lessons} from '../_content/index.mjs';
import {gradeExcelUpload} from '../../academy/engine/lessons.mjs';
export const config={api:{bodyParser:{sizeLimit:'4mb'}}};
export default async function handler(req,res){
  if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({error:'Method not allowed'});}
  const {lessonId,file,scenario}=req.body||{};
  const lesson=typeof lessonId==='string'&&Object.hasOwn(lessons,lessonId)?lessons[lessonId]:null;
  if(!lesson||typeof file!=='string'||!file) return res.status(400).json({error:'lessonId and file are required.'});
  if(file.length>3_500_000) return res.status(413).json({error:'The file is larger than 2.5 MB.'});
  let bytes; try{ bytes=new Uint8Array(Buffer.from(file,'base64')); }catch{ return res.status(400).json({error:'The file could not be read.'}); }
  try{ return res.status(200).json(await gradeExcelUpload(lesson,bytes,typeof scenario==='string'?scenario.slice(0,40):'')); }
  catch(e){ const internal=e instanceof TypeError||e instanceof RangeError||e instanceof ReferenceError||e instanceof SyntaxError; if(internal) console.error('grader',e); return res.status(400).json({error:internal?'That answer could not be checked. Please try again.':String(e.message).slice(0,200)}); }
}
