
/* Retro party-hall number drum: tumbling physics balls (procedural canvas). */
(function(){var cv=document.getElementById('imCanvas');if(!cv)return;var ctx=cv.getContext('2d');
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,W=0,H=0,t0=performance.now(),stir=0;
var COL=['#ff7a59','#ffd166','#2dd4bf','#f472b6','#a78bfa','#7dd3fc'];
function size(){var r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0)}
size();addEventListener('resize',size);
var balls=[];for(var i=0;i<26;i++){balls.push({x:.5+(Math.random()-.5)*.5,y:.45+(Math.random()-.5)*.4,vx:(Math.random()-.5)*.004,vy:(Math.random()-.5)*.004,r:.045+Math.random()*.02,n:1+Math.floor(Math.random()*90),c:COL[i%6],a:Math.random()*6.28})}
var drag=null;
cv.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId);stir=1});
cv.addEventListener('pointermove',function(e){if(drag){var dx=(e.clientX-drag.x)/W,dy=(e.clientY-drag.y)/H;balls.forEach(function(b){b.vx+=dx*.012;b.vy+=dy*.012});drag={x:e.clientX,y:e.clientY};stir=1}});
addEventListener('pointerup',function(){drag=null});
function burst(p){balls.forEach(function(b){b.vx+=(Math.random()-.5)*.02*p;b.vy-=Math.random()*.016*p});stir=1}
var next=document.getElementById('next'),auto=document.getElementById('auto');
if(next)next.addEventListener('click',function(){burst(1)});
if(auto)auto.addEventListener('click',function(){burst(.8)});
var big=document.getElementById('big');
if(big)new MutationObserver(function(){var n=parseInt(big.textContent,10);if(n){balls[0].n=n;balls[0].c='#ffd166';big.classList.add('pop');setTimeout(function(){big.classList.remove('pop')},380)}}).observe(big,{childList:true,characterData:true,subtree:true});
function draw(now){var t=(now-t0)/1000;
 var g=ctx.createRadialGradient(W/2,H*.42,40,W/2,H/2,W*.75);g.addColorStop(0,'#4a2378');g.addColorStop(.6,'#2a1454');g.addColorStop(1,'#170a33');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 /* bunting */
 for(var s2=0;s2<2;s2++){ctx.strokeStyle='rgba(255,209,102,.55)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-10,26+s2*44);ctx.quadraticCurveTo(W/2,86+s2*44,W+10,26+s2*44);ctx.stroke();
  for(var f=0;f<14;f++){var u=f/13,bx=u*W,by=(26+s2*44)+Math.sin(u*Math.PI)*(38+s2*6)+(RM?0:Math.sin(t*2+f)*2);ctx.fillStyle=COL[(f+s2*3)%6];ctx.beginPath();ctx.moveTo(bx-11,by);ctx.lineTo(bx+11,by);ctx.lineTo(bx,by+24);ctx.closePath();ctx.fill()}}
 var cx=W/2,cy=H*.54,R=Math.min(W,H)*.36;
 /* stand */
 ctx.strokeStyle='#ffd166';ctx.lineWidth=9;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(cx-R*.55,cy+R*.86);ctx.lineTo(cx-R*.8,H-26);ctx.moveTo(cx+R*.55,cy+R*.86);ctx.lineTo(cx+R*.8,H-26);ctx.moveTo(cx-R*.95,H-26);ctx.lineTo(cx+R*.95,H-26);ctx.stroke();
 /* physics inside drum (normalised coords around centre) */
 if(!RM){balls.forEach(function(b){b.vy+=.00042;b.vx*=.996;b.vy*=.996;b.x+=b.vx;b.y+=b.vy;b.a+=b.vx*8;
   var dx=b.x-.5,dy=b.y-.54,d=Math.hypot(dx,dy),max=(R/Math.min(W,H))-b.r*.9;
   if(d>max&&d>0){var nx=dx/d,ny=dy/d;b.x=.5+nx*max;b.y=.54+ny*max;var dot=b.vx*nx+b.vy*ny;b.vx-=1.72*dot*nx;b.vy-=1.72*dot*ny}});
  for(var i2=0;i2<balls.length;i2++)for(var j=i2+1;j<balls.length;j++){var A=balls[i2],B=balls[j],dx2=B.x-A.x,dy2=B.y-A.y,d2=Math.hypot(dx2,dy2),min=A.r+B.r;
   if(d2>0&&d2<min){var push=(min-d2)/2,nx2=dx2/d2,ny2=dy2/d2;A.x-=nx2*push;A.y-=ny2*push;B.x+=nx2*push;B.y+=ny2*push;
    var rvx=B.vx-A.vx,rvy=B.vy-A.vy,dot2=rvx*nx2+rvy*ny2;if(dot2<0){A.vx+=dot2*nx2;A.vy+=dot2*ny2;B.vx-=dot2*nx2;B.vy-=dot2*ny2}}}}
 stir*=.985;
 balls.forEach(function(b){var bx=b.x*W,by=b.y*H,br=b.r*Math.min(W,H)*1.55;
  var bg=ctx.createRadialGradient(bx-br*.35,by-br*.4,br*.15,bx,by,br);bg.addColorStop(0,'#ffffff');bg.addColorStop(.35,b.c);bg.addColorStop(1,b.c);
  ctx.fillStyle=bg;ctx.beginPath();ctx.arc(bx,by,br,0,7);ctx.fill();
  ctx.fillStyle='rgba(255,247,237,.95)';ctx.beginPath();ctx.arc(bx,by,br*.58,0,7);ctx.fill();
  ctx.fillStyle='#2a1454';ctx.font='900 '+Math.max(11,br*.62)+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(b.n,bx,by+1)});
 /* cage rings + rotating spokes */
 ctx.strokeStyle='rgba(255,209,102,.9)';ctx.lineWidth=7;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.stroke();
 ctx.strokeStyle='rgba(255,209,102,.35)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(cx,cy,R*.93,0,7);ctx.stroke();
 var rotA=RM?.4:t*(.12+stir*.9);
 ctx.strokeStyle='rgba(255,209,102,.4)';ctx.lineWidth=4;
 for(var sp=0;sp<6;sp++){var a2=rotA+sp*Math.PI/3;ctx.beginPath();ctx.moveTo(cx+Math.cos(a2)*R*.18,cy+Math.sin(a2)*R*.18);ctx.lineTo(cx+Math.cos(a2)*R*.98,cy+Math.sin(a2)*R*.98);ctx.stroke()}
 ctx.fillStyle='#ffd166';ctx.beginPath();ctx.arc(cx,cy,15,0,7);ctx.fill();ctx.fillStyle='#2a1454';ctx.beginPath();ctx.arc(cx,cy,6,0,7);ctx.fill();
 /* marquee bulbs */
 for(var m=0;m<28;m++){var a3=m/28*Math.PI*2,bx2=cx+Math.cos(a3)*(R+17),by2=cy+Math.sin(a3)*(R+17);
  ctx.fillStyle=(Math.floor(t*2.4)+m)%2?'#ffd166':'#ff7a59';ctx.globalAlpha=RM?.9:.55+.45*Math.sin(t*5+m);ctx.beginPath();ctx.arc(bx2,by2,4.4,0,7);ctx.fill()}
 ctx.globalAlpha=1;
 requestAnimationFrame(draw)}
var started=false;new IntersectionObserver(function(e){if(e[0].isIntersecting&&!started){started=true;requestAnimationFrame(draw)}},{rootMargin:'200px'}).observe(cv);
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('in')})},{threshold:.25});
document.querySelectorAll('.im-step').forEach(function(el){io.observe(el)});
})();
