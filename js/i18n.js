/* cambio lingua it/de/en */
(function(){
var $=JEAA.$;

var I18N=JEAA.I18N;
/* ---------- lingue ---------- */
var LANG='it',LIDX={de:0,en:1},tnodes=[],anodes=[];
(function(){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentElement;if(!p||p.tagName==='SCRIPT'||p.tagName==='STYLE'||p.closest('svg')||p.closest('[data-count]')||p.closest('#lang'))return 2;var k=n.nodeValue.replace(/\s+/g,' ').trim();return I18N[k]?1:2;}}),n;
  while(n=w.nextNode()){var v=n.nodeValue,m=v.match(/^(\s*)([\s\S]*?)(\s*)$/);tnodes.push({n:n,it:m[2].replace(/\s+/g,' '),a:m[1],b:m[3]});}
  [].forEach.call(document.querySelectorAll('[alt],[aria-label]'),function(e){['alt','aria-label'].forEach(function(at){var v=e.getAttribute(at);if(v&&I18N[(at==='alt'?'ALT:':'ARIA:')+v])anodes.push({e:e,at:at,it:v,k:(at==='alt'?'ALT:':'ARIA:')+v});});});})();
var TITLE_IT=document.title,md=document.querySelector('meta[name="description"]'),DESC_IT=md?md.content:'';
/* altre pagine: chiavi "TITLE:<titolo it>" e "DESC:<descrizione it>"; la home usa TITLE e DESC */
var TT=I18N['TITLE:'+TITLE_IT]||I18N.TITLE,TD=I18N['DESC:'+DESC_IT]||I18N.DESC;
function fmtN(v){return String(v).replace(/\B(?=(\d{3})+(?!\d))/g,LANG==='en'?',':'.');}
function placePill(){[].forEach.call(document.querySelectorAll('#lang button'),function(b){var on=b.dataset.l===LANG;b.setAttribute('aria-pressed',on);if(on)$('#lang .lang-pill').style.transform='translateX('+b.offsetLeft+'px)';});}
function setLang(l,anim){if(!/^(it|de|en)$/.test(l))l='it';LANG=l;var ix=LIDX[l];
  tnodes.forEach(function(t){t.n.nodeValue=t.a+(l==='it'?t.it:I18N[t.it][ix])+t.b;});
  anodes.forEach(function(t){t.e.setAttribute(t.at,l==='it'?t.it:I18N[t.k][ix]);});
  document.title=l==='it'?TITLE_IT:TT[ix];if(md)md.content=l==='it'?DESC_IT:TD[ix];
  document.documentElement.lang=l;
  [].forEach.call(document.querySelectorAll('[data-count][data-done]'),function(el){el.textContent=fmtN(+el.dataset.count)+(el.dataset.suffix||'');});
  placePill();
  if(anim&&!RM){[].forEach.call(document.querySelectorAll('h1,h2,h3,h4,p,li,.btn,.menu a,.eyebrow,.lbl,.sub'),function(e){e.classList.remove('i18n-fade');void e.offsetWidth;e.classList.add('i18n-fade');});}
  try{localStorage.setItem('jeaa-lang',l);}catch(e){}
}
[].forEach.call(document.querySelectorAll('#lang button'),function(b){b.addEventListener('click',function(){if(b.dataset.l!==LANG)setLang(b.dataset.l,true);});});
(function(){var l=null;try{l=localStorage.getItem('jeaa-lang');}catch(e){}
  if(!l){var nl=(navigator.language||'it').slice(0,2).toLowerCase();l=nl==='de'?'de':(nl==='en'?'en':'it');}
  setLang(l,false);
  window.addEventListener('resize',placePill);})();
JEAA.fmtN=fmtN;

})();
