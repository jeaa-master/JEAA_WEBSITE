/* iscrizione alla newsletter: manda il form al Worker e mostra l'esito (testi in index.html, tradotti da i18n.js) */
(function(){
var form=JEAA.$('#newsletter-form'),btn=form.querySelector('button'),msgs=JEAA.$$('#newsletter-form [data-nl]');
function show(k){msgs.forEach(function(m){m.hidden=m.dataset.nl!==k;});}
form.addEventListener('submit',function(e){
  e.preventDefault();
  var data=new URLSearchParams(new FormData(form));
  data.set('lang',document.documentElement.lang);
  btn.disabled=true;show('');
  fetch(form.action,{method:'POST',body:data}).then(function(r){
    show(r.ok?'ok':r.status===429?'busy':r.status===400?'invalid':'error');
    if(r.ok)form.reset();
  }).catch(function(){show('error');}).then(function(){btn.disabled=false;});
});
})();
