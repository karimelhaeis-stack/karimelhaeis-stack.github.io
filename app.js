(function(){
"use strict";
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var lang="en",wifI=0,last=null,L=LINKS,FEAT=["sa","ub","ss"];
var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var AR='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
var EX=' target="_blank" rel="noopener noreferrer"';
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function P(id){return C[lang].projects.filter(function(p){return p.id===id})[0]}
function ix(id){var a=C[lang].projects;for(var i=0;i<a.length;i++)if(a[i].id===id)return i;return -1}
/* theme */
function theme(){return document.documentElement.getAttribute("data-theme")}
function setTheme(t,store){document.documentElement.setAttribute("data-theme",t);if(store){try{localStorage.setItem("theme",t)}catch(e){}}
  var m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==="light"?"#FAF7F2":"#09090B";themeUI();if(window.__terrainRefresh)window.__terrainRefresh()}
function themeUI(){var b=$("#themeBtn"),T=T_();b.setAttribute("aria-pressed",theme()==="dark");b.setAttribute("aria-label",theme()==="dark"?T.theme[0]:T.theme[1])}
function T_(){return T[lang]}
if(window.matchMedia){var mq=matchMedia("(prefers-color-scheme: light)");var f=function(e){var s=null;try{s=localStorage.getItem("theme")}catch(x){}if(s!=="light"&&s!=="dark")setTheme(e.matches?"light":"dark",false)};if(mq.addEventListener)mq.addEventListener("change",f)}
/* render */
var heroDone=false;
function render(){
  var t=T[lang],v=C[lang].v;
  document.documentElement.lang=lang;document.title=t.title;$("meta[name=description]").content=t.desc;
  $("#skip").textContent=t.skip;$("#burger").setAttribute("aria-label",t.menu);
  $("#menu").innerHTML=t.nav.map(function(n){return '<li><a href="#'+n[0]+'" data-s="'+n[0]+'">'+esc(n[1])+'</a></li>'}).join("");
  $$(".lang button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.l===lang)});$(".lang").setAttribute("aria-label",t.lang);
  themeUI();
  var heroHTML='<div><span class="badge">'+esc(v.badge)+'</span><h1 id="h1">'+esc(v.h1a)+'<em>'+esc(v.h1b)+'</em></h1></div>'+
   '<div class="hero-foot"><div><p class="sub">'+esc(v.sub)+'</p><p class="pos">'+esc(v.pos)+'</p></div><div class="cta"><a class="btn p" href="#work">'+esc(v.cta1)+' '+AR+'</a><a class="btn" href="#services">'+esc(v.cta2)+'</a></div></div>';
  if(heroDone||lang!=="en")$("#hero").innerHTML=heroHTML;heroDone=true; /* first English render keeps the static hero already in the HTML (avoids a second LCP candidate) */
  services();work();about();contact();footer();
  wireNav();reveal();
}
/* services */
var svI=0;
function services(){
  var t=T[lang],v=C[lang].v;
  $("#svBox").innerHTML='<div class="sh rv"><h2>'+esc(t.svH)+'</h2><p class="lead">'+esc(v.svI)+'</p></div><ul class="sv rv" id="sv">'+v.sv.map(function(s,i){
    var on=i===svI,rel=s.pr.map(function(id){var k=ix(id);return k<0?"":'<button type="button" data-pj="'+k+'">'+esc(C[lang].projects[k].h)+'</button>'}).join("");
    return '<li><button type="button" class="sv-b" id="sb'+i+'" data-sv="'+i+'" aria-expanded="'+on+'" aria-controls="sp'+i+'"><span class="n">0'+(i+1)+'</span><span><b>'+esc(s.h)+'</b><small>'+esc(s.s)+'</small></span><span class="tag t-'+s.t+'">'+esc(t.svType[s.t])+'</span><i class="pl" aria-hidden="true"></i></button>'+
    '<div class="sv-p" id="sp'+i+'" role="region" aria-labelledby="sb'+i+'"'+(on?'':' hidden')+'><div class="tg"><span class="chip">'+esc(t.svType[s.t])+'</span><span>'+esc(t.svTypeD[s.t])+'</span></div>'+
    '<p class="sh4">'+esc(t.svVal)+'</p><p class="v">'+esc(s.val)+'</p><div class="chips" style="margin-top:18px">'+s.it.map(function(x){return '<span class="chip">'+esc(x)+'</span>'}).join("")+'</div>'+
    (rel?'<p class="sh4">'+esc(t.svRel)+'</p><div class="rel">'+rel+'</div>':'')+'</div></li>'}).join("")+'</ul>';
  $$(".sv-b").forEach(function(b){b.onclick=function(){var i=+b.dataset.sv;svI=i;$$(".sv-b").forEach(function(x,k){x.setAttribute("aria-expanded",k===i)});$$(".sv-p").forEach(function(p,k){p.hidden=k!==i})}});
}
/* work */
function wcard(p,cls){
  var t=T[lang],i=ix(p.id),alt=p.lay==="b"?p.alts[wifI]:(p.alts?p.alts[0]:"");
  var seg=p.wif?'<div class="seg" role="group" aria-label="'+esc(t.disc)+'"><span>'+esc(t.disc)+'</span>'+WIF.map(function(r,k){return '<button type="button" data-ws="'+k+'" aria-pressed="'+(k===wifI)+'">'+r[0]+'</button>'}).join("")+'</div>':'';
  return '<article class="wc '+cls+(p.id==="ss"?" sac":"")+' rv" data-id="'+p.id+'"><button type="button" class="m" data-pj="'+i+'" aria-label="'+esc(t.open+": "+p.h)+'"><img id="im-'+p.id+'" src="img/'+(p.wif?p.shots[wifI]:p.img)+'" alt="'+esc(alt)+'" width="1280" height="720" '+(p.id==="sa"?'fetchpriority="high"':'loading="lazy"')+'></button>'+
   '<div class="bd"><span class="k">'+esc(p.kind)+'</span><h3>'+esc(p.h)+'</h3><p>'+esc(p.s)+'</p>'+(seg?'<div style="margin-top:6px">'+seg+'</div>':'')+
   '<div class="row"><div class="chips">'+p.tech.slice(0,3).map(function(x){return '<span class="chip">'+esc(x)+'</span>'}).join("")+'</div><button type="button" class="go" data-pj="'+i+'">'+esc(t.open)+' '+AR+'</button></div></div></article>';
}
function work(){
  var t=T[lang],n=C[lang].projects.length;
  $("#wkBox").innerHTML='<div class="sh rv"><h2>'+esc(t.wkH)+'</h2><p class="lead">'+esc(C[lang].v.wkI)+'</p></div><div class="wk">'+FEAT.map(function(id,k){return wcard(P(id),k?"s":"f")}).join("")+'</div>'+
   '<div class="wcta rv"><button type="button" class="btn" id="allB" aria-haspopup="dialog">'+esc(t.wkAll)+' ('+n+') '+AR+'</button></div>';
}
function setWif(k){wifI=k;var p=P("sa"),im=$("#im-sa");if(im){im.src="img/"+p.shots[k];im.alt=p.alts[k]}$$("[data-ws]").forEach(function(b){b.setAttribute("aria-pressed",+b.dataset.ws===k)});$$("[data-wd]").forEach(function(b){b.setAttribute("aria-pressed",+b.dataset.wd===k)});var d=$("#dmImg");if(d){d.src="img/"+p.shots[k];d.alt=p.alts[k]}}
/* about */
function about(){
  var t=T[lang],v=C[lang].v,c=C[lang],ce=c.ce;
  $("#abBox").innerHTML='<div class="ab"><div class="ph rv"><img src="img/photo.jpg" alt="'+esc(v.abAlt)+'" width="720" height="960" loading="lazy"></div><div class="rv"><h2>'+esc(v.abH)+'</h2>'+
   '<p class="who"><b>Karim El Haeis</b><span>'+esc(v.abRole)+'</span></p><p class="t">'+esc(v.abP[0])+'</p><p class="t">'+esc(v.abP[1])+'</p>'+
   '<div class="facts">'+v.abFacts.slice(0,3).map(function(f){return '<div><b>'+esc(f[0])+'</b><span>'+esc(f[1])+'</span></div>'}).join("")+'</div>'+
   '<h3 class="dh" style="margin-top:0">'+esc(t.abTech)+'</h3><div class="chips">'+t.techL.map(function(x){return '<span class="chip">'+esc(x)+'</span>'}).join("")+'</div>'+
   '<div class="cert"><button type="button" data-cert="main" aria-label="'+esc(t.certZoom+": "+c.certMain.n)+'"><img src="img/'+c.certMain.img+'" alt="" width="76" height="76" loading="lazy"></button><div><span class="o">'+esc(t.certOff)+'</span><b>'+esc(c.certMain.n)+'</b><small>'+esc(ce.date)+'</small></div><button type="button" class="lnk" id="credB" aria-haspopup="dialog">'+esc(t.certMore)+'</button></div></div></div>';
}
/* contact */
function contact(){
  var t=T[lang],v=C[lang].v;
  $("#ctBox").innerHTML='<div class="ct"><div class="rv"><h2>'+esc(t.ctH)+'</h2></div><div class="rv"><div class="cta"><a class="btn p" href="'+esc(L.li)+'"'+EX+'>'+esc(t.ctB[0])+' '+AR+'</a><a class="btn" href="'+esc(L.gh)+'"'+EX+'>'+esc(t.ctB[1])+'</a>'+(L.mail?'<a class="btn" href="mailto:'+esc(L.mail)+'">'+(lang==="de"?"E-Mail":"Email")+'</a>':'')+'</div></div></div>';
}
function footer(){var f=T[lang].ft;$("#ftBox").innerHTML='<div class="ft"><div><span>'+esc(f.copy)+'</span><span>'+esc(f.note)+'</span></div><div><button type="button" id="privB">'+esc(f.priv)+'</button></div></div>'}
/* dialogs */
function xb(){return '<button type="button" class="x" data-x aria-label="'+esc(T[lang].close)+'">✕</button>'}
function open_(html,id){last=document.activeElement;var d=$(id||"#dlg");$(id==="#lb"?"#lbBody":"#dlBody").innerHTML=html;if(!d.open)d.showModal();var c=$(".x",d);if(c)c.focus();document.body.style.overflow="hidden"}
function ul(a){return '<ul>'+a.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul>'}
function openProject(i){
  var t=T[lang],p=C[lang].projects[i],l=t.pj,h=xb()+'<span class="k mono" style="color:var(--acc-t)">'+esc(p.kind)+'</span><h2>'+esc(p.h)+'</h2><p class="lead">'+esc(p.ov)+'</p>';
  if(p.video)h+='<div class="pm vid"><video controls muted playsinline preload="none" poster="img/'+p.img+'" src="video/'+p.video+'" aria-label="'+esc(p.alts[0])+'"></video></div><p style="font-size:14px;margin:-12px 0 20px">'+esc(t.vidNote)+'</p>';
  else if(p.shots){
    var tabs="";if(p.wif)tabs='<div class="pt" role="group" aria-label="'+esc(t.disc)+'">'+WIF.map(function(r,k){return '<button type="button" data-wd="'+k+'" aria-pressed="'+(k===wifI)+'">'+esc(t.disc)+' '+r[0]+'</button>'}).join("")+'</div>';
    var multi=p.shots.length>1&&!p.wif;
    h+='<div style="margin-top:26px">'+tabs+'<div class="pm" style="margin-top:0"><button type="button" data-full="'+(p.wif?"wif":"0")+'" aria-label="'+esc(t.full)+'"><img id="dmImg" class="'+(p.id==="ss"?"sc":"")+'" src="img/'+(p.wif?p.shots[wifI]:p.shots[0])+'" alt="'+esc(p.wif?p.alts[wifI]:p.alts[0])+'"></button></div></div>';
    if(multi)h+='<div class="pt">'+p.shots.map(function(s,k){return '<button type="button" data-shot="'+k+'" aria-pressed="'+(k===0)+'">'+(k+1)+'</button>'}).join("")+'</div>';
  }
  if(p.ch||p.so)h+='<div class="two"><div><p class="dh">'+esc(l.ch)+'</p><p>'+esc(p.ch||"")+'</p><p class="dh">'+esc(l.ap)+'</p><p>'+esc(p.ap2||"")+'</p></div><div><p class="dh">'+esc(l.so)+'</p><p>'+esc(p.so||"")+'</p><p class="dh">'+esc(l.va)+'</p><p>'+esc(p.va||"")+'</p></div></div>';
  var a=(p.ins?'<p class="dh">'+esc(l.ins)+'</p>'+ul(p.ins):'')+(p.data?'<p class="dh">'+esc(l.data)+'</p>'+ul(p.data):''),b=(p.feat_||p.feat?'<p class="dh">'+esc(l.feat)+'</p>'+ul(p.feat_||p.feat):'')+(p.limits?'<p class="dh">'+esc(l.limits)+'</p>'+ul(p.limits):'');
  if(a||b)h+='<div class="two"><div>'+a+'</div><div>'+b+'</div></div>';
  h+='<p class="dh">'+esc(l.tech)+'</p><div class="chips">'+p.tech.map(function(x){return '<span class="chip">'+esc(x)+'</span>'}).join("")+'</div>';
  if(p.gh)h+='<div class="cta"><a class="btn p" href="'+esc(L.repo[p.gh])+'"'+EX+'>'+esc(l.gh)+' '+AR+'</a></div>';
  open_(h);
}
function openAll(){
  var t=T[lang],ps=C[lang].projects;
  open_(xb()+'<h2>'+esc(t.wkAllH)+'</h2><ul class="pl-list">'+ps.map(function(p,i){
    return '<li><button type="button" data-pj="'+i+'"'+(p.img?'':' class="ni"')+'>'+(p.img?'<img src="img/'+p.img+'" alt="" loading="lazy" width="120" height="68">':'')+'<span><b>'+esc(p.h)+'</b><small>'+esc(p.kind)+' · '+esc(p.tech.join(", "))+'</small></span>'+AR+'</button></li>'}).join("")+'</ul>');
}
function openCreds(){
  var t=T[lang],c=C[lang];
  open_(xb()+'<h2>'+esc(t.certMore)+'</h2><p class="dh">'+esc(t.certOff)+'</p><div class="cg big"><button type="button" data-cert="main"><img src="img/'+c.certMain.img+'" alt="'+esc(c.certMain.n)+'"><small>'+esc(c.certMain.n)+' · '+esc(c.ce.date)+'</small></button></div>'+
   '<p class="dh">'+esc(t.certCou)+'</p><div class="cg">'+c.certC.map(function(x,i){return '<button type="button" data-cert="'+i+'"><img src="img/'+x.img+'" alt="'+esc(x.n)+'"><small>'+esc(x.n)+'<br>'+esc(x.k)+'</small></button>'}).join("")+'</div>'+
   '<p class="dh">'+esc(t.certDev)+'</p><div class="chips">'+c.devL.map(function(x){return '<span class="chip">'+esc(x)+'</span>'}).join("")+'</div>');
}
function lbox(src,alt,cap){open_(xb()+'<img src="'+src+'" alt="'+esc(alt)+'">'+(cap?'<p>'+esc(cap)+'</p>':''),"#lb")}
function legal(){var p=T[lang].lg2.p,h='<h2>'+esc(p.h)+'</h2><p class="lead">'+esc(p.s)+'</p>'+p.sec.map(function(x){return '<h3 class="dh">'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p>'}).join("");open_(xb()+h)}
function closeD(d){$$("video",d).forEach(function(v){v.pause()});if(d.open)d.close()}
["#dlg","#lb"].forEach(function(id){var d=$(id);
  d.addEventListener("close",function(){$$("video",d).forEach(function(v){v.pause()});if(!$("dialog[open]"))document.body.style.overflow="";if(last&&last.focus&&document.contains(last))last.focus()});
  d.addEventListener("click",function(e){
    if(e.target===d||e.target.closest("[data-x]")){closeD(d);return}
    var pj=e.target.closest("[data-pj]");if(pj&&id==="#dlg"){last=null;openProject(+pj.dataset.pj);return}
    var wd=e.target.closest("[data-wd]");if(wd){setWif(+wd.dataset.wd);return}
    var sh=e.target.closest("[data-shot]");if(sh){var p=C[lang].projects.filter(function(q){return q.h===$("#dlBody h2").textContent})[0],k=+sh.dataset.shot,im=$("#dmImg");im.src="img/"+p.shots[k];im.alt=p.alts[k];$$("[data-shot]",d).forEach(function(b){b.setAttribute("aria-pressed",b===sh)});return}
    var fu=e.target.closest("[data-full]");if(fu){var im2=$("#dmImg");lbox(im2.getAttribute("src"),im2.alt);return}
    var ce=e.target.closest("[data-cert]");if(ce){certOpen(ce.dataset.cert);return}
  });
});
function certOpen(k){var c=C[lang],o=k==="main"?{n:c.certMain.n,img:c.certMain.img,k:c.ce.date}:c.certC[+k];lbox("img/"+o.img,o.n,o.n+" · "+o.k)}
/* global clicks */
document.addEventListener("click",function(e){
  var el=e.target.closest("[data-pj],[data-ws],[data-cert],#allB,#credB,#privB,.lang button,#themeBtn,#burger,.menu a");if(!el||el.closest("dialog"))return;
  if(el.dataset.pj!=null)openProject(+el.dataset.pj);
  else if(el.dataset.ws!=null)setWif(+el.dataset.ws);
  else if(el.dataset.cert!=null)certOpen(el.dataset.cert);
  else if(el.id==="allB")openAll();else if(el.id==="credB")openCreds();else if(el.id==="privB")legal("p");
  else if(el.dataset.l){lang=el.dataset.l;render()}
  else if(el.id==="themeBtn")setTheme(theme()==="dark"?"light":"dark",true);
  else if(el.id==="burger"){var o=$("#menu").classList.toggle("open");el.setAttribute("aria-expanded",o)}
  else if(el.closest(".menu")){$("#menu").classList.remove("open");$("#burger").setAttribute("aria-expanded","false")}
});
/* nav state + reveal */
var so,io;
function wireNav(){
  if(so)so.disconnect();if(!("IntersectionObserver" in window))return;
  so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)$$(".menu a").forEach(function(a){var on=a.dataset.s===e.target.id;a.classList.toggle("on",on);if(on)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current")})})},{rootMargin:"-45% 0px -50% 0px"});
  ["home","services","about","work","contact"].forEach(function(k){var s=document.getElementById(k);if(s)so.observe(s)});
}
function reveal(){
  if(io)io.disconnect();
  if(reduce||!("IntersectionObserver" in window)){$$(".rv").forEach(function(e){e.classList.add("in")});return}
  io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.08,rootMargin:"0px 0px -4% 0px"});
  $$(".rv").forEach(function(e,i){e.style.transitionDelay=(i%3)*60+"ms";io.observe(e)});
}
window.addEventListener("scroll",function(){$("#nav").classList.toggle("sc",window.scrollY>24)},{passive:true});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){$("#menu").classList.remove("open");$("#burger").setAttribute("aria-expanded","false")}});
render();
})();
(function(){
var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
if(reduce||!window.matchMedia||!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
var cur=null,raf=0,px=0,py=0;
function apply(){raf=0;if(!cur)return;var r=cur.getBoundingClientRect(),x=(px-r.left)/r.width,y=(py-r.top)/r.height;
cur.style.setProperty("--ry",((x-.5)*7).toFixed(2)+"deg");cur.style.setProperty("--rx",((.5-y)*5).toFixed(2)+"deg");
cur.style.setProperty("--gx",(x*100).toFixed(1)+"%");cur.style.setProperty("--gy",(y*100).toFixed(1)+"%")}
function out(){if(cur){cur.classList.remove("tilt");cur.style.removeProperty("--rx");cur.style.removeProperty("--ry");cur=null}}
document.addEventListener("pointermove",function(e){
if(e.pointerType!=="mouse")return;var c=e.target.closest&&e.target.closest(".wc");
if(!c){out();return}
if(c!==cur){out();cur=c;c.classList.add("tilt")}
px=e.clientX;py=e.clientY;if(!raf)raf=requestAnimationFrame(apply)},{passive:true});
document.addEventListener("pointerleave",out);
})();

(function(){
var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
if(reduce)return;
var bar=document.createElement("div");bar.id="prog";bar.setAttribute("aria-hidden","true");document.body.appendChild(bar);
var hero=document.getElementById("home"),hin=document.getElementById("hero"),gl=hero&&hero.querySelector(".glow"),tick=0;
function onScroll(){tick=0;var y=window.scrollY,h=document.documentElement.scrollHeight-window.innerHeight;
bar.style.setProperty("--p",h>0?Math.min(1,y/h).toFixed(4):0);
if(hero&&hin){var hh=hero.offsetHeight;if(y<hh){var k=y/hh;hin.style.transform="translateY("+(y*.14).toFixed(1)+"px)";hin.style.opacity=(1-k*.9).toFixed(3);if(gl)gl.style.transform="translateY("+(y*.22).toFixed(1)+"px)"}}}
window.addEventListener("scroll",function(){if(!tick)tick=requestAnimationFrame(onScroll)},{passive:true});onScroll();
if(!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
var hr=0,hx=0,hy=0;
if(hero){hero.addEventListener("pointermove",function(e){if(e.pointerType!=="mouse")return;var r=hero.getBoundingClientRect();hx=e.clientX-r.left;hy=e.clientY-r.top;
if(!hr)hr=requestAnimationFrame(function(){hr=0;hero.style.setProperty("--hx",hx+"px");hero.style.setProperty("--hy",hy+"px");hero.style.setProperty("--ho","1")})},{passive:true});
hero.addEventListener("pointerleave",function(){hero.style.setProperty("--ho","0")})}
var mb=null;
document.addEventListener("pointermove",function(e){if(e.pointerType!=="mouse")return;var b=e.target.closest&&e.target.closest(".btn");
if(!b){if(mb){mb.style.removeProperty("--mx");mb.style.removeProperty("--my");mb=null}return}
if(b!==mb){if(mb){mb.style.removeProperty("--mx");mb.style.removeProperty("--my")}mb=b}
var r=b.getBoundingClientRect();b.style.setProperty("--mx",(((e.clientX-r.left)/r.width-.5)*10).toFixed(1)+"px");b.style.setProperty("--my",(((e.clientY-r.top)/r.height-.5)*8).toFixed(1)+"px")},{passive:true});
})();
