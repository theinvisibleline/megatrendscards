/* MTC Player · motor de animaciones y de reproducción (sin librerías) */
(function () {
  var D = window.MTC_DATOS, TAU = Math.PI * 2;

  /* ---------- clústeres y paletas ---------- */
  var CL = {
    C01: { n: 'Planeta Tierra', c: '#00C46A', on: '#0A0A0A', p: ['#00C46A', '#B6E600', '#B9F5D0', '#00C46A', '#00603A', '*', '#00C46A', '#00BFA8'], a: ['#FFD23C', '#FF8AD0', '#2E6BFF', '#FF6A1F', '#D9C6FF'] },
    C02: { n: 'Demografía', c: '#FF1F8E', on: '#0A0A0A', p: ['#FF1F8E', '#FF6A7A', '#FFC2DF', '#FF1F8E', '#8E0050', '*', '#FF1F8E', '#D23BFF'], a: ['#FFB21F', '#2E5BFF', '#FFE3B0', '#FF4A1F', '#8FE3FF'] },
    C03: { n: 'Sociedad', c: '#FFB800', on: '#0A0A0A', p: ['#FFB800', '#FF8A00', '#FFE9A8', '#FFB800', '#A85A00', '*', '#FFB800', '#F2E200'], a: ['#FF4FA0', '#2F6BFF', '#FF3D1F', '#9A7BFF', '#18B070'] },
    C04: { n: 'Tecnología', c: '#1F6BFF', on: '#FFFFFF', p: ['#1F6BFF', '#6A4DFF', '#B5D2FF', '#1F6BFF', '#0A2499', '*', '#1F6BFF', '#00A3FF'], a: ['#FF8A3C', '#FF7AD0', '#CFFF4A', '#FFE04A', '#FF4A4A'] },
    C05: { n: 'Economía', c: '#00B8D4', on: '#0A0A0A', p: ['#00B8D4', '#00D1A7', '#B4F1F7', '#00B8D4', '#00596E', '*', '#00B8D4', '#2E8CFF'], a: ['#FFC83C', '#FFE45C', '#4A3CFF', '#FF6A2A', '#DFFF7A'] },
    C06: { n: 'Política', c: '#FF5A00', on: '#0A0A0A', p: ['#FF5A00', '#FF2E2E', '#FFD0B0', '#FF5A00', '#9A2200', '*', '#FF5A00', '#FF9A00'], a: ['#FF8AD8', '#FFE04A', '#3B4BFF', '#B8F0FF', '#8A2BFF'] }
  };
  function clDe(n) { return n === 2 ? 'C04' : n <= 6 ? 'C01' : n <= 11 ? 'C02' : n <= 16 ? 'C03' : n <= 20 ? 'C04' : n <= 25 ? 'C05' : 'C06'; }
  function kDe(n) { return n === 2 ? 0 : n === 1 ? 0 : n <= 6 ? n - 2 : n <= 11 ? n - 7 : n <= 16 ? n - 12 : n <= 20 ? n - 16 : n <= 25 ? n - 21 : n - 26; }

  /* mezcla en OKLab: los cruces de color no se ensucian */
  function lin(v) { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }
  function gam(v) { v = v <= .0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - .055; return Math.max(0, Math.min(255, Math.round(v * 255))); }
  function lab(h) {
    var r = lin(parseInt(h.substr(1, 2), 16)), g = lin(parseInt(h.substr(3, 2), 16)), b = lin(parseInt(h.substr(5, 2), 16));
    var l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
    return [.2104542553 * l + .793617785 * m - .0040720468 * s, 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s];
  }
  function rgb(L) {
    var l = Math.pow(L[0] + .3963377774 * L[1] + .2158037573 * L[2], 3), m = Math.pow(L[0] - .1055613458 * L[1] - .0638541728 * L[2], 3), s = Math.pow(L[0] - .0894841775 * L[1] - 1.291485548 * L[2], 3);
    return [gam(4.0767416621 * l - 3.3077115913 * m + .2309699292 * s), gam(-1.2684380046 * l + 2.6097574011 * m - .3413193965 * s), gam(-.0041960863 * l - .7034186147 * m + 1.707614701 * s)];
  }
  var LUT = {};
  function rampa(key, cols) {
    if (LUT[key]) return LUT[key];
    var L = cols.map(lab), n = L.length, css = [], px = new Uint8Array(256 * 3);
    for (var i = 0; i < 256; i++) {
      var x = i / 256 * n, a = Math.floor(x), f = x - a; f = f * f * (3 - 2 * f);
      var A = L[a % n], B = L[(a + 1) % n], c = rgb([A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f, A[2] + (B[2] - A[2]) * f]);
      css.push('rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')'); px[i * 3] = c[0]; px[i * 3 + 1] = c[1]; px[i * 3 + 2] = c[2];
    }
    return LUT[key] = { css: css, px: px, at: function (u) { return css[((Math.floor(u * 256) % 256) + 256) % 256]; } };
  }
  function rMT(n) {
    if (!n) return rampa('todas', ['#00C46A', '#FFB800', '#FF5A00', '#FF1F8E', '#6A4DFF', '#1F6BFF', '#00B8D4']);
    var c = CL[clDe(n)], k = kDe(n), p = c.p.map(function (x) { return x === '*' ? c.a[k] : x; });
    var g = p.splice(0, k); return rampa('m' + n, p.concat(g));
  }
  function rFuerte(n, claro) { /* el color del clúster vuelve entre cada tono: siempre manda */
    if (!n) return rMT(0); var c = CL[clDe(n)], k = kDe(n), p = c.p, B = c.c, q = claro ? [B, p[1], B, p[2], B, p[4], B, c.a[k], B, p[7], B, p[4]] : [B, p[1], B, p[4], B, p[7], B, c.a[k]];
    return rampa((claro ? 'l' : 'f') + n, q.concat(q.splice(0, k * 2)));
  }
  function sen(x) { return Math.sin(x); }
  function onda(x) { return .5 + .5 * Math.sin(x); }
  function suave(x) { return x * x * (3 - 2 * x); }
  function az(n) { var x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); }

  /* ================= A · CÁPSULAS =================
     Cada cápsula es un círculo que se desplaza y deja rastro; el color nuevo nace en su extremo. */
  function capsula(c, x0, y0, x1, y1, r, fase, vuelta, R, paso) {
    var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy), n = Math.max(1, Math.ceil(L / paso));
    for (var i = 0; i <= n; i++) {
      c.fillStyle = R.at(fase + vuelta * i / n); c.beginPath(); c.arc(x0 + dx * i / n, y0 + dy * i / n, r, 0, TAU); c.fill();
    }
    for (var j = 1; j < 9; j++) {
      c.fillStyle = R.at(fase + vuelta + .19 * suave(j / 8)); c.beginPath(); c.arc(x1, y1, r * (1 - j / 9), 0, TAU); c.fill();
    }
  }
  var CUANTAS = [5, 4, 6, 3, 7];
  function capsulas(c, w, h, t, mt, o) {
    o = o || {}; var R = rMT(o.todas ? 0 : mt), fam = o.fam != null ? o.fam : (mt - 1) % 6, k = kDe(mt), n = o.n || CUANTAS[k], v = o.v || 0;
    var s = t * .42, vert = fam === 1 || fam === 4, W = vert ? h : w, H = vert ? w : h;
    c.save();
    if (vert) { c.translate(w, 0); c.rotate(Math.PI / 2); }
    if (fam === 5) { c.translate(W / 2, H / 2); c.rotate(-.62); c.scale(.8, .8); c.translate(-W / 2, -H / 2); }
    var a = H / n, r = a / 2, m = W - a;
    for (var i = 0; i < n; i++) {
      if (o.hueco === i) continue;
      var y = a * (i + .5), q = i * 1.9 + mt * 1.37, b = onda(s * (1 + .13 * (i % 3)) + q); b = suave(b);
      b = Math.min(1, b + v * .1 * (i % 2 ? 1 : .5));
      var fase = t * .035 * (i % 2 ? 1 : -1) + i * .23 + mt * .11, dir = sen(s * .5 + q) > 0, x0, x1;
      if (fam === 0 || fam === 1) { var l = m * (.06 + .94 * b), c0 = W / 2 + sen(s * .7 + q) * (m - l) * .22; x0 = c0 - l / 2; x1 = c0 + l / 2; dir = i % 2 === 0; }
      else if (fam === 2) { var e = (i / (n - 1 || 1)); x0 = r + m * .5 * onda(s * .8 + e * 2.4); x1 = x0 + (W - r - x0) * (.12 + .88 * b); dir = true; }
      else if (fam === 3) { var l3 = m * (.08 + .92 * b); if (i % 2) { x0 = r; x1 = r + l3; } else { x0 = W - r; x1 = W - r - l3; } dir = true; }
      else if (fam === 4) {
        var cs = 2 + (i + k) % 2, u = 0; /* columnas partidas */
        var cortes = []; for (var j = 0; j < cs; j++) { cortes.push(.35 + onda(s * .9 + q + j * 2.1)); u += cortes[j]; }
        var x = 0; for (j = 0; j < cs; j++) { var seg = Math.max(a, cortes[j] / u * (W - a * 0)); if (j === cs - 1) seg = Math.max(a, W - x); capsula(c, x + r, y, Math.max(x + r, x + seg - r), y, r, fase + j * .31, .42, R, Math.max(2.5, a * .09)); x += seg; }
        continue;
      }
      else { var l5 = m * (.1 + .9 * b); x0 = r + (m - l5) * onda(s * .6 + q * 1.3); x1 = x0 + l5; dir = i % 2 === 0; }
      if (!dir) { var z = x0; x0 = x1; x1 = z; }
      capsula(c, x0, y, x1, y, r * (o.aire || 1), fase, .16 + .36 * Math.abs(x1 - x0) / W, R, Math.max(2.5, a * .085));
    }
    c.restore();
  }

  /* ================= B · PUNTOS =================
     Trama de puntos; cada megatendencia mueve el tamaño con una ecuación distinta. */
  var F = [
    function (x, y, t, k) { var d = Math.sqrt(x * x + y * y); return onda(d * (7 + 3 * k) - t * 1.5) * (1 - d * .42); },
    function (x, y, t, k) { var d = Math.sqrt(x * x + y * y), a = Math.atan2(y, x); return onda(a * (2 + k) + d * (6 + k) - t); },
    function (x, y, t, k) { var q = (Math.abs(x) + Math.abs(y)) * (5 + 1.6 * k); return onda(q - t * 1.2) * (.35 + .65 * onda((x - y) * (1.6 + k) + t * .6)); },
    function (x, y, t, k) { var d = Math.sqrt(x * x + y * y), a = Math.atan2(y, x) + t * .12, p = .32 + .5 * Math.abs(Math.cos(a * (1.5 + k))); return Math.max(0, Math.min(1, (p * (1.15 + .15 * sen(t)) - d) * 3.2 + .25)); },
    function (x, y, t, k) { var i = Math.floor((x + 1.2) * (4 + k)), e = onda(t * (.7 + az(i) * .8) + i * 2.3); return Math.max(.04, Math.min(1, (y + 1.25 - (1 - e) * 1.9) * 2)); },
    function (x, y, t, k) { return Math.pow(onda((x + y * (.5 + .4 * k)) * 5 - t * 1.1), 2.2) * (.45 + .55 * onda(y * 3 + t * .5)); },
    function (x, y, t, k) { var n = sen(x * 2.7 + t * .5) + sen(y * (2.1 + k) - t * .4) + sen((x + y) * 1.9 + t * .3) + sen(Math.sqrt(x * x + y * y + .1) * 4 - t * .6); return Math.max(0, Math.min(1, n * .28 + .45)); },
    function (x, y, t, k) { var g = 2 + k, i = Math.floor((x + 3) * g), j = Math.floor((y + 3) * g * .9); return .1 + .9 * suave(onda(t * .9 + az(i * 7 + j * 13) * TAU)); },
    function (x, y, t, k) { var s = 0; for (var i = 0; i < 2 + k; i++) { var q = t * (.4 + .12 * i) + i * 2.1, a = x - .62 * Math.cos(q), b = y - .8 * Math.sin(q * 1.3); s += .085 / (a * a + b * b + .02); } return Math.min(1, s); },
    function (x, y, t, k) { var c0 = sen(y * (2.4 + k) + t * .8) * .55; return Math.max(0, 1 - Math.abs(x - c0) * (1.5 + .3 * k)) * .95 + .06; }
  ];
  function puntos(c, w, h, t, mt, o) {
    o = o || {}; var R = rFuerte(o.todas ? 0 : mt), g = o.paso || 12, f = F[(mt - 1) % 10], k = Math.floor((mt - 1) / 10), v = o.v || 0;
    var nx = Math.floor(w / g), ny = Math.floor(h / g), ox = (w - (nx - 1) * g) / 2, oy = (h - (ny - 1) * g) / 2, e = Math.min(w, h) / 2;
    for (var j = 0; j < ny; j++) for (var i = 0; i < nx; i++) {
      var px = ox + i * g, py = oy + j * g, x = (px - w / 2) / e, y = (py - h / 2) / e, z = f(x, y, t, k);
      if (o.disco) { var d = Math.sqrt(x * x + y * y); if (d > 1) continue; }
      if (o.funde) z *= Math.min(1, (h - py) / (h * o.funde));
      var r = g * (.07 + .43 * Math.max(0, Math.min(1, z * (.9 + v * .25))));
      c.fillStyle = R.at(z * .34 + y * .12 + x * .06 + t * .02 + mt * .07); c.beginPath(); c.arc(px, py, r, 0, TAU); c.fill();
    }
  }

  /* ================= C · LUZ =================
     Campo de color de baja resolución (muy barato) visto a través de cinco vidrios distintos. */
  var G = [
    function (x, y, t) { return .5 * onda(y * 2.2 + sen(x * 2.1 + t * .5) * 1.1 + t * .3) + .5 * onda(x * 1.3 - t * .25); },
    function (x, y, t) { var a = x - .3 * sen(t * .4), b = y - .4 * Math.cos(t * .33); return Math.exp(-(a * a + b * b) * 1.5) + .35 * onda(y * 1.8 - t * .3); },
    function (x, y, t) { var d = Math.sqrt(x * x + y * y), a = Math.atan2(y, x); return onda(a + d * 2.6 - t * .45) * .7 + .3 * onda(d * 3 + t * .4); },
    function (x, y, t) { return onda(x * 1.6 + y * 2.4 + 1.3 * sen(y * 1.7 - t * .45) + t * .25); },
    function (x, y, t) { var a = x + .5 * sen(t * .31), b = y - .55, e = x - .45 * sen(t * .27 + 2), f = y + .6; return .85 * Math.exp(-(a * a + b * b) * 2) + .75 * Math.exp(-(e * e + f * f) * 1.7) + .1; },
    function (x, y, t) { return Math.abs(sen(y * 1.5 + 1.2 * sen(x * 1.4 + t * .35) - t * .2)) * .8 + .2 * onda(x * 3 + t * .5); }
  ];
  var bufs = {};
  function campo(nw, nh, t, mt, R, v) {
    var id = nw + 'x' + nh, b = bufs[id]; if (!b) { var q = document.createElement('canvas'); q.width = nw; q.height = nh; var x2 = q.getContext('2d'); b = bufs[id] = { el: q, c: x2, im: x2.createImageData(nw, nh) }; }
    var f = G[(mt - 1) % 6], d = b.im.data, p = R.px, i = 0, off = mt * .13 + t * .012;
    for (var y = 0; y < nh; y++) for (var x = 0; x < nw; x++) {
      var X = (x / nw - .5) * 2, Y = (y / nh - .5) * 2 * Math.min(1.7, nh / nw), z = f(X, Y, t, 0) * (.5 + v * .05) + off, u = z - Math.floor(z), n = Math.floor(u * 255) * 3;
      d[i++] = p[n]; d[i++] = p[n + 1]; d[i++] = p[n + 2]; d[i++] = 255;
    }
    b.c.putImageData(b.im, 0, 0); return b.el;
  }
  function luz(c, w, h, t, mt, o) {
    o = o || {}; var R = rFuerte(o.todas ? 0 : mt, true), k = kDe(mt), nw = o.fino || 48, nh = Math.max(8, Math.min(96, Math.round(nw * h / w)));
    var im = campo(nw, nh, t, mt, R, o.v || 0), i, n;
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    if (o.liso || k === 0) { c.drawImage(im, 1, 1, nw - 2, nh - 2, 0, 0, w, h); return; }
    if (k === 1) { n = o.n || 9; for (i = 0; i < n; i++) { c.drawImage(im, 1 + (nw - 2) * i / n * .72, 1, (nw - 2) * .28, nh - 2, w * i / n, 0, w / n + .6, h); } }
    else if (k === 2) { n = o.n || 11; for (i = 0; i < n; i++) { c.drawImage(im, 1, 1 + (nh - 2) * i / n * .74, nw - 2, (nh - 2) * .26, 0, h * i / n, w, h / n + .6); } }
    else if (k === 3) {
      n = o.n || 7; var M = Math.sqrt(w * w + h * h) / 2; c.drawImage(im, 1, 1, nw - 2, nh - 2, 0, 0, w, h);
      for (i = 0; i < n; i++) { var r = M * (1 - i / n), e = 1 + i * .16; c.save(); c.beginPath(); c.arc(w / 2, h * .46, r, 0, TAU); c.clip(); c.translate(w / 2, h * .46); c.rotate(i * .42); c.scale(e, e); var s = Math.max(w, h) * 1.25; c.drawImage(im, 1, 1, nw - 2, nh - 2, -s / 2, -s / 2, s, s); c.restore(); }
    } else {
      n = o.n || 10; c.save(); c.translate(w / 2, h / 2); c.rotate(-.7); var S = (w + h) * .78, a = S / n;
      for (i = 0; i < n; i++) c.drawImage(im, 1 + (nw - 2) * i / n * .7, 1, (nw - 2) * .3, nh - 2, -S / 2 + a * i, -S / 2, a + .6, S);
      c.restore();
    }
  }

  /* ================= B · DIAL =================
     30 megatendencias en una vuelta; un episodio ocupa 12 grados y el tiempo es giro. */
  function dial(c, o) {
    var cola = o.cola, i = cola.indexOf(o.mt), R = o.R, A = TAU / 30, g = o.grande, mem = o.mem;
    mem.p = mem.p || {}; for (var j = 0; j < 30; j++) { var m = cola[j], d = j - (i + o.frac); d = ((d + 15) % 30 + 30) % 30 - 15; if (mem.p[m] == null || Math.abs(d - mem.p[m]) > 29) mem.p[m] = d; else mem.p[m] += (d - mem.p[m]) * .14; }
    c.save(); c.translate(o.x, o.y); c.lineCap = 'butt';
    for (j = 0; j < 30; j++) {
      var n = cola[j], q = mem.p[n]; if (g && Math.abs(q) > 4.5) continue;
      var es = n === o.mt, a = q * A, col = CL[clDe(n)].c;
      c.save(); c.rotate(a); c.strokeStyle = col; c.lineWidth = o.gr || 5; c.beginPath(); c.moveTo(0, -R); c.lineTo(0, -R + (es ? o.largo * 1.5 : o.largo)); c.stroke();
      if (g) {
        c.fillStyle = o.tinta; c.globalAlpha = es ? 1 : .72; c.font = '15px GeistPixel'; c.textAlign = 'center'; c.fillText(('0' + n).slice(-2), 0, -R + o.largo * 1.5 + 18); c.globalAlpha = 1;
        for (var k = 1; k < 10; k++) { c.save(); c.rotate(A * k / 10); var ido = q + k / 10 <= 0 && es; c.strokeStyle = o.tinta; c.globalAlpha = ido ? 1 : .26; c.lineWidth = 1.4; c.beginPath(); c.moveTo(0, -R); c.lineTo(0, -R + (k === 5 ? 14 : 9)); c.stroke(); c.restore(); }
      }
      c.restore();
    }
    if (o.aguja) { c.strokeStyle = o.tinta; c.lineWidth = g ? 2 : 1.6; c.beginPath(); c.moveTo(0, -R - (g ? 12 : 7)); c.lineTo(0, -R + o.largo * (g ? 1.5 : 1)); c.stroke(); }
    c.restore();
  }
  function tramado(c, w, h, col) { /* velo de medio tono: el blanco sube en puntos */
    var g = 7, f = 0; c.fillStyle = col;
    for (var y = 0; y < h + g; y += g * .5, f++) { var u = y / h, r = g * Math.pow(u, 1.25) * 1.05; if (r < .3) continue; if (r > g * .72) { c.fillRect(0, y - g * .5, w, h - y + g); return; } for (var x = f % 2 ? g / 2 : 0; x <= w; x += g) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); } }
  }

  /* ---------- lienzos: un solo reloj de animación para todos ---------- */
  var vivos = [], quieto = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false }, corre = false, io = null;
  if (window.IntersectionObserver) io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.target.__mtc) e.target.__mtc.ve = e.isIntersecting; }); }, { rootMargin: '80px' });
  function cuadro(ms) {
    corre = false; if (!vivos.length) return;
    for (var i = 0; i < vivos.length; i++) {
      var L = vivos[i], el = L.el; if (!L.ve || !el.isConnected) continue;
      var desp = L.comp.r ? L.comp.r.despierto : false, cada = quieto.matches ? 500 : desp ? 15 : (L.lento || 66);
      if (ms - L.ms < cada) continue; L.ms = ms;
      var w = el.clientWidth, h = el.clientHeight; if (!w || !h) continue;
      var d = desp ? Math.min(2, window.devicePixelRatio || 1) : Math.min(1.5, window.devicePixelRatio || 1);
      if (d < 1.5 && !L.lento) d = 1.5;
      var W = Math.round(w * d), H = Math.round(h * d); if (el.width !== W || el.height !== H) { el.width = W; el.height = H; }
      var c = el.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h);
      L.fn(c, w, h, quieto.matches ? 7 : ms / 1000 + 40);
    }
    pedir();
  }
  function pedir() { if (!corre) { corre = true; requestAnimationFrame(cuadro); } }
  function lienzo(comp, clave, fn, lento) {
    comp.__l = comp.__l || {}; if (comp.__l[clave]) return comp.__l[clave];
    var L = null;
    return comp.__l[clave] = function (el) {
      if (L) { vivos.splice(vivos.indexOf(L), 1); if (io) io.unobserve(L.el); L = null; }
      if (el) { L = { el: el, fn: fn, comp: comp, ms: -999, ve: true, lento: lento }; el.__mtc = L; vivos.push(L); if (io) io.observe(el); pedir(); }
    };
  }

  /* ---------- textos y tiempos ---------- */
  function guion(mt) {
    var g = guion['g' + mt]; if (g) return g;
    /* el guion exacto de la voz; los segundos de cada palabra vienen medidos en su audio */
    var ps = D.guion[mt], pal = [], tp = D.tt[mt], i, ult = ps.length - 1, jin = D.jin[mt], cie = D.cie[mt];
    ps.forEach(function (p, n) { p.split(' ').forEach(function (w) { pal.push([w, n]); }); });
    /* frases cortas: cortan en punto, o en coma si ya van largas */
    var fr = [], ini = 0;
    function parte(a, b) {
      var n = b - a + 1, ch = 0; for (var i = a; i <= b; i++) ch += pal[i][0].length + 1;
      if (n <= 15 && ch <= 84) { fr.push([a, b]); return; }
      var m = (a + b - 1) / 2, mejor = 1e9, c = a; for (i = a + 2; i < b - 1; i++) { var k = Math.abs(i - m) - (/,$/.test(pal[i][0]) ? 5 : 0) - (/^(y|que|con|en|para|sino|pero|hasta|donde|quién|cómo|se|como|por|e|del?|and|but|or|of|to|in|for|with|from|that|which|who|as|by|than|on|at|because|while)$/i.test(pal[i + 1][0]) ? 2 : 0) + (/^(de|la|el|un|una|en|y|a|los|las|con|que|del|por|se|al|su|no|o|es|más|sin|lo|para|solo)$/i.test(pal[i][0]) ? 4 : 0); if (k < mejor) { mejor = k; c = i; } }
      parte(a, c); parte(c + 1, b);
    }
    for (i = 0; i < pal.length; i++) if (!pal[i + 1] || pal[i + 1][1] !== pal[i][1] || (/[.?:;]»?$/.test(pal[i][0]) && i - ini > 1)) { parte(ini, i); ini = i + 1; }
    var col = pal.findIndex(function (x) { return x[1] === ult; });
    return guion['g' + mt] = { ps: ps, pal: pal, t: tp, fr: fr, jin: jin, cie: cie, col: tp[col] };
  }
  function indice(g, t) { var a = 0, b = g.t.length; while (a < b) { var m = (a + b) >> 1; if (g.t[m] <= t) a = m + 1; else b = m; } return a - 1; }
  function trozo(g, a, b) { var s = []; for (var i = a; i <= b; i++) s.push(g.pal[i][0]); return s.join(' '); }
  function mmss(s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }

  /* ---------- reproductor ---------- */
  var CORTE = 'mp/paso.mp3?v=1';
  function Repro(comp, ini) {
    var me = this; me.comp = comp; me.despierto = false; me.audio = null; me.previo = null;
    me.orden = []; for (var i = 1; i <= 30; i++) me.orden.push(i);
    comp.state = { pan: ini.pan, modo: ini.modo, mt: ini.mt || 6, t: ini.suena ? 14.4 : 0, suena: !!ini.suena, azar: !!ini.azar, rep: 0, vel: 1, noche: 0, cola: me.orden.slice(), paso: 0, desde: 'ficha' };
    if (ini.azar) comp.state.cola = me.baraja(comp.state.mt);
  }
  Repro.prototype = {
    baraja: function (mt) { var r = this.orden.filter(function (x) { return x !== mt; }), s = 20261229 + mt; for (var i = r.length - 1; i > 0; i--) { s = (s * 1103515245 + 12345) % 2147483648; var j = s % (i + 1), z = r[i]; r[i] = r[j]; r[j] = z; } return [mt].concat(r); },
    monta: function () { var me = this; me.tic = setInterval(function () { me.late(); }, 100); },
    desmonta: function () { clearInterval(this.tic); if (this.audio) { this.audio.pause(); this.audio.src = ''; } },
    toca: function () { if (!this.despierto) { this.despierto = true; this.ult = Date.now(); } },
    set: function (o) { this.comp.setState(o); },
    dur: function (mt) { return D.dur[(mt || this.comp.state.mt) - 1]; },
    /* ---- audio real: un solo elemento para todo el sitio ---- */
    oido: function () {
      if (this.audio) return this.audio; var me = this, a = this.audio = MTC.au(), c = this.comp, esp = 0, muerto = 0;
      function quita() { clearTimeout(esp); clearTimeout(muerto); esp = muerto = 0; if (c.state.carga === 1) me.set({ carga: 0 }); }
      function espera() { if (!esp && !a.paused) esp = setTimeout(function () { esp = 0; if (c.state.suena && !c.state.paso && a.readyState < 3) { me.set({ carga: 1 }); clearTimeout(muerto); muerto = setTimeout(function () { muerto = 0; if (c.state.carga === 1) falla(); }, 25000); } }, 350); }
      function falla() { clearTimeout(esp); clearTimeout(muerto); esp = muerto = 0; if (!a.__f) return; if (a.__f === 'paso') { a.__f = ''; if (!c.state.paso && c.state.suena) me.acaba(); return; } a.__f = ''; if (!c.state.suena && !c.state.carga) return; MTC.cuenta('sin-audio', c.state.mt); me.set({ carga: 2, suena: false }); }
      a.addEventListener('loadedmetadata', function () { if (a.__k != null) { var k = a.__k; a.__k = null; if (k > 0) try { a.currentTime = k; } catch (e) { } } });
      a.addEventListener('waiting', espera); a.addEventListener('loadstart', espera); ['playing', 'canplay', 'canplaythrough'].forEach(function (x) { a.addEventListener(x, quita); }); a.addEventListener('error', falla);
      /* pausa que llega de fuera: audífonos, llamada, otra app */
      a.addEventListener('pause', function () { if (a.paused && !a.ended && a.__f && c.state.suena && !c.state.paso) me.set({ suena: false }); });
      a.addEventListener('play', function () { if (!c.state.suena && !c.state.paso && !a.paused && a.__f === MTC.archivo(c.state.mt)) me.set({ suena: true }); });
      a.addEventListener('timeupdate', function () { if (document.hidden) c.r.late(); }); a.addEventListener('ended', function () { if (a.__f === MTC.archivo(c.state.mt)) me.corte(); else if (a.__f === 'paso') { a.__f = ''; if (!c.state.paso && c.state.suena) me.acaba(); } });
      try { fetch(CORTE); } catch (e) { }
      return a;
    },
    lleva: function (t) { var a = this.audio; if (!a) return; if (a.readyState > 0) { a.__k = null; try { a.currentTime = t; } catch (e) { } } else a.__k = t; },
    /* sonido de corte entre episodios (30-12-2026): sale por el mismo elemento de audio, para que también suene con el teléfono bloqueado.
       Con la pantalla a la vista suena durante el paso; si no hay paso, primero el sonido y luego el episodio */
    corte: function () {
      var me = this, a = me.audio, c = me.comp, s = c.state, L = c.mias, suyas = s.soloM && L.length > 1 && L.indexOf(s.mt) >= 0;
      if (s.rep === 2 || (s.rep === 0 && (suyas ? L.indexOf(s.mt) === L.length - 1 : (s.azar ? s.cola : me.orden).indexOf(s.mt) === 29))) { me.acaba(); return; }
      function suena() { a.__f = 'paso'; a.__k = null; a.src = CORTE; a.defaultPlaybackRate = a.playbackRate = 1; var p = a.play(); if (p && p.catch) p.catch(function () { if (a.__f === 'paso') { a.__f = ''; if (!c.state.paso && c.state.suena) me.acaba(); } }); }
      if (quieto.matches || document.hidden || (!MTC.esc && s.pan !== 'player') || !MTC.abierto) { suena(); return; }
      me.acaba(); suena();
    },
    acaba: function () { var s = this.comp.state, L = this.comp.mias, suyas = s.soloM && L.length > 1 && L.indexOf(s.mt) >= 0; if (s.rep === 2) { this.busca(0); this.suenaReal(true); } else if (s.rep === 0 && (suyas ? L.indexOf(s.mt) === L.length - 1 : (s.azar ? s.cola : this.orden).indexOf(s.mt) === 29)) { this.set({ suena: false, t: 0 }); this.suenaReal(false); } else this.avanza(1, true); },
    late: function () {
      var s = this.comp.state, a = Date.now(), d = (a - (this.ult || a)) / 1000, u = this.audio, t; this.ult = a;
      if (!this.despierto || !s.suena || s.paso) return;
      if (this.fin && a > this.fin) { this.fin = 0; this.set({ suena: false, noche: 0 }); this.suenaReal(false); return; }
      if (MTC.suena6()) { if (!u || u.paused || u.ended || u.__k != null || u.readyState < 2 || u.__f !== MTC.archivo(s.mt)) return; t = u.currentTime; }
      else { t = s.t + d * s.vel; if (t >= this.dur() - .05) { this.acaba(); return; } }
      this.set({ t: Math.min(t, this.dur()) });
    },
    suenaReal: function (si) {
      var s = this.comp.state, me = this, a, f; if (!MTC.suena6()) return; a = this.oido(); if (!si) { a.pause(); return; }
      f = MTC.archivo(s.mt); if (a.__f !== f) { a.__f = f; a.__k = null; a.src = f; }
      if (Math.abs((a.__k != null ? a.__k : a.currentTime) - s.t) > .4 || a.ended) this.lleva(s.t);
      a.defaultPlaybackRate = a.playbackRate = s.vel; var p = a.play(); if (p && p.catch) p.catch(function (e) { if (e && e.name === 'NotAllowedError' && a.paused) me.set({ suena: false }); });
    },
    alterna: function () { this.toca(); var v = !this.comp.state.suena; this.comp.setState({ suena: v }, this.suenaReal.bind(this, v)); },
    pausaReal: function () { this.suenaReal(this.comp.state.suena); },
    busca: function (t) { this.toca(); t = Math.max(0, Math.min(this.dur() - 1, t)); var me = this; this.comp.setState({ t: t }, function () { if (me.audio && me.audio.__f === MTC.archivo(me.comp.state.mt)) me.lleva(t); }); },
    pon: function (mt, o) { this.toca(); var me = this, n = Object.assign({ mt: mt, t: 0, suena: true, paso: 0, carga: 0 }, o || {}); this.comp.setState(n, function () { me.suenaReal(n.suena); }); },
    vecino: function (d) { var s = this.comp.state, c = s.azar ? s.cola : this.orden, i = c.indexOf(s.mt); return c[(i + d + 30) % 30]; },
    avanza: function (d, solo) {
      this.toca(); var me = this, s = this.comp.state, n = this.vecino(d); if (s.paso) return;
      if (d < 0 && s.t > 4) { this.busca(0); return; }
      if (this.audio) this.audio.pause();
      if (quieto.matches || s.pan !== 'player') { this.pon(n, { suena: s.suena || !!solo }); return; }
      this.set({ paso: d }); setTimeout(function () { me.pon(n, { suena: s.suena || !!solo }); }, 620);
    },
    giro: function () { /* arrastrar el dial: 12 grados son un episodio */
      var me = this, ini = null; if (this._g) return this._g;
      return this._g = {
        baja: function (e) { me.toca(); var r = e.currentTarget.getBoundingClientRect(), s = me.comp.state; ini = { x: e.clientX, k: 390 / r.width, p: s.t / me.dur() }; try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) { } e.preventDefault(); if (me.audio) me.audio.pause(); },
        mueve: function (e) { if (!ini) return; var p = ini.p - (e.clientX - ini.x) * ini.k / 69; if (p < 0 || p >= 1) { var n = me.vecino(p < 0 ? -1 : 1); ini.x = e.clientX; ini.p = p < 0 ? .985 : 0; me.comp.setState({ mt: n, t: ini.p * me.dur(n) }); return; } me.comp.setState({ t: p * me.dur() }); },
        sube: function () { if (!ini) return; ini = null; me.pausaReal(); }
      };
    },
    azar: function (v) { this.toca(); this.set({ azar: v, cola: v ? this.baraja(this.comp.state.mt) : this.orden.slice() }); },
    voz: function () { var s = this.comp.state; if (!s.suena) return .15; return (+D.voz[s.mt].charAt(Math.floor(s.t * 8)) || 0) / 9; },
    /* valores comunes a las tres opciones */
    vals: function () {
      var me = this, s = this.comp.state, mt = s.mt, cl = CL[clDe(mt)], g = guion(mt), i = indice(g, s.t), du = this.dur(), sg = this.vecino(1), cs = CL[clDe(sg)], an = this.vecino(-1), ca = CL[clDe(an)];
      var p = i < 0 ? 0 : g.pal[i][1], fr = 0; while (fr < g.fr.length - 1 && g.fr[fr][1] < i) fr++;
      var F0 = g.fr[fr], base = 0, pars = g.ps.map(function (tx, n) {
        var k = tx.split(' ').length, a = base, b = base + k - 1; base += k;
        var hasta = Math.min(b, i);
        return { leido: hasta >= a ? trozo(g, a, Math.max(a, hasta)) + ' ' : '', falta: hasta < b ? trozo(g, Math.max(a, hasta + 1), b) : '', op: n === p ? 1 : n < p ? .66 : .9, ir: function () { me.busca(g.t[a]); } };
      });
      var abre = function (o) { me.toca(); me.set(Object.assign({ desde: s.pan === 'menu' || s.pan === 'ficha' ? s.pan : s.desde }, o)); };
      return {
        mt: mt, id: 'MT' + ('0' + mt).slice(-2), num: ('0' + mt).slice(-2), rotulo: 'MT' + ('0' + mt).slice(-2) + ' · ' + cl.n.toUpperCase(), nombre: D.es[mt - 1], img: D.img[mt - 1], def: D.texto['MT' + ('0' + mt).slice(-2)][mt === 6 ? 2 : 1], preg: D.texto['MT' + ('0' + mt).slice(-2)].slice(-1)[0], alt: 'Imagen de la megatendencia ' + D.es[mt - 1],
        color: cl.c, sobre: cl.on, cluster: cl.n, CLUSTER: cl.n.toUpperCase(), min: Math.round(du / 60) + ' MIN', t: s.t, dur: du, pct: s.t / du, pctw: (s.t / du * 100).toFixed(2) + '%', ya: mmss(s.t), falta: '-' + mmss(du - s.t), total: mmss(du),
        sig: D.es[sg - 1], sigId: 'MT' + ('0' + sg).slice(-2), sigNum: ('0' + sg).slice(-2), sigColor: cs.c, sigSobre: cs.on, sigMin: Math.round(D.dur[sg - 1] / 60) + ' MIN', ant: D.es[an - 1], antColor: ca.c,
        suena: s.suena, pausa: !s.suena, iconoTxt: s.suena ? 'Pausar' : 'Reproducir', azar: s.azar, enOrden: !s.azar, ordenTxt: s.azar ? 'AL AZAR' : 'EN ORDEN', pos: (s.azar ? s.cola : this.orden).indexOf(mt) + 1,
        rep: s.rep, repTxt: ['REPETIR: NO', 'REPETIR TODAS', 'REPETIR ESTA'][s.rep], repUno: s.rep === 2, repOp: s.rep ? 1 : .45, azarOp: s.azar ? 1 : .45, velTxt: MTC.len === 'en' ? s.vel + '×' : (s.vel + '×').replace('.', ','), nocheTxt: s.noche ? s.noche + '′' : '', noche: s.noche, sinNoche: !s.noche, nocheOp: s.noche ? 1 : .55,
        pars: pars, frLeido: i >= F0[0] ? trozo(g, F0[0], Math.min(i, F0[1])) + ' ' : '', frFalta: i < F0[1] ? trozo(g, Math.max(F0[0], i + 1), F0[1]) : '', frN: fr, frAntes: fr > 0 ? trozo(g, g.fr[fr - 1][0], g.fr[fr - 1][1]) : '', frAntes2: fr > 1 ? trozo(g, g.fr[fr - 2][0], g.fr[fr - 2][1]) : '',
        esMenu: s.pan === 'menu', esFicha: s.pan === 'ficha', esPlayer: s.pan === 'player', esLista: s.pan === 'lista', mini: s.pan === 'menu' && !!this.activo,
        mTexto: s.modo === 'texto', mPortada: s.modo === 'portada', mColor: s.modo === 'color', paso: s.paso,
        play: function () { me.activo = true; me.alterna(); }, sigue: function () { me.avanza(1); }, atras: function () { me.avanza(-1); }, mas15: function () { me.busca(s.t + 15); }, menos15: function () { if (s.t < 2) me.avanza(-1); else me.busca(s.t - 15); },
        mueve: function (e) { me.busca(+e.target.value / 1000 * du); }, rango: Math.round(s.t / du * 1000),
        ponOrden: function () { me.azar(false); }, ponAzar: function () { me.azar(true); }, cambiaOrden: function () { me.azar(!s.azar); }, repite: function () { me.toca(); me.set({ rep: (s.rep + 1) % 3 }); },
        veloz: function () { me.toca(); var v = [1, 1.25, 1.5, .8], n = v[(v.indexOf(s.vel) + 1) % 4]; me.set({ vel: n }); if (me.audio) me.audio.defaultPlaybackRate = me.audio.playbackRate = n; }, dormir: function () { me.toca(); var v = [0, 15, 30, 60]; var n = v[(v.indexOf(s.noche) + 1) % 4]; me.fin = n ? Date.now() + n * 60000 : 0; me.set({ noche: n }); },
        vTexto: function () { me.toca(); me.set({ modo: 'texto' }); }, vPortada: function () { me.toca(); me.set({ modo: 'portada' }); }, vColor: function () { me.toca(); me.set({ modo: 'color' }); },
        aLista: function () { abre({ pan: 'lista' }); }, aPlayer: function () { abre({ pan: 'player' }); }, aMenu: function () { abre({ pan: 'menu' }); }, aFicha: function () { abre({ pan: 'ficha' }); }, cierra: function () { me.toca(); me.activo = true; me.set({ pan: s.desde }); },
        abre1: function () { me.activo = true; if (s.suena) abre({ pan: 'player' }); else me.alterna(); },
        escuchaTodas: function () { me.activo = true; abre({ pan: 'player', modo: 'color', mt: s.mt, suena: true }); me.despierto = true; setTimeout(function () { me.pausaReal(); }, 0); },
        escucha: function () { me.activo = true; if (s.suena && me.despierto) { abre({ pan: 'player' }); } else { me.toca(); me.comp.setState({ suena: true, desde: 'ficha' }, function () { me.suenaReal(true); }); } },
        filas: (s.azar ? s.cola : this.orden).map(function (n, x) { var c = CL[clDe(n)]; return { n: n, num: ('0' + n).slice(-2), nombre: D.es[n - 1], min: mmss(D.dur[n - 1]), color: c.c, sobre: c.on, k: kDe(n), es: n === mt, no: n !== mt, largo: D.dur[n - 1], x: x, va: function () { me.activo = true; me.pon(n, { pan: 'player' }); } }; }),
        clus: ['C01', 'C02', 'C03', 'C04', 'C05', 'C06'].map(function (c, n) { return { n: CL[c].n, c: CL[c].c, id: 'C0' + (n + 1) + ' · 5 MT' }; })
      };
    }
  };
  window.MTC = { D: D, CL: CL, clDe: clDe, kDe: kDe, rMT: rMT, rFuerte: rFuerte, rampa: rampa, capsulas: capsulas, capsula: capsula, puntos: puntos, dial: dial, tramado: tramado, luz: luz, lienzo: lienzo, Repro: Repro, guion: guion, mmss: mmss };
})();
