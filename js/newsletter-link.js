/* il link Newsletter del menu apre la pagina nella lingua scelta */
(function(){
var link=JEAA.$('#nlLink'),root=document.documentElement;
function update(){link.href='/newsletter'+(root.lang==='en'?'':'/'+root.lang);}
update();new MutationObserver(update).observe(root,{attributeFilter:['lang']});
})();
