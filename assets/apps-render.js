(function () {
  var box = document.getElementById('apps'); if (!box) return;
  var lang = document.documentElement.lang === 'en' ? 'en' : 'es';
  var label = { es: { live: 'Disponible', soon: 'Próximamente', alt: 'Icono de ' }, en: { live: 'Available', soon: 'Coming soon', alt: 'Icon of ' } }[lang];
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; }
  box.textContent = '';
  (window.APPS || []).forEach(function (a) {
    var card = el('div', 'card app'), img = el('img'), body = el('div'), h = el('h3');
    img.src = a.icon; img.alt = label.alt + a.name;
    if (a.url) { var l = el('a', '', a.name); l.href = a.url[lang]; h.appendChild(l); } else h.textContent = a.name;
    body.appendChild(el('span', a.status === 'live' ? 'tag' : 'tag soon', label[a.status]));
    body.appendChild(h); body.appendChild(el('p', '', a.text[lang]));
    card.appendChild(img); card.appendChild(body); box.appendChild(card);
  });
})();
