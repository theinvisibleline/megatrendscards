/* MTC Player · ronda 2: la misma coreografía de cápsulas en tres materiales (color, pétalo, luz) */
(function () {
  var M = window.MTC, TAU = Math.PI * 2;
  function sen(x) { return Math.sin(x); }
  function onda(x) { return .5 + .5 * Math.sin(x); }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function hex(h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; }
  function mezcla(a, b, f) { a = hex(a); b = hex(b); return 'rgb(' + a.map(function (x, i) { return Math.round(x + (b[i] - x) * f); }).join(',') + ')'; }
  function fino(n) { /* el acento es 1 de cada 12 tonos y siempre va entre dos del clúster */
    if (!n) return M.rMT(0); var c = M.CL[M.clDe(n)], k = M.kDe(n), B = c.c, p = c.p, q = [B, p[1], B, p[4], B, p[7], B, p[1], B, c.a[k], B, p[7]];
    return M.rampa('r2' + n, q.concat(q.splice(0, k * 2)));
  }

  /* ---------- coreografía: 6 familias x 5 temperamentos = 30 ---------- */
  var CU = [3, 4, 5, 3, 6], AI = [.92, .74, .84, .6, .66];
  function segs(mt, t, W, H, o) {
    o = o || {}; var fam = o.fam != null ? o.fam : (mt - 1) % 6, k = M.kDe(mt), n = o.n || CU[k], s = t * .3, v = o.v || 0, vert = fam === 1 || fam === 4, w = vert ? H : W, h = vert ? W : H, out = [];
    var esc = fam === 5 ? .78 : 1, a = h / n, r = a / 2 * (o.aire || AI[k]), m = w - 2 * r;
    for (var i = 0; i < n; i++) {
      var y = a * (i + .5), q = i * 1.9 + mt * 1.37, b = Math.min(1, suave(onda(s * (1 + .11 * (i % 3)) + q)) + v * .08), x0, x1, L = [];
      if (fam < 2) { var l = m * (.03 + .97 * b), c0 = w / 2 + sen(s * .7 + q) * (m - l) * .2; x0 = c0 - l / 2; x1 = c0 + l / 2; if (i % 2) { var z = x0; x0 = x1; x1 = z; } L.push([x0, x1]); }
      else if (fam === 2) { x0 = r + m * .55 * onda(s * .8 + i / n * 2.6); L.push([x0, x0 + (w - r - x0) * (.05 + .95 * b)]); }
      else if (fam === 3) { l = m * (.03 + .97 * b); L.push(i % 2 ? [r, r + l] : [w - r, w - r - l]); }
      else if (fam === 4) { var c1 = r * 2 + (w - 4 * r) * (.2 + .6 * onda(s * .9 + q)); L.push([r, Math.max(r, c1 - r)]); L.push([w - r, Math.min(w - r, c1 + r + a * .12)]); }
      else { l = m * (.04 + .96 * b); x0 = r + (m - l) * onda(s * .6 + q * 1.3); L.push(i % 2 ? [x0, x0 + l] : [x0 + l, x0]); }
      L.forEach(function (p, j) {
        var g = { x0: p[0], y0: y, x1: p[1], y1: y, r: r, fase: t * .022 * (i % 2 ? 1 : -1) + i * .21 + j * .33 + mt * .11, l: Math.abs(p[1] - p[0]) / w };
        if (vert) { var u = g.x0; g.x0 = g.y0; g.y0 = u; u = g.x1; g.x1 = g.y1; g.y1 = u; }
        if (fam === 5) { [['x0', 'y0'], ['x1', 'y1']].forEach(function (e) { var X = (g[e[0]] - W / 2) * esc, Y = (g[e[1]] - H / 2) * esc, c = Math.cos(-.62), d = Math.sin(-.62); g[e[0]] = W / 2 + X * c - Y * d; g[e[1]] = H / 2 + X * d + Y * c; }); g.r = r * esc; }
        out.push(g);
      });
    }
    return out;
  }

  /* ---------- 1 · color: cápsula de degradado continuo ---------- */
  function capsula(c, x0, y0, x1, y1, r, fase, vuelta, R) {
    var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy), paso = Math.max(.8, r * .045), n = Math.max(1, Math.ceil(L / paso)), i;
    for (i = 0; i <= n; i++) { c.fillStyle = R.at(fase + vuelta * i / n); c.beginPath(); c.arc(x0 + dx * i / n, y0 + dy * i / n, r, 0, TAU); c.fill(); }
    for (i = 1; i < 18; i++) { c.fillStyle = R.at(fase + vuelta + .15 * suave(i / 17)); c.beginPath(); c.arc(x1, y1, r * (1 - i / 18), 0, TAU); c.fill(); }
  }
  function color(c, w, h, t, mt, o) { o = o || {}; var R = fino(o.todas ? 0 : mt); segs(mt, t, w, h, o).forEach(function (g) { capsula(c, g.x0, g.y0, g.x1, g.y1, g.r, g.fase, .12 + .3 * g.l, R); }); }

  /* ---------- 2 · pétalos ---------- */
  function petalo(c, x, y, an, al) { al /= 2; c.beginPath(); c.moveTo(x, y - al); c.quadraticCurveTo(x + an, y, x, y + al); c.quadraticCurveTo(x - an, y, x, y - al); c.fill(); }
  var EN = [
    function (u, t) { return .25 + .75 * Math.pow(sen(u * Math.PI), 1.4) * (.75 + .25 * sen(t + u * 7)); },
    function (u, t) { return .16 + .84 * Math.pow(Math.abs(sen(u * TAU + t * .35)), 1.3); },
    function (u, t) { return .14 + .86 * suave(onda(u * 9 - t * .9)) * (.4 + .6 * u); },
    function (u, t) { return .15 + .85 * Math.pow(onda(u * 13 + t * .7) * onda(u * 5 - t * .5), .7); },
    function (u, t) { var d = Math.abs(u - .5 - .28 * sen(t * .45)); return .13 + .87 * Math.exp(-d * d * 22); },
    function (u, t) { return .14 + .86 * suave(onda(u * 4.2 + t * .6)) * (.7 + .3 * onda(u * 17 - t)); }
  ];
  var bl = null;
  function resplandor(c, w, h, pinta, f) { /* desenfoque barato: reducir y ampliar */
    pinta(); var el = c.canvas; if (!bl) { bl = document.createElement('canvas'); } var W = Math.max(6, Math.round(w / 15)), H = Math.max(4, Math.round(h / 15)); bl.width = W; bl.height = H;
    var b = bl.getContext('2d'); b.imageSmoothingQuality = 'high'; b.drawImage(el, 0, 0, W, H); c.clearRect(0, 0, w, h); c.imageSmoothingQuality = 'high'; c.globalAlpha = f || .8; c.drawImage(bl, 0, 0, w, h); c.globalAlpha = 1; pinta();
  }
  function petalos(c, w, h, t, mt, o) {
    o = o || {}; var R = fino(o.todas ? 0 : mt), f = EN[(mt - 1) % 6], k = M.kDe(mt), v = o.v || 0, s = t * .8, esc = Math.min(w, h) / 330;
    resplandor(c, w, h, function () {
      c.globalAlpha = o.alfa || .8; var i, n, u, j;
      function fila(y, al, n, x0, x1, d) { var p = (x1 - x0) / n; for (i = 0; i < n; i++) { u = (i + .5) / n; var e = f(u, s + d, mt) * (.86 + v * .2), b = suave(Math.min(u, 1 - u) * 7); c.fillStyle = R.at(u * .42 + d * .13 + t * .02 + mt * .07); petalo(c, x0 + p * (i + .5), y, p * (.34 + .92 * b), al * Math.max(.08, e)); } }
      if (k === 0) fila(h / 2, h * .92, 19, w * .06, w * .94, 0);
      else if (k === 1) { fila(h * .29, h * .5, 23, w * .06, w * .94, 0); fila(h * .73, h * .42, 23, w * .06, w * .94, 2.1); }
      else if (k === 2) { n = 22; var Q = Math.min(w, h) * .5; for (i = 0; i < n; i++) { u = i / n; var a = u * TAU + t * .05, e = f(u < .5 ? u * 2 : 2 - u * 2, s, mt) * (.9 + v * .15), l = Q * (.3 + .66 * e); c.save(); c.translate(w / 2, h / 2); c.rotate(a); c.fillStyle = R.at((u < .5 ? u : 1 - u) * .8 + t * .02 + mt * .07); petalo(c, 0, -Q * .13 - l / 2, 23 * esc, l); c.restore(); } }
      else if (k === 3) { for (j = 0; j < 4; j++) fila(h * (.14 + .24 * j), h * .3, 15, w * .06, w * .94, j * 1.3); }
      else { n = 27; for (i = 0; i < n; i++) { u = i / (n - 1); var A = -1.18 + 2.36 * u, e2 = f(u < .5 ? u * 2 : 2 - u * 2, s, mt) * (.9 + v * .15), r0 = Math.min(h * .98, w * .98), an = A * .74, lim = Math.min(h * .93, w * .49 / Math.max(.2, Math.abs(sen(an)))), l2 = Math.max(12 * esc, (lim - r0 * .2) * (.3 + .7 * e2) * (.45 + .55 * Math.cos(an * 1.35))); c.save(); c.translate(w / 2, h * 1.02); c.rotate(A * .74); c.fillStyle = R.at((u < .5 ? u : 1 - u) * .7 + t * .02 + mt * .07); petalo(c, 0, -r0 * .2 - l2 / 2, 19 * esc, l2); c.restore(); } }
      c.globalAlpha = 1;
    }, o.halo);
  }
  /* onda de avance: usa el volumen real de la voz, ya calculado */
  function perfil(mt, n) { var id = 'p' + mt + '_' + n; if (perfil[id]) return perfil[id]; var a = [], z = M.D.voz[mt]; for (var i = 0; i < n; i++) { if (z) { var p = Math.floor(i / n * z.length), q = Math.floor((i + 1) / n * z.length), s = 0; for (var j = p; j < q; j++) s += +z[j]; a.push(.3 + .7 * Math.pow(s / (q - p) / 9, 1.6)); } else a.push(.34 + .62 * Math.abs(sen(i * 1.7 + mt) * sen(i * .43 + mt * 2.1))); } return perfil[id] = a; }
  function avance(c, w, h, t, mt, pct, o) {
    var n = o.n || 30, a = perfil(mt, n), R = fino(o.todas ? 0 : mt); c.save(); if (!o.quieta) { c.translate(11, 0); w -= 22; } var p = w / n, X = w * pct;
    function capa(si) { for (var i = 0; i < n; i++) { var x = p * (i + .5), b = suave(Math.min(i + .8, n - i - .2) / 5), al = h * .9 * a[i] * (.55 + .45 * b); c.fillStyle = si ? R.at(i / n * .55 + t * .03 + mt * .07) : o.vidrio; c.globalAlpha = si ? .86 : 1; petalo(c, x, h / 2, p * (.3 + .85 * b), al); } c.globalAlpha = 1; }
    capa(false); if (!o.quieta) { c.save(); c.beginPath(); c.rect(-11, 0, X + 11, h); c.clip(); capa(true); c.restore(); c.fillStyle = o.tinta; c.fillRect(X - .5, 0, 1, h); c.beginPath(); c.arc(X, h / 2, 10, 0, TAU); c.fillStyle = o.cuenta; c.fill(); c.lineWidth = 1; c.strokeStyle = o.tinta; c.stroke(); c.beginPath(); c.arc(X, h / 2, 2.6, 0, TAU); c.fillStyle = o.tinta; c.fill(); }
    else { capa(true); }
    c.restore();
  }

  /* ---------- 3 · puntos de luz ---------- */
  function luces(c, w, h, t, mt, o) {
    o = o || {}; var g = o.paso || 11, R = fino(o.todas ? 0 : mt), S = segs(mt, t, w * .86, h * .86, o), nx = Math.floor(w / g), ny = Math.floor(h / g), ox = (w - (nx - 1) * g) / 2, oy = (h - (ny - 1) * g) / 2, v = o.v || 0;
    for (var j = 0; j < ny; j++) for (var i = 0; i < nx; i++) {
      var x = ox + i * g, y = oy + j * g, X = x - w * .07, Y = y - h * .07, b = 0, col = 0;
      for (var k = 0; k < S.length; k++) { var s = S[k], dx = s.x1 - s.x0, dy = s.y1 - s.y0, L = dx * dx + dy * dy, u = L ? Math.max(0, Math.min(1, ((X - s.x0) * dx + (Y - s.y0) * dy) / L)) : 0, ex = X - s.x0 - dx * u, ey = Y - s.y0 - dy * u, d = Math.sqrt(ex * ex + ey * ey), q = suave(1.25 - d / s.r) * (.35 + .65 * u); if (q > b) { b = q; col = s.fase + u * (.12 + .3 * s.l) + .1 * (1 - d / s.r); } }
      if (b < .03) { c.fillStyle = o.apagado || 'rgba(255,255,255,.13)'; c.beginPath(); c.arc(x, y, g * .07, 0, TAU); c.fill(); }
      else { c.globalAlpha = .42 + .58 * b; c.fillStyle = b > .93 ? '#FFFFFF' : R.at(col); c.beginPath(); c.arc(x, y, g * (.09 + (.3 + v * .07) * b), 0, TAU); c.fill(); c.globalAlpha = 1; }
    }
  }

  /* ---------- el icono: un «play» hecho del propio material; al sonar, el mismo dibujo late ---------- */
  function icono(c, w, h, t, mt, o) {
    var m = o.mem, k = m.k = (m.k == null ? (o.suena ? 1 : 0) : m.k + ((o.suena ? 1 : 0) - m.k) * .16), v = m.v = (m.v || 0) + ((o.voz || 0) - (m.v || 0)) * .3, R = fino(o.todas ? 0 : mt), x = w / 2, y = h / 2, e = o.esc || 1, i;
    if (o.tipo === 'capsulas') { var A = [9.6, 6.9, 4, 1], B = [.5, 1, .75, .45]; for (i = 0; i < 4; i++) { var al = (A[i] * (1 - k) + k * (1.2 + 9.5 * B[i] * (.2 + .8 * v) * (.6 + .4 * sen(t * 7 + i * 2)))) * e; capsula(c, x + (i - 1.32) * 6.1 * e, y + al, x + (i - 1.32) * 6.1 * e, y - al, 2.5 * e, t * .06 + i * .13 + mt * .11, .2, R); } }
    else if (o.tipo === 'petalos') { var P = [25, 20, 14.5, 9, 4]; for (i = 0; i < 5; i++) { var l = (P[i] * (1 - k) + k * (5 + 21 * [.45, .8, 1, .7, .4][i] * (.25 + .75 * v) * (.7 + .3 * sen(t * 6 + i * 1.6)))) * e; c.globalAlpha = .92; c.fillStyle = R.at(i * .1 + t * .05 + mt * .07); petalo(c, x + (i - 1.8) * 5.4 * e, y, 4.6 * e, l); } c.globalAlpha = 1; }
    else { var N = [4, 3, 2, 1]; for (i = 0; i < 4; i++) for (var j = 0; j < 4; j++) { var off = (4 - N[i]) / 2, enPlay = j < N[i] ? 1 : 0, yy = y + ((enPlay ? j + off : j) * (1 - k) + j * k - 1.5) * 5.4 * e, sube = (3.5 - j) / 4 < .25 + v * [.6, 1, .75, .5][i] * (.65 + .35 * sen(t * 6 + i * 2)) ? 1 : .22, a = enPlay * (1 - k) + sube * k; if (a < .03) continue; c.globalAlpha = a; c.fillStyle = o.tinta || '#FFFFFF'; c.beginPath(); c.arc(x + (i - 1.25) * 5.4 * e, yy, 1.55 * e, 0, TAU); c.fill(); } c.globalAlpha = 1; }
  }
  /* línea de avance con luna y siguiente en puntos */
  function linea(c, w, h, t, pct, o) {
    var y = h / 2, a = 13, b = w - 17, X = a + (b - 34 - a) * pct, i; c.fillStyle = 'rgba(255,255,255,.4)';
    for (i = X + 20; i < b - 20; i += 6) { c.beginPath(); c.arc(i, y, .9, 0, TAU); c.fill(); }
    var g = c.createLinearGradient(0, 0, X, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, o.color); c.strokeStyle = g; c.lineWidth = 2.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, y); c.lineTo(X, y); c.stroke();
    c.fillStyle = '#0A0A0A'; c.beginPath(); c.arc(X, y, 11, 0, TAU); c.fill(); c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(X, y, 9.5, -Math.PI / 2, Math.PI / 2); c.arc(X, y, 9.5, Math.PI / 2, -Math.PI / 2, false); c.fill(); c.fillStyle = o.color; c.beginPath(); c.arc(X, y, 9.5, Math.PI / 2, Math.PI * 1.5); c.fill();
    c.fillStyle = o.sig; for (i = 0; i < 18; i++) { var q = i / 18 * TAU + t * .15; c.beginPath(); c.arc(b + Math.cos(q) * 14, y + sen(q) * 14, 1.3, 0, TAU); c.fill(); }
  }
  M.r2 = { color: color, capsula: capsula, petalos: petalos, avance: avance, luces: luces, icono: icono, linea: linea, fino: fino, mezcla: mezcla, segs: segs };
})();
