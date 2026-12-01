(function(){
// DEMO MODE: sample data kept in the browser only. Nothing here touches a server.
var T=new Date(),iso=function(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
var off=function(n){var d=new Date();d.setDate(d.getDate()+n);return iso(d)};
var L={"car-detail":"Exterior car detailing","car-interior":"Interior car detailing","car-full":"Full detail, inside & out",driveway:"Sidewalk & driveway washing",fence:"Fence pressure washing","trash-bin":"Trash bin cleaning",other:"Other"};
var C=[{id:1,name:"Marcus Reed",phone:"407-555-0142",email:"marcus@example.com",address:"214 Lakeview Dr",city:"Orlando",zip:"32803",notes:"Has a gate code, call on arrival.",created:off(-30)},
{id:2,name:"Priya Shah",phone:"407-555-0177",email:"",address:"88 Magnolia Ct",city:"Winter Park",zip:"32789",notes:"",created:off(-20)},
{id:3,name:"Dan Whitfield",phone:"321-555-0119",email:"dan@example.com",address:"5 Cypress Ln",city:"Kissimmee",zip:"34741",notes:"Message ("+off(-2)+"): Do you do RVs?",created:off(-12)},
{id:4,name:"Tasha Green",phone:"407-555-0188",email:"",address:"902 Pine St",city:"Orlando",zip:"32801",notes:"",created:off(-1)}];
var J=[];var n=1;
function job(c,s,d,det,q,st,date,amt,bill,paid,m,src){J.push({id:n++,customer_id:c,service:s,details:det,quote:q,job_date:date,time_window:"Morning",address:C[c-1].address,city:C[c-1].city,zip:C[c-1].zip,status:st,amount_cents:amt,billed_at:bill,paid_at:paid,payment_method:m||"",notes:"",source:src||"website",created:d})}
job(1,"car-detail",off(-30),"SUV, truck, van or 3-row","$90","completed",off(-28),9000,off(-28),off(-27),"Card");
job(1,"car-detail",off(-8),"SUV, truck, van or 3-row","$90","completed",off(-6),9000,off(-6),null);
job(2,"fence",off(-20),"60 ft backyard","$70 to $120 (confirm on site)","completed",off(-14),11000,off(-14),off(-13),"Cash");
job(2,"trash-bin",off(-5),"2 bins","$40 ($20 per bin)","completed",off(-3),null,null,null);
job(3,"driveway",off(-3),"Two-car driveway + sidewalk","$80 to $200 (confirm on site)","confirmed",off(2),null,null,null);
job(4,"car-detail",off(0),"Sedan, coupe or hatchback","$70","new",off(4),null,null,null);
job(4,"trash-bin",off(0),"3 bins","$60 ($20 per bin)","new",off(5),null,null,null);
function bill(j){return j.paid_at?"paid":j.billed_at?"outstanding":"unbilled"}
function view(j){var c=C[j.customer_id-1];return Object.assign({},j,{customer_name:c.name,customer_phone:c.phone,customer_email:c.email,billing:bill(j)})}
function ok(o){return new Response(JSON.stringify(Object.assign({ok:true},o)),{status:200,headers:{"Content-Type":"application/json"}})}
function err(c,e){return new Response(JSON.stringify({ok:false,error:e}),{status:c,headers:{"Content-Type":"application/json"}})}
var authed=false;var AV={};
window.fetch=function(u,o){var b=JSON.parse(o.body),a=b.action;
 return new Promise(function(res){setTimeout(function(){res(h(a,b))},120)})};
function h(a,b){
 if(a==="login"){if(b.password==="demo"){authed=true;return ok({})}return err(401,"wrong_password")}
 if(a==="logout"){authed=false;return ok({})}
 if(!authed)return err(401,"unauthorized");
 if(a==="me")return ok({db:true});
 if(a==="summary"){var o=J.filter(function(j){return j.billed_at&&!j.paid_at&&j.status!=="cancelled"});
  var ms=b.today.slice(0,7)+"-01";
  return ok({counts:{new_requests:J.filter(function(j){return j.status==="new"}).length,upcoming:J.filter(function(j){return j.status==="confirmed"&&j.job_date>=b.today&&j.job_date<=off(7)}).length,to_bill:J.filter(function(j){return j.status==="completed"&&!j.billed_at&&!j.paid_at}).length,outstanding_cents:o.reduce(function(s,j){return s+(j.amount_cents||0)},0),outstanding_count:o.length,paid_month_cents:J.filter(function(j){return j.paid_at>=ms}).reduce(function(s,j){return s+(j.amount_cents||0)},0),customers:C.length},
  newJobs:J.filter(function(j){return j.status==="new"}).map(view),toBill:J.filter(function(j){return j.status==="completed"&&!j.billed_at&&!j.paid_at}).map(view),owing:o.map(view)})}
 if(a==="list_jobs"){var q=(b.q||"").toLowerCase();var r=J.map(view).filter(function(j){
  if(q&&(j.customer_name+j.customer_phone+j.address+j.details+j.city).toLowerCase().indexOf(q)<0)return false;
  if(b.status&&j.status!==b.status)return false;
  if(b.billing==="unbilled"&&!(j.billing==="unbilled"&&j.status!=="cancelled"))return false;
  if(b.billing==="outstanding"&&j.billing!=="outstanding")return false;
  if(b.billing==="paid"&&j.billing!=="paid")return false;return true}).sort(function(x,y){return (y.job_date||y.created)>(x.job_date||x.created)?1:-1});return ok({jobs:r})}
 if(a==="save_job"){var j=b.job,amt=j.amount===""?null:Math.round(parseFloat(j.amount)*100);
  if((j.billed_at||j.paid_at)&&amt==null)return err(400,"amount_required");
  var f={service:j.service,status:j.status,job_date:j.job_date||null,time_window:j.time_window,details:j.details,quote:j.quote,address:j.address,city:j.city,zip:j.zip,amount_cents:amt,billed_at:j.billed_at||j.paid_at||null,paid_at:j.paid_at||null,payment_method:j.payment_method,notes:j.notes};
  if(j.id){Object.assign(J.filter(function(x){return String(x.id)===String(j.id)})[0],f);return ok({})}
  var c=b.customer,cu=c.id?C.filter(function(x){return String(x.id)===String(c.id)})[0]:null;
  if(!cu){if(!c.name)return err(400,"name_required");cu={id:C.length+1,name:c.name,phone:c.phone,email:c.email||"",address:j.address,city:j.city,zip:j.zip,notes:"",created:iso(T)};C.push(cu)}
  J.push(Object.assign({id:n++,customer_id:cu.id,source:"manual",created:iso(T)},f));return ok({})}
 if(a==="delete_job"){J=J.filter(function(x){return String(x.id)!==String(b.id)});return ok({})}
 if(a==="list_customers"){var q2=(b.q||"").toLowerCase();return ok({customers:C.filter(function(c){return !q2||(c.name+c.phone+c.email+c.city).toLowerCase().indexOf(q2)>=0}).map(function(c){var js=J.filter(function(j){return j.customer_id===c.id});
  return {id:c.id,name:c.name,phone:c.phone,email:c.email,city:c.city,created:c.created,jobs:js.filter(function(j){return j.status!=="cancelled"}).length,paid_cents:js.filter(function(j){return j.paid_at}).reduce(function(s,j){return s+(j.amount_cents||0)},0),owing_cents:js.filter(function(j){return j.billed_at&&!j.paid_at}).reduce(function(s,j){return s+(j.amount_cents||0)},0),last_job:js.map(function(j){return j.job_date}).sort().pop()||null}})})}
 if(a==="get_customer"){var c3=C.filter(function(x){return String(x.id)===String(b.id)})[0];return ok({customer:c3,jobs:J.filter(function(j){return j.customer_id===c3.id}).map(view)})}
 if(a==="save_customer"){Object.assign(C.filter(function(x){return String(x.id)===String(b.customer.id)})[0],b.customer);return ok({})}
 if(a==="delete_customer"){C=C.filter(function(x){return String(x.id)!==String(b.id)});J=J.filter(function(x){return String(x.customer_id)!==String(b.id)});return ok({})}
 if(a==="get_schedule"){var o2={},jc={};Object.keys(AV).forEach(function(k){if(k.indexOf(b.month)===0)o2[k]=AV[k]});
  J.forEach(function(j){if(j.job_date&&j.job_date.indexOf(b.month)===0&&j.status!=="cancelled")jc[j.job_date]=(jc[j.job_date]||0)+1});
  return ok({month:b.month,overrides:o2,jobs:jc})}
 if(a==="set_day"){var p=b.day.split("-"),w=new Date(+p[0],+p[1]-1,+p[2]).getDay(),we=w===0||w===6;
  if(!!b.open===we)delete AV[b.day];else AV[b.day]=!!b.open;return ok({})}
 return err(400,"unknown_action")}

document.addEventListener("DOMContentLoaded",function(){
 var card=document.getElementById("login-form");
 if(card){var p=document.createElement("p");p.style.cssText="margin:0;padding:10px 12px;background:rgba(255,184,77,.12);border-left:3px solid #ffb84d;color:#ffd9a0;font-size:15px";p.innerHTML="Demo mode with sample data. Password: <b style='color:#fff'>demo</b>";card.insertBefore(p,card.querySelector(".field"))}
 var mn=document.querySelector(".a-main");if(mn){var b=document.createElement("p");b.className="a-warn";b.textContent="Demo mode: sample customers and jobs, kept in this browser tab only. Changes disappear when you refresh.";mn.insertBefore(b,mn.firstChild)}
 var ex=document.getElementById("export");if(ex)ex.hidden=true;
});
})();
