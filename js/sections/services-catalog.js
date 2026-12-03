/* pop-up catalogo servizi */
(function(){
var $=JEAA.$,$$=JEAA.$$,body=JEAA.body,esc=JEAA.esc,AREAS=JEAA.AREAS,AICON=JEAA.AICON;

/* ---------- pop-up catalogo servizi ---------- */
(function(){
  var X='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var tabs='<button type="button" class="svc-tab" role="tab" data-tab="all" aria-selected="true">Tutti</button>',secs='';
  AREAS.forEach(function(a){
    tabs+='<button type="button" class="svc-tab" role="tab" data-tab="'+a.id+'" aria-selected="false">'+esc(a.name)+'</button>';
    var it='';a.s.forEach(function(s,j){it+='<li class="svc-item" id="svc-'+a.id+'-'+j+'"><h4>'+esc(s.t)+'</h4><p>'+esc(s.d)+'</p></li>';});
    secs+='<section class="svc-area" data-area="'+a.id+'" aria-labelledby="svc-h-'+a.id+'"><h3 id="svc-h-'+a.id+'"><span class="ai">'+AICON[a.id]+'</span>'+esc(a.name)+'</h3><ul class="svc-list">'+it+'</ul></section>';
  });
  var AREAS_DOTS='';[].forEach.call((secs.match(/data-area="[^"]+"/g)||[]),function(x,i){var id=x.slice(11,-1);AREAS_DOTS+='<button type="button" class="svc-dot" data-dot="'+id+'" aria-label="Area '+(i+1)+'"></button>';});
  var m=document.createElement('div');m.className='svc-modal';m.id='svcModal';m.hidden=true;
  m.innerHTML='<div class="svc-backdrop" data-svc-close></div><div class="svc-panel" role="dialog" aria-modal="true" aria-labelledby="svcTitle">'+
    '<header class="svc-mhead"><div class="eyebrow">Catalogo servizi</div><h2 id="svcTitle">Tutti i servizi JEAA, area per area.</h2>'+
    '<button type="button" class="svc-x" data-svc-close aria-label="Chiudi">'+X+'</button>'+
    '<div class="svc-tabs" role="tablist" aria-label="Aree di servizio">'+tabs+'</div></header>'+
    '<div class="svc-dots" role="group" aria-label="Vai all\'area">'+AREAS_DOTS+'</div><div class="svc-mbody">'+secs+'</div></div>';
  document.body.appendChild(m);
  var panel=m.querySelector('.svc-panel'),mbody=m.querySelector('.svc-mbody'),opener=null,ft=null;
  var mode='all',cur=0,lock=false,lockT=null;
  function areas(){return m.querySelectorAll('.svc-area');}
  function fit(sec){ /* riduce in scala l'area solo se non entra nel pannello: mai scroll */
    var cs=getComputedStyle(mbody),avail=mbody.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
    /* stessa area, stesse dimensioni e stessa lingua: riusa la scala gia' calcolata senza rifare il layout */
    var key=avail+'x'+mbody.clientWidth+document.documentElement.lang;
    if(sec._fitKey===key){sec.style.width=sec._fitW;sec.style.transform=sec._fitT;return;}
    sec.style.transform='';sec.style.width='';
    if(avail>0&&sec.offsetHeight>avail){
      /* ricerca binaria della scala piu' grande che entra: ~7 layout invece di fino a 25 */
      var lo=.5,hi=1;
      for(var k=0;k<7;k++){var z=(lo+hi)/2;sec.style.width=(100/z).toFixed(3)+'%';if(sec.offsetHeight*z>avail)hi=z;else lo=z;}
      sec.style.width=(100/lo).toFixed(3)+'%';sec.style.transform='scale('+lo.toFixed(3)+')';
    }
    sec._fitKey=key;sec._fitW=sec.style.width;sec._fitT=sec.style.transform;
  }
  function show(i,dir){
    var list=areas();if(!list.length)return;cur=Math.max(0,Math.min(list.length-1,i));
    [].forEach.call(list,function(sec,k){sec.hidden=k!==cur;sec.classList.remove('go-next','go-prev');});
    var sec=list[cur];fit(sec);
    if(dir){void sec.offsetWidth;sec.classList.add(dir>0?'go-next':'go-prev');}
    [].forEach.call(m.querySelectorAll('.svc-dot'),function(d,k){d.setAttribute('aria-current',String(k===cur));});
  }
  function step(dir){
    if(mode!=='all'||lock)return;var n=cur+dir;if(n<0||n>=areas().length)return;
    lock=true;clearTimeout(lockT);lockT=setTimeout(function(){lock=false;},340);show(n,dir);
  }
  function filter(id){
    mode=id;
    [].forEach.call(m.querySelectorAll('.svc-tab'),function(t){t.setAttribute('aria-selected',String(t.dataset.tab===id));});
    panel.classList.toggle('paged',id==='all');
    var list=areas(),idx=0;[].forEach.call(list,function(sec,k){if(sec.dataset.area===id)idx=k;});
    show(id==='all'?0:idx,0);
  }
  /* rotella / trackpad: un gesto = un'area. Dopo un passo, tutto il resto del gesto (accelerazione del flick e inerzia)
     viene ignorato. Un nuovo swipe si riconosce senza aspettare la fine dell'inerzia:
     - dopo una pausa (il dito che tocca il trackpad ferma l'inerzia), se il delta riparte piu' basso di prima o la pausa e' lunga;
     - oppure se, dopo che l'inerzia e' scesa sotto il 30% del picco, il delta torna a salire di 3 volte. */
  var wUsed=false,wLast=-1e9,wPrev=0,wPeak=0,wLow=0,wDecayed=false;
  function wReset(a){wUsed=false;wPeak=a;wLow=a;wDecayed=false;}
  mbody.addEventListener('wheel',function(e){e.preventDefault();
    var a=Math.abs(e.deltaY),t=e.timeStamp||Date.now(),gap=t-wLast,prev=wPrev;wLast=t;wPrev=a;
    /* una pausa a meta' inerzia (pagina rallentata) non conta: l'inerzia riprende con un delta simile al precedente */
    if(gap>250||(gap>120&&a<prev*.6))wReset(a);
    else{
      if(a>wPeak)wPeak=a;
      if(wUsed){if(a<wLow)wLow=a;if(a<wPeak*.3)wDecayed=true;if(wDecayed&&a>=15&&a>wLow*3)wReset(a);}
    }
    if(wUsed||a<8||lock)return;
    wUsed=true;wPeak=a;wLow=a;wDecayed=false;step(e.deltaY>0?1:-1);},{passive:false});
  /* swipe su touch */
  var ty=null,tx=null;
  mbody.addEventListener('touchstart',function(e){ty=e.touches[0].clientY;tx=e.touches[0].clientX;},{passive:true});
  mbody.addEventListener('touchmove',function(e){e.preventDefault();},{passive:false});
  mbody.addEventListener('touchend',function(e){if(ty===null)return;var dy=ty-e.changedTouches[0].clientY,dx=tx-e.changedTouches[0].clientX;ty=null;
    if(Math.abs(dy)>40&&Math.abs(dy)>Math.abs(dx))step(dy>0?1:-1);});
  function refit(){if(!m.hidden){var sec=areas()[cur];if(sec)fit(sec);}}
  window.addEventListener('resize',refit);
  panel.addEventListener('animationend',function(e){if(e.target===panel)refit();});
  /* i font cambiano l'altezza del testo: scala calcolata prima del loro caricamento non piu' valida */
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){[].forEach.call(areas(),function(s){s._fitKey=null;});refit();});
  function open(area,svc){
    opener=document.activeElement;
    m.hidden=false;document.documentElement.classList.add('svc-lock');filter(area||'all');
    m.querySelector('.svc-x').focus({preventScroll:true});
    [].forEach.call(m.querySelectorAll('.svc-item.flash'),function(e){e.classList.remove('flash');});
    if(svc){var el=document.getElementById('svc-'+svc);if(el){requestAnimationFrame(function(){
      el.classList.add('flash');clearTimeout(ft);ft=setTimeout(function(){el.classList.remove('flash');},2600);});}}
  }
  function close(){if(m.hidden)return;m.hidden=true;document.documentElement.classList.remove('svc-lock');if(opener&&opener.focus)opener.focus({preventScroll:true});}
  document.addEventListener('click',function(e){
    var o=e.target.closest('[data-svc-open]');if(o){open(o.dataset.svcOpen);return;}
    var s=e.target.closest('.svc-link');if(s){var id=s.dataset.svc;open(id.split('-')[0],id);return;}
    var t=e.target.closest('.svc-tab');if(t){filter(t.dataset.tab);return;}
    var d=e.target.closest('.svc-dot');if(d){var k=[].indexOf.call(m.querySelectorAll('.svc-dot'),d);if(k!==cur)show(k,k>cur?1:-1);return;}
    if(e.target.closest('[data-svc-close]'))close();
  });
  document.addEventListener('keydown',function(e){
    if(m.hidden)return;
    if(e.key==='Escape'){e.preventDefault();close();return;}
    if(['ArrowDown','PageDown','ArrowRight'].indexOf(e.key)>-1){e.preventDefault();step(1);return;}
    if(['ArrowUp','PageUp','ArrowLeft'].indexOf(e.key)>-1){e.preventDefault();step(-1);return;}
    if(e.key==='Tab'){var f=[].filter.call(panel.querySelectorAll('button,a[href]'),function(x){return x.offsetParent!==null;});if(!f.length)return;
      var a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}}
  });
})();

})();
