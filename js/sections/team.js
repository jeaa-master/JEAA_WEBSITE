/* team: pass da sci generati */
(function(){
var $=JEAA.$;

var roles=['President','Vice President','Treasury','Head of IT','Head of Marketing','Head of Design','Head of Business','Head of HR'],th='',rot=[-2,1.5,-1,2,1.5,-2,1,-1.5];
function bars(seed){var x=0,o='',r=seed*9301+49297;while(x<118){r=(r*9301+49297)%233280;var w=1+Math.floor(r/233280*4);o+='<rect x="'+x+'" width="'+w+'" height="24"/>';x+=w+1+((r>>3)%3);}return '<svg viewBox="0 0 120 24" preserveAspectRatio="none" fill="#0F1B26">'+o+'</svg>';}
roles.forEach(function(r,i){th+='<article class="pass rv d'+((i%4)+1)+(i===0?' pres':'')+'" style="--r:'+rot[i]+'deg" data-tilt><div class="pass-top"><i class="hole"></i><svg class="jm" viewBox="0 0 2442 2474"><use href="#mark"/></svg><span class="yr">Board 26/27</span></div><div class="photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg><small>Foto da inserire</small></div><div class="pass-body"><span class="role">'+r+'</span><h4><span class="ph">Nome Cognome</span><a class="p-in" href="https://www.linkedin.com/login" target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2zm1.6 7.4V18h2.7v-7.6H6.6zM8 6.1a1.55 1.55 0 100 3.1 1.55 1.55 0 000-3.1zM11 10.4V18h2.7v-4.1c0-1.1.4-1.9 1.5-1.9 1 0 1.3.8 1.3 1.9V18h2.7v-4.7c0-2.3-1.2-3.2-2.9-3.2-1.3 0-2.1.6-2.6 1.3v-1H11z"/></svg></a></h4></div><div class="pass-foot">'+bars(i+3)+'<span>N° 0'+(i+1)+'</span></div></article>';});
$('#tgrid').innerHTML=th;

})();
