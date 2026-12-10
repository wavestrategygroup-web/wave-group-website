// Skill scale: 0 not started, 1 introduced, 2 developing, 3 competent, 4 strong, 5 mastered. All thresholds are configurable defaults.
export const CONFIG={accelerateAt:90,continueAt:80,dropBelow:60,retentionMinDays:14,reviewDays:{1:1,2:3,3:7,4:21,5:60}};
const DAY=86400000, d=x=>new Date(x).getTime();
export function newSkill(){ return {level:0,evidence:[],nextReview:null,passedAt:null}; }

// evidence: {pct, independent, reasoningCorrect, date}. Level moves at most one step per assessment.
export function updateSkill(skill,ev,cfg=CONFIG){
  const s={...skill,evidence:[...skill.evidence,ev]}; let level=s.level;
  if(level===0) level=1;                                   // first exposure
  else if(ev.pct>=cfg.accelerateAt&&ev.independent&&ev.reasoningCorrect) level=Math.min(level+1,4);
  else if(ev.pct>=cfg.continueAt) level=Math.max(level,2);
  else if(ev.pct<cfg.dropBelow) level=Math.max(1,level-1);
  // Mastery (5) requires independent application AND a delayed retention check passed after at least retentionMinDays.
  if(skill.level===4&&ev.independent&&ev.reasoningCorrect&&ev.pct>=cfg.accelerateAt&&s.passedAt&&d(ev.date)-d(s.passedAt)>=cfg.retentionMinDays*DAY) level=5;
  if(level>=4&&!s.passedAt) s.passedAt=ev.date;           // start the retention clock the first time strong performance is shown
  s.level=level;
  const gap=ev.pct<cfg.continueAt?1:cfg.reviewDays[level]; // weak performance is reviewed tomorrow
  s.nextReview=new Date(d(ev.date)+gap*DAY).toISOString().slice(0,10);
  return s;
}
// Decision after a lesson. Essential prerequisite failures override the aggregate score.
export function nextAction(pct,{reasoningCorrect=true,criticalFailed=false}={},cfg=CONFIG){
  if(criticalFailed) return 'remediate_prerequisite';
  if(pct>=cfg.accelerateAt&&reasoningCorrect) return 'accelerate';
  if(pct>=cfg.continueAt) return 'continue_with_targeted_review';
  return 'reinforce';
}
export function reviewDue(skills,today){ return Object.entries(skills).filter(([,s])=>s.nextReview&&s.nextReview<=today).map(([id,s])=>({id,level:s.level,nextReview:s.nextReview})).sort((a,b)=>a.nextReview.localeCompare(b.nextReview)); }
