/* Page transitions. Browsers with cross-document View Transitions animate through CSS alone.
   Everything else gets a quick fade-out on link click and a fade-in on load. */
(function(){
  var d=document.documentElement;
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce)return;
  var native=typeof window.PageSwapEvent!=='undefined'||(window.CSS&&CSS.supports&&CSS.supports('view-transition-name','x')&&'onpageswap' in window);
  if(native)return;
  d.classList.add('vt-fallback');
  window.addEventListener('pageshow',function(){d.classList.remove('vt-leaving')});
  document.addEventListener('click',function(e){
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    var a=e.target.closest&&e.target.closest('a[href]');
    if(!a||a.target||a.hasAttribute('download'))return;
    var u;try{u=new URL(a.href,location.href)}catch(x){return}
    if(u.origin!==location.origin||!/\.html$|\/$/.test(u.pathname))return;
    if(u.pathname===location.pathname)return;
    e.preventDefault();
    d.classList.add('vt-leaving');
    setTimeout(function(){location.href=u.href},170);
  });
})();
