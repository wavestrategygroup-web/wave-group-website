import {aggregate,letterGrade,gradeRubric} from './engine/grading.mjs';
import {updateSkill,newSkill,nextAction,reviewDue} from './engine/skills.mjs';
import {XLSX} from './engine/xlsx.mjs';
import {Account} from './account.mjs';
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ymd=t=>`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`;
const TODAY=ymd(new Date());
const longDate=s=>new Date(s+'T12:00:00').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});
const fmt=n=>typeof n==='number'?n.toLocaleString('en-US',{maximumFractionDigits:4}):n;
const KIND={F:'Finance',C:'Consulting',M:'Communication'};
const TABS={kc:'Knowledge check',case:'Case',excel:'Excel',exam:'Exam'};
const CRIT={accuracy:'Accuracy',formulas:'Formulas',formatting:'Formatting',scenario:'Scenario'};
let OUT=null,LESSON=null,REV=null,PENDING=null,TICK=null,lastExcel=null;

// ---------- progress: saved in this browser, and synced to a free account when signed in (account.mjs) ----------
const KEY='wave-analyst-lab.v1';
function normalize(p){
  if(!p||typeof p!=='object'||!p.lessons||typeof p.lessons!=='object') p={lessons:{}};
  for(const [id,v] of Object.entries(p.lessons)) if(!/^d\d{3}$/.test(id)||!v||typeof v!=='object') delete p.lessons[id]; else {v.answers=v.answers&&typeof v.answers==='object'?v.answers:{}; v.results=v.results&&typeof v.results==='object'?v.results:{};}
  p.reviews=Array.isArray(p.reviews)?p.reviews.filter(r=>r&&/^d\d{3}$/.test(r.lessonId)&&/^\d{4}-\d{2}-\d{2}$/.test(r.date)&&Number.isFinite(r.pct)):[];
  p.activity=p.activity&&typeof p.activity==='object'?p.activity:{};
  return p;
}
let P={lessons:{}};
try{P=normalize(JSON.parse(localStorage.getItem(KEY)||'null'))}catch(e){P=normalize(null)}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){};Account.changed()};
// Account sync reads and replaces progress through these two hooks.
Account.hook({rerender:()=>{if(OUT)render()},get:()=>P,set:p=>{P=normalize(p);LESSON=null;try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){};render()},count:p=>Object.keys(normalize(JSON.parse(JSON.stringify(p))).lessons).length});
const state={tab:'learn'};
const cur=()=>P.lessons[LESSON.id]||(P.lessons[LESSON.id]={answers:{},results:{}});
const answers=()=>cur().answers, results=()=>cur().results;
const complete=id=>{const r=P.lessons[id]?.results||{};return ['kc','case','exam'].every(k=>r[k])};
const allDone=()=>complete(LESSON.id);
function summaryFor(id){const r=P.lessons[id]?.results||{};const parts=Object.values(r).map(x=>x.auto).filter(Boolean);return parts.length?aggregate(parts):null}
function selfFor(id){const r=P.lessons[id]?.results||{};const s=Object.values(r).map(x=>x.self).filter(Boolean);return s.length?{earned:s.reduce((a,x)=>a+x.earned,0),possible:s.reduce((a,x)=>a+x.possible,0)}:null}
function markActivity(){P.activity[TODAY]=(P.activity[TODAY]||0)+1}
function afterSubmit(id){markActivity();const L=P.lessons[id];if(L&&!L.doneAt&&complete(id))L.doneAt=TODAY;save()}

// Skills replay every completed lesson and every review on the date it happened, so spaced reviews and mastery work.
function skillState(){
  const ev=[], byId=Object.fromEntries(OUT.lessons.map(l=>[l.id,l]));
  for(const l of OUT.lessons) if(complete(l.id)&&l.teaches.length){const s=summaryFor(l.id);ev.push({date:P.lessons[l.id].doneAt||TODAY,order:l.day,pct:s.pct,teaches:l.teaches});}
  for(const r of P.reviews){const l=byId[r.lessonId];if(l)ev.push({date:r.date,order:l.day+.5,pct:r.pct,teaches:l.teaches});}
  ev.sort((a,b)=>a.date.localeCompare(b.date)||a.order-b.order);
  const sk={};for(const e of ev)for(const id of e.teaches)sk[id]=updateSkill(sk[id]||newSkill(),{pct:e.pct,independent:true,reasoningCorrect:e.pct>=80,date:e.date});
  return sk;
}
const SKILL_NAMES={'lbo.interest_cap':'Interest deduction limits','con.prob_forecast':'Probability-weighted forecasts','con.capacity':'Capacity planning','lbo.preferred':'Preferred equity','lbo.downside':'Downside cases','acc.variance':'Variance analysis','con.accretion_vs_value':'Accretion versus value','cf.cost_debt':'Cost of debt','con.lease_buy':'Lease or buy','com.valuation_qa':'Valuation Q&A','com.lender_qa':'Lender Q&A','com.lender_pres':'Lender presentation','lbo.sources_uses':'Sources and uses','com.exec_summary':'Executive summary','com.explain_model':'Explaining a model','profit.diagnosis':'Profit diagnosis','lbo.returns':'LBO returns','ma.premium':'Control premium','val.comps':'Comparable companies','val.precedents':'Precedent transactions','ma.accretion_cash':'Accretion in cash deals','ma.accretion_stock':'Accretion in stock deals','ma.accretion_mixed':'Accretion in mixed deals','com.accretion_board':'Explaining accretion to a board','con.cash_vs_stock':'Cash versus stock','con.bond_vs_loan':'Bond versus loan','dcm.bond_price':'Bond pricing','acc.common_size':'Common-size statements','lbo.ability_to_pay':'Ability to pay','fnd.cash_flow':'Cash flow statement','cf.exclusive':'Mutually exclusive projects','cf.rationing':'Capital rationing','cf.incremental':'Incremental analysis','cf.mm':'Modigliani and Miller','cf.wc':'Working capital policy','cf.irr_mirr':'IRR and MIRR','cf.fx_forward':'FX forwards','con.payout':'Payout policy','con.defense':'Takeover defense','con.fin_scorecard':'Financial scorecard','con.dd_screen':'Due diligence screen','con.qoe':'Quality of earnings','con.nwc_peg':'Working capital peg','dcm.stack':'The debt stack','dcm.curve':'Yield curve','dcm.ratios':'Credit ratios','dcm.cashflow':'Debt service cash flow','dcm.converts':'Convertible bonds','dcm.callable':'Callable bonds','dcm.covenant_ebitda':'Covenant EBITDA','lbo.structure':'Deal structure','lbo.leverage':'Leverage levels','lbo.recap':'Dividend recapitalization','lbo.mip':'Management incentive plan','ma.consideration':'Deal consideration','ma.contribution':'Contribution analysis','ma.stepup':'Tax basis step-up','ma.paydown':'Acquisition debt paydown','ma.arbitrage':'Merger arbitrage','ma.roic':'Deal ROIC','ma.collars':'Price collars','ma.ppa':'Purchase price allocation','ma.proforma_bs':'Pro forma balance sheet','mod.standards':'Modeling standards','mod.audit':'Model audit','mod.circularity':'Circular references','mod.nol':'Tax losses (NOLs)','val.normalize':'Normalizing earnings','val.bridge':'Enterprise to equity value bridge','val.options':'Option value','val.forecast':'Valuation forecast','val.midyear':'Mid-year convention','val.high_growth':'High-growth valuation','val.tv_gordon':'Terminal value (growth method)','val.tv_multiple':'Terminal value (exit multiple)','val.sotp':'Sum of the parts','val.ddm':'Dividend discount model','acc.accrual':'Accrual accounting','acc.three_statement':'Three-statement links','acc.cfs_build':'Building the cash flow statement','acc.ppe':'Property, plant and equipment','acc.op_leverage':'Operating leverage','com.plain_numbers':'Numbers in plain words','com.q_and_a':'Handling questions','com.ic_qa':'Investment committee questions','com.ic_memo':'Investment committee memo','com.mock_ic':'Mock investment committee','prep.tornado':'Tornado charts','prep.irr_moic':'IRR and MOIC','prep.ev_bridge':'EV bridge drill','fnd.tvm':'Time value of money','fnd.rates':'Interest rates','fnd.growth':'Growth rates','pe.fund_economics':'Fund economics','pe.fund_metrics':'Fund metrics','fnd.three_statements':'The three statements'};
const SKILL_AREA={fnd:'Foundations',acc:'Accounting',mod:'Modeling',cf:'Corporate finance',val:'Valuation',ma:'M&A',dcm:'Debt',lbo:'LBO',pe:'Private equity',prep:'Interview prep',con:'Consulting',com:'Communication',profit:'Profitability'};
const SKILL_WORDS={npv:'NPV',irr:'IRR',eps:'EPS',roic:'ROIC',xnpv:'XNPV',capm:'CAPM',wacc:'WACC',eoq:'EOQ',fcff:'FCFF',dcf:'DCF',ytm:'YTM',pik:'PIK',lbo:'LBO',ev:'EV',ma:'M&A',ic:'IC',nwc:'NWC',wc:'working capital',cfs:'cash flow statement',ppe:'PP&E',breakeven:'break-even',ltv:'LTV',dd:'due diligence',fx:'FX',fin:'financial',val:'valuation',cap:'capital',qoe:'quality of earnings',mece:'MECE'};
let SKN=null;
const skillName=id=>{if(!SKN){SKN={};const ids=[...new Set(OUT.lessons.flatMap(l=>l.teaches))],base=Object.fromEntries(ids.map(i=>[i,skillBase(i)])),count={};for(const i of ids)count[base[i]]=(count[base[i]]||0)+1;for(const i of ids)SKN[i]=count[base[i]]>1?`${base[i]} (${SKILL_AREA[i.split('.')[0]]||'other'})`:base[i]}return SKN[id]||skillBase(id)};
const skillBase=id=>{if(SKILL_NAMES[id])return SKILL_NAMES[id];const [area,rest='']=id.split('.');if(rest==='project')return `${SKILL_AREA[area]||'Module'} project`;if(rest==='basics')return `${SKILL_AREA[area]||''} basics`.trim();
  const t=rest.split('_').map(w=>SKILL_WORDS[w]||w).join(' ');return t.charAt(0).toUpperCase()+t.slice(1)};
function levelBar(l){return `<span class="lv" role="img" aria-label="Level ${l} of 5">${[1,2,3,4,5].map(i=>`<i class="${i<=l?'on':''}"></i>`).join('')}</span>`}
function banner(){return `<div class="banner"><b>Free and open.</b> All 270 days are written (<a href="/analyst-lab-syllabus">syllabus</a>, <a href="/sources">how we made this</a>). ${Account.signedIn()?'Your progress is saved to your account.':'Your progress is saved in this browser. <a href="#/transcript">Make a free account</a> to keep it across devices, or download a backup now and then.'} The Lab is for learning only: it isn't financial or investment advice, and its certificates aren't accredited qualifications.</div>`}
const nextLesson=()=>OUT.lessons.find(l=>!complete(l.id))||OUT.lessons[OUT.lessons.length-1];
const dayLabel=l=>l.review?(l.title.includes('exam')?'Module exam':'Review'):KIND[l.kind];
const modStats=()=>OUT.modules.map(m=>{const ls=OUT.lessons.filter(l=>l.module===m.n);const d=ls.filter(l=>complete(l.id)).length;return {m,ls,d,pct:ls.length?Math.round(d/ls.length*100):0}});

// ---------- streak and activity ----------
function streak(){let n=0;const t=new Date();if(!P.activity[ymd(t)])t.setDate(t.getDate()-1);while(P.activity[ymd(t)]){n++;t.setDate(t.getDate()-1)}return n}
function heatmap(){
  const weeks=16, end=new Date(); const start=new Date(end); start.setDate(end.getDate()-end.getDay()-(weeks-1)*7);
  let cells='',active=0,total=0;
  for(let i=0;i<weeks*7;i++){const t=new Date(start);t.setDate(start.getDate()+i);if(t>end){cells+='<i class="hx"></i>';continue}
    total++;const k=ymd(t),n=P.activity[k]||0;if(n)active++;const lv=n===0?0:n<3?1:n<6?2:3;
    cells+=`<i class="h${lv}" title="${longDate(k)}: ${n?n+' submission'+(n>1?'s':''):'no activity'}"></i>`}
  return {html:`<div class="heat" role="img" aria-label="Studied on ${active} of the last ${total} days">${cells}</div>`,active,total};
}

// ---------- dashboard ----------
const DAYBAR='<div class="day-bar" aria-hidden="true"><div style="flex:20"><b>Lesson</b><span>20 min</span></div><div style="flex:15"><b>Case</b><span>15 min</span></div><div style="flex:15"><b>Excel task</b><span>15 min</span></div><div style="flex:10"><b>Check</b><span>10 min</span></div></div>';
function home(){
  const n=nextLesson(); const sk=skillState(); const doneN=OUT.lessons.filter(l=>complete(l.id)).length; const ids=Object.keys(sk);
  const started=P.lessons[n.id]&&Object.keys(P.lessons[n.id].results).length; const ms=modStats();
  const due=reviewDue(sk,TODAY), mastered=ids.filter(id=>sk[id].level>=5).length;
  const upcoming=ids.map(id=>sk[id].nextReview).filter(x=>x&&x>TODAY).sort()[0];
  const st=streak(), hm=heatmap();
  return `<section class="ac"><div class="wrap">${banner()}
  <div class="dash"><div class="today"><p class="kick">Day ${n.day} of 270 · ${n.minutes} min · ${dayLabel(n)}</p><h1>${esc(n.title)}</h1>
   <p class="lede">${n.review?'Mixed questions from across the module, worked closed-notes.':'Learn the idea, work a case, build it in Excel, then take a closed-notes check.'}</p>
   ${n.review?'':DAYBAR}
   <p style="margin-top:26px"><a class="btn btn-primary" href="#/lesson/${n.id}">${started?'Continue lesson':'Start lesson'}</a> <a class="btn" href="#/curriculum">See all 270 days</a></p>
   <p class="muted" style="margin-top:18px">You've finished ${doneN} of ${OUT.lessons.length} days.</p></div>
  <aside class="skills"><h2>Your skills</h2><p class="muted">Levels run from 0 to 5. A skill reaches 5, mastered, when you score 90% or more on a review at least 14 days after you first did well.${ids.length?` You've mastered ${mastered} of ${ids.length}.`:''}</p>
   ${ids.length?ids.slice(-6).map(id=>`<div class="row"><span>${esc(skillName(id))}</span>${levelBar(sk[id].level)}</div>`).join(''):'<p class="muted" style="margin-top:14px">Finish a lesson and your first skills show up here.</p>'}
   ${ids.length>6?`<p class="muted" style="margin-top:8px">Showing the latest 6 of ${ids.length}.</p>`:''}</aside></div>
  <div class="dash2">
   <div class="card rcard"><h2>Review</h2>${due.length?`<p><b>${due.length} skill${due.length>1?'s are':' is'} due.</b> A short mixed quiz on earlier lessons keeps them from fading and moves them toward mastery.</p><ul class="due">${due.slice(0,4).map(x=>`<li>${esc(skillName(x.id))}${levelBar(x.level)}</li>`).join('')}</ul><p><a class="btn btn-primary" href="#/review">Start review</a></p>`:ids.length?`<p>Nothing is due today.${upcoming?` Your next review is on ${longDate(upcoming)}.`:''}</p><p><a class="btn" href="#/review/practice">Practice anyway</a></p>`:'<p class="muted">Reviews start after your first finished lesson. Each skill comes back on a schedule, sooner if you found it hard.</p><ul class="rsched" aria-label="Review schedule"><li><b>Day 1</b> first review</li><li><b>Day 3</b></li><li><b>Day 7</b></li><li><b>Day 21</b></li><li><b>14+ days</b> mastery check</li></ul>'}</div>
   <div class="card scard"><h2>Study streak</h2><p><b class="big">${st}</b> day${st===1?'':'s'} in a row. You've studied on ${hm.active} of the last ${hm.total} days.</p>${hm.html}<p class="muted heat-key"><span>Less</span><i class="h0"></i><i class="h1"></i><i class="h2"></i><i class="h3"></i><span>More</span></p></div>
  </div>
  <h2 class="sech">Your progress</h2><p class="muted" style="margin:-6px 0 12px">Finish a module to print its certificate. <a href="#/certificates">See certificates</a></p><ul class="mrows">${ms.map(({m,ls,d,pct})=>`<li><a class="mrow" href="#/curriculum"><span class="mn">${m.n}</span><span class="mt">${esc(m.title)}</span><span class="mp"><i style="width:${pct}%"></i></span><span class="mc">${d}/${ls.length}</span></a></li>`).join('')}</ul>
  </div></section>`;
}

// ---------- spaced review ----------
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
async function buildReview(practice){
  const sk=skillState(); const due=new Set(reviewDue(sk,TODAY).map(x=>x.id));
  let pool=OUT.lessons.filter(l=>complete(l.id)&&!l.review&&l.teaches.length);
  if(!practice) pool=pool.filter(l=>l.teaches.some(t=>due.has(t)));
  const picks=shuffle(pool).slice(0,4); if(!picks.length) return {mode:practice?'practice':'due',items:[],done:null};
  const per=Math.ceil(8/picks.length), items=[];
  for(const l of picks){const full=await api.lesson(l.id);const kc=full.components.find(c=>c.id==='kc');for(const it of shuffle(kc.items.filter(x=>x.type==='choice')).slice(0,per))items.push({lid:l.id,day:l.day,title:l.title,item:it})}
  return {mode:practice?'practice':'due',items:shuffle(items).slice(0,8),done:null};
}
function reviewView(){
  if(!REV) return `<section class="ac"><div class="wrap"><p class="muted">Loading your review…</p></div></section>`;
  if(!REV.items.length) return `<section class="ac"><div class="wrap">${banner()}<h1>Review</h1><p class="lede">${OUT.lessons.some(l=>complete(l.id))?'Nothing is due right now. Come back when a skill is due, or practice anyway.':'Finish your first lesson and reviews start from there.'}</p><p>${OUT.lessons.some(l=>complete(l.id))?'<a class="btn btn-primary" href="#/review/practice">Practice anyway</a> ':''}<a class="btn" href="#/">Back to the dashboard</a></p></div></section>`;
  const done=REV.done;
  const qs=REV.items.map((x,i)=>{const res=done?.[x.lid+'/'+x.item.id];const val=REV.ans[x.lid+'/'+x.item.id];
    return `<div class="q"><p class="muted src">From Day ${x.day}: ${esc(x.title)}</p><p><b>${i+1}.</b> ${esc(x.item.prompt)}</p>${x.item.options.map((o,j)=>`<label class="opt"><input type="radio" name="rv${i}" data-rk="${x.lid}/${x.item.id}" value="${j}" ${String(val)===String(j)?'checked':''} ${done?'disabled':''}><span>${esc(o)}</span></label>`).join('')}${res?`<div class="fb ${res.correct?'ok-t':'bad-t'}">${res.correct?'Correct.':`Not quite. Answer: ${esc(res.correctOption)}.`} ${esc(res.explanation)}</div>`:''}</div>`}).join('');
  const score=done?Object.values(done).filter(r=>r.correct).length:0;
  return `<section class="ac"><div class="wrap">${banner()}<p class="kick">${REV.mode==='due'?'Spaced review':'Practice'} · ${REV.items.length} questions · about 10 minutes</p><h1>${REV.mode==='due'?'Review what\'s due':'Mixed practice'}</h1><p class="lede">Questions are drawn from lessons you've finished. Answer from memory. That effort is what makes it stick.</p>${qs}
  ${done?`<div class="card hot" style="margin-top:24px"><span class="score">${score} / ${REV.items.length}</span> <span class="muted">correct. Your skill levels and next review dates have been updated.</span><p style="margin-top:12px"><a class="btn btn-primary" href="#/">Back to the dashboard</a> <a class="btn" href="#/review/practice" data-again>Another round</a></p></div>`:`<p style="margin-top:20px"><button class="btn btn-primary" data-review-submit>Check my answers</button> <span class="rmsg muted" role="status"></span></p>`}</div></section>`;
}
async function submitReview(btn){
  const ks=REV.items.map(x=>x.lid+'/'+x.item.id); if(ks.some(k=>REV.ans[k]===undefined)){$('.rmsg').textContent='Answer every question first.';return}
  btn.disabled=true; const by={};for(const x of REV.items)(by[x.lid]||=[]).push(x);
  const done={};
  try{for(const [lid,xs] of Object.entries(by)){const a={};for(const x of xs)a[x.item.id]=REV.ans[lid+'/'+x.item.id];const g=await api.grade(lid,'kc',a);let ok=0;
    for(const x of xs){const r=g.results.find(y=>y.id===x.item.id);done[lid+'/'+x.item.id]=r;if(r.correct)ok++}
    P.reviews.push({date:TODAY,lessonId:lid,pct:ok/xs.length*100});}}
  catch(e){btn.disabled=false;$('.rmsg').textContent='Could not check your answers. Try again.';return}
  REV.done=done; markActivity(); save(); render();
}

// ---------- certificates ----------
const modDone=n=>{const ls=OUT.lessons.filter(l=>l.module===n);return ls.length>0&&ls.every(l=>complete(l.id))};
const labDone=()=>OUT.modules.every(m=>modDone(m.n));
const avgFor=ls=>{const parts=ls.map(l=>summaryFor(l.id)).filter(Boolean);return parts.length?aggregate(parts):null};
function certificates(){
  const rows=OUT.modules.map(m=>{const ls=OUT.lessons.filter(l=>l.module===m.n);const d=ls.filter(l=>complete(l.id)).length;return {m,d,t:ls.length,ok:ls.length>0&&d===ls.length}});
  const lab=labDone(); const earned=rows.filter(r=>r.ok).length+(lab?1:0);
  return `<section class="ac"><div class="wrap">${banner()}<h1>Certificates</h1><p class="lede">Finish every day in a module and you can print a certificate for it. Finish all nine and you get one for the whole Lab. They're free, like the course. They show what you've completed and they aren't an accredited qualification.</p>
  <p class="muted">You've earned ${earned} of ${OUT.modules.length+1}. <a href="#/certificate/sample">See a sample</a>.</p>
  <ul class="crows">${rows.map(({m,d,t,ok})=>`<li class="${ok?'earned':''}"><span class="mn">${m.n}</span><span class="mt"><b>${esc(m.title)}</b><small>${ok?'Complete':`${d} of ${t} days done`}</small></span>${ok?`<a class="btn btn-primary" href="#/certificate/m${m.n}">View certificate</a>`:`<span class="muted">${t-d} to go</span>`}</li>`).join('')}
  <li class="${lab?'earned':''}"><span class="mn">★</span><span class="mt"><b>Wave Analyst Lab</b><small>${lab?'All nine modules complete':'Finish all nine modules'}</small></span>${lab?`<a class="btn btn-primary" href="#/certificate/lab">View certificate</a>`:`<span class="muted">${OUT.modules.length-rows.filter(r=>r.ok).length} modules to go</span>`}</li></ul></div></section>`;
}
function certificate(key){
  const sample=key==='sample'; if(sample) key='m1';
  const isLab=key==='lab'; const mn=isLab?0:+key.slice(1); const m=isLab?null:OUT.modules.find(x=>x.n===mn);
  if(!isLab&&!m) return certificates();
  const ok=sample||(isLab?labDone():modDone(mn));
  if(!ok) return `<section class="ac"><div class="wrap">${banner()}<h1>Not earned yet</h1><p class="lede">Finish every day ${isLab?'in all nine modules':'in this module'} and this certificate unlocks.</p><p><a class="btn btn-primary" href="#/certificates">See your certificates</a></p></div></section>`;
  P.certs=P.certs||{}; if(!sample&&!P.certs[key]){P.certs[key]=TODAY;save()}
  const date=longDate(sample?TODAY:P.certs[key]);
  const ls=isLab?OUT.lessons:OUT.lessons.filter(l=>l.module===mn); const a=sample?{pct:92.4}:avgFor(ls); const dist=a&&a.pct>=90;
  const what=isLab?'all nine modules, 270 days, of the <b>Wave Analyst Lab</b>':`<b>Module ${m.n}: ${esc(m.title)}</b> (Days ${esc(m.days)}) of the <b>Wave Analyst Lab</b>`;
  const nm=(P.name||'').trim();
  return `<section class="ac"><div class="wrap">${banner()}
  <div class="cert-tools"><label>Name on the certificate<input id="certname" type="text" maxlength="60" autocomplete="name" value="${esc(P.name||'')}" placeholder="Your full name"></label><button class="btn btn-primary" data-print="1">Print or save as PDF</button><a class="btn" href="#/certificates">All certificates</a></div>${sample?'<p class="muted" style="margin:-10px 0 20px">This is a sample. Finish a module to earn the real one.</p>':''}
  <div class="cert-sheet" id="certificate"><div class="cert-frame">
   <img class="cert-logo" src="assets/logo-cert.png" alt="Wave Group" width="480" height="96">
   <p class="cert-kind">Certificate of completion${dist?'<span class="cert-dist">with distinction</span>':''}</p>
   <p class="cert-pre">This certifies that</p>
   <p class="cert-name ${nm?'':'ph'}" id="certnameout">${nm?esc(nm):'Your name'}</p>
   <p class="cert-body">has completed ${what}, a free self-paced program in finance and consulting.</p>
   ${a?`<p class="cert-stat">${ls.length} days completed &nbsp;·&nbsp; average checked score ${a.pct.toFixed(1)}%</p>`:''}
   <div class="cert-foot"><div><span>${date}</span><small>Date</small></div><div><span class="cert-sig">Wave Group</span><small>Issued by</small></div></div>
   <p class="cert-fine">Issued for finishing a free course. It is not an accredited qualification. Completion is recorded in the learner's browser and has not been independently verified.</p>
  </div></div></div></section>`;
}

// ---------- curriculum ----------
function curriculum(){
  const n=nextLesson(); const ms=modStats();
  return `<section class="ac"><div class="wrap">${banner()}<h1>Nine modules, 270 days</h1><p class="lede">About 70% finance, 20% consulting and 10% communication. Each module ends with two review days and a closed-notes exam.</p>
  <div class="mods2">${ms.map(({m,ls,d,pct})=>`<details class="mod2" ${m.n===n.module?'open':''}><summary><span class="mn">${m.n}</span><span class="mt"><b>${esc(m.title)}</b><small>Days ${m.days}</small></span><span class="mp"><i style="width:${pct}%"></i></span><span class="mc">${d}/${ls.length}</span></summary>
   ${ls.length?`<div class="dgrid">${ls.map(l=>`<a class="dtile k${l.review?'R':l.kind} ${complete(l.id)?'done':''}" href="#/lesson/${l.id}" ${l.id===n.id?'aria-current="step"':''}><span class="dn">${l.day}${complete(l.id)?' ✓':''}</span><span class="dk">${dayLabel(l)}</span><span class="dtt">${esc(l.title)}</span></a>`).join('')}</div>`:'<p class="muted" style="padding:0 0 20px">Content in development.</p>'}</details>`).join('')}</div>
  </div></section>`;
}

// ---------- lesson components ----------
function itemHTML(c,it,i){
  const res=results()[c.id]?.results.find(r=>r.id===it.id); const val=answers()[c.id+it.id];
  let inner='';
  if(it.type==='choice') inner=it.options.map((o,j)=>`<label class="opt"><input type="radio" name="${c.id}${it.id}" value="${j}" ${val==j&&val!==undefined?'checked':''} ${res?'disabled':''}><span>${esc(o)}</span></label>`).join('');
  else inner=`<input class="num" inputmode="decimal" data-k="${c.id}${it.id}" value="${esc(val??'')}" ${res?'disabled':''} aria-label="${esc(it.prompt)}">`;
  const fb=res?`<div class="fb ${res.correct?'ok-t':'bad-t'}">${res.correct?'Correct.':'Not quite.'} ${it.type==='numeric'&&!res.correct?`Answer: ${fmt(res.expected)}. `:it.type==='choice'&&!res.correct?`Answer: ${esc(res.correctOption)}. `:''}${esc(res.explanation)}</div>`:'';
  return `<div class="q"><p><b>${i+1}.</b> ${esc(it.prompt)}</p>${inner}${fb}</div>`;
}
function dataTable(d){
  const rows=[['Units',d.units],['Price ($)',d.price],['Unit cost ($)',d.unitCost],['Salaries ($)',d.salaries],['Rent ($)',d.rent],['Other opex ($)',d.otherOpex],['Fixed expenses ($)',d.fixed]].filter(r=>r[1]);
  return `<table class="d"><tr><th></th>${d.years.map(y=>`<th>${y}</th>`).join('')}</tr>${rows.map(([n,v])=>`<tr><td>${n}</td>${v.map(x=>`<td>${fmt(x)}</td>`).join('')}</tr>`).join('')}</table>`;
}
const wordLimit=p=>{const m=String(p).match(/(\d+)\s+words?\s+or\s+fewer/i);return m?+m[1]:null};
const words=t=>{const s=String(t||'').trim();return s?s.split(/\s+/).length:0};
function steps(max){return Number.isInteger(max)?Array.from({length:max+1},(_,i)=>i):[0,max/2,max]}
function selfMarkHTML(c,r){
  const w=c.rubric, s=r.self, ans=answers()[w.id]||'';
  if(!String(ans).trim()) return `<div class="fb">You didn't write an answer, so there's nothing to mark.</div>`;
  return `<div class="selfmark"><h3>Mark your written answer</h3><p class="muted">No reviewer or AI marks written answers yet, so you mark your own against the rubric. Be strict: would a manager accept it as written? Self-marked points show separately on your transcript and don't count toward certificates.</p>
  ${w.criteria.map(k=>`<fieldset class="smk"><legend><b>${esc(k.id.replace(/_/g,' '))}</b> <span class="muted">up to ${k.max}. ${esc(k.descriptor)}</span></legend><div class="smv">${steps(k.max).map(v=>`<label><input type="radio" name="sm_${c.id}_${esc(k.id)}" value="${v}" ${s&&s.marks[k.id]===v?'checked':''}> ${v}</label>`).join('')}</div></fieldset>`).join('')}
  <p><button class="btn" data-selfmark="${c.id}">${s?'Update my marks':'Save my marks'}</button> <span class="smsg muted" role="status">${s?`Saved: ${s.earned} of ${s.possible}.`:''}</span></p></div>`;
}
function excelHTML(c){
  const r=results().excel, sc=answers().excel_scenario??'', cells=c.xlsx?.cells||[];
  const mk=r?.excel?.marks||[], last=lastExcel&&lastExcel.lesson===LESSON.id?lastExcel:null;
  return `<h2>${esc(c.title)} <span class="tag">${c.points} points</span></h2><p>${esc(c.brief)}</p>
  ${cells.length?`<h3 style="margin-top:22px">Where your answers go</h3><table class="d xcells"><tr><th>Output</th><th>Sheet</th><th>Cell</th></tr>${cells.map(x=>`<tr><td>${esc(x.label)}</td><td>${esc(c.xlsx.sheet)}</td><td><b>${esc(x.cell)}</b></td></tr>`).join('')}</table>`:''}
  <ol class="xsteps">
   <li><b>Download the starter file.</b> It has a sheet named ${esc(c.xlsx?.sheet||'Model')} with the answer cells marked in yellow. Build the rest of the model around them. <button class="btn" data-starter>Download starter .xlsx</button></li>
   <li><b>Build the model.</b> Type inputs in blue font and use formulas for every number you calculate. Works in Excel or Google Sheets (File, then Download, then Microsoft Excel).</li>
   ${c.scenarioLabel!==undefined&&c.scenarioLabel!==null?`<li><b>Run the scenario.</b> Make the change the brief describes, then enter the ${esc(c.scenarioLabel)} your model shows. Change the input back before you save.<label class="xscen">Scenario result<input class="num" inputmode="decimal" data-k="excel_scenario" value="${esc(sc)}" placeholder="e.g. 45,000 or 9.2%"></label></li>`:''}
   <li><b>Upload your .xlsx.</b> It's checked in seconds and nothing is stored on our side. You can upload again to improve; your best score is kept.<span class="xup"><input type="file" id="xfile" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"><button class="btn btn-primary" data-xlsx>Check my workbook</button></span><span class="xmsg" role="status" aria-live="polite"></span></li>
  </ol>
  <h3 style="margin-top:24px">How it's marked</h3>
  <table class="d xmarks"><tr><th>Part</th><th>What's checked</th><th>Points</th></tr>
   <tr><td>Accuracy</td><td>Each answer cell matches the correct value.</td><td>${mk[0]?`${mk[0].earned} / 4`:'4'}</td></tr>
   <tr><td>Formulas</td><td>Each answer cell is a formula, not a typed number.</td><td>${mk[1]?`${mk[1].earned} / 3`:'3'}</td></tr>
   <tr><td>Formatting</td><td>Typed inputs are in blue font, and the answer cells are formulas in a non-blue font.</td><td>${mk[2]?`${mk[2].earned} / 2`:'2'}</td></tr>
   <tr><td>Scenario</td><td>${c.scenarioLabel?'Your scenario result matches.':'Every answer cell is a live formula.'}</td><td>${mk[3]?`${mk[3].earned} / 1`:'1'}</td></tr></table>
  ${r?`<div class="card hot" style="margin-top:20px"><span class="score">${r.auto.earned} / 10</span> <span class="muted">best score, checked automatically${last&&last.earned<r.auto.earned?`. Your latest upload scored ${last.earned}`:''}.</span>
   <table class="d xres"><tr><th>Output</th><th>Cell</th><th>Your file</th><th>Answer</th><th>Formula</th></tr>${r.excel.checks.map(x=>`<tr class="${x.correct?'okr':'badr'}"><td>${esc(x.label)}</td><td>${esc(x.cell)}</td><td>${x.value===null?'empty':esc(fmt(x.value))}</td><td>${esc(fmt(x.expected))}</td><td>${x.formula?'Yes':'No'}</td></tr>`).join('')}</table>
   <ul class="xnotes">${r.excel.marks.map(x=>`<li><b>${CRIT[x.id]} ${x.earned}/${x.max}.</b> ${esc(x.note)}</li>`).join('')}${r.excel.checks.filter(x=>x.note&&!x.correct).map(x=>`<li><b>${esc(x.cell)}.</b> ${esc(x.note)}</li>`).join('')}</ul>
   <p class="muted" style="font-size:13px">${esc(r.excel.label)}</p></div>`:''}`;
}
function component(c){
  const r=results()[c.id];
  if(c.type==='excel') return excelHTML(c);
  let h=`<h2>${esc(c.title)} <span class="tag">${c.points} points</span></h2>`;
  if(c.timeLimitMinutes&&!r){const t=(cur().timers||={});if(!t[c.id]){t[c.id]=Date.now();save()}h+=`<div class="timer" data-deadline="${t[c.id]+c.timeLimitMinutes*60000}"><span class="tl">Closed notes. ${c.timeLimitMinutes} minutes.</span><b class="tv" role="timer" aria-label="Time remaining">${c.timeLimitMinutes}:00</b><span class="tmsg" role="status"></span></div>`}
  if(c.data) h+=(c.data.assumptions?`<p class="scenario">${esc(c.data.assumptions)}</p>`:'')+(c.data.years?dataTable(c.data):'');
  h+=c.items.map((it,i)=>itemHTML(c,it,i)).join('');
  if(c.rubric){const w=c.rubric,lim=wordLimit(w.prompt),wc=words(answers()[w.id]);h+=`<div class="q"><h3>Written answer · ${w.points} points</h3><p>${esc(w.prompt)}</p><textarea data-k="${w.id}" ${r?'disabled':''} aria-label="Written answer" aria-describedby="wc_${w.id}">${esc(answers()[w.id]||'')}</textarea><p class="wc muted ${lim&&wc>lim?'over':''}" id="wc_${w.id}" data-limit="${lim||''}">${wc} word${wc===1?'':'s'}${lim?` of ${lim}`:''}</p>${r?'':w.criteria.map(k=>`<div class="crit"><b>${esc(k.id.replace(/_/g,' '))} · ${k.max}</b><br><span class="muted">${esc(k.descriptor)}</span></div>`).join('')}${r?.written?selfMarkHTML(c,r):''}</div>`;}
  if(!r) h+=`<p style="margin-top:20px"><button class="btn btn-primary" data-submit="${c.id}">Submit ${esc(c.title.split(':')[0].toLowerCase())}</button></p>`;
  else h+=`<div class="card hot" style="margin-top:20px"><span class="score">${r.auto.earned.toFixed?+r.auto.earned.toFixed(2):r.auto.earned} / ${r.auto.possible}</span> <span class="muted">points checked automatically${r.self?` · ${r.self.earned} / ${r.self.possible} self-marked`:r.written?` · written answer ${r.written.status==='not_submitted'?'left blank':'to self-mark above'}`:''}</span></div>`;
  return h;
}
function lesson(){
  const tabs=[['learn','Learn'],...LESSON.components.map(c=>[c.id,TABS[c.id]||c.title])];
  const t=state.tab; let body='';
  if(t==='learn') body=`<div class="lgrid"><div><h2>${esc(LESSON.sections[0].title)}</h2><div class="sec">${LESSON.sections[0].body.map(p=>`<p>${esc(p)}</p>`).join('')}</div><p style="margin-top:28px"><button class="btn btn-primary" data-tab="${LESSON.components[0].id}">Go to the ${esc((TABS[LESSON.components[0].id]||'first section').toLowerCase())}</button></p></div><aside class="lside"><h3>By the end you can</h3><ul>${LESSON.objectives.map(o=>`<li>${esc(o)}</li>`).join('')}</ul><h3 style="margin-top:22px">Your notes</h3><textarea class="notes" data-notes aria-label="Your notes for this lesson" placeholder="Saved in this browser as you type.">${esc(cur().notes||'')}</textarea><p class="muted" style="font-size:13.5px;margin-top:14px">Stuck on a term? Try the <a href="/finance-glossary" target="_blank" rel="noopener">finance glossary</a> or the <a href="/finance-calculators" target="_blank" rel="noopener">calculators</a>.</p></aside></div>`;
  else body=component(LESSON.components.find(c=>c.id===t));
  const idx=OUT.lessons.findIndex(l=>l.id===LESSON.id), nx=OUT.lessons[idx+1], pv=OUT.lessons[idx-1];
  return `<section class="ac"><div class="wrap">${banner()}<p class="kick">Module ${LESSON.module} · Day ${LESSON.day} · ${LESSON.minutes} min · ${dayLabel(LESSON)}</p><h1>${esc(LESSON.title)}</h1>
  <div class="tabs" role="tablist" aria-label="Lesson sections">${tabs.map(([id,l])=>`<button role="tab" id="tab-${id}" aria-selected="${t===id}" tabindex="${t===id?0:-1}" data-tab="${id}" class="${results()[id]?'done':''}">${l}</button>`).join('')}</div><div role="tabpanel" aria-labelledby="tab-${t}">${body}</div>
  ${allDone()?`<div class="card hot" style="margin-top:32px"><h3>Lesson complete</h3><p class="muted">${results().excel?'':'The Excel task is optional for completion but adds up to 10 points. '}The skills from this lesson come back in your reviews.${modDone(LESSON.module)?` Module ${LESSON.module} is complete. <a href="#/certificate/m${LESSON.module}">Get your certificate</a>.`:''}</p><p style="margin-top:12px"><a class="btn btn-primary" href="#/transcript">View transcript</a>${nx?` <a class="btn" href="#/lesson/${nx.id}">Next: Day ${nx.day}</a>`:''}</p></div>`:''}
  <p class="muted" style="margin-top:32px">${pv?`<a href="#/lesson/${pv.id}">&larr; Day ${pv.day}</a>`:''}${pv&&nx?' &nbsp;·&nbsp; ':''}${nx?`<a href="#/lesson/${nx.id}">Day ${nx.day} &rarr;</a>`:''}</p></div></section>`;
}

// ---------- transcript and your data ----------
function transcript(){
  const rows=OUT.lessons.filter(l=>P.lessons[l.id]&&Object.keys(P.lessons[l.id].results).length);
  const tot=rows.length?aggregate(rows.map(l=>summaryFor(l.id)).filter(Boolean)):null;
  const selfTot=rows.map(l=>selfFor(l.id)).filter(Boolean).reduce((a,s)=>({earned:a.earned+s.earned,possible:a.possible+s.possible}),{earned:0,possible:0});
  const last=rows.filter(l=>complete(l.id)).slice(-1)[0]; const ls=last?summaryFor(last.id):null; const act=ls?nextAction(ls.pct,{reasoningCorrect:ls.pct>=80}):null;
  const actText={accelerate:'Move ahead. You showed independent, correct work.',continue_with_targeted_review:'Continue, with a short targeted review of weak items.',reinforce:'Reinforce this lesson before moving on.'};
  const sk=skillState(), n2=x=>+x.toFixed(2);
  return `<section class="ac"><div class="wrap">${banner()}<h1>Transcript</h1><p class="lede">We keep the points you earned and the points available for every lesson, so you can see exactly where each grade comes from.</p>${tot?`<div class="tsum"><div><b>${tot.pct.toFixed(1)}%</b><span>checked score</span></div><div><b>${tot.letter}</b><span>grade</span></div><div><b>${rows.length}</b><span>lessons started</span></div><div><b>${P.reviews.length}</b><span>review answers</span></div></div>`:''}
  <div class="card"><table class="d"><tr><th>Day</th><th>Lesson</th><th>Checked points</th><th>%</th><th>Grade</th><th>Self-marked</th></tr>
  ${rows.length?rows.map(l=>{const s=summaryFor(l.id),sf=selfFor(l.id);return s?`<tr><td>${l.day}</td><td style="text-align:left;color:var(--ink)"><a href="#/lesson/${l.id}">${esc(l.title)}</a>${complete(l.id)?'':' (in progress)'}</td><td>${n2(s.earned)} / ${s.possible}</td><td>${s.pct.toFixed(1)}%</td><td><b>${s.letter}</b></td><td>${sf?`${sf.earned} / ${sf.possible}`:''}</td></tr>`:''}).join('')+`<tr><td></td><td style="text-align:left"><b>All lessons</b></td><td>${n2(tot.earned)} / ${tot.possible}</td><td>${tot.pct.toFixed(1)}%</td><td><b>${tot.letter}</b></td><td>${selfTot.possible?`${selfTot.earned} / ${selfTot.possible}`:''}</td></tr>`:`<tr><td colspan="6" style="text-align:left">Nothing graded yet. Submit a section in any lesson.</td></tr>`}</table>
  ${rows.length?`<p class="muted">Checked points come from automatic marking: questions, numbers and uploaded Excel files. Written answers are self-marked and shown separately. Certificates use checked points only.</p>`:''}</div>
  ${act?`<h2>What happens next</h2><div class="card"><p>${actText[act]}</p><div style="margin-top:12px">${last.teaches.map(id=>{const s=sk[id];return s?`<div class="row"><span>${esc(skillName(id))}</span>${levelBar(s.level)}<span class="muted">review ${longDate(s.nextReview)}</span></div>`:''}).join('')}</div></div>`:''}
  <h2>Grade scale</h2><p class="muted">A+ 95–100 · A 90–94.9 · B 80–89.9 · C 70–79.9 · F below 70</p>
  <h2>Your account</h2><div class="card" id="acct">${Account.view()}</div>
  <h2>Your data</h2><div class="card"><p>${Account.signedIn()?'Your progress is saved in this browser and synced to your account.':'Your progress lives in this browser.'} Download a backup to keep a copy of your own, or restore one here.</p>
   <p class="data-btns"><button class="btn btn-primary" data-backup>Download a backup</button> <label class="btn filebtn">Restore from a backup<input type="file" id="restore" accept=".json,application/json"></label> <button class="btn" data-reset>Clear my progress</button></p>
   <div class="dmsg" role="status" aria-live="polite">${PENDING?`<p><b>${PENDING.kind==='reset'?'Clear everything?':'Replace your progress?'}</b> ${PENDING.kind==='reset'?'This deletes all your answers, scores, notes and reviews in this browser. Download a backup first if you might want them.':`The backup has ${PENDING.count} lesson${PENDING.count===1?'':'s'} with progress${PENDING.when?`, saved ${esc(PENDING.when)}`:''}. It replaces what's in this browser now.`}</p><p><button class="btn btn-primary" data-confirm>${PENDING.kind==='reset'?'Yes, clear it':'Yes, replace it'}</button> <button class="btn" data-cancel>Cancel</button></p>`:''}</div></div>
  </div></section>`;
}
function downloadBytes(bytes,name,type){const url=URL.createObjectURL(new Blob([bytes],{type}));const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000)}

// ---------- routing ----------
function subnav(key){const n=nextLesson();let due=0;try{due=reviewDue(skillState(),TODAY).length}catch(e){}
  const L=[['home','Dashboard','#/'],['curriculum','Curriculum','#/curriculum'],['lesson','Next lesson','#/lesson/'+n.id],['review',due?`Review (${due})`:'Review','#/review'],['transcript','Transcript','#/transcript'],['certificates','Certificates','#/certificates']];
  return `<div class="subnav"><div class="wrap"><strong class="sn-title">Wave Analyst Lab</strong><nav aria-label="Analyst Lab">${L.map(([k,l,h])=>`<a href="${h}" ${k===key?'aria-current="page"':''}>${l}</a>`).join('')}</nav></div></div>`}
async function render(){
  clearInterval(TICK);
  const parts=location.hash.replace('#/','').split('/'); const r=parts[0]||'home';
  let key=['home','curriculum','lesson','transcript','certificates','certificate','review'].includes(r)?r:'home';
  if(key!=='transcript') PENDING=null;
  try{
    if(key==='lesson'){
      const id=parts[1]&&/^d\d{3}$/.test(parts[1])?parts[1]:nextLesson().id;
      if(!LESSON||LESSON.id!==id){ if(!OUT.lessons.some(l=>l.id===id)){location.hash='#/lesson/'+nextLesson().id;return;} LESSON=await api.lesson(id); state.tab='learn'; lastExcel=null; }
    }
    if(key==='review'){const mode=parts[1]==='practice'?'practice':'due';if(!REV||REV.mode!==mode||REV.fresh){$('#app').innerHTML=subnav('review')+reviewView();REV=await buildReview(mode==='practice');REV.ans={}}}
    else REV=null;
  }catch(e){ $('#app').innerHTML=subnav('home')+'<section class="ac"><div class="wrap"><h1>We couldn\'t load that</h1><p class="lede">Check your connection and refresh the page.</p></div></section>'; return; }
  const view=key==='certificate'?()=>certificate(parts[1]||''):{home,curriculum,lesson,transcript,certificates,review:reviewView}[key];
  $('#app').innerHTML=subnav(key==='certificate'?'certificates':key)+view(); bind();
}
function startTimer(){
  const el=$('.timer'); if(!el) return; const dl=+el.dataset.deadline;
  const tick=()=>{const left=Math.max(0,dl-Date.now()),m=Math.floor(left/60000),s=Math.floor(left%60000/1000);const tv=el.querySelector('.tv');tv.textContent=`${m}:${String(s).padStart(2,'0')}`;
    if(left<=60000&&left>0)el.classList.add('soon');if(left===0){el.classList.add('up');const msg=el.querySelector('.tmsg');if(!msg.textContent)msg.textContent='Time\'s up. Submit what you have.';clearInterval(TICK)}};
  tick(); TICK=setInterval(tick,1000);
}
function bind(){
  $$('[data-tab]').forEach(b=>b.onclick=()=>{state.tab=b.dataset.tab;render();window.scrollTo(0,0)});
  const tl=$('[role=tablist]'); if(tl) tl.onkeydown=e=>{const tabs=$$('[role=tab]'),i=tabs.indexOf(document.activeElement);if(i<0)return;let j=null;if(e.key==='ArrowRight')j=(i+1)%tabs.length;if(e.key==='ArrowLeft')j=(i-1+tabs.length)%tabs.length;if(e.key==='Home')j=0;if(e.key==='End')j=tabs.length-1;if(j===null)return;e.preventDefault();state.tab=tabs[j].dataset.tab;render().then(()=>$('#tab-'+state.tab)?.focus())};
  $$('.ac input[type=radio]:not([data-rk]):not([name^=sm_])').forEach(i=>i.onchange=()=>{answers()[i.name]=i.value;save()});
  $$('input[data-rk]').forEach(i=>i.onchange=()=>{REV.ans[i.dataset.rk]=i.value});
  $$('input.num[data-k]').forEach(i=>i.oninput=()=>{answers()[i.dataset.k]=i.value;save()});
  $$('textarea[data-k]').forEach(i=>i.oninput=()=>{answers()[i.dataset.k]=i.value;save();const w=$('#wc_'+i.dataset.k);if(w){const n=words(i.value),lim=+w.dataset.limit||0;w.textContent=`${n} word${n===1?'':'s'}${lim?` of ${lim}`:''}`;w.classList.toggle('over',!!lim&&n>lim)}});
  const nt=$('textarea[data-notes]'); if(nt) nt.oninput=()=>{cur().notes=nt.value;save()};
  const cn=$('#certname'); if(cn) cn.oninput=()=>{P.name=cn.value;save();const o=$('#certnameout'),v=cn.value.trim();o.textContent=v||'Your name';o.classList.toggle('ph',!v)};
  $$('[data-print]').forEach(b=>b.onclick=()=>window.print());
  $$('[data-submit]').forEach(b=>b.onclick=async()=>{
    const c=LESSON.components.find(x=>x.id===b.dataset.submit); const a={};
    for(const it of c.items) a[it.id]=answers()[c.id+it.id];
    if(c.rubric) a[c.rubric.id]=answers()[c.rubric.id];
    b.disabled=true;
    try{ results()[c.id]=await api.grade(LESSON.id,c.id,a); afterSubmit(LESSON.id); }catch(e){ b.disabled=false; b.insertAdjacentHTML('afterend','<span class="fb bad-t"> Could not submit. Try again.</span>'); return; }
    render();
  });
  $$('[data-selfmark]').forEach(b=>b.onclick=()=>{
    const c=LESSON.components.find(x=>x.id===b.dataset.selfmark), marks={};
    for(const k of c.rubric.criteria){const sel=document.querySelector(`input[name="sm_${c.id}_${CSS.escape(k.id)}"]:checked`);if(!sel){$('.smsg').textContent='Give every part a mark first.';return}marks[k.id]=Number(sel.value)}
    const g=gradeRubric(c.rubric.criteria,marks); results()[c.id].self={marks,earned:g.earned,possible:g.possible,date:TODAY}; save(); render();
  });
  $$('[data-starter]').forEach(b=>b.onclick=()=>{const c=LESSON.components.find(x=>x.type==='excel');if(!c.xlsx)return;
    downloadBytes(XLSX.starter({sheet:c.xlsx.sheet,cells:c.xlsx.cells,title:`Wave Analyst Lab, Day ${LESSON.day}: ${LESSON.title}`}),`Wave-Lab-Day-${String(LESSON.day).padStart(3,'0')}.xlsx`,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')});
  $$('[data-xlsx]').forEach(b=>b.onclick=async()=>{
    const msg=$('.xmsg'), f=$('#xfile').files[0];
    if(!f){msg.textContent='Choose your .xlsx file first.';return}
    if(f.size>XLSX.LIMITS.maxBytes){msg.textContent='That file is larger than 2.5 MB. Remove images or extra sheets and try again.';return}
    b.disabled=true; msg.textContent='Checking your workbook…';
    try{
      const g=await api.excel(LESSON.id,new Uint8Array(await f.arrayBuffer()),answers().excel_scenario||'');
      if(!g.ok){b.disabled=false;msg.textContent=g.reason+(g.sheetNames?.length?` Sheets found: ${g.sheetNames.join(', ')}.`:'');return}
      lastExcel={lesson:LESSON.id,earned:g.auto.earned};
      const prev=results().excel; if(!prev||g.auto.earned>=prev.auto.earned) results().excel=g;
      afterSubmit(LESSON.id); render();
    }catch(e){b.disabled=false;msg.textContent=e.message||'Could not check the file. Try again.'}
  });
  const rs=$('[data-review-submit]'); if(rs) rs.onclick=()=>submitReview(rs);
  const ag=$('[data-again]'); if(ag) ag.onclick=e=>{e.preventDefault();if(REV)REV.fresh=true;if(location.hash!=='#/review/practice')location.hash='#/review/practice';else render()};
  $$('[data-backup]').forEach(b=>b.onclick=()=>downloadBytes(new TextEncoder().encode(JSON.stringify({app:'wave-analyst-lab',version:2,exportedAt:new Date().toISOString(),data:P},null,1)),`wave-analyst-lab-backup-${TODAY}.json`,'application/json'));
  const rf=$('#restore'); if(rf) rf.onchange=async()=>{const f=rf.files[0];if(!f)return;const m=$('.dmsg');
    try{if(f.size>5_000_000)throw new Error();const j=JSON.parse(await f.text());const data=j&&j.app==='wave-analyst-lab'?j.data:j;if(!data||typeof data.lessons!=='object')throw new Error();
      const p=normalize(JSON.parse(JSON.stringify(data)));PENDING={kind:'restore',data:p,count:Object.keys(p.lessons).length,when:j.exportedAt?longDate(j.exportedAt.slice(0,10)):''};render()}
    catch(e){m.textContent='That file isn\'t a Wave Analyst Lab backup.'}};
  $$('[data-reset]').forEach(b=>b.onclick=()=>{PENDING={kind:'reset'};render()});
  $$('[data-cancel]').forEach(b=>b.onclick=()=>{PENDING=null;render()});
  $$('[data-confirm]').forEach(b=>b.onclick=()=>{P=PENDING.kind==='reset'?normalize(null):PENDING.data;PENDING=null;LESSON=null;save();render();const m=$('.dmsg');if(m)m.textContent='Done.'});
  Account.wire();
  startTimer();
}
window.addEventListener('hashchange',render);
const base=(window.ACADEMY_API||'/api/academy');
function b64(u8){let s='';for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s)}
const api=window.ACADEMY_LOCAL||{
  async curriculum(){const r=await fetch(base+'/curriculum');if(!r.ok)throw new Error('curriculum');return r.json()},
  async lesson(id){const r=await fetch(base+'/lesson?id='+id);if(!r.ok)throw new Error('lesson');return r.json()},
  async grade(lessonId,componentId,answers){const r=await fetch(base+'/grade',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({lessonId,componentId,answers})});if(!r.ok)throw new Error('grade');return r.json()},
  async excel(lessonId,bytes,scenario){const r=await fetch(base+'/excel',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({lessonId,file:b64(bytes),scenario})});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||'Could not check the file. Try again.');return j}};
api.curriculum().then(o=>{OUT=o;for(const l of OUT.lessons)if(complete(l.id)&&!P.lessons[l.id].doneAt)P.lessons[l.id].doneAt=TODAY;save();render()}).catch(()=>{$('#app').innerHTML='<section class="ac"><div class="wrap"><h1>The Analyst Lab isn\'t loading</h1><p class="lede">We couldn\'t load the curriculum. Refresh the page or try again in a few minutes.</p></div></section>'});
