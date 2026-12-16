/* GALERÍA: dibuja las fotos de js/datos/fotos.js (solo lectura) y la foto ampliada */
(function () {
  'use strict';
  var $ = N.$, $$ = N.$$, shuffle = N.shuffle;

  var items = N.fotos(), stampText = N.stampText;

  var lb = $('#lb'), lbOpener = null;
  function openLightbox(it, opener) {
    lbOpener = opener || null;
    $('#lbImg').src = it.src;
    $('#lbImg').alt = it.caption || 'Foto de la galería';
    $('#lbStamp').textContent = stampText(it.date);
    $('#lbCap').textContent = it.caption;
    lb.hidden = false;
    $('#lbClose').focus();
  }
  function closeLightbox() {
    if (lb.hidden) return;
    lb.hidden = true;
    $('#lbImg').removeAttribute('src');
    if (lbOpener && lbOpener.focus) lbOpener.focus();
  }
  $('#lbClose').addEventListener('click', closeLightbox);
  lb.addEventListener('click', function (ev) { if (ev.target === lb) closeLightbox(); });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') closeLightbox(); });

  function buildCard(it) {
    var fig = document.createElement('figure');
    fig.className = 'print';
    fig.style.setProperty('--rot', it.rot + 'deg');
    fig.innerHTML =
      '<span class="tape" aria-hidden="true"></span>' +
      '<div class="paper">' +
        '<button type="button" class="photo film" aria-label="Ver la foto grande"><img alt="" decoding="async" loading="lazy" draggable="false"><i class="grain" aria-hidden="true"></i><span class="stamp"></span></button>' +
        '<p class="pie"></p>' +
      '</div>';
    var img = $('img', fig);
    img.addEventListener('error', function () { fig.classList.add('broken'); });
    img.alt = it.caption || 'Foto de la galería';
    img.src = it.src;
    $('.stamp', fig).textContent = stampText(it.date);
    $('.pie', fig).textContent = it.caption;
    $('.photo', fig).addEventListener('click', function (ev) { openLightbox(it, ev.currentTarget); });
    return fig;
  }
  (function renderGallery() {
    var grid = $('#grid');
    items.forEach(function (it) { grid.appendChild(buildCard(it)); });
    $('#empty').hidden = items.length > 0;
  })();
})();
