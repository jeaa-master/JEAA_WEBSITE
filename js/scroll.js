/* scroll: nav, parallasse, pista laterale, menu mobile */
(function(){
var $=JEAA.$,$$=JEAA.$$;

var hero=$('#top');
/* ---------- scroll: nav, parallasse, pista ---------- */
var nav=$('#nav'),far=$('#L-far'),mid=$('#L-mid'),inner=$('#heroInner'),mx=0,tick=false;
var piste=$('#piste'),psvg=$('#pisteSvg'),ptrack=$('#pisteTrack'),ptrail=$('#pisteTrail'),psk=$('#pisteSkier'),pflip=$('#pisteFlip'),pflag=$('#pisteFlag'),PL=0,PSC=1,pdir=1,
    darks=[hero,$('.services'),$('.join'),$('footer'),$('#about'),$('#network')];
function buildPiste(){var w=piste.clientWidth,h=piste.clientHeight;if(!w||!h){PL=0;return;} /* nascosta su telefono */
  psvg.setAttribute('viewBox','0 0 '+w+' '+h);
  var A=w*.16,cx=w/2,top=46,bot=h-40,turns=Math.max(3,Math.round(h/170)),d='';
  for(var y=top;y<=bot;y+=4){var t=(y-top)/(bot-top);d+=(y===top?'M':'L')+(cx+A*Math.sin(t*turns*Math.PI)).toFixed(1)+' '+y;}
  ptrack.setAttribute('d',d);ptrail.setAttribute('d',d);PL=ptrack.getTotalLength();
  ptrail.style.strokeDasharray=PL;PSC=w>=50?.88:(w>=38?.72:.54);
  var e=ptrack.getPointAtLength(PL);pflag.setAttribute('transform','translate('+e.x+','+(e.y+26)+')');}
function movePiste(p){if(!PL)return;var l=p*PL,a=ptrack.getPointAtLength(l),b=ptrack.getPointAtLength(Math.min(PL,l+3));
  if(Math.abs(b.x-a.x)>.05)pdir=b.x>a.x?1:-1;
  psk.setAttribute('transform','translate('+a.x.toFixed(1)+','+a.y.toFixed(1)+')');
  pflip.setAttribute('transform','scale('+(pdir*PSC)+','+PSC+') rotate(20)');
  ptrail.style.strokeDashoffset=PL-l;
  var pr=piste.getBoundingClientRect(),sy=pr.top+a.y,now=performance.now(),dk;
  if(now-bgT<120){dk=bgLast;clearTimeout(bgTO);bgTO=setTimeout(function(){bgT=0;movePiste(p);},140);}else{bgT=now;document.documentElement.classList.add('pe-probe');var kb=psk.getBoundingClientRect(),pts=[[.5,.5],[.15,.35],[.85,.35],[.2,.85],[.8,.85],[.5,.15]],j,v,nd=0,nl=0;for(j=0;j<pts.length;j++){v=bgDark(kb.left+kb.width*pts[j][0],kb.top+kb.height*pts[j][1]);if(v===true)nd++;else if(v===false)nl++;}dk=(nd||nl)?(nd>=nl):null;document.documentElement.classList.remove('pe-probe');bgLast=dk;}
  if(dk===null){dk=false;for(var i=0;i<darks.length;i++){var r=darks[i].getBoundingClientRect();if(r.top<=sy&&r.bottom>sy){dk=true;break;}}}
  piste.classList.toggle('dark',dk);}
/* legge il colore reale sotto lo sciatore: true = scuro, false = chiaro, null = sconosciuto */
var bgT=0,bgLast=null,bgTO;
function lum(c){var re=/rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)(?:[, /]+([\d.]+))?\)/g,m,t=0,n=0;
  while((m=re.exec(c||''))){if(m[4]!==undefined&&+m[4]<.35)continue;t+=(.299*m[1]+.587*m[2]+.114*m[3])/255;n++;}
  return n?t/n:-1;}
function bgDark(x,y){var els=document.elementsFromPoint(x,y),i,el,cs,l;
  for(i=0;i<els.length;i++){el=els[i];cs=getComputedStyle(el);if(+cs.opacity<.3||cs.visibility==='hidden')continue;
    if(el instanceof SVGElement){if(el.tagName==='svg'||el.tagName==='g')continue;l=lum(cs.fill);if(l>=0)return l<.55;continue;}
    l=lum(cs.backgroundColor);if(l>=0)return l<.55;
    if(cs.backgroundImage!=='none'){l=gradAt(cs.backgroundImage,el,y);if(l<0)l=lum(cs.backgroundImage);if(l>=0)return l<.55;}}
  return null;}
/* gradiente verticale: luminosità nel punto y */
function gradAt(img,el,y){if(!/^linear-gradient\((rgb|to bottom|180deg)/.test(img))return -1;
  var re=/(rgba?\([^)]+\))\s*([\d.]+)%/g,m,st=[];while((m=re.exec(img)))st.push([+m[2]/100,lum(m[1])]);
  if(st.length<2)return -1;var r=el.getBoundingClientRect(),f=(y-r.top)/r.height,i;
  if(f<=st[0][0])return st[0][1];for(i=1;i<st.length;i++)if(f<=st[i][0]){var a=st[i-1],b=st[i];return a[1]+(b[1]-a[1])*(f-a[0])/((b[0]-a[0])||1);}
  return st[st.length-1][1];}
function apply(){tick=false;
  var y=window.scrollY,vh=window.innerHeight,hy=Math.min(y,vh*1.2);
  nav.classList.toggle('solid',y>60);
  if(!RM){far.style.transform='translate('+(-mx*12)+'px,'+(hy*.2)+'px)';
    mid.style.transform='translate('+(-mx*24)+'px,'+(hy*.1)+'px)';
    inner.style.opacity=Math.max(0,1-hy/360);}
  var max=document.documentElement.scrollHeight-vh;
  movePiste(max>0?Math.min(1,y/max):0);
}
function req(){if(!tick){tick=true;requestAnimationFrame(apply);}}
buildPiste();window.addEventListener('scroll',req,{passive:true});window.addEventListener('resize',function(){buildPiste();req();});
hero.addEventListener('pointermove',function(e){mx=(e.clientX/window.innerWidth-.5)*2;req();});
apply();

var burger=$('#burger'),menu=$('#menu');
burger.addEventListener('click',function(){menu.classList.toggle('open');});
$$('#menu a').forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('open');});});

})();
