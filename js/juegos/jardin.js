/* JUEGO 1: jardín de flores hechas con formas geométricas */
(function () {
  'use strict';
  var $ = N.$, $$ = N.$$, shuffle = N.shuffle;

  var gardenSvg = $('#garden'), gardenG = $('#gardenFlowers'), gardenCount = $('#gardenCount');
  var NSV = 'http://www.w3.org/2000/svg';
  var HUES = [345, 12, 28, 48, 205, 262, 292, 168];
  var SHAPES = ['circle', 'ellipse', 'triangle', 'diamond', 'square'];
  var flowerList = [];
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
  function r1(n) { return Math.round(n * 10) / 10; }
  function svgEl(name, attrs, parent) {
    var e = document.createElementNS(NSV, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  // one petal, pointing up from the flower's centre; d = distance from the centre, s = size
  function petalShape(kind, d, s, parent, fill, stroke) {
    var a = { fill: fill, stroke: stroke, 'stroke-width': 1.2, 'stroke-linejoin': 'round' };
    if (kind === 'circle') { a.cx = 0; a.cy = r1(-d); a.r = r1(s * .8); return svgEl('circle', a, parent); }
    if (kind === 'ellipse') { a.cx = 0; a.cy = r1(-d); a.rx = r1(s * .5); a.ry = r1(s * 1.05); return svgEl('ellipse', a, parent); }
    if (kind === 'triangle') {
      a.points = r1(-s * .6) + ',' + r1(-d + s * .4) + ' 0,' + r1(-d - s * 1.25) + ' ' + r1(s * .6) + ',' + r1(-d + s * .4);
      return svgEl('polygon', a, parent);
    }
    if (kind === 'diamond') {
      a.points = '0,' + r1(-d - s * 1.2) + ' ' + r1(s * .65) + ',' + r1(-d) + ' 0,' + r1(-d + s * .5) + ' ' + r1(-s * .65) + ',' + r1(-d);
      return svgEl('polygon', a, parent);
    }
    a.x = r1(-s * .55); a.y = r1(-d - s * .55); a.width = r1(s * 1.1); a.height = r1(s * 1.1); a.rx = r1(s * .15);
    return svgEl('rect', a, parent);
  }
  function updateGardenCount() { gardenCount.textContent = 'Flores: ' + flowerList.length; }

  function plantFlower(x, y) {
    var hue = pick(HUES), hue2 = (hue + pick([0, 30, 150, 180])) % 360, hueC = (hue + 40) % 360;
    var kind = pick(SHAPES);
    var n = (kind === 'square' || kind === 'diamond') ? Math.round(rnd(4, 8)) : Math.round(rnd(5, 12));
    var s = rnd(6, 11), d = s * rnd(1.0, 1.4), h = rnd(52, 120);

    var root = svgEl('g', { transform: 'translate(' + r1(x) + ' ' + r1(y) + ')' });
    root.dataset.y = y;
    var g = svgEl('g', { 'class': 'grow' }, root);

    svgEl('line', { x1: 0, y1: 0, x2: 0, y2: r1(-h), stroke: 'hsl(135 38% 62%)', 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
    var leaves = Math.round(rnd(1, 2));
    for (var i = 0; i < leaves; i++) {
      var side = i % 2 ? 1 : -1, ly = -h * rnd(.25, .55), ls = rnd(8, 14);
      svgEl('polygon', {
        points: '0,' + r1(ly) + ' ' + r1(side * ls * 1.8) + ',' + r1(ly - ls * .9) + ' ' + r1(side * ls * .4) + ',' + r1(ly - ls * .1),
        fill: 'hsl(135 42% 76%)', stroke: 'hsl(135 38% 58%)', 'stroke-width': 1.2, 'stroke-linejoin': 'round'
      }, g);
    }

    var head = svgEl('g', { transform: 'translate(0 ' + r1(-h) + ')' }, g);
    var layers = Math.random() < .55 ? 2 : 1;
    for (var L = layers - 1; L >= 0; L--) {
      var sc = L === 0 ? 1 : 1.45;
      var f = L === 0 ? 'hsl(' + hue + ' 78% 82%)' : 'hsl(' + hue2 + ' 80% 88%)';
      var st = L === 0 ? 'hsl(' + hue + ' 55% 64%)' : 'hsl(' + hue2 + ' 55% 72%)';
      for (var p = 0; p < n; p++) {
        var rot = (360 / n) * p + (L ? 180 / n : 0);
        var pg = svgEl('g', { transform: 'rotate(' + r1(rot) + ')' }, head);
        petalShape(kind, d * sc, s * sc, pg, f, st);
      }
    }
    var cr = s * rnd(.55, .8), cfill = 'hsl(' + hueC + ' 85% 76%)', cstroke = 'hsl(' + hueC + ' 60% 58%)';
    if (Math.random() < .3) {
      svgEl('rect', { x: r1(-cr), y: r1(-cr), width: r1(cr * 2), height: r1(cr * 2), rx: r1(cr * .25), fill: cfill, stroke: cstroke, 'stroke-width': 1.2, transform: 'rotate(45)' }, head);
    } else {
      svgEl('circle', { cx: 0, cy: 0, r: r1(cr), fill: cfill, stroke: cstroke, 'stroke-width': 1.2 }, head);
    }
    svgEl('circle', { cx: 0, cy: 0, r: r1(cr * .4), fill: 'hsl(' + hueC + ' 70% 62%)' }, head);

    // flowers lower in the garden are drawn in front of the ones behind
    var after = null, kids = gardenG.children;
    for (var k = 0; k < kids.length; k++) { if (+kids[k].dataset.y > y) { after = kids[k]; break; } }
    gardenG.insertBefore(root, after);
    flowerList.push(root);
    if (flowerList.length > 36) flowerList.shift().remove();
    updateGardenCount();
  }

  gardenSvg.addEventListener('click', function (ev) {
    var r = gardenSvg.getBoundingClientRect();
    var x = (ev.clientX - r.left) * 360 / r.width, y = (ev.clientY - r.top) * 260 / r.height;
    plantFlower(Math.min(344, Math.max(16, x)), Math.min(252, Math.max(192, y)));
  });
  $('#plantBtn').addEventListener('click', function () { plantFlower(rnd(24, 336), rnd(194, 250)); });
  $('#clearBtn').addEventListener('click', function () {
    flowerList.forEach(function (n) { n.remove(); });
    flowerList = [];
    updateGardenCount();
  });
  plantFlower(70, 238); plantFlower(180, 216); plantFlower(290, 240);
})();
