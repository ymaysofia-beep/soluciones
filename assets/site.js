(function () {
  var c = window.SITE_CONFIG || {};
  var fill = { legalName: c.legalName || '', email: c.email || '' };
  document.querySelectorAll('[data-cfg]').forEach(function (el) {
    var k = el.getAttribute('data-cfg'), v = fill[k];
    if (!v) { el.textContent = '[falta completar config.js]'; el.classList.add('missing'); return; }
    if (k === 'email') { var a = document.createElement('a'); a.href = 'mailto:' + v; a.textContent = v; el.textContent = ''; el.appendChild(a); }
    else el.textContent = v;
  });
  document.querySelectorAll('[data-mailto]').forEach(function (el) { if (fill.email) el.setAttribute('href', 'mailto:' + fill.email); });
  // Botones de instalar: si falta la liga en config.js se ocultan, para no
  // dejar un boton que no lleva a ningun lado.
  document.querySelectorAll('[data-install]').forEach(function (el) {
    if (c.installUrl) { el.setAttribute('href', c.installUrl); el.setAttribute('rel', 'noopener'); el.setAttribute('target', '_blank'); }
    else el.remove();
  });
  var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
  var nav = document.querySelector('.nav'), btn = document.querySelector('.menu-btn');
  if (btn) btn.addEventListener('click', function () { var o = nav.classList.toggle('open'); btn.setAttribute('aria-expanded', o ? 'true' : 'false'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
})();
