/* JEAA — Partners marquee on mobile.
   Wraps .pp-badge children in a .pp-track (content duplicated once)
   and lets pure CSS animate translateX continuously.
   Tapping/holding pauses via .is-paused class.
   Adds a pulsing arrow hint beneath.
   Active below 640px; cleanly reverts above.
*/
(function(){
  var MQ = window.matchMedia('(max-width: 639px)');

  function install(){
    var row = document.querySelector('.pp-row');
    if(!row || row.dataset.mobileTickerReady) return;

    var badges = Array.prototype.slice.call(row.querySelectorAll('.pp-badge'));
    if(badges.length === 0) return;

    var track = document.createElement('div');
    track.className = 'pp-track';
    badges.forEach(function(b){ track.appendChild(b); });
    badges.forEach(function(b){
      var c = b.cloneNode(true);
      c.setAttribute('aria-hidden','true');
      c.dataset.ppClone = '1';
      track.appendChild(c);
    });
    row.appendChild(track);

    // Pause on touch/press
    function pause(){ row.classList.add('is-paused'); }
    function resume(){ row.classList.remove('is-paused'); }
    row.addEventListener('touchstart', pause, { passive: true });
    row.addEventListener('touchend', resume, { passive: true });
    row.addEventListener('touchcancel', resume, { passive: true });
    row.addEventListener('mouseenter', pause);
    row.addEventListener('mouseleave', resume);

    // Arrow hint
    if(!row.parentNode.querySelector('.pp-scroll-hint')){
      var hint = document.createElement('div');
      hint.className = 'pp-scroll-hint';
      hint.innerHTML = '<span class="pp-arrow" aria-hidden="true">→</span>';
      row.parentNode.insertBefore(hint, row.nextSibling);
    }

    row.dataset.mobileTickerReady = '1';
  }

  function uninstall(){
    var row = document.querySelector('.pp-row');
    if(!row || !row.dataset.mobileTickerReady) return;
    var track = row.querySelector('.pp-track');
    if(track){
      Array.prototype.slice.call(track.children).forEach(function(k){
        if(k.dataset.ppClone) k.remove();
        else row.appendChild(k);
      });
      track.remove();
    }
    var hint = row.parentNode.querySelector('.pp-scroll-hint');
    if(hint) hint.remove();
    row.classList.remove('is-paused');
    delete row.dataset.mobileTickerReady;
  }

  function sync(){
    if(MQ.matches) install();
    else uninstall();
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', sync);
  } else {
    sync();
  }
  MQ.addEventListener ? MQ.addEventListener('change', sync) : MQ.addListener(sync);
})();
