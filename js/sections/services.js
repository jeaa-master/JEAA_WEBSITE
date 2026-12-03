/* servizi: cartelli delle piste + sentiero */
(function(){
var $=JEAA.$,esc=JEAA.esc,AREAS=JEAA.AREAS;

var sg=$('#sgrid'),sh='';
var CAP='<div class="cap" aria-hidden="true"><svg viewBox="0 0 360 64" preserveAspectRatio="none"><path class="sn-body" d="M4 40C2 30 12 24 30 24C70 24 96 15 140 16C182 17 204 23 246 21C286 19 314 14 336 23C352 29 358 36 356 42C355 51 346 55 341 49C338 45 332 42 322 42L38 42C28 42 22 44 20 49C16 56 5 52 4 40Z"/><path class="sn-top" d="M22 26C64 25 96 17 140 18C182 19 204 25 246 23C286 21 314 16 334 24" /><path class="sn-ice" d="M86 41L90 53L94 41ZM98 41L100 49L102 41ZM214 41L218 56L222 41ZM288 41L291 50L294 41Z"/><circle class="sn-sp" cx="70" cy="24" r="1.6"/><circle class="sn-sp s2" cx="196" cy="20" r="1.4"/><circle class="sn-sp s3" cx="300" cy="21" r="1.6"/></svg></div>';
function flakes(seed){var o='<div class="flakes" aria-hidden="true">',r=seed*7919;for(var k=0;k<16;k++){r=(r*9301+49297)%233280;var a=r/233280;r=(r*9301+49297)%233280;var b=r/233280;var st=k%4===0;o+='<i class="flk'+(st?' st':'')+'" style="--x:'+(4+a*90).toFixed(1)+'%;--s:'+(st?(12+b*8):(6+b*7)).toFixed(1)+'px;--t:'+(1.6+b*1.4).toFixed(2)+'s;--d:'+(a*1.4).toFixed(2)+'s;--dx:'+((b-.5)*40).toFixed(0)+'px">'+(st?'❄':'')+'</i>';}return o+'</div>';}
var SNOWH='<svg class="sg-snow" viewBox="0 0 360 48" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path fill="rgba(255,255,255,.35)" d="M0 48V26C50 14 90 28 140 20S230 8 280 18S340 26 360 16V48Z"/><path fill="#fff" d="M0 48V32C40 22 80 20 120 27S200 38 240 29S320 18 360 26V48Z"/><g fill="#052742"><use href="#pine" transform="translate(22 38) scale(.8)"/><use href="#pine" transform="translate(42 36) scale(1.05)"/><use href="#pine" transform="translate(62 34) scale(.72)"/><use href="#pine" transform="translate(290 38) scale(.95)"/><use href="#pine" transform="translate(312 35) scale(.7)"/><use href="#pine" transform="translate(334 34) scale(.88)"/></g></svg>';
/* la card "off" (Fuoripista) e' larga il doppio delle altre: stessa decorazione raddoppiata in larghezza, cosi' gli alberi restano continui invece di diradarsi con un vuoto al centro */
var SNOWH_OFF='<svg class="sg-snow" viewBox="0 0 720 48" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path fill="rgba(255,255,255,.35)" d="M0 48V26C50 14 90 28 140 20S230 8 280 18S340 26 360 16V48ZM360 48V16C410 14 450 28 500 20S590 8 640 18S700 26 720 16V48Z"/><path fill="#fff" d="M0 48V32C40 22 80 20 120 27S200 38 240 29S320 18 360 26V48ZM360 48V26C400 22 440 20 480 27S560 38 600 29S680 18 720 26V48Z"/><g fill="#052742"><use href="#pine" transform="translate(22 38) scale(.8)"/><use href="#pine" transform="translate(42 36) scale(1.05)"/><use href="#pine" transform="translate(62 34) scale(.72)"/><use href="#pine" transform="translate(290 38) scale(.95)"/><use href="#pine" transform="translate(312 35) scale(.7)"/><use href="#pine" transform="translate(334 34) scale(.88)"/><use href="#pine" transform="translate(382 38) scale(.8)"/><use href="#pine" transform="translate(402 36) scale(1.05)"/><use href="#pine" transform="translate(422 34) scale(.72)"/><use href="#pine" transform="translate(650 38) scale(.95)"/><use href="#pine" transform="translate(672 35) scale(.7)"/><use href="#pine" transform="translate(694 34) scale(.88)"/></g></svg>';
var SICONS=['<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle pathLength="1" cx="12" cy="12" r="8.5"/><path pathLength="1" d="M15.6 8.4l-2.2 5-5 2.2 2.2-5z"/></svg>','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="M4 10.5v3a1.5 1.5 0 001.5 1.5H7l5 4V5L7 9H5.5A1.5 1.5 0 004 10.5z"/><path pathLength="1" d="M16 9a4 4 0 010 6M18.5 6.5a7.5 7.5 0 010 11"/></svg>','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="M8.5 7L3.5 12l5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15"/></svg>','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="M12 3.5l6.5 7-6.5 10-6.5-10z"/><path pathLength="1" d="M12 10.5v10M5.5 10.5h13"/></svg>','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="M4 20V10M9.5 20V5M15 20v-7M20.5 20V8"/></svg>'];
var ARROW='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
var AICON={business:SICONS[4],marketing:SICONS[1],it:SICONS[2],hr:SICONS[0]};
JEAA.AICON=AICON;
AREAS.forEach(function(a,i){
  var li='';
  a.s.forEach(function(s,j){li+='<li><button type="button" class="svc-link" data-svc="'+a.id+'-'+j+'"><i class="gate"></i><span>'+esc(s.t)+'</span>'+ARROW+'</button></li>';});
  sh+='<article class="sign area rv d'+(i%3+1)+'" data-area="'+a.id+'">'+
    '<header class="sg-head"><span class="badge">'+(i+1)+'</span><span class="sg-ttl"><small>Pista 0'+(i+1)+'</small><span class="open"><i></i>Aperta</span></span>'+SNOWH+'</header>'+
    '<div class="sg-body"><h3>'+esc(a.name)+'</h3><div class="sg-route"><ul>'+li+'</ul></div>'+
    '<button type="button" class="cta2" data-svc-open="'+a.id+'">Scopri i servizi '+ARROW+'</button></div></article>';
});
sh+='<article class="sign off rv d3"><header class="sg-head"><span class="badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5v19M3.8 7.2l16.4 9.6M3.8 16.8l16.4-9.6M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/></svg></span><span class="sg-ttl"><small>Fuoripista</small><span class="open">Open brief</span></span>'+SNOWH_OFF+'</header><div class="sg-body"><h3>Raccontaci la tua idea</h3><p>Per progetti fuori menu. Esploriamo l\'idea insieme e proponiamo team e metodo; se JEAA non è adatta, lo diciamo.</p><div class="sg-route"><small>Lungo il percorso</small><ul><li><i class="gate"></i>Sessioni di scoping con fondatori e team</li><li><i class="gate"></i>Squadre interdisciplinari unibz</li><li><i class="gate"></i>Prezzo fisso o a tempo e materiali</li></ul></div><a class="cta2" href="#contact">Parliamone <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div></article>';
sg.innerHTML=sh+'<svg class="trail" aria-hidden="true"><path class="tr-line"/><path class="tr-fill"/></svg>';
var trLens=[],trBadges=[];
function drawTrail(){
  var g=sg.getBoundingClientRect();
  var bs=[].filter.call(sg.querySelectorAll('.badge'),function(b){return !b.closest('.sign.hidden');});
  var pts=[];
  bs.forEach(function(b){var r=b.getBoundingClientRect();pts.push([r.left-g.left+r.width/2,r.top-g.top+r.height/2]);});
  if(pts.length<2){[].forEach.call(sg.querySelectorAll('.trail path'),function(p){p.setAttribute('d','');});return;}
  var d='M'+pts[0][0]+' '+pts[0][1];
  for(var k=1;k<pts.length;k++){var a=pts[k-1],c=pts[k],dy=c[1]-a[1];if(Math.abs(dy)<20){var mx=(a[0]+c[0])/2;d+=' C'+mx+' '+(a[1]-46)+' '+mx+' '+(c[1]-46)+' '+c[0]+' '+c[1];}else{d+=' C'+(a[0]+60)+' '+(a[1]+dy*.55)+' '+(c[0]-60)+' '+(c[1]-dy*.55)+' '+c[0]+' '+c[1];}}
  [].forEach.call(sg.querySelectorAll('.trail path'),function(p){p.setAttribute('d',d);});
  /* lunghezza del percorso fino a ogni pista, per il riempimento in hover */
  var f=sg.querySelector('.tr-fill'),L=f.getTotalLength(),N=400,j=0,best;trLens=[0];trBadges=bs;
  for(k=1;k<pts.length;k++){best=L;for(;j<=N;j++){var q=f.getPointAtLength(L*j/N);if(Math.hypot(q.x-pts[k][0],q.y-pts[k][1])<4){best=L*j/N;break;}}trLens.push(best);}
  f.style.strokeDasharray=L+' '+L;if(!sg.querySelector('.trail.on'))f.style.strokeDashoffset=L;
}
function fillTrail(i){var t=sg.querySelector('.trail'),f=t.querySelector('.tr-fill'),L=f.getTotalLength();
  if(i<0){t.classList.remove('on');f.style.strokeDashoffset=L;return;}
  t.classList.add('on');f.style.strokeDashoffset=L-(trLens[i]||0);}
[].forEach.call(sg.querySelectorAll('.sign'),function(el){
  el.addEventListener('mouseenter',function(){var b=el.querySelector('.badge'),i=trBadges.indexOf(b);if(i>=0)fillTrail(i);});
  el.addEventListener('mouseleave',function(){fillTrail(-1);});});
window.addEventListener('load',drawTrail);window.addEventListener('resize',drawTrail);setTimeout(drawTrail,60);setTimeout(drawTrail,1500);

})();
