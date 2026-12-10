// GET /api/academy/lesson?id=d012  -> learner-safe lesson (no answer keys)
import {lessons} from '../_content/index.mjs';
import {publicView} from '../../academy/engine/lessons.mjs';
export default async function handler(req,res){
  const l=lessons[String(req.query?.id||'')];
  if(!l) return res.status(404).json({error:'Lesson not found'});
  return res.status(200).json(publicView(l));
}
