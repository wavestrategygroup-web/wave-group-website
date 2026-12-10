// GET /api/academy/curriculum -> public outline (titles, order, skills taught). No questions or answers.
import {outline,moduleMeta} from '../_content/index.mjs';
export default async function handler(req,res){
  const lessons=outline(); const skills={};
  for(const l of lessons) for(const s of l.teaches) if(!skills[s]) skills[s]=l.title;
  res.setHeader('Cache-Control','public, max-age=300');
  return res.status(200).json({modules:moduleMeta,lessons,skills});
}
