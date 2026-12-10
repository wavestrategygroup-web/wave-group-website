// Curriculum index: authored lessons plus generated review and module-exam days. SERVER-SIDE ONLY.
import {day1} from './day1.mjs';
import {reviewDay} from './dsl.mjs';
import {lessons as m1} from './m1.mjs';
import {lessons as m2} from './m2.mjs';
import {lessons as m3} from './m3.mjs';
import {lessons as m4} from './m4.mjs';
import {lessons as m5} from './m5.mjs';
import {lessons as m6} from './m6.mjs';
import {lessons as m7} from './m7.mjs';
import {lessons as m8} from './m8.mjs';
import {lessons as m9} from './m9.mjs';
const MODULES=[
  {n:1,title:'Financial foundations',lessons:[day1,...m1]},
  {n:2,title:'Accounting and analysis',lessons:m2},
  {n:3,title:'Financial modeling',lessons:m3},
  {n:4,title:'Corporate finance',lessons:m4},{n:5,title:'Valuation',lessons:m5},{n:6,title:'Mergers and acquisitions',lessons:m6},
  {n:7,title:'Debt capital markets and credit',lessons:m7},
  {n:8,title:'Leveraged finance and private equity',lessons:m8},
  {n:9,title:'Analyst preparation',lessons:m9}
];
export const moduleMeta=[
  {n:1,title:'Financial foundations',days:'1–30'},{n:2,title:'Accounting and analysis',days:'31–60'},{n:3,title:'Financial modeling',days:'61–90'},
  {n:4,title:'Corporate finance',days:'91–120'},{n:5,title:'Valuation',days:'121–150'},{n:6,title:'Mergers and acquisitions',days:'151–180'},
  {n:7,title:'Debt capital markets and credit',days:'181–210'},{n:8,title:'Leveraged finance and private equity',days:'211–240'},{n:9,title:'Analyst preparation',days:'241–270'}];
export const lessons={};
const chain=[];
for(const m of MODULES){
  const base=(m.n-1)*30, authored=m.lessons.filter(l=>!l.review);
  for(const l of authored){ lessons[l.id]=l; }
  // review A, B and the module exam are built from items students have already met (Day 1's data-table exam is excluded from the numeric sets)
  if(authored.length<27) continue; // a module's review and exam days appear only once all of its lessons are written
  const pool=authored;
  for(const [off,label] of [[28,'A'],[29,'B'],[30,'exam']]){
    const r=reviewDay(base+off,label,pool);
    lessons[r.id]=r;
  }
}
// Requirements: each lesson needs the first skill of the previous skilled lesson at level 1 (i.e. that lesson has been completed).
const ordered=Object.values(lessons).sort((a,b)=>a.day-b.day); let prevSkill=null;
for(const l of ordered){ if(prevSkill&&l.day>1) l.requires=[{skill:prevSkill,min:1,critical:false}]; if(l.teaches?.length) prevSkill=l.teaches[0]; }
export const all=()=>Object.values(lessons).sort((a,b)=>a.day-b.day);
export const outline=()=>all().map(l=>({id:l.id,day:l.day,module:l.module??Math.ceil(l.day/30),title:l.title,kind:l.kind||'F',review:!!l.review,minutes:l.minutes||60,teaches:l.teaches||[],requires:l.requires||[]}));
