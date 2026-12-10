// lesson: {id,day,requires:[{skill,min,critical}],teaches:[skillId]}.  skills: {skillId:{level}}.  progress: {lessonId:{complete:bool}}
export function validateCurriculum(lessons){
  const errors=[], ids=new Set(), days=new Set();
  for(const l of lessons){ if(ids.has(l.id)) errors.push(`duplicate lesson id ${l.id}`); ids.add(l.id); if(days.has(l.day)) errors.push(`duplicate day ${l.day}`); days.add(l.day); }
  const teacher={}; for(const l of lessons) for(const s of l.teaches||[]) (teacher[s]??=[]).push(l);
  for(const l of lessons) for(const r of l.requires||[]){
    const ts=teacher[r.skill]; if(!ts) { errors.push(`lesson ${l.id} requires skill ${r.skill} that no lesson teaches`); continue; }
    if(!ts.some(t=>t.day<l.day)) errors.push(`lesson ${l.id} requires ${r.skill} but it is only taught on or after day ${l.day}`);
  }
  return errors;
}
export function lessonStatus(lesson,skills,progress){
  if(progress[lesson.id]?.complete) return {status:'complete'};
  const unmet=(lesson.requires||[]).filter(r=>(skills[r.skill]?.level||0)<r.min);
  if(!unmet.length) return {status:'available'};
  return {status:'locked',unmet:unmet.map(u=>({skill:u.skill,min:u.min,have:skills[u.skill]?.level||0,critical:!!u.critical}))};
}
// One lesson at a time: missed days never double the workload. A locked lesson is never skipped silently.
export function nextLesson(lessons,skills,progress){
  const ordered=[...lessons].sort((a,b)=>a.day-b.day);
  for(const l of ordered){ const st=lessonStatus(l,skills,progress); if(st.status==='complete') continue; return {lesson:l,...st}; }
  return null;
}
// Skipping ahead is allowed only on demonstrated skill and is always recorded with its reason.
export function proposeSkip(lesson,skills,minLevel=4){
  const teaches=lesson.teaches||[]; if(!teaches.length) return {allowed:false,reason:'lesson teaches no tracked skills'};
  const ok=teaches.every(s=>(skills[s]?.level||0)>=minLevel);
  return ok?{allowed:true,record:{lessonId:lesson.id,reason:`skills ${teaches.join(', ')} at level ${minLevel}+`}}:{allowed:false,reason:'skills not yet demonstrated'};
}
