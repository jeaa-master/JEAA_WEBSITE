/* team: pass da sci generati */
(function(){
var $=JEAA.$;

/* chi non ha "name" resta segnaposto; senza "li" icona LinkedIn spenta, senza link; foto 640x800 in assets/images/team/ */
var board=[
  {role:'President',name:'Chiara Trettel',img:'chiara-trettel',li:'chiara-trettel-7b8a25369'},
  {role:'Vice President',name:'Tobias Bolzan',img:'tobias-bolzan',li:'tobias-bolzan-0b1644354'},
  {role:'Secretary General',name:'Alberto Boscaro',img:'alberto-boscaro',li:'albertoboscaro'},
  {role:'Treasurer',name:'Felix Engele',img:'felix-engele',li:'felix-engele-99a107455'},
  {role:'International Manager',name:'Alessia Orlandi',img:'alessia-orlandi',li:'alessia-orlandi-8198b136a'},
  {role:'IT & AI Manager',name:'Filippo Zanasi',img:'filippo-zanasi',li:'filippo-zanasi-171373265'},
  {role:'Vice Area Manager IT & AI',name:'Riccardo Lentini',li:'riccardolentini'},
  {role:'Marketing Manager',name:'Adele Bracalente',img:'adele-bracalente',li:'adele-bracalente-50a3b8442'},
  {role:'Art Director',name:'Sonja Tessaro'},
  {role:'Business Area Manager',name:'Victoria Claas'},
  {role:'HR & Audit Area Manager',name:'Marzia de Salvo',li:'marzia-de-salvo'}
],th='',rot=[-2,1.5,-1,2,1.5,-2,1,-1.5];
var IN='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2zm1.6 7.4V18h2.7v-7.6H6.6zM8 6.1a1.55 1.55 0 100 3.1 1.55 1.55 0 000-3.1zM11 10.4V18h2.7v-4.1c0-1.1.4-1.9 1.5-1.9 1 0 1.3.8 1.3 1.9V18h2.7v-4.7c0-2.3-1.2-3.2-2.9-3.2-1.3 0-2.1.6-2.6 1.3v-1H11z"/></svg>';
function bars(seed){var x=0,o='',r=seed*9301+49297;while(x<118){r=(r*9301+49297)%233280;var w=1+Math.floor(r/233280*4);o+='<rect x="'+x+'" width="'+w+'" height="24"/>';x+=w+1+((r>>3)%3);}return '<svg viewBox="0 0 120 24" preserveAspectRatio="none" fill="#0F1B26">'+o+'</svg>';}
board.forEach(function(p,i){
var photo=p.img?'<div class="photo has-img"><img src="assets/images/team/'+p.img+'.webp" alt="'+p.name+'" width="640" height="800" loading="lazy" decoding="async"></div>':'<div class="photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg><small>Foto da inserire</small></div>',
    li=p.li?'https://www.linkedin.com/in/'+p.li+'/':'https://www.linkedin.com/login',lb='LinkedIn'+(p.name?' '+p.name:'');
th+='<article class="pass rv d'+((i%5)+1)+(i===0?' pres':'')+'" style="--r:'+rot[i%rot.length]+'deg" data-tilt><div class="pass-top"><i class="hole"></i><svg class="jm" viewBox="0 0 2442 2474"><use href="#mark"/></svg><span class="yr">Board 26/27</span></div>'+photo+'<div class="pass-body"><span class="role">'+p.role.replace('&','&amp;')+'</span><h4>'+(p.name?'<span>'+p.name+'</span>':'<span class="ph">Nome Cognome</span>')+(p.name&&!p.li?'<span class="p-in off" aria-hidden="true">'+IN+'</span>':'<a class="p-in" href="'+li+'" target="_blank" rel="noopener" aria-label="'+lb+'" title="'+lb+'">'+IN+'</a>')+'</h4></div><div class="pass-foot">'+bars(i+3)+'<span>N° '+('0'+(i+1)).slice(-2)+'</span></div></article>';});
$('#tgrid').innerHTML=th;

})();
