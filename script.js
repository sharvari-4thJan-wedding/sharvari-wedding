(function(){
"use strict";
var RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
var NS="http://www.w3.org/2000/svg";
/* ---------- HERO SCENE (recreated from the reference painting) ---------- */
var sd=7,FC=['#F2A0B5','#F7C5D0','#FFF4F0','#E8737F','#F9D9A8','#F4B6C2'];
function rnd(){sd=(sd*9301+49297)%233280;return sd/233280}
function fl(x,y,r){var a='<circle cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" r="'+r.toFixed(0);return a+'" fill="'+FC[rnd()*6|0]+'"/>'+a.replace(/r="\d+/,'r="'+(r*.35).toFixed(1))+'" fill="#fff" opacity=".4"/>';}
function sideSVG(par){sd=7;var i,o='<svg viewBox="0 0 150 270" preserveAspectRatio="'+par+'" aria-hidden="true"><path d="M75 74V215" stroke="#C9962E" stroke-width="3"/><path d="M2 72C2 34 38 12 75 12S148 34 148 72Z" fill="#F1E2BC" stroke="#C9962E" stroke-width="1.5"/><path d="M2 72C2 34 38 12 75 12S148 34 148 72Z" fill="url(#lat)"/><path d="M2 72'+' q9 12 18 0'.repeat(8)+'" fill="#F1E2BC" stroke="#C9962E"/><path d="M4 86H146" stroke="#E9C77A" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round"/><circle cx="75" cy="9" r="3.5" fill="#C9962E"/>';
 for(i=0;i<16;i++)o+='<circle cx="'+(rnd()*150|0)+'" cy="'+(150+rnd()*110|0)+'" r="'+(9+rnd()*7|0)+'" fill="#8FAE6A" opacity=".9"/>';
 o+='<path d="M20 192c-8 2-6 24 2 34h30c8-10 10-32 2-34z" fill="#D9AE4E" stroke="#B8862A"/>';
 for(i=0;i<14;i++)o+=fl(14+rnd()*50,128+rnd()*66,10+rnd()*5);
 for(i=0;i<42;i++)o+=fl(rnd()*150,185+rnd()*85,6+rnd()*7);
 o+='<path d="M112 176V260M96 168C98 184 126 184 128 168" stroke="#C9962E" stroke-width="3" fill="none"/><ellipse cx="112" cy="260" rx="12" ry="4" fill="#C9962E"/>';
 [98,105,112,119,126].forEach(function(x){o+='<rect x="'+(x-2)+'" y="154" width="4" height="14" fill="#FFF6EC"/><circle cx="'+x+'" cy="148" r="9" fill="url(#fg)"/><ellipse cx="'+x+'" cy="149" rx="2" ry="3.5" fill="#FFD98A"/>';});
 return o+'<path d="M4 218L17 206L30 218Z" fill="#C9962E"/><rect x="6" y="218" width="22" height="40" fill="#D9AE4E" fill-opacity=".85" stroke="#B8862A"/><circle cx="17" cy="238" r="15" fill="url(#fg)"/><rect x="14.5" y="230" width="5" height="16" fill="#FFF6EC"/></svg>';}
var CPS='<svg viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true"><path d="M30 0H370V12H30Z" fill="#E88A80"/><path d="M30 12H370V24H30Z" fill="#C9505A"/><path d="M90 24H310L400 100H0Z" fill="#D8626B"/><path d="M90 24H310L400 100H0Z" fill="url(#cpf)"/><path d="M90 24L0 100M310 24L400 100" stroke="#EBCB8E" stroke-width="7" vector-effect="non-scaling-stroke"/><path d="M104 24L22 100M296 24L378 100" stroke="#EBCB8E" stroke-width="2" opacity=".8" vector-effect="non-scaling-stroke"/></svg>';
var DRS='<svg viewBox="0 0 400 150" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H400V50C385 130 325 138 272 82C246 54 214 52 200 64C186 52 154 54 128 82C75 138 15 130 0 50Z" fill="#E8837A"/><path d="M0 30C40 110 110 118 160 70M400 30C360 110 290 118 240 70M70 20C80 80 120 100 150 78M330 20C320 80 280 100 250 78" fill="none" stroke="#C9505A" stroke-width="2" opacity=".35" vector-effect="non-scaling-stroke"/><path d="M0 0H400V16H0Z" fill="#7FA063"/><path d="M0 6H400" stroke="#F4A5B4" stroke-width="11" stroke-linecap="round" stroke-dasharray="0 12" vector-effect="non-scaling-stroke"/><path d="M6 13H400" stroke="#E8637A" stroke-width="9" stroke-linecap="round" stroke-dasharray="0 17" vector-effect="non-scaling-stroke"/><path d="M3 9H400" stroke="#FFF6EC" stroke-width="7" stroke-linecap="round" stroke-dasharray="0 23" vector-effect="non-scaling-stroke"/><path d="M0 22H400" stroke="#F4D27A" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="1 7" vector-effect="non-scaling-stroke"/><path d="M16 18V50M30 18V70M70 18V96M110 18V60M290 18V60M330 18V96M370 18V70M384 18V50" stroke="#FFF1C8" stroke-width="2" stroke-dasharray="1 5" stroke-linecap="round" vector-effect="non-scaling-stroke"/>'+[[40,40],[92,50],[150,62],[250,62],[308,50],[360,40]].map(function(c){return '<circle cx="'+c[0]+'" cy="'+(c[1]+8)+'" r="14" fill="url(#fg)"/><ellipse cx="'+c[0]+'" cy="'+c[1]+'" rx="16" ry="5" fill="#E9C77A" stroke="#C9962E"/>';}).join("")+'</svg>';
document.querySelectorAll(".sc").forEach(function(e){e.innerHTML=sideSVG("xMaxYMax slice")});
document.querySelectorAll(".cp").forEach(function(e){e.innerHTML=CPS});
document.querySelector(".drape").innerHTML=DRS;
/* ---------- COUNTDOWN (fixed +05:30) ---------- */
var T=new Date("2027-01-04T12:54:00+05:30").getTime();
function tick(){var hl=document.getElementById("hl"),r=T-Date.now();if(r<=0){document.getElementById("cd").hidden=true;document.getElementById("jm").hidden=false;hl.textContent="Just Married";return;}var s=Math.floor(r/1000),z=function(n){return String(n).padStart(2,"0")},dd=Math.floor(s/86400);document.getElementById("d").textContent=z(dd);document.getElementById("h").textContent=z(Math.floor(s%86400/3600));document.getElementById("m").textContent=z(Math.floor(s%3600/60));document.getElementById("s").textContent=z(s%60);hl.textContent=dd+(dd===1?" day to go":" days to go");}
tick();setInterval(tick,1000);
/* ---------- COPY VENUE ADDRESS ---------- */
var copyButton=document.getElementById("copy-address"),copyStatus=document.getElementById("copy-status");
var venueAddress='The Pavillion Hotel, 392 E Assembly Road, Shahupuri, Kolhapur, Maharashtra 416001, India';
function legacyCopy(){var el=document.createElement("textarea");el.value=venueAddress;el.setAttribute("readonly","");el.style.cssText="position:fixed;left:0;top:0;opacity:0;font-size:16px";document.body.appendChild(el);el.focus();el.select();el.setSelectionRange(0,el.value.length);var ok=false;try{ok=document.execCommand("copy");}catch(e){}el.remove();copyButton.focus({preventScroll:true});return ok;}
function copyDone(ok){copyStatus.textContent=ok?"Address copied.":"Please select and copy the address above.";if(!ok){var r=document.createRange();r.selectNodeContents(document.getElementById("venue-address"));var sel=window.getSelection();sel.removeAllRanges();sel.addRange(r);}}
copyButton.addEventListener("click",function(){if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(venueAddress).then(function(){copyDone(true)},function(){copyDone(legacyCopy())});}else copyDone(legacyCopy());});
/* ---------- OPENING REVEAL ---------- */
var op=document.getElementById("open"),opened=false;
function openIt(){if(opened)return;opened=true;
 if(!RM)for(var i=0;i<18;i++){var s=document.createElement("span");s.className="spark";var a=i/18*6.28;
  s.style.cssText="left:50%;top:46%;--x:"+Math.cos(a)*140+"px;--y:"+Math.sin(a)*140+"px";document.body.appendChild(s);setTimeout(function(x){x.remove()}.bind(null,s),1300);}
 document.body.classList.remove("lock");op.inert=true;op.classList.add("go");setTimeout(function(){op.hidden=true;start();},RM?0:900);}
document.getElementById("seal").onclick=openIt;
addEventListener("keydown",function(e){if(!opened&&(e.key==="Enter"||e.key===" ")){e.preventDefault();openIt();}});

/* ---------- SCROLL REVEAL ---------- */
if ("IntersectionObserver" in window) {var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var el=e.target;setTimeout(function(){el.classList.add("in")},(el.dataset.i||0)*90);io.unobserve(el);}})},{threshold:.12});
document.querySelectorAll(".rv").forEach(function(el,i){el.dataset.i=i%3;io.observe(el)});}else{document.querySelectorAll(".rv").forEach(function(el){el.classList.add("in")});}
/* ---------- FLIGHT PATH ---------- */
var svg=document.getElementById("path"),base,trail,clip,plane,len=0,H=0,W=0,side=document.getElementById("side"),hb=document.querySelector("#hero .bg"),hz=document.querySelector("#hero .hz"),hd=document.querySelector("#hero .drape"),hc=document.querySelector("#hero .hc"),chs=[];
function build(){
 svg.innerHTML="";svg.style.height="0px";side.style.height="0px";H=document.documentElement.scrollHeight;W=document.documentElement.clientWidth;
 svg.setAttribute("viewBox","0 0 "+W+" "+H);svg.setAttribute("height",H);svg.style.height=H+"px";
 var hh=Math.round(document.getElementById("hero").offsetHeight*.9),seg=Math.max(2,Math.round((H-hh)/900)),h=(H-hh)/seg,x0=W*.1,x1=W*.9,d="M"+x0+" 0V"+hh,c="#C9962E";
 for(var i=0;i<seg;i++){var a=i%2?x1:x0,b=i%2?x0:x1,y=hh+i*h;d+="C"+a+" "+(y+h/2)+" "+b+" "+(y+h/2)+" "+b+" "+(y+h);}
 svg.innerHTML='<defs><clipPath id="cp"><rect id="cr" x="0" y="0" width="'+W+'" height="0"/></clipPath></defs>'+
 '<path id="bp" d="'+d+'" fill="none" stroke="'+c+'" stroke-opacity=".55" stroke-width="3.8" stroke-linecap="round" stroke-dasharray="0 15"/>'+
 '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-opacity=".7" stroke-width="2.4" stroke-dasharray="12 8" clip-path="url(#cp)"/>'+
 '<g id="pl" opacity=".75"><path d="M34 0L-30 -22L-12 0L-30 22Z" fill="#FFF9EE" stroke="#A63D4F" stroke-width="2.5" stroke-linejoin="round"/><path d="M-12 0L-30 -22L6 -4Z" fill="#C9962E"/><path d="M0 5C-8-3-14 4 0 14C14 4 8-3 0 5Z" fill="#E8837A" transform="translate(-52 -4) scale(.7)"/></g>';
 base=document.getElementById("bp");clip=document.getElementById("cr");plane=document.getElementById("pl");len=base.getTotalLength();if(getComputedStyle(side).display!=="none")sideBuild();upd();par();}
var CH='<svg viewBox="0 0 100 150" width="100%" aria-hidden="true"><path d="M50 0V36" stroke="#C9962E" stroke-width="2" stroke-dasharray="3 2"/><circle cx="50" cy="38" r="5" fill="#C9962E"/><path d="M50 40V86M12 60C12 80 34 86 50 86S88 80 88 60" fill="none" stroke="#C9962E" stroke-width="4" stroke-linecap="round"/><path d="M50 86l-6 12h12z" fill="#C9962E"/><path d="M30 84V122M50 98V144M70 84V122" stroke="#F4D27A" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="1 7"/>'+[[12,60],[31,79],[69,79],[88,60]].map(function(c){return '<rect x="'+(c[0]-2.5)+'" y="'+(c[1]-16)+'" width="5" height="16" rx="1" fill="#FFF6EC"/><circle class="fl" cx="'+c[0]+'" cy="'+(c[1]-24)+'" r="15" fill="url(#fg)"/><ellipse cx="'+c[0]+'" cy="'+(c[1]-21)+'" rx="2.6" ry="4.5" fill="#FFD98A"/>';}).join("")+'</svg>';
function sideBuild(){side.style.height=H+"px";var gut=Math.max(0,(W-880)/2),sm=W<700,cw=sm?44:(gut>150?110:80),ins=sm?10:Math.min(26,gut/3+8),L='<svg width="'+W+'" height="'+H+'" style="position:absolute;left:0;top:0">';
 [ins,W-ins].forEach(function(bx,si){var d="M"+bx+" 0",bl="";for(var y=0;y<=H;y+=20){var x=bx+Math.sin(y/70+si*3)*(sm?6:11);d+="L"+x.toFixed(1)+" "+y;if(y>0&&y%(sm?120:60)===0)bl+='<circle class="tw2" cx="'+x.toFixed(1)+'" cy="'+y+'" r="'+(sm?5:7)+'" fill="url(#fg)" style="animation-delay:-'+(Math.random()*3).toFixed(1)+'s"/>';}
  L+='<path d="'+d+'" stroke="#C9962E" stroke-opacity=".45" fill="none" stroke-width="1.2"/>'+bl;});
 var htm="",step=sm?520:430,n=Math.floor(H*.7/step);
 for(var i=0;i<n;i++)[0,1].forEach(function(sd){var k=.12+((i*3+sd*2)%4)*.06,y0=i*step+sd*step/2+30,w=Math.round(cw*(.8+((i+sd)%3)*.15)),x=gut>w+16?Math.round(4+Math.random()*(gut-w-12)):Math.round(-w*.35);
  htm+='<div class="ch" data-k="'+k+'" style="'+(sd?"right":"left")+':'+x+'px;top:'+y0+'px;width:'+w+'px">'+CH+'</div>';});
 side.innerHTML=L+'</svg>'+htm;chs=[].map.call(side.querySelectorAll(".ch"),function(e){return{e:e,k:+e.dataset.k}});}
/* parallax: hero sky, drape and text drift at different speeds; side chandeliers sit at different depths */
function par(){if(RM)return;var y=scrollY;if(y<innerHeight*1.4){hb.style.transform="translate3d(0,"+y*.35+"px,0)";hd.style.transform="translate3d(0,"+y*.15+"px,0)";hz.style.transform="translate3d(0,"+y*.22+"px,0)";hc.style.transform="translate3d(0,"+(-y*.12)+"px,0)";hc.style.opacity=Math.max(0,1-y/(innerHeight*.8));}
 chs.forEach(function(c){c.e.style.transform="translate3d(0,"+(y*c.k).toFixed(1)+"px,0)";});}
function pt(y){var lo=0,hi=len;for(var i=0;i<22;i++){var m=(lo+hi)/2;if(base.getPointAtLength(m).y<y)lo=m;else hi=m;}return lo;}
function upd(){if(!base)return;var y=scrollY+innerHeight*.42,l=pt(y),p=base.getPointAtLength(l),q=base.getPointAtLength(Math.min(len,l+4)),ang=Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI;
 plane.setAttribute("transform","translate("+p.x+" "+p.y+") rotate("+ang+") scale("+(W<500?.7:.9)+")");clip.setAttribute("height",p.y);}
var tk=false;addEventListener("scroll",function(){if(!tk){tk=true;requestAnimationFrame(function(){tk=false;upd();par();});}},{passive:true});
var rz;function rb(){clearTimeout(rz);rz=setTimeout(build,200)}addEventListener("resize",rb);addEventListener("load",build);
if ("ResizeObserver" in window) new ResizeObserver(rb).observe(document.body);
build();
/* ---------- PETALS + GLITTER ---------- */
var started=false;
function start(){if(started||RM)return;started=true;var fx=document.getElementById("fx"),small=innerWidth<600,n=small?10:18;
 for(var i=0;i<n;i++){var s=document.createElement("span");s.className="petal"+(i%3?"":" m");s.style.cssText="left:"+Math.random()*100+"%;--sw:"+(Math.random()*120-60)+"px;animation-duration:"+(14+Math.random()*10)+"s;animation-delay:-"+Math.random()*20+"s";fx.appendChild(s);}
 var gn=small?20:32;for(i=0;i<gn;i++){var t=document.createElement("span");t.className="glit";t.style.cssText="left:"+Math.random()*100+"%;top:"+Math.random()*100+"%;animation-delay:-"+Math.random()*4+"s;animation-duration:"+(3+Math.random()*3)+"s;"+(i%2?"background:#F2A33A":"");fx.appendChild(t);}
 glow();}
/* ---------- CANDLE GLOW ---------- */
function glow(){var cv=document.getElementById("glow"),cx=cv.getContext("2d"),dpr=Math.min(devicePixelRatio||1,2),pts=[],run=false,touch=matchMedia("(hover: none)").matches;
 function sz(){cv.width=innerWidth*dpr;cv.height=innerHeight*dpr;cx.setTransform(dpr,0,0,dpr,0,0);}sz();addEventListener("resize",sz);
 function add(x,y){var l=pts[pts.length-1];if(!touch&&l&&Math.hypot(x-l.x,y-l.y)<6){l.t=performance.now();return;}pts.push({x:x,y:y,t:performance.now()});if(!run){run=true;requestAnimationFrame(draw);}}
 function draw(now){cx.clearRect(0,0,innerWidth,innerHeight);var life=touch?1000:900;pts=pts.filter(function(p){return now-p.t<life});pts.forEach(function(p,i){var a=1-(now-p.t)/life,head=i===pts.length-1,r=touch?24+(1-a)*70:(head?60+Math.sin(now/80)*7+Math.sin(now/37)*3:12+34*a);var gr=cx.createRadialGradient(p.x,p.y,0,p.x,p.y,r);gr.addColorStop(0,"rgba(255,214,120,"+(touch?.5*a:head?.5:.34*a)+")");gr.addColorStop(.45,"rgba(244,168,96,"+(.22*a)+")");gr.addColorStop(1,"rgba(244,168,96,0)");cx.fillStyle=gr;cx.beginPath();cx.arc(p.x,p.y,r,0,6.3);cx.fill();});if(pts.length)requestAnimationFrame(draw);else run=false;}
 if(touch)addEventListener("pointerdown",function(e){add(e.clientX,e.clientY)},{passive:true});else addEventListener("pointermove",function(e){add(e.clientX,e.clientY)},{passive:true});}
/* ---------- LANTERNS ---------- */
document.getElementById("lan").onclick=function(){for(var i=0;i<3;i++){var l=document.createElement("span");l.className="lantern";l.style.left=(18+i*30+Math.random()*10)+"%";l.style.animationDelay=(i*.7)+"s";l.setAttribute("aria-hidden","true");document.body.appendChild(l);setTimeout(function(x){x.remove()}.bind(null,l),8500);}};
document.body.classList.add("interactive","lock");
op.hidden=false;
document.getElementById("seal").focus();
})();
