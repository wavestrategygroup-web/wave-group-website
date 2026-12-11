/* Page transitions. The page fades out on a link click and fades in on arrival (the arrival fade is plain CSS). */
(function(){
  var d=document.documentElement;
  window.addEventListener('pageshow',function(){d.classList.remove('vt-leaving')});
  document.addEventListener('click',function(e){
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    var a=e.target.closest&&e.target.closest('a[href]');
    if(!a||a.target||a.hasAttribute('download'))return;
    var u;try{u=new URL(a.href,location.href)}catch(x){return}
    if(u.origin!==location.origin||/\.(?!html$)[a-z0-9]+$/i.test(u.pathname))return;
    if(u.pathname===location.pathname&&u.hash)return;
    if(u.href===location.href)return;
    e.preventDefault();
    d.classList.add('vt-leaving');
    setTimeout(function(){location.href=u.href},200);
  });
})();
