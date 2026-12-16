/* JUEGO 2: parejas de recuerdos (usa las fotos de js/datos/fotos.js) */
(function () {
  'use strict';
  var $ = N.$, $$ = N.$$, shuffle = N.shuffle;

  var items = N.fotos();

  var memo = { deck: [], open: [], found: 0, moves: 0, lock: false, t: 0 };
  var memoGrid = $('#memoGrid');

  function memoNew() {
    clearTimeout(memo.t);
    memo.open = []; memo.found = 0; memo.moves = 0; memo.lock = false;
    memoGrid.textContent = '';
    $('#memoMoves').textContent = 'Intentos: 0';
    $('#memoDone').textContent = '';
    var enough = items.length >= 3;
    memoGrid.hidden = !enough;
    $('#memoEmpty').hidden = enough;
    $('#memoReset').disabled = !enough;
    if (!enough) {
      $('#memoEmpty').textContent = 'Hacen falta al menos 3 fotos en la galería para jugar.';
      return;
    }
    var kinds = shuffle(items.slice()).slice(0, Math.min(6, items.length)).map(function (p) { return { key: p.id, src: p.src }; });
    memo.deck = shuffle(kinds.concat(kinds.map(function (k) { return Object.assign({}, k); })));
    memo.deck.forEach(function (c, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'mc'; b.dataset.i = i;
      b.setAttribute('aria-label', 'Carta boca abajo');
      b.innerHTML = '<span class="mc-in"><span class="mc-back"></span><span class="mc-front film"><img alt="" loading="lazy" draggable="false"><i class="grain" aria-hidden="true"></i></span></span>';
      $('img', b).src = c.src;
      memoGrid.appendChild(b);
    });
  }
  function memoFlip(b) {
    var i = +b.dataset.i;
    if (memo.lock || b.classList.contains('flip') || b.classList.contains('done')) return;
    b.classList.add('flip');
    b.setAttribute('aria-label', 'Carta con una foto');
    memo.open.push(i);
    if (memo.open.length < 2) return;
    memo.moves++;
    $('#memoMoves').textContent = 'Intentos: ' + memo.moves;
    var a = memo.open[0], c = memo.open[1];
    var A = memoGrid.children[a], C = memoGrid.children[c];
    if (memo.deck[a].key === memo.deck[c].key) {
      A.classList.add('done'); C.classList.add('done'); A.disabled = true; C.disabled = true;
      memo.open = []; memo.found++;
      if (memo.found === memo.deck.length / 2) {
        $('#memoDone').textContent = '¡Listo! Todas las parejas en ' + memo.moves + (memo.moves === 1 ? ' intento.' : ' intentos.');
      }
    } else {
      memo.lock = true;
      memo.t = setTimeout(function () {
        [A, C].forEach(function (x) { x.classList.remove('flip'); x.setAttribute('aria-label', 'Carta boca abajo'); });
        memo.open = []; memo.lock = false;
      }, 900);
    }
  }
  memoGrid.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('.mc') : null;
    if (b) memoFlip(b);
  });
  $('#memoReset').addEventListener('click', memoNew);
  memoNew();
})();
