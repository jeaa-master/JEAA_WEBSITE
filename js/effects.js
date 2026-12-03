/* glow + tilt al passaggio del mouse */
(function(){
var $$=JEAA.$$;

/* ---------- glow ---------- */
$$('[data-glow]').forEach(function(el){el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px');});});

/* ---------- tilt ---------- */
if(!RM&&window.matchMedia('(hover:hover)').matches){$$('[data-tilt]').forEach(function(el){
  el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    el.style.transitionDelay='0s';el.style.transform='perspective(900px) rotateX('+(-y*7)+'deg) rotateY('+(x*7)+'deg) translateY(-6px)';});
  el.addEventListener('pointerleave',function(){el.style.transform='';});});}

})();
