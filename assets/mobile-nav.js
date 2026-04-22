/* JEAA — Mobile hamburger menu.
   Builds a full-screen panel from nav links + language switch + CTA
   when viewport is <= 639px. Pure JS, no deps.
*/
(function(){
  function init(){
    var nav = document.querySelector('nav.top');
    if(!nav) return;
    if(nav.dataset.burgerReady) return;
    nav.dataset.burgerReady = '1';

    // --- 1. Create hamburger button ---
    var btn = document.createElement('button');
    btn.className = 'nav-burger';
    btn.setAttribute('aria-label','Menu');
    btn.setAttribute('aria-expanded','false');
    btn.innerHTML = '<span></span>';
    nav.appendChild(btn);

    // --- 2. Create panel ---
    var panel = document.createElement('div');
    panel.className = 'nav-panel';
    panel.setAttribute('aria-hidden','true');

    // Clone nav links
    var linksWrap = nav.querySelector('.links');
    if(linksWrap){
      Array.from(linksWrap.querySelectorAll('a')).forEach(function(a){
        var link = document.createElement('a');
        link.href = a.getAttribute('href');
        // Preserve i18n attr if present
        var i18n = a.getAttribute('data-i18n');
        if(i18n) link.setAttribute('data-i18n', i18n);
        link.innerHTML = '<span>' + a.textContent + '</span><span class="arrow">→</span>';
        panel.appendChild(link);
      });
    }

    // Footer wrap with language switch + CTA
    var footer = document.createElement('div');
    footer.className = 'panel-footer';

    var langSrc = nav.querySelector('.lang-switch');
    if(langSrc){
      var langClone = langSrc.cloneNode(true);
      langClone.classList.add('in-panel');
      // Rewire clicks on the cloned .lang-opt buttons — the original
      // i18n.js only binds the originals at init time.
      langClone.querySelectorAll('.lang-opt').forEach(function(btn){
        btn.addEventListener('click', function(e){
          e.preventDefault();
          var lang = btn.dataset.lang;
          if(lang && window.JEAA_I18N && window.JEAA_I18N.setLang){
            window.JEAA_I18N.setLang(lang);
          }
        });
      });
      footer.appendChild(langClone);
    }

    var ctaSrc = nav.querySelector('.cta');
    if(ctaSrc){
      var cta = document.createElement('a');
      cta.href = ctaSrc.getAttribute('href') || '#';
      cta.className = 'cta';
      var i18nCta = ctaSrc.getAttribute('data-i18n');
      if(i18nCta) cta.setAttribute('data-i18n', i18nCta);
      cta.textContent = ctaSrc.textContent.trim();
      footer.appendChild(cta);
    }

    panel.appendChild(footer);
    document.body.appendChild(panel);

    // --- 3. Open/close behavior ---
    function toggle(open){
      var isOpen = (typeof open === 'boolean') ? open : !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', isOpen);
      panel.classList.toggle('is-open', isOpen);
      panel.setAttribute('aria-hidden', String(!isOpen));
      btn.setAttribute('aria-expanded', String(isOpen));
      document.documentElement.style.overflow = isOpen ? 'hidden' : '';
    }

    btn.addEventListener('click', function(){ toggle(); });

    // Close when clicking a link inside the panel
    panel.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(e){
        // Don't close on lang switch buttons
        if(a.closest('.lang-switch')) return;
        toggle(false);
      });
    });

    // Close on ESC
    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape' && nav.classList.contains('is-open')) toggle(false);
    });

    // Close when resizing above mobile breakpoint
    var mq = window.matchMedia('(min-width: 640px)');
    (mq.addEventListener ? mq.addEventListener.bind(mq,'change') : mq.addListener.bind(mq))(function(e){
      if(e.matches) toggle(false);
    });

    // If i18n updates happen after init, refresh cloned labels
    window.addEventListener('jeaa:i18n-applied', function(){
      if(!window.JEAAi18n) return;
      panel.querySelectorAll('[data-i18n]').forEach(function(el){
        var key = el.getAttribute('data-i18n');
        var val = window.JEAAi18n.t && window.JEAAi18n.t(key);
        if(val){
          var arrow = el.querySelector('.arrow');
          if(arrow){
            var textSpan = el.querySelector('span:not(.arrow)');
            if(textSpan) textSpan.textContent = val;
          } else {
            el.textContent = val;
          }
        }
      });
    });
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
