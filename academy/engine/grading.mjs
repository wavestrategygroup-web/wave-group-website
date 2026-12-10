// Deterministic grading. No AI is used for arithmetic. Points are stored as earned/possible, never only as rounded percentages.
export const GRADE_SCALE=[['A+',95],['A',90],['B',80],['C',70]];
export function letterGrade(pct){ for(const [l,min] of GRADE_SCALE) if(pct>=min) return l; return 'F'; }

// Accepts "$5,000,000", "5,000,000", "5m", "5.0M", "250k", "-45%", "(250)" (accounting negative). Returns NaN if unparseable.
export function parseNumber(input){
  if(typeof input==='number') return Number.isFinite(input)?input:NaN;
  if(typeof input!=='string') return NaN;
  let s=input.trim().replace(/[$,\s]/g,'');
  if(!s) return NaN;
  let neg=false;
  if(/^\(.*\)$/.test(s)){neg=true;s=s.slice(1,-1);}
  s=s.replace(/%$/,'');
  let mult=1; const m=s.match(/^(-?\d*\.?\d+)([kKmMbB])$/);
  if(m){ s=m[1]; mult={k:1e3,m:1e6,b:1e9}[m[2].toLowerCase()]; }
  if(!/^-?\d*\.?\d+$/.test(s)) return NaN;
  const v=parseFloat(s)*mult; return neg?-v:v;
}

// item: {expected, points, tolerance:{abs?,rel?}}  default: 0.5% relative or 0.01 absolute (larger); an explicit abs alone is used exactly.
export function gradeNumeric(input,item){
  const value=parseNumber(input), possible=item.points??1;
  if(Number.isNaN(value)) return {earned:0,possible,correct:false,reason:'not_a_number'};
  const tol=item.tolerance||{};
  // An explicit absolute tolerance is used as given. With no tolerance, the default is 0.5% relative (minimum 0.01 absolute).
  const allowed=(tol.abs!==undefined&&tol.rel===undefined)?tol.abs:Math.max(tol.abs??0.01,Math.abs(item.expected)*(tol.rel??0.005));
  const correct=Math.abs(value-item.expected)<=allowed;
  return {earned:correct?possible:0,possible,correct,value,allowed};
}

// Multiple choice: answer is the option index.
export function gradeChoice(choice,item){ const possible=item.points??1,correct=Number(choice)===item.answer; return {earned:correct?possible:0,possible,correct}; }

// Rubric: criteria [{id,max}], marks {id:number}. Validates bounds so a grader (human or AI) cannot award impossible marks.
export function gradeRubric(criteria,marks,evidence={}){
  let earned=0,possible=0; const rows=[];
  for(const c of criteria){
    const raw=marks?.[c.id]; if(raw===undefined) throw new Error(`Missing mark for criterion ${c.id}`);
    if(!Number.isFinite(raw)||raw<0||raw>c.max) throw new Error(`Mark for ${c.id} must be between 0 and ${c.max}`);
    earned+=raw; possible+=c.max; rows.push({id:c.id,earned:raw,max:c.max,evidence:evidence[c.id]||''});
  }
  return {earned,possible,rows};
}

// Weighted-by-points total across components (no averaging of percentages).
export function aggregate(parts){
  const earned=parts.reduce((a,p)=>a+p.earned,0), possible=parts.reduce((a,p)=>a+p.possible,0);
  const pct=possible?earned/possible*100:0; return {earned,possible,pct,letter:letterGrade(pct)};
}

// Growth that never reports a misleading number: a zero or missing prior period returns null with a reason.
export function growth(current,prior){
  if(prior===0||prior==null||!Number.isFinite(prior)||!Number.isFinite(current)) return {value:null,reason:'prior_period_zero_or_missing'};
  return {value:current/prior-1,reason:null};
}
