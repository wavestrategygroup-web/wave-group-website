(function(){
var C=window.COURSE, app=document.getElementById('app'), KEY='wave-learn-v1', P={};
try{P=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){P={}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}}
var flat=[];C.forEach(function(m){m.lessons.forEach(function(l){flat.push({m:m,l:l})})});
function done(id){return P[id]&&P[id].done}
function doneCount(){return flat.filter(function(x){return done(x.l.id)}).length}
function find(id){for(var i=0;i<flat.length;i++)if(flat[i].l.id===id)return i;return -1}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}

function hub(){
  var n=doneCount(),t=flat.length,pct=Math.round(n/t*100);
  var next=flat.filter(function(x){return !done(x.l.id)})[0];
  var cta=next?'<a class="btn btn-primary" href="#/lesson/'+next.l.id+'">'+(n?'Continue: ':'Start: ')+esc(next.l.title)+'</a>':'<span class="tag">Course complete</span>';
  var h='<section class="hero"><div class="wrap"><h1>Learn finance and consulting.</h1><p class="sub">Both courses are free. Start with the basics, and when you want to train like an analyst, the Wave Analyst Lab is a nine-month program built around about an hour a day.</p><nav class="jump" aria-label="On this page"><a href="/academy">Analyst Lab</a><a href="#course" data-jump="course">Free basics course</a><a href="#tools" data-jump="tools">Calculators</a><a href="/finance-glossary">Glossary</a><a href="#templates" data-jump="templates">Excel templates</a></nav></div></section>';
  var daybar='<div class="day-bar" aria-hidden="true"><div style="flex:20"><b>Lesson</b><span>20 min</span></div><div style="flex:15"><b>Case</b><span>15 min</span></div><div style="flex:15"><b>Excel task</b><span>15 min</span></div><div style="flex:10"><b>Check</b><span>10 min</span></div></div>';
  h+='<section class="section" style="border-top:0;padding-top:0"><div class="wrap"><div class="tracks2"><article class="t-lab"><span class="lab-eyebrow">Wave Analyst Lab</span><h2>270 days to think like an analyst.</h2><p>Each day has a lesson, a case, an Excel task and a closed-notes check, with graded feedback. It is free, and you can print a certificate for every module you finish.</p>'+daybar+'<div class="btn-row"><a class="btn btn-primary" href="/academy">Start Day 1</a></div></article>';
  h+='<article class="t-free"><span class="lab-eyebrow">Free basics</span><h2>Start with the basics.</h2><p>Short lessons with quizzes and free modeling templates. No account needed, no finance background needed, and about six hours a week.</p><div class="pc-top"><strong>'+n+' of '+t+' lessons complete</strong><span>'+pct+'%</span></div><div class="bar-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'" aria-label="Course progress"><div class="bar-fill" style="width:'+pct+'%"></div></div><div class="btn-row">'+cta+'</div><p class="note">Your progress is saved in this browser. Get at least 2 of 3 quiz questions right to pass a lesson, and retake any quiz as often as you like.</p></article></div></div></section>';
  h+='<section class="section tools" id="tools"><div class="wrap"><h2>Free tools</h2><p class="lead">Check a sum, look up a word, or download a model. They\'re free and need no account.</p><div class="tgrid">'+
    '<a class="tcard tc-calc" href="/finance-calculators"><span class="tk">17 calculators</span><h3>Finance calculators</h3><p>Mortgage, retirement, investment growth and savings goals, plus NPV and IRR, WACC, DCF, markup and break-even. Each shows its working.</p><span class="go">Open the calculators</span></a>'+
    '<a class="tcard" href="/finance-glossary"><span class="tk">55 terms</span><h3>Finance glossary</h3><p>Plain-English definitions of the words in the course, from EBITDA to WACC, each linked to the lesson that explains it.</p><span class="go">Open the glossary</span></a>'+
    '<a class="tcard" href="/terminal"><span class="tk">Live crypto prices</span><h3>Wave Terminal</h3><p>Charts for crypto and major stocks, a watchlist, and a practice portfolio that tracks made-up positions against real prices.</p><span class="go">Open the Terminal</span></a>'+
    '<a class="tcard" href="/dcf-model-template"><span class="tk">2 Excel files</span><h3>Modeling templates</h3><p>A DCF and an LBO model you can download and use, with no email needed.</p><span class="go">Get the templates</span></a></div>'+
    '<p class="tquick"><span>Jump straight to:</span> <a href="/mortgage-calculator">Mortgage</a> <a href="/investment-growth-calculator">Investment growth</a> <a href="/retirement-calculator">Retirement</a> <a href="/npv-irr-calculator">NPV and IRR</a> <a href="/wacc-calculator">WACC</a> <a href="/dcf-calculator">DCF</a> <a href="/markup-margin-calculator">Markup and margin</a> <a href="/break-even-calculator">Break-even</a> <a href="/labor-rate-calculator">Labor rate</a></p></div></section>';
  h+='<section class="section" id="course"><div class="wrap"><h2>The free basics, month by month</h2><p class="lead">Six months, three short lessons each, and one project at the end of every month.</p><ol class="months">';
  C.forEach(function(m){
    var md=m.lessons.filter(function(l){return done(l.id)}).length;
    h+='<li class="month"><div class="mlab"><span>Month '+m.n+'</span><small>'+md+'/'+m.lessons.length+' lessons</small></div><div><h3>'+m.title+'</h3><p class="msub">'+m.sub+'</p><ul class="lessons">';
    m.lessons.forEach(function(l){var d=done(l.id);h+='<li><a href="#/lesson/'+l.id+'" class="lesson-link'+(d?' is-done':'')+'"><span class="check" aria-hidden="true">'+(d?'✓':'')+'</span><span class="lt">'+l.title+'</span><span class="lm">'+l.mins+' min'+(d?' · done':'')+'</span></a></li>'});
    var bd=P['build_'+m.id];
    h+='</ul><div class="buildbox"><p><strong>Build:</strong> '+m.build+'</p><label class="chk"><input type="checkbox" data-build="'+m.id+'"'+(bd?' checked':'')+'> I finished this project</label></div></div></li>';
  });
  h+='</ol></div></section>';
  h+='<section class="section" id="templates"><div class="wrap"><div class="split"><div><h2>Free modeling templates</h2><p class="lead">You\'ll use these in months 3 and 4. Open one, change the blue cells, and watch the model update.</p></div><div class="cards" style="margin-top:0;grid-template-columns:1fr"><a class="card" href="/dcf-model-template"><span class="tag">Free download · Excel</span><h3>DCF Model Template</h3><p>Five-year free cash flow projection, WACC from CAPM, terminal value, and a value-per-share sensitivity table.</p></a><a class="card" href="/lbo-model-template"><span class="tag">Free download · Excel</span><h3>LBO Model Template</h3><p>Sources and uses, debt paydown with a cash sweep, MOIC and IRR, and an exit multiple by exit year table.</p></a></div></div></div></section>';
  h+='<section class="section"><div class="wrap"><div class="split"><div><h2>Free places to learn more</h2></div><div class="prose"><p>The course leans on free sources: Khan Academy for accounting and finance basics, SEC EDGAR for real company filings, Aswath Damodaran\'s free valuation lectures and data from NYU Stern, and Investopedia for quick definitions.</p><p>Prefer to read first? All 18 lessons are also plain pages in the <a href="/free-finance-course" style="color:var(--ink)">free finance course</a>, and the <a href="/analyst-lab-syllabus" style="color:var(--ink)">Analyst Lab syllabus</a> lists every one of the 270 days. See <a href="/sources" style="color:var(--ink)">how we made this</a>.</p><p>This is for learning. The examples use made-up numbers, and nothing here is investment advice. Found a mistake? <a href="mailto:inquiries@wavegrouphq.com?subject=Learn feedback" style="color:var(--ink)">Tell us</a>.</p><p><a href="#" id="reset" class="note" style="text-decoration:underline">Reset my progress</a></p></div></div></div></section>';
  app.innerHTML=h;
  app.querySelectorAll('[data-jump]').forEach(function(a){a.addEventListener('click',function(e){var t=document.getElementById(a.dataset.jump);if(!t)return;e.preventDefault();t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});history.replaceState(null,'','#'+a.dataset.jump)})});
  app.querySelectorAll('[data-build]').forEach(function(c){c.addEventListener('change',function(){P['build_'+c.dataset.build]=c.checked;save()})});
  var r=document.getElementById('reset');r.addEventListener('click',function(e){e.preventDefault();if(confirm('Reset all course progress on this browser?')){P={};save();hub()}});
}

function lesson(id){
  var i=find(id); if(i<0){location.hash='';return}
  var x=flat[i],m=x.m,l=x.l,prev=flat[i-1],next=flat[i+1];
  var h='<section class="hero" style="padding-bottom:24px"><div class="wrap"><a class="back" href="#/">← Course overview</a><p class="kicker">Month '+m.n+': '+m.title+' · Lesson '+(m.lessons.indexOf(l)+1)+' of '+m.lessons.length+' · '+l.mins+' min</p><h1 tabindex="-1" id="lh" style="font-size:clamp(2.2rem,5vw,3.6rem);max-width:22ch">'+l.title+'</h1></div></section>';
  h+='<section class="section" style="border-top:0;padding-top:16px"><div class="wrap"><article class="lesson-body">'+l.body+'</article>';
  h+='<div id="quizwrap"></div>';
  h+='<nav class="lnav" aria-label="Lesson navigation">'+(prev?'<a class="btn" href="#/lesson/'+prev.l.id+'">← '+prev.l.title+'</a>':'<span></span>')+'<span id="nextslot">'+(done(l.id)&&next?'<a class="btn btn-primary" href="#/lesson/'+next.l.id+'">Next: '+next.l.title+'</a>':'')+'</span></nav></div></section>';
  app.innerHTML=h;
  quiz(x);
}

function quiz(x){
  var l=x.l,w=document.getElementById('quizwrap');
  var qs=l.quiz.map(function(q){var order=shuffle(q.o.map(function(_,i){return i}));return {q:q,order:order}});
  var h='<div class="quiz"><h2>Check your understanding</h2><p class="note">'+(done(l.id)?'You passed this lesson (best score '+P[l.id].best+' of '+l.quiz.length+'). You can retake it any time.':'Answer all '+l.quiz.length+' questions. You need '+Math.ceil(l.quiz.length*2/3)+' correct to pass.')+'</p><form id="qf" novalidate>';
  qs.forEach(function(o,qi){
    h+='<fieldset class="qq" data-qi="'+qi+'"><legend><span class="qn">'+(qi+1)+'</span>'+o.q.q+'</legend>';
    o.order.forEach(function(oi,k){h+='<label class="opt"><input type="radio" name="q'+qi+'" value="'+oi+'"><span>'+esc(o.q.o[oi])+'</span></label>'});
    h+='<p class="fb" hidden></p></fieldset>';
  });
  h+='<div class="qbar"><button class="btn btn-primary" type="submit" id="qs">Check answers</button><span class="note" id="qmsg" role="status"></span></div></form><div id="res" role="status" aria-live="polite"></div></div>';
  w.innerHTML=h;
  var f=document.getElementById('qf');
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var score=0,missing=false;
    qs.forEach(function(o,qi){var sel=f.querySelector('input[name=q'+qi+']:checked'); if(!sel)missing=true});
    if(missing){document.getElementById('qmsg').textContent='Answer every question to check.';return}
    document.getElementById('qmsg').textContent='';
    qs.forEach(function(o,qi){
      var fs=f.querySelector('[data-qi="'+qi+'"]'),sel=+f.querySelector('input[name=q'+qi+']:checked').value,ok=sel===o.q.a;
      if(ok)score++;
      fs.classList.add(ok?'right':'wrong');
      fs.querySelectorAll('input').forEach(function(r){r.disabled=true;var lab=r.parentNode;if(+r.value===o.q.a)lab.classList.add('is-correct');else if(r.checked)lab.classList.add('is-wrong')});
      var fb=fs.querySelector('.fb');fb.hidden=false;fb.innerHTML='<strong>'+(ok?'Correct. ':'Not quite. ')+'</strong>'+o.q.w;
    });
    document.getElementById('qs').hidden=true;
    var need=Math.ceil(l.quiz.length*2/3),pass=score>=need,res=document.getElementById('res'),i=find(l.id),next=flat[i+1];
    if(pass){P[l.id]={done:true,best:Math.max(score,(P[l.id]&&P[l.id].best)||0)};save()}
    var r='<div class="result '+(pass?'pass':'fail')+'"><p class="rs">'+score+' of '+l.quiz.length+' correct</p><p>'+(pass?'Lesson complete.':'Not a pass yet. Re-read the lesson and try again. Questions are reshuffled.')+'</p><div class="btn-row">';
    if(pass&&next)r+='<a class="btn btn-primary" href="#/lesson/'+next.l.id+'">Next: '+next.l.title+'</a>';
    if(pass&&!next)r+='<a class="btn btn-primary" href="#/">You finished the course. Back to overview</a>';
    if(pass&&next&&next.m!==x.m)r+='';
    r+='<button class="btn" type="button" id="retry">'+(pass?'Retake quiz':'Try again')+'</button>';
    if(pass)r+='<a class="btn" href="#/">Course overview</a>';
    r+='</div>';
    if(pass&&(!next||next.m!==x.m)){r+='<div class="buildbox" style="margin-top:20px"><p><strong>Month '+x.m.n+' complete. Your build project:</strong> '+x.m.build+'</p></div>'}
    r+='</div>';
    res.innerHTML=r;
    document.getElementById('retry').addEventListener('click',function(){quiz(x);document.getElementById('quizwrap').scrollIntoView({behavior:'smooth'})});
    res.scrollIntoView({behavior:'smooth',block:'nearest'});
  });
}

function route(){
  var m=(location.hash||'').match(/^#\/lesson\/(\w+)/);
  if(m)lesson(m[1]);else hub();
  var sec=(location.hash||'').match(/^#(course|tools|templates)$/);
  var t=sec&&document.getElementById(sec[1]);
  if(t){t.scrollIntoView();return}
  window.scrollTo(0,0);
  var h=document.getElementById('lh');if(h)h.focus({preventScroll:true});
}
window.addEventListener('hashchange',route);route();
})();
