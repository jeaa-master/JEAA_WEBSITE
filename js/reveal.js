/* reveal allo scroll + contatori animati */
(function(){
var $$=JEAA.$$;

/* ---------- reveal + contatori ---------- */
function count(el){if(el.dataset.done)return;el.dataset.done=1;var end=+el.dataset.count,suf=el.dataset.suffix||'',s=performance.now();
  (function t(now){var p=Math.min(1,(now-s)/1600),e=1-Math.pow(1-p,3),v=Math.round(end*e);el.textContent=JEAA.fmtN(v)+suf;if(p<1)requestAnimationFrame(t);})(s);}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');[].forEach.call(e.target.querySelectorAll('[data-count]'),count);io.unobserve(e.target);}});},{threshold:.15});
$$('.rv').forEach(function(el){io.observe(el);});

})();
