/* Vista «Datos» dentro del MTC Player. Todo depende del segundo del episodio (t): se puede pausar, adelantar o retroceder. */
(function () {
'use strict';
var D = window.MTC_DATO, h = D.h, io = h.io, sal = h.sal, L = h.L, c1 = h.cl01, NE = h.NE, G2 = h.G2, G3 = h.G3, LI = h.LI, GA = '#8A8A8F';
/* x: segundo en que la voz dice cada dato (mismo orden que MT[n].x) · q: segundo de la pregunta */
var TI = { 6: { x: [113.5, 98.6, 131.2], q: 188.5 }, 9: { x: [118.2, 131, 140.4], q: 209.4 }, 16: { x: [108.3, 37.5, 51.8], q: 209.7 }, 2: { x: [111.8, 119.4, 138.4], q: 209.9 }, 24: { x: [47.8, 105.7, 150.2], q: 177 }, 26: { x: [55.5, 98, 120.5], q: 182.3 } };
function orden(n) { return [0, 1, 2].sort(function (a, b) { return TI[n].x[a] - TI[n].x[b]; }); }
var MED = { A: { y: 64, r: 112 }, B: { y: 64, hh: 104, cre: 24, s: 20, b: 166, ic: 34 }, E: { y: 64, hh: 48, cre: 0, s: 13, ic: 28 }, C: { y: 64, r: 110 }, D: { y: 64, hh: 108, r: 152, q: 362 } };
var Tg = { r: 17, n: 88, l: 19, lh: 26, g1: 20, g2: 18 }, Tl = { r: 13, n: 36, l: 14, lh: 18, g1: 11, g2: 10 }, Tc = { r: 13, n: 32, l: 14, lh: 18, g1: 10, g2: 10 }, Tb = { r: 13, n: 58, l: 16, lh: 21, g1: 13, g2: 13 }, Tz = { r: 13, n: 32, l: 14, lh: 18, g1: 11, g2: 11, nw: 128 }, Ep = { r: 13, n: 46, l: 15, lh: 19, g1: 9, g2: 10 }, Es = { r: 13, n: 28, l: 14, lh: 17, g1: 9, g2: 9 };
function mm(s) { return Math.floor(s / 60) + ':' + ('0' + Math.floor(s % 60)).slice(-2); }
function linea(x, X, y, w, a) { x.globalAlpha = 1; x.fillStyle = LI; x.fillRect(X, y, w * a, 1); }
function iconos(x, S, d, tt, n, f, extra) { f.n = n; h.grupo(x, S, Object.assign({ d: d }, extra || {}), tt, f); }
/* portada de la vista: icono y nombre mientras la voz describe la imagen */
function inicio(x, S, t, a, voz) {
  if (a <= 0) return; var e = sal(t / .8), M = S.M, P = par(M), E = S.E, w = E ? 74 : 112; x.globalAlpha = a * c1(t / .3 + .2);
  P.forEach(function (k, i) { var z = w * (.9 + .1 * sal((t - i * .15) / .8)) * (1 + .035 * voz), cx = 20 + w / 2 + i * (w + (E ? 20 : 26)), cy = E ? 112 : 146; x.fillStyle = i ? NE : S.c; x.beginPath(); h.icono(x, k, cx, cy, z); x.fill(); h.vena(x, k, cx, cy, z); });
  x.fillStyle = NE; h.fuente(x, E ? 30 : 40, 500, -.04); var Y = E ? 190 : 262, lh = E ? 32 : 42, n = h.texto(x, M.n, E ? 19 : 18, Y, E ? S.w - 40 : 316, lh); x.fillStyle = G2; h.fuente(x, E ? 15 : 17, 400, -.012); x.fillText(S.cl, 20, Y + n * lh - 10); x.globalAlpha = 1;
}
/* los dos iconos de la megatendencia: primero el del dato principal */
function par(M) { var r = [M.x[M.h].ic]; M.x.forEach(function (d) { if (r.indexOf(d.ic) < 0) r.push(d.ic); }); return r; }
function preg(x, S, tt, X, y, w, px, lh, max, Xt, a) { if (tt <= 0) return; x.globalAlpha = a == null ? 1 : a; x.fillStyle = S.c; h.iguala(x, X, y + 10, 30, sal(tt / .7)); x.globalAlpha = c1((tt - .35) / .4) * (a == null ? 1 : a); x.fillStyle = NE; h.pregunta(x, S.M.q, Xt, Xt === X ? y + 42 : y, w, px, lh, max); x.globalAlpha = 1; }

/* A · Uno a uno: el dato que se oye llena la pantalla y luego baja a su lugar en la lista */
function vA(x, S, t) {
  var o = S.o, T = S.T, W = S.W, up = 36 * (1 - io((t - S.cie + .4) / .8)), y0 = MED.A.y + up, r = MED.A.r, DU = 11, gr = -1;
  o.forEach(function (i, j) { var fin = Math.min(T.x[i] + DU, j < 2 ? T.x[o[j + 1]] : 1e9); if (t >= T.x[i] && t < fin) gr = j; });
  var pq = t >= T.q && t < Math.min(T.q + 8, S.cie - 1), full = gr >= 0 || pq, ini = gr >= 0 ? T.x[o[gr]] : pq ? T.q : 0, velo = 1;
  /* la lista se aparta mientras hay algo a pantalla completa */
  if (full) velo = 1 - c1((t - ini) / .3); else { var ult = -9; o.forEach(function (i, j) { var f = Math.min(T.x[i] + DU, j < 2 ? T.x[o[j + 1]] : 1e9); if (f <= t) ult = Math.max(ult, f); }); var fq = Math.min(T.q + 8, S.cie - 1); if (fq <= t) ult = Math.max(ult, fq); velo = c1((t - ult) / .4); }
  velo *= c1((t - S.j1) / .4);
  if (velo > 0) {
    o.forEach(function (i, j) {
      var d = S.M.x[i], y = y0 + r * j, F = h.rej(d.n, 20, y + 1, 72, 72, h.colsP(d.n), d.n > 10 ? .76 : .84), ya = t >= T.x[i] && gr !== j;
      if (ya) { x.save(); x.globalAlpha = velo; if (velo < 1 && !full) { F = F.map(function (p) { return [p[0], p[1], p[2] * sal(velo)]; }); } if (!full) iconos(x, S, d, 99, F.length, function (k) { return F[k]; }); else if (velo > .02) iconos(x, S, d, 99, F.length, function (k) { return [F[k][0], F[k][1], F[k][2] * velo]; }); x.restore(); h.bloque(x, d, 116, y, W - 96, velo, Tl, 9); }
      else { x.globalAlpha = velo; x.fillStyle = G3; h.sig(x, d.s, 20, y + 20, 32); x.fillStyle = NE; h.fuente(x, 20, 500, -.02); x.fillText(d.w, 116, y + 27); x.fillStyle = G2; h.fuente(x, 12, 400, .04, 'GeistPixel'); x.textAlign = 'right'; x.fillText(mm(T.x[i]), 20 + W, y + 25); x.textAlign = 'left'; x.globalAlpha = 1; }
    });
    var yq = y0 + r * 3, vq = velo * (1 - c1((t - S.cie + .5) / .4)); x.globalAlpha = velo; x.fillStyle = LI; x.fillRect(20, yq - 4, W, 1); x.globalAlpha = vq;
    if (t >= T.q && !pq) { x.globalAlpha = vq; x.fillStyle = S.c; h.iguala(x, 20, yq + 26, 32, 1); x.fillStyle = NE; h.pregunta(x, S.M.q, 116, yq + 14, W - 96, 18, 22, 3); }
    else { x.fillStyle = G3; h.iguala(x, 20, yq + 28, 32, 1); x.fillStyle = NE; h.fuente(x, 20, 500, -.02); x.fillText('La pregunta', 116, yq + 35); x.fillStyle = G2; h.fuente(x, 12, 400, .04, 'GeistPixel'); x.textAlign = 'right'; x.fillText(mm(T.q), 20 + W, yq + 33); x.textAlign = 'left'; } x.globalAlpha = 1;
  }
  if (gr >= 0) { var i = o[gr], d = S.M.x[i], tt = t - T.x[i], fin = Math.min(DU, gr < 2 ? T.x[o[gr + 1]] - T.x[i] : 99), hz = 236, yb = 92, yf = y0 + r * gr, n = d.n, G = n <= 10 && n > 0 ? h.rej(n, 20, yb, n === 6 ? 292 : W, hz, h.colsG(n), .84) : n ? h.rej(n, 20, yb, W, hz, h.colsG(n), .78) : h.rej(0, 20, yb + 10, 168, 168), F = h.rej(d.n, 20, yf + 1, 72, 72, h.colsP(n), n > 10 ? .76 : .84), s = fin - .75;
    iconos(x, S, d, tt, G.length, function (k) { var g = G[k], p = F[k], e = sal((tt - k / G.length * .5) / .65), m = io((tt - s) / .75); return [L(g[0], p[0], m), L(g[1] + (1 - e) * 24, p[1], m), L(g[2] * e, p[2], m)]; });
    h.bloque(x, d, 20, yb + hz + 34, W, c1((tt - .35) / .4) * (1 - c1((tt - s) / .25)), Tg, (tt - .7) / 1); }
  if (pq) { var tq = t - T.q, fi = Math.min(8, S.cie - 1 - T.q), a = 1 - c1((tq - fi + .3) / .3); preg(x, S, tq, 20, 150, W, 34, 39, 6, 20, a); }
  S.zonas = velo > .5 ? o.map(function (i, j) { return { y: y0 + r * j - 6, al: r - 4, X: 0, w: 336, t: T.x[i], n: S.M.x[i].w + ': ' + S.M.x[i].v + ' ' + S.M.x[i].l }; }).concat([{ y: y0 + r * 3, al: 76, X: 0, w: 336, t: T.q, n: 'La pregunta' }]) : [];
}
/* pregunta de la versión A a pantalla completa: el signo queda encima */

/* B · Siempre a la vista: manda el dato que se oye; los otros dos esperan debajo */
/* E · la misma vista B, compacta, para el celular acostado: la pregunta ocupa el lugar de los dos datos de espera */
function vB(x, S, t, E) {
  var o = S.o, T = S.T, W = S.W, M = S.M, a0 = t - S.j1, K = E ? MED.E : MED.B, Tp = E ? Ep : Tb, Ts = E ? Object.assign({ nw: S.w / 2 - 63 }, Es) : Tz, Kb = E ? D.cabeE(S.n, S.w).b : K.b, y = K.y, hh = K.hh + K.cre * (1 - io((t - S.cie + .6) / .8)), W2 = S.w - 40;
  if (a0 <= 0) return;
  var pasos = [[S.j1 - 9, [o[0], o[1], o[2]]], [T.x[o[1]], [o[1], o[0], o[2]]], [T.x[o[2]], [o[2], o[0], o[1]]]], ot = o.filter(function (i) { return i !== M.h; }); pasos.push([S.cie - .6, [M.h, ot[0], ot[1]]]);
  var k = 0; pasos.forEach(function (p, i) { if (t >= p[0]) k = i; }); var hoy = pasos[k][1], an = pasos[Math.max(0, k - 1)][1], m = k ? io((t - pasos[k][0]) / .8) : 1, mt = k ? c1((t - pasos[k][0] - .4) / .35) : 1, ms = k ? 1 - c1((t - pasos[k][0]) / .25) : 0;
  var cw = (W2 - 22) / 2, yS = y + hh + Kb, Xs = [0, 20, 20 + cw + 22], fq = 1 - c1((t - S.cie + .5) / .4), ve = E && t >= T.q ? 1 - c1((t - T.q) / .3) * fq : 1;
  o.forEach(function (i) {
    var d = M.x[i], n = d.n, F = n && n <= 14 ? h.rej(n, 20, y, W, hh, h.colsA(n), .84) : n ? h.rej(n, 20, y, W, hh, 20, .78) : h.rej(0, 20, y, hh, hh), p1 = hoy.indexOf(i), p0 = an.indexOf(i), en = function (p) { return p ? [Xs[p] + cw - 13, yS + K.ic] : null; }, N = F.length; if (p1 && ve <= 0) return;
    var f = function (q) { var e = sal((a0 - q / N * .5 - (p1 ? .35 + p1 * .15 : 0)) / .65) * (p1 ? ve : 1), P = function (p) { var s = en(p); return s ? [s[0], s[1], q ? 0 : 22] : F[q]; }, A = P(p0), B = P(p1); return [L(A[0], B[0], m), L(A[1], B[1], m) + (1 - e) * 18, L(A[2], B[2], m) * e]; };
    iconos(x, S, d, p1 ? 99 : k ? t - pasos[k][0] : a0, N, f, p1 ? { uno: 1 } : null); if (p1 && N > 0) { /* un solo icono, siempre en color */ var z = f(0); if (z[2] > 8 && m > .5) { x.fillStyle = S.c; x.beginPath(); h.icono(x, d.ic, z[0], z[1], z[2]); x.fill(); h.vena(x, d.ic, z[0], z[1], z[2]); } }
    (p0 === p1 ? [[p1, 1]] : [[p1, mt], [p0, ms]]).forEach(function (z) { var p = z[0], a = z[1] * c1((a0 - .4 - p * .15) / .4) * (p ? ve : 1); if (a <= 0) return; if (p) h.bloque(x, d, Xs[p], yS, cw, a, Ts, 9); else h.bloque(x, d, 20, y + hh + K.s, W2 - 10, a, Tp, k ? (t - pasos[k][0] - .3) / 1 : (a0 - .6) / 1); });
  });
  linea(x, 20, yS - (E ? 11 : 15), W2, io((a0 - .3) / .6)); var yq = yS + 118; if (!E) linea(x, 20, yq, W2, io((a0 - .5) / .6));
  if (t >= T.q && fq > 0) { if (E) preg(x, S, t - T.q - .25, 20, yS + 8, W2 - 50, 19, 23, 3, 70, fq); else preg(x, S, t - T.q, 20, yq + 20, W2 - 50, 20, 25, 3, 70, fq); }
  S.zonas = ve < .5 ? [] : [1, 2].map(function (p) { var i = hoy[p]; return { y: yS - 8, al: E ? 92 : 112, X: p === 1 ? 0 : Xs[2] - 11, w: S.w / 2, t: T.x[i], n: M.x[i].w + ': ' + M.x[i].v + ' ' + M.x[i].l }; });
}

/* D · panel más ancho que alto (iPad vertical): el dato que se oye a la izquierda; los otros dos, uno sobre otro, a la derecha */
var Us = { r: 15, n: 38, l: 16, lh: 21, g1: 12, g2: 12, nw: 150 }, Up = { r: 15, n: 66, l: 18, lh: 23, g1: 14, g2: 14 };
function vD(x, S, t) {
  var o = S.o, T = S.T, W = S.W, M = S.M, a0 = t - S.j1, y = MED.D.y, hh = MED.D.hh, W2 = S.w - 40;
  if (a0 <= 0) return;
  var pasos = [[S.j1 - 9, [o[0], o[1], o[2]]], [T.x[o[1]], [o[1], o[0], o[2]]], [T.x[o[2]], [o[2], o[0], o[1]]]], ot = o.filter(function (i) { return i !== M.h; }); pasos.push([S.cie - .6, [M.h, ot[0], ot[1]]]);
  var k = 0; pasos.forEach(function (p, i) { if (t >= p[0]) k = i; }); var hoy = pasos[k][1], an = pasos[Math.max(0, k - 1)][1], m = k ? io((t - pasos[k][0]) / .8) : 1, mt = k ? c1((t - pasos[k][0] - .4) / .35) : 1, ms = k ? 1 - c1((t - pasos[k][0]) / .25) : 0;
  var cw = (W2 - 40) / 2, Xs = [0, 60 + cw, 60 + cw], Ys = [0, y, y + MED.D.r]; W = cw - 10;
  o.forEach(function (i) {
    var d = M.x[i], n = d.n, F = n && n <= 14 ? h.rej(n, 20, y, W, hh, h.colsA(n), .84) : n ? h.rej(n, 20, y, W, hh, 20, .78) : h.rej(0, 20, y, hh, hh), p1 = hoy.indexOf(i), p0 = an.indexOf(i), en = function (p) { return p ? [Xs[p] + cw - 15, Ys[p] + 38] : null; }, N = F.length;
    var f = function (q) { var e = sal((a0 - q / N * .5 - (p1 ? .35 + p1 * .15 : 0)) / .65), P = function (p) { var s = en(p); return s ? [s[0], s[1], q ? 0 : 26] : F[q]; }, A = P(p0), B = P(p1); return [L(A[0], B[0], m), L(A[1], B[1], m) + (1 - e) * 18, L(A[2], B[2], m) * e]; };
    iconos(x, S, d, p1 ? 99 : k ? t - pasos[k][0] : a0, N, f, p1 ? { uno: 1 } : null); if (p1 && N > 0) { /* un solo icono, siempre en color */ var z = f(0); if (z[2] > 8 && m > .5) { x.fillStyle = S.c; x.beginPath(); h.icono(x, d.ic, z[0], z[1], z[2]); x.fill(); h.vena(x, d.ic, z[0], z[1], z[2]); } }
    (p0 === p1 ? [[p1, 1]] : [[p1, mt], [p0, ms]]).forEach(function (z) { var p = z[0], a = z[1] * c1((a0 - .4 - p * .15) / .4); if (a <= 0) return; if (p) h.bloque(x, d, Xs[p], Ys[p], cw, a, Us, 9); else h.bloque(x, d, 20, y + hh + 18, cw - 10, a, Up, k ? (t - pasos[k][0] - .3) / 1 : (a0 - .6) / 1); });
  });
  linea(x, Xs[1], Ys[2] - 17, cw, io((a0 - .3) / .6)); var fq = 1 - c1((t - S.cie + .5) / .4), yq = MED.D.q; if (t >= T.q && fq > 0) linea(x, 20, yq, W2, io((t - T.q) / .6) * fq);
  if (t >= T.q && fq > 0) preg(x, S, t - T.q, 20, yq + 17, W2 - 50, 20, 25, 2, 70, fq);
  S.zonas = [1, 2].map(function (p) { var i = hoy[p]; return { y: Ys[p] - 8, al: MED.D.r - 4, X: Xs[p] - 11, w: S.w / 2, t: T.x[i], n: M.x[i].w + ': ' + M.x[i].v + ' ' + M.x[i].l }; });
}

/* C · Lista y voz: arriba los tres datos, que se encienden al oírse; abajo, lo que dice la voz */
function vC(x, S, t) {
  var o = S.o, T = S.T, W = S.W, M = S.M, a0 = t - S.j1, y0 = MED.C.y, r = MED.C.r; if (a0 <= 0) return;
  o.forEach(function (i, j) {
    var d = M.x[i], y = y0 + r * j, F = h.rej(d.n, 20, y + 1, 70, 70, h.colsP(d.n), d.n > 10 ? .76 : .84), tt = t - T.x[i], on = c1(tt / .5), a = c1((a0 - .2 - j * .15) / .4), N = F.length;
    if (tt > 0) iconos(x, S, d, tt + .4, N, function (k) { var p = F[k], b = tt < 1.2 ? 1 + .22 * Math.sin(Math.PI * c1((tt - k / N * .5) / .6)) : 1; return [p[0], p[1], p[2] * b]; });
    else { x.fillStyle = G3; x.beginPath(); F.forEach(function (p, k) { var e = sal((a0 - j * .15 - k / N * .4) / .6); if (e > .03) h.icono(x, d.ic, p[0], p[1], p[2] * e); }); x.fill(); }
    if (on < 1) { x.save(); h.bloque2(x, d, 114, y, W - 94, a * (1 - on), Tc); x.restore(); } if (on > 0) h.bloque(x, d, 114, y, W - 94, a * on, Tc, (tt - .1) / 1);
  });
  linea(x, 20, y0 + r * 3 + 2, W, io((a0 - .3) / .6));
  var fq = 1 - c1((t - S.cie + .5) / .4), tq = t - T.q; if (tq > 0 && fq > 0) { x.globalAlpha = fq; preg(x, S, tq, 20, y0 + r * 3 + 26, W, 27, 32, 5, 20, fq); }
  S.zonas = o.map(function (i, j) { return { y: y0 + r * j - 8, al: r - 4, X: 0, w: 336, t: T.x[i], n: M.x[i].w + ': ' + M.x[i].v + ' ' + M.x[i].l }; });
}
/* mismo bloque, apagado: aún no se ha oído */
h.bloque2 = function (x, d, X, y, w, a, T) { if (a <= 0) return; x.globalAlpha = a; x.fillStyle = GA; var sw = h.sig(x, d.s, X, y + T.r * .37, T.r * .82); h.fuente(x, T.r, 500, -.01); x.fillText(d.w, X + sw + T.r * .5, y + T.r * .74); h.fuente(x, 100, 500, -.05); var aw = x.measureText(d.v).width / 100, z = Math.min(T.n, w / aw), yn = y + T.r * .74 + T.g1 + T.n * .71; x.save(); x.translate(X - z * .05, yn); x.scale(z / 100, z / 100); x.fillText(d.v, 0, 0); x.restore(); h.fuente(x, T.l, 400, -.012); h.texto(x, d.l, X, yn + T.g2 + T.l * .72, w, T.lh); x.globalAlpha = 1; };

/* vista E: con w de ancho, dónde empiezan los dos datos de espera y cuánto alto pide, según los renglones de las etiquetas de esta carta */
var rE, mE = {}; D.cabeE = function (n, w) {
  var k = n + '|' + Math.round(w), q = mE[k]; if (q || !D.hay(n)) return q || { b: 120, al: 250 }; rE = rE || document.createElement('canvas').getContext('2d');
  function ren(T, a) { return Math.max.apply(null, D.MT[n].x.map(function (d) { h.fuente(rE, T.l, 400, -.012); return h.parte(rE, d.l, a).length; })); }
  var a = ren(Ep, w - 50), c = ren(Es, (w - 62) / 2), b = MED.E.s + 96 + (a - 1) * Ep.lh; return mE[k] = { b: b, al: 6 + MED.E.hh + b + 63 + Math.max(1, c - 1) * Es.lh };
};
D.par = par; D.TI = TI; D.orden = orden; D.hay = function (n) { return !!TI[n]; };
/* donde empieza el bloque de cierre (logotipo, nota y fuentes) en cada versión */
D.yCierre = { A: 64 + 112 * 3 + 22, B: 64 + 104 + 166 + 118 + 16, C: 64 + 110 * 3 + 24 };
D.vista = function (x, V, n, w, t, g, voz) {
  var M = D.MT[n]; x.textAlign = 'left'; x.textBaseline = 'alphabetic'; x.globalAlpha = 1; if (!M || !TI[n]) return { zonas: [] };
  var S = { n: n, E: V === 'E', M: M, T: TI[n], o: orden(n), c: D.CL[M.c][1], cl: D.CL[M.c][0], w: w, W: w - 76, j0: g.jin[0], j1: g.jin[1], cie: g.cie[0], zonas: [] };
  inicio(x, S, t, 1 - c1((t - S.j0 + .3) / .4), voz || 0); if (t > S.j1) (V === 'A' ? vA : V === 'D' ? vD : V === 'B' || V === 'E' ? vB : vC)(x, S, t, V === 'E'); x.globalAlpha = 1; return S;
};
/* imagen para compartir: 1080 × 1920 */
D.tarjeta = function (V, n) { var c = document.createElement('canvas'); c.width = 1080; c.height = 1920; var y = c.getContext('2d'); y.scale(1080 / 390, 1080 / 390); D.pinta(y, D.escena(V === 'B' ? 'B' : 'A', n, 390 * 16 / 9), 99); return c; };
D.momentos = function (n, g) { var o = orden(n), T = TI[n]; return [['Inicio', .2], ['Jingle', g.jin[0] - 1.2], ['Datos', g.jin[1] - .2]].concat(o.map(function (i, j) { return ['Dato ' + (j + 1), T.x[i] - 1]; }), [['Pregunta', T.q - 1], ['Cierre', g.cie[0] - 1.2]]); };
})();
