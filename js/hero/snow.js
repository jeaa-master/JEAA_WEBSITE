/* neve / bufera + intro */
(function(){
var $=JEAA.$,body=JEAA.body;

/* ---------- neve / bufera ---------- */
var hero=$('#top'),cv=$('#snow'),ctx=cv.getContext('2d'),W=0,H=0,fl=[],visible=true,t0=performance.now(),last=t0,AMB=.16;
function mk(){var z=.25+Math.random()*.75;return{x:Math.random()*(W+240)-20,y:Math.random()*H,z:z,r:.6+z*1.8,a:.35+z*.6,p:Math.random()*6.28};}
function size(){var d=Math.min(window.devicePixelRatio||1,1.5);W=hero.clientWidth;H=hero.clientHeight;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);
  var n=Math.min(900,Math.round(W*H/1700));while(fl.length<n)fl.push(mk());fl.length=n;}
function ease(p){return p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;}
function frame(now){
  requestAnimationFrame(frame);
  var dt=Math.min(.05,(now-last)/1000);last=now;
  if(!visible||document.hidden)return;
  var el=(now-t0)/1000,I=AMB;
  if(INTRO){var p=Math.max(0,Math.min(1,(el-1.1)/3.1));I=1-(1-AMB)*ease(p);}
  var wind=-(30+I*I*1050)*(1+.22*Math.sin(el*1.9)),fall=42+I*270,st=.014+I*.03,n=Math.round(fl.length*I);
  ctx.clearRect(0,0,W,H);ctx.strokeStyle='#fff';ctx.lineCap='round';
  for(var i=0;i<n;i++){var f=fl[i],vx=wind*f.z+Math.sin(el*1.3+f.p)*16,vy=fall*f.z;
    f.x+=vx*dt;f.y+=vy*dt;
    if(f.y>H+10){f.y=-10;f.x=Math.random()*(W+240)-20;}
    if(f.x<-30){f.x=W+30;f.y=Math.random()*H;}
    ctx.globalAlpha=f.a;ctx.lineWidth=f.r*2;ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(f.x-vx*st,f.y-vy*st);ctx.stroke();}
}
if(!RM){size();window.addEventListener('resize',size);requestAnimationFrame(frame);
  new IntersectionObserver(function(e){visible=e[0].isIntersecting;}).observe(hero);}

/* ---------- intro ---------- */
if(INTRO){requestAnimationFrame(function(){requestAnimationFrame(function(){body.classList.add('play');});});
  setTimeout(function(){body.classList.remove('intro','play');},5200);}

})();
