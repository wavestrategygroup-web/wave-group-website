/* Home page: the leak ledger. Made-up numbers for an example HVAC shop. */
(function(){
  var FULL=22, leaks=[
    ['Pricing',3.0,'Quotes built on old costs or gut feel instead of what the job costs you today.'],
    ['Callbacks',2.4,'Return visits to redo work, with the truck and the hours never billed.'],
    ['Unbilled time',2.2,'Travel, diagnosis and extra hours that never make it onto the invoice.'],
    ['Material markup',1.8,'Parts passed on at cost, or at a markup that has slipped over the years.'],
    ['Slow payments',1.4,'Unpaid invoices you end up financing yourself.'],
    ['Discounting',1.3,'Small favors and "just this once" price cuts that turn into the habit.'],
    ['Idle capacity',1.1,'Paid technicians and trucks with nothing booked.'],
    ['Warranty costs',0.8,'Repairs you cover after the job, often without tracking which jobs cause them.']
  ];
  var rows=document.getElementById('lrows'), cap=document.getElementById('lcap');
  if(!rows||!cap)return;
  var total=leaks.reduce(function(a,l){return a+l[1]},0), keep=FULL-total;
  var top3=leaks.slice(0,3).reduce(function(a,l){return a+l[1]},0);
  function m(x){return '$'+x.toFixed(2)}
  document.getElementById('s-keep').textContent=m(keep);
  document.getElementById('s-leak').textContent=m(total);
  document.getElementById('s-half').textContent=m(keep+top3/2);
  function row(cls,name,val,left,width,idx){
    var li=document.createElement('li'), b=document.createElement('button');
    b.type='button'; b.className='lrow '+cls; b.setAttribute('aria-pressed','false');
    b.innerHTML='<span class="n"></span><span class="t"><i></i></span><span class="v"></span>';
    b.querySelector('.n').textContent=name; b.querySelector('.v').textContent=val;
    var i=b.querySelector('i'); i.style.left=left+'%'; i.style.width=width+'%';
    b.dataset.sel=String(idx); b.addEventListener('click',function(){select(idx)});
    li.appendChild(b); rows.appendChild(li); return b;
  }
  var btns=[];
  var cum=0;
  btns.push(row('full','Possible margin',m(FULL),0,100,-2));
  leaks.forEach(function(l,idx){
    cum+=l[1]; var left=(FULL-cum)/FULL*100, w=l[1]/FULL*100;
    btns.push(row('',l[0],'−'+m(l[1]).slice(1),left,w,idx));
  });
  btns.push(row('keep','What the shop keeps',m(keep),0,keep/FULL*100,-1));
  function select(idx){
    btns.forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.sel===String(idx)))});
    cap.innerHTML='';
    var h=document.createElement('h3'), a=document.createElement('div'), p=document.createElement('p');
    if(idx>=0){
      h.textContent=leaks[idx][0]; a.className='amt'; a.innerHTML=m(leaks[idx][1])+'<small>out of every $100</small>'; p.textContent=leaks[idx][2];
    } else if(idx===-1){
      h.textContent='What the shop keeps'; h.style.color='var(--accent)'; a.className='amt'; a.innerHTML=m(keep)+'<small>out of every $100</small>'; p.textContent='Eight leaks take $'+total.toFixed(2)+' of every $100 before it reaches the owner.';
    } else {
      h.textContent='Possible margin'; h.style.color='var(--foam)'; a.className='amt'; a.innerHTML=m(FULL)+'<small>out of every $100</small>'; p.textContent='What this shop could keep if none of the eight leaks existed. In practice no one gets all of it back.';
    }
    cap.appendChild(h); cap.appendChild(a); cap.appendChild(p);
  }
  select(0);
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function play(){btns.forEach(function(b,k){setTimeout(function(){b.classList.add('go')},reduce?0:120+k*90)})}
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){play();io.disconnect()}},{threshold:.25});
    io.observe(document.getElementById('ledger'));
  } else play();
})();
