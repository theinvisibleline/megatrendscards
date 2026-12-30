/* MTC Player · idioma de la página: los datos de cada idioma vienen en su propio archivo (mp-es.js, mp-en.js) */
(function () {
  var M = MTC, D = M.D, N = MTC_DATO, E = D.ui ? D : null, PA = E ? E.pat.map(function (x) { return [new RegExp(x[0]), x[1]]; }) : [];
  M.len = D.len;
  window.MP_T = function (s) {
    if (!E || typeof s !== 'string') return s; var t = s.trim(); if (!t) return s; if (E.ui[t] != null) return s.replace(t, E.ui[t]);
    for (var i = 0; i < PA.length; i++) if (PA[i][0].test(t)) return t.replace(PA[i][0], function () { var g = arguments; return PA[i][1].replace(/\$(\d)/g, function (_, k) { return g[k] == null ? '' : MP_T(g[k]); }).replace(/^h /, '').replace(/^(\d+)h/, '$1 h'); }); return s;
  };
  for (var n = 1; n <= 30; n++) { var a = N.MT[n], b = D.x[n]; a.n = b.n; a.f = b.f; a.z = b.z; a.q = b.q; a.x.forEach(function (d, i) { Object.assign(d, b.x[i]); }); }
  /* el segundo de cada dato sale de la palabra en que la voz lo dice */
  M.anclas = function () { for (var n = 1; n <= 30; n++) { var t = D.tt[n], ps = D.guion[n], u = ps.length - 3, w = 0; for (var i = 0; i < u; i++) w += ps[i].split(' ').length; w += ps[u].split(/([.»]) /).slice(0, 2).join('').split(' ').length; var x = D.x[n].a.map(function (k) { return t[k]; }); N.TI[n].x.splice(0, 3, x[0], x[1], x[2]); N.TI[n].q = t[w]; } };
  if (E) {
    var DI = E.dic.split('|').map(function (s) { var x = s.match(/^([^\u2000-\u{1FFFF}*#]+)(\*?)(.+?)(#?)$/u); return x[4] ? null : [x[1], x[2] === '*', x[3]]; }).filter(Boolean);
    M.emojiEn = function (w) { var x = w.toLowerCase().replace(/’/g, "'").replace(/[^a-z'-]/g, ''); for (var i = 0; i < DI.length; i++) if (DI[i][1] ? x === DI[i][0] : x.indexOf(DI[i][0]) === 0) return DI[i][2]; return ''; };
    M.claveEn = function (w) { var x = w.toLowerCase().replace(/’/g, "'").replace(/[^a-z0-9%$'.-]/g, '').replace(/[.]$/, ''); return x.length > 3 && E.vac.indexOf(' ' + x + ' ') < 0; };
  }
  M.anclas();
})();
