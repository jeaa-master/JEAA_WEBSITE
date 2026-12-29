/* pagina News: nav che diventa solida allo scroll + menu mobile (al posto di boot.js e scroll.js, legati alla scena della home) */
var RM=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
(function(){
var $=JEAA.$,$$=JEAA.$$,nav=$('#nav'),menu=$('#menu');
function apply(){nav.classList.toggle('solid',window.scrollY>60);}
window.addEventListener('scroll',apply,{passive:true});apply();
$('#burger').addEventListener('click',function(){menu.classList.toggle('open');});
$$('#menu a').forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('open');});});
/* l'archivio è in inglese su /newsletter, nelle altre lingue su /newsletter/it e /newsletter/de */
var arch=$('#archive-link');
if(arch)arch.addEventListener('click',function(){var l=document.documentElement.lang;arch.href='/newsletter'+(l==='en'?'':'/'+l);});
})();
