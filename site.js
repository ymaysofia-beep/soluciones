(function () {
  var c = window.SITE_CONFIG || {};
  var fill = { legalName: c.legalName || '', email: c.email || '' };
  document.querySelectorAll('[data-cfg]').forEach(function (el) {
    var k = el.getAttribute('data-cfg');
    var v = fill[k];
    if (!v) { el.textContent = '[falta completar config.js]'; el.classList.add('missing'); return; }
    if (k === 'email') { var a = document.createElement('a'); a.href = 'mailto:' + v; a.textContent = v; el.textContent = ''; el.appendChild(a); }
    else el.textContent = v;
  });
  var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
})();
