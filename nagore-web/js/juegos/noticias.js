/* NOTICIAS: pinta los titulares de NOTICIAS (js/datos/enlaces.js) y los refresca en directo si puede */
(function () {
  'use strict';
  var $ = N.$, $$ = N.$$, shuffle = N.shuffle;

  var newsGrid = $('#newsGrid'), newsNote = $('#newsNote');
  function safeUrl(u) { return /^https?:\/\//i.test(u || '') ? u : '#'; }
  function fmtDay(d) {
    var t = new Date(d);
    return isNaN(t.getTime()) ? '' : t.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  }
  function toIso(s) { s = String(s || ''); return /T/.test(s) ? s : s.replace(' ', 'T') + 'Z'; }
  function renderNews(data, live) {
    newsGrid.textContent = '';
    (data.sources || []).forEach(function (s) {
      var col = document.createElement('section'); col.className = 'news-col';
      var head = document.createElement('div'); head.className = 'news-head';
      var a = document.createElement('a');
      a.href = safeUrl(s.site); a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = s.name + ' ↗';
      var about = document.createElement('span'); about.textContent = s.about || '';
      head.appendChild(a); head.appendChild(about); col.appendChild(head);
      var ul = document.createElement('ul'); ul.className = 'news-list';
      (s.items || []).slice(0, 5).forEach(function (it) {
        var li = document.createElement('li');
        var l = document.createElement('a');
        l.href = safeUrl(it.link); l.target = '_blank'; l.rel = 'noopener noreferrer'; l.textContent = it.title;
        if (s.lang === 'en') l.lang = 'en';
        var tm = document.createElement('time'); tm.textContent = fmtDay(it.date); tm.dateTime = it.date;
        li.appendChild(l); li.appendChild(tm); ul.appendChild(li);
      });
      if (ul.children.length) col.appendChild(ul);
      else {
        var p = document.createElement('p'); p.className = 'news-empty';
        p.textContent = 'No se han podido cargar titulares ahora mismo.'; col.appendChild(p);
      }
      newsGrid.appendChild(col);
    });
    newsNote.textContent = live ? 'Titulares leídos hace un momento.'
      : (data.updated ? 'Últimos titulares guardados el ' + fmtDay(data.updated) + '.' : '');
  }
  async function liveNews() {
    var fresh = { updated: NOTICIAS.updated, sources: [] }, ok = 0;
    await Promise.all(NOTICIAS.sources.map(async function (s, i) {
      var copy = Object.assign({}, s);
      try {
        var ctl = new AbortController(), to = setTimeout(function () { ctl.abort(); }, 7000);
        var r = await fetch('https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(s.rss), { signal: ctl.signal });
        clearTimeout(to);
        var j = await r.json();
        if (j && j.status === 'ok' && j.items && j.items.length) {
          copy.items = j.items.slice(0, 5).map(function (it) { return { title: it.title, link: it.link, date: toIso(it.pubDate) }; });
          ok++;
        }
      } catch (e) { /* keep the saved headlines for this site */ }
      fresh.sources[i] = copy;
    }));
    if (ok) renderNews(fresh, true);
  }
  renderNews(NOTICIAS, false);
  // intenta además leer los feeds en directo; si falla se quedan los titulares guardados
  liveNews();
})();
