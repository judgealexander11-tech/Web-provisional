/* =====================================================================
   CÓDIGO COMÚN A TODAS LAS PÁGINAS
   - PAGINAS: las entradas del menú (para añadir una página nueva, añade una línea)
   - dibuja el paisaje de fondo y el menú
   - N: pequeñas ayudas que usan los demás archivos
   ===================================================================== */
var PAGINAS = [
  { id: 'inicio',  href: 'index.html',   texto: 'Inicio' },
  { id: 'galeria', href: 'galeria.html', texto: 'Galería' },
  { id: 'juegos',  href: 'juegos.html',  texto: 'Patio de juegos' }
];

var N = (function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* inclinación suave y siempre igual para cada foto */
  function tiltFor(i) {
    var v = (((i + 3) * 2654435761) % 1000) / 1000 * 5 - 2.5;
    if (Math.abs(v) < .7) v = v < 0 ? -.9 : .9;
    return +v.toFixed(2);
  }
  /* las fotos de js/datos/fotos.js, listas para usar */
  function fotos() {
    var lista = (typeof FOTOS !== 'undefined' && FOTOS) ? FOTOS : [];
    return lista.filter(function (f) { return f && f.src; }).map(function (f, i) {
      return { id: 'f' + i, src: f.src, caption: f.caption || '', date: f.date || '', rot: typeof f.rot === 'number' ? f.rot : tiltFor(i) };
    });
  }
  function stampText(d) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || '');
    return m ? "'" + m[1].slice(2) + ' ' + m[2] + ' ' + m[3] : '';
  }

  /* ---------- paisaje de fondo ---------- */
  var ESCENA = `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" focusable="false">
  <defs>
    <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" style="stop-color:var(--cloud)"/>
      <stop offset=".6" style="stop-color:var(--cloud)"/>
      <stop offset="1" style="stop-color:var(--cloud-shade)"/>
    </linearGradient>
    <linearGradient id="sheen" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity=".3"/>
      <stop offset=".55" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="sunG">
      <stop offset="0" stop-color="#fff6c8" stop-opacity="1"/>
      <stop offset=".35" stop-color="#ffefb0" stop-opacity=".5"/>
      <stop offset="1" stop-color="#ffefb0" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="moonG">
      <stop offset="0" stop-color="#fff1d6" stop-opacity=".95"/>
      <stop offset=".3" stop-color="#ffe6c4" stop-opacity=".4"/>
      <stop offset="1" stop-color="#ffe6c4" stop-opacity="0"/>
    </radialGradient>
    <filter id="rough" x="-2%" y="-2%" width="104%" height="104%">
      <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="4" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <g id="cloudA">
      <circle cx="170" cy="64" r="70" fill="url(#cg)"/>
      <circle cx="90" cy="96" r="52" fill="url(#cg)"/>
      <circle cx="262" cy="88" r="56" fill="url(#cg)"/>
      <circle cx="330" cy="112" r="38" fill="url(#cg)"/>
      <circle cx="40" cy="112" r="34" fill="url(#cg)"/>
      <ellipse cx="185" cy="122" rx="190" ry="34" fill="url(#cg)"/>
    </g>
    <path id="h1" d="M0 560 C200 500 380 520 560 570 S900 640 1160 560 S1500 480 1600 520 L1600 900 L0 900 Z"/>
    <path id="h2" d="M0 650 C220 590 420 600 640 660 S1000 740 1240 650 S1500 600 1600 640 L1600 900 L0 900 Z"/>
    <path id="h3" d="M0 740 C260 690 520 700 760 760 S1180 820 1400 740 S1560 710 1600 730 L1600 900 L0 900 Z"/>
    <path id="h4" d="M0 830 C300 790 600 800 900 850 S1400 880 1600 820 L1600 900 L0 900 Z"/>
  </defs>

  <g style="opacity:var(--sun-o)">
    <circle cx="1290" cy="170" r="200" fill="url(#sunG)"/>
    <circle cx="1290" cy="170" r="46" fill="#fff8d6"/>
  </g>
  <g style="opacity:var(--moon-o)">
    <circle cx="1260" cy="170" r="150" fill="url(#moonG)"/>
    <circle cx="1260" cy="170" r="36" fill="#fdf0cf"/>
    <circle cx="1250" cy="162" r="7" fill="#ecd9b4" opacity=".7"/>
    <circle cx="1272" cy="180" r="5" fill="#ecd9b4" opacity=".6"/>
  </g>
  <g id="starsG" style="opacity:var(--star-o)"></g>

  <g class="drift"><g transform="translate(90 120) scale(1.35)"><use href="#cloudA"/></g></g>
  <g class="drift d2"><g transform="translate(980 60) scale(1.05)"><use href="#cloudA"/></g></g>
  <g class="drift d3"><g transform="translate(560 270) scale(.7)" opacity=".92"><use href="#cloudA"/></g></g>
  <g class="drift d2"><g transform="translate(1210 330) scale(.55)" opacity=".9"><use href="#cloudA"/></g></g>

  <g class="drift d3" style="opacity:var(--sun-o)">
    <path class="bird" d="M700 190 q10 -11 20 0 q10 -11 20 0"/>
    <path class="bird" d="M760 160 q8 -9 16 0 q8 -9 16 0"/>
    <path class="bird" d="M735 225 q7 -8 14 0 q7 -8 14 0"/>
  </g>

  <g filter="url(#rough)">
    <use href="#h1" class="hill far"/><use href="#h1" fill="url(#sheen)"/>
    <use href="#h2" class="hill mid"/><use href="#h2" fill="url(#sheen)"/>

    <rect class="trunk" x="222" y="560" width="16" height="86" rx="6"/>
    <circle class="leaf" cx="230" cy="520" r="72"/>
    <circle class="leaf" cx="176" cy="556" r="48"/>
    <circle class="leaf" cx="286" cy="556" r="50"/>
    <circle class="leaf" cx="232" cy="466" r="44"/>
    <circle class="leafhi" cx="210" cy="498" r="34"/>
    <circle class="leafhi" cx="262" cy="540" r="22"/>
    <circle class="leafhi" cx="222" cy="452" r="18"/>

    <rect class="roof" x="1228" y="566" width="12" height="26" rx="2"/>
    <rect class="wall" x="1170" y="604" width="82" height="54" rx="3"/>
    <polygon class="roof" points="1158,606 1211,558 1264,606"/>
    <rect class="door" x="1196" y="630" width="18" height="28" rx="3"/>
    <rect class="win" x="1224" y="618" width="16" height="14" rx="2"/>
    <circle cx="1232" cy="625" r="26" fill="#ffd27a" style="opacity:calc(var(--fly-o) * .35)"/>

    <use href="#h3" class="hill near"/><use href="#h3" fill="url(#sheen)"/>
    <path class="trail" d="M1204 660 C1176 702 1092 716 1102 762 S1236 822 1176 886"/>
    <use href="#h4" class="hill front"/>
  </g>

  <path id="crest" d="M0 830 C300 790 600 800 900 850 S1400 880 1600 820" style="fill:none;stroke:none"/>
  <g id="grassG"></g>
  <g id="flowersG"></g>
  <g id="fliesG" style="opacity:var(--fly-o)"></g>
</svg>`;

  function rng(seed) {
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function buildScene() {
    var NS = 'http://www.w3.org/2000/svg', r = rng(11);
    function el(name, attrs, parent) {
      var e = document.createElementNS(NS, name);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      parent.appendChild(e); return e;
    }
    var crest = $('#crest'), len = crest.getTotalLength(), i, p, x, y, h, lean;
    var grass = $('#grassG'), flowers = $('#flowersG'), stars = $('#starsG'), flies = $('#fliesG');
    for (i = 0; i < 95; i++) {
      p = crest.getPointAtLength(r() * len);
      x = p.x; y = p.y + 6 + r() * 46; h = 14 + r() * 22; lean = (r() - .5) * 14;
      el('path', {
        d: 'M' + x + ' ' + y + ' q ' + (lean * .3) + ' ' + (-h * .6) + ' ' + lean + ' ' + (-h) +
           ' M' + (x + 4) + ' ' + y + ' q ' + (lean * .2) + ' ' + (-h * .5) + ' ' + (lean * .6 + 3) + ' ' + (-h * .8) +
           ' M' + (x - 4) + ' ' + y + ' q ' + (lean * .3) + ' ' + (-h * .5) + ' ' + (lean - 4) + ' ' + (-h * .7),
        'class': 'blade', style: 'animation-delay:' + (-r() * 5).toFixed(2) + 's'
      }, grass);
    }
    for (i = 0; i < 46; i++) {
      p = crest.getPointAtLength(r() * len);
      el('circle', { cx: p.x, cy: p.y + 14 + r() * 60, r: (2.2 + r() * 2.4).toFixed(1), 'class': 'fl f' + (1 + Math.floor(r() * 3)) }, flowers);
    }
    for (i = 0; i < 70; i++) {
      el('circle', { cx: (r() * 1600).toFixed(0), cy: (r() * 420).toFixed(0), r: (.7 + r() * 1.5).toFixed(1), fill: '#fff6e0', opacity: (.35 + r() * .65).toFixed(2) }, stars);
    }
    for (i = 0; i < 16; i++) {
      el('circle', {
        cx: (80 + r() * 1440).toFixed(0), cy: (520 + r() * 300).toFixed(0), r: (2.4 + r() * 1.8).toFixed(1), 'class': 'fly',
        style: 'animation-delay:' + (-r() * 9).toFixed(1) + 's;animation-duration:' + (7 + r() * 7).toFixed(1) + 's'
      }, flies);
    }
  }

  var scene = $('#scene');
  if (scene) {
    scene.innerHTML = ESCENA;
    try { buildScene(); } catch (e) { /* el paisaje es decoración; la página funciona sin él */ }
  }

  /* ---------- menú ---------- */
  var nav = $('#nav');
  if (nav) {
    var actual = document.body.getAttribute('data-page');
    var pill = document.createElement('nav');
    pill.className = 'pill';
    pill.setAttribute('aria-label', 'Principal');
    PAGINAS.forEach(function (p) {
      var a = document.createElement('a');
      a.href = p.href; a.textContent = p.texto;
      if (p.id === actual) a.setAttribute('aria-current', 'page');
      pill.appendChild(a);
    });
    nav.appendChild(pill);
  }

  return { $: $, $$: $$, shuffle: shuffle, fotos: fotos, stampText: stampText };
})();
