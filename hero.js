/* Hero: a data terrain. Left = rough raw data, right = ordered structure (from data to intelligence).
   Hidden-line surface on a 2D canvas, a few analytical nodes with connecting lines, pointer-reactive ridge. */
(function(){
var cv=document.getElementById("terrain");if(!cv||!cv.getContext)return;
var cx=cv.getContext("2d"),hero=document.getElementById("home");
var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var W=0,H=0,dpr=1,R=34,C=84,col={},t0=performance.now(),vis=true,raf=0,px=.74,tx=.74,last=0;
function css(){var s=getComputedStyle(document.documentElement);col.bg=s.getPropertyValue("--bg").trim();col.line=s.getPropertyValue("--tline").trim();col.acc=s.getPropertyValue("--tacc").trim();col.node=s.getPropertyValue("--tnode").trim();col.dark=document.documentElement.getAttribute("data-theme")!=="light"}
function size(){var r=hero.getBoundingClientRect(),m=r.width<700;dpr=Math.min(window.devicePixelRatio||1,m?1.5:2);W=r.width;H=r.height;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);R=m?24:34;C=m?52:84;cx.setTransform(dpr,0,0,dpr,0,0)}
function n(u,v,t){return Math.sin(u*57+v*13+t*1.1)*Math.sin(u*31-v*21+t*.8)*.6+Math.sin(u*93+v*37-t*1.4)*.4}
function z(u,v,t){
  var order=u*u*(3-2*u);                       /* 0 = chaos, 1 = order */
  var rough=n(u,v,t)*(1-order)*.62;
  var wave=(Math.sin(u*5.2+v*3.1+t*.35)*.5+Math.sin(u*2.3-v*4.2+t*.22)*.5)*(.25+.35*order);
  var peak=Math.exp(-(Math.pow((u-.8)/.17,2)+Math.pow((v-.55)/.34,2)))*.95;
  var bump=Math.exp(-(Math.pow((u-px)/.1,2)+Math.pow((v-.5)/.4,2)))*.34;
  return .42+rough*.5+wave*.5+peak+bump;
}
function frame(now){
  raf=0;if(!vis)return;
  if(now-last<33&&!reduce){raf=requestAnimationFrame(frame);return}last=now;
  var t=reduce?2.4:(now-t0)/1000;px+=(tx-px)*.06;
  cx.clearRect(0,0,W,H);cx.fillStyle=col.bg;cx.fillRect(0,0,W,H);
  var y0=H*.26,y1=H*.80,amp=H*.30,nodes=[];
  cx.lineJoin="round";
  for(var r=0;r<R;r++){
    var v=r/(R-1),pv=Math.pow(v,1.55),yb=y0+(y1-y0)*pv,f=(1.12+.5*pv),a=amp*(.3+.7*pv);
    cx.beginPath();var best=null,hi=r%7===3;
    for(var c=0;c<=C;c++){
      var u=c/C,x=W/2+(u-.5)*W*f,h=z(u,v,t),y=yb-a*(h-.2);
      if(c===0)cx.moveTo(x,y);else cx.lineTo(x,y);
      if(hi&&c%Math.round(C/6)===0&&u>.55&&u<.97)nodes.push([x,y,r]);
    }
    cx.lineTo(W/2+.56*W*f,H);cx.lineTo(W/2-.56*W*f,H);cx.closePath();
    cx.fillStyle=col.bg;cx.fill();
    cx.lineWidth=hi?1.6:1;
    cx.strokeStyle=hi?col.acc:col.line;
    cx.globalAlpha=hi?.95:(.16+.84*pv);
    cx.beginPath();
    for(c=0;c<=C;c++){u=c/C;x=W/2+(u-.5)*W*f;y=yb-a*(z(u,v,t)-.2);if(c===0)cx.moveTo(x,y);else cx.lineTo(x,y)}
    cx.stroke();cx.globalAlpha=1;
  }
  /* analytical nodes: a network laid over the ordered part of the surface */
  if(nodes.length>1){
    cx.strokeStyle=col.node;cx.globalAlpha=.55;cx.lineWidth=1;cx.beginPath();
    for(var i=0;i<nodes.length;i++){var p=nodes[i];if(i===0)cx.moveTo(p[0],p[1]);else cx.lineTo(p[0],p[1])}
    cx.stroke();cx.globalAlpha=1;
    for(i=0;i<nodes.length;i++){p=nodes[i];cx.fillStyle=col.bg;cx.strokeStyle=col.node;cx.lineWidth=1.4;cx.beginPath();cx.arc(p[0],p[1],3.4,0,6.283);cx.fill();cx.stroke()}
  }
  if(!reduce)raf=requestAnimationFrame(frame);
}
function start(){if(!raf&&vis)raf=requestAnimationFrame(frame)}
function redraw(){css();size();if(reduce){raf=0;vis=true;frame(performance.now())}else start()}
window.__terrainRefresh=function(){css();if(reduce)frame(performance.now())};
if("IntersectionObserver" in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)start()},{threshold:0}).observe(hero);
document.addEventListener("visibilitychange",function(){vis=!document.hidden;if(vis)start()});
var rt;window.addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(redraw,120)});
if(!reduce)hero.addEventListener("pointermove",function(e){if(e.pointerType==="touch")return;var r=hero.getBoundingClientRect();tx=Math.max(.3,Math.min(.95,(e.clientX-r.left)/r.width))},{passive:true});
window.__terrainInit=redraw;redraw();
})();
