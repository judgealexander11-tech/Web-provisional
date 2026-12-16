/* ENLACES: pinta las tarjetas de ENLACES (js/datos/enlaces.js) */
(function () {
  'use strict';
  var $ = N.$, $$ = N.$$, shuffle = N.shuffle;

  var ul = $('#links');
  (typeof ENLACES !== 'undefined' ? ENLACES : []).forEach(function (e) {
    if (!/^https?:\/\//i.test(e.url || '')) return;
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.className = 'link'; a.href = e.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    ['lt:' + (e.titulo || ''), 'ld:' + (e.texto || ''), 'lh:' + (e.host || '') + ' ↗'].forEach(function (s) {
      var sp = document.createElement('span'), k = s.indexOf(':');
      sp.className = s.slice(0, k); sp.textContent = s.slice(k + 1); a.appendChild(sp);
    });
    li.appendChild(a); ul.appendChild(li);
  });
})();
