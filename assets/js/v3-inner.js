(function(){
  var d = document;
  d.documentElement.classList.add('js');
  function track(name, params){
    params = params || {};
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({event:name}, params));
    if (typeof window.gtag === 'function') window.gtag('event', name, params);
    if (typeof window.plausible === 'function') window.plausible(name, {props:params});
  }
  var hdr = d.querySelector('.hdr');
  function onScroll(){ if (hdr) hdr.classList.toggle('scrolled', scrollY > 10); }
  addEventListener('scroll', onScroll, {passive:true}); onScroll();

  var mb = d.querySelector('.menu-btn'), mn = d.getElementById('mnav');
  if (mb && mn){
    mb.addEventListener('click', function(){
      var open = mn.classList.toggle('open');
      mb.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    mn.addEventListener('click', function(e){ if (e.target.closest('a')){ mn.classList.remove('open'); mb.setAttribute('aria-expanded','false'); } });
    addEventListener('keydown', function(e){ if (e.key === 'Escape'){ mn.classList.remove('open'); mb.setAttribute('aria-expanded','false'); } });
  }

  d.querySelectorAll('[data-check]').forEach(function(a){
    a.addEventListener('click', function(){
      var where = a.closest('header,footer,section,nav');
      track('book_call_click', {page:location.pathname, placement:where ? (where.id || where.className || where.tagName.toLowerCase()) : 'page'});
    });
  });
  d.querySelectorAll('[data-wa]').forEach(function(a){ a.addEventListener('click', function(){ track('whatsapp_click', {page:location.pathname}); }); });

  var v = d.getElementById('testimonial-video'), vp = d.querySelector('.video-play');
  if (v && vp){
    v.removeAttribute('controls'); vp.hidden = false;
    vp.addEventListener('click', function(){
      vp.hidden = true; v.setAttribute('controls', '');
      var p = v.play(); if (p && p.catch) p.catch(function(){});
      track('testimonial_play', {page:location.pathname});
    });
  }
  d.querySelectorAll('[data-year]').forEach(function(el){ el.textContent = new Date().getFullYear(); });
})();
