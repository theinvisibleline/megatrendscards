/* Pantalla de indicadores con iconos · Megatrends Cards · fondo blanco */
(function () {
'use strict';
var K = .867, BL = '#FFFFFF', NE = '#0A0A0A', G2 = '#5C5C61', G3 = '#E2E2E5', LI = '#E6E6E8';
/* h: dato principal en la versión B */
var MT = {
 6: { n: 'Biodiversidad', c: 'C01', h: 0, f: 'IPBES 2019 · ONU, ODS 2026 · Kunming-Montreal 2022', x: [
  { s: '%', w: 'Hoy', v: '1 de 8', ic: 'ave', n: 8, a: 1, l: 'especies está amenazada: cerca de un millón' },
  { s: '▼', w: 'Baja', v: '0,745', k: .8, q: 80, ic: 'ave', n: 100, a: 74.5, l: 'Índice de la Lista Roja. En 1993 era 0,80' },
  { s: '▲', w: 'Tiene que subir', v: '30 %', ic: 'hoja', n: 100, a: 30, l: 'de tierra y mar conservados: la meta a 2030' }],
  z: 'Cada especie que desaparece es un hilo menos en una red que también nos sostiene.', q: '¿Cuánta vida podemos perder antes de que el sistema falle?' },
 9: { n: 'Salud pública', c: 'C02', h: 0, f: 'Organización Mundial de la Salud, datos de 2023', x: [
  { s: '%', w: 'Hoy', v: '73,3', k: 50, q: 50, ic: 'corazon', n: 100, a: 73.3, l: 'años de vida, en promedio. En 1950, menos de 50' },
  { s: '▼', w: 'Baja', v: '62,8', k: 73.3, q: 73.3, ic: 'corazon', n: 100, a: 62.8, l: 'años, si se cuentan solo los que se viven con salud' },
  { s: '%', w: 'Hoy', v: '74 %', ic: 'persona', n: 100, a: 74, l: 'de las muertes, por enfermedades no transmisibles' }],
  z: 'Ganamos años de vida, pero no todos son años sanos.', q: '¿Viviremos más años, o más años enfermos?' },
 16: { n: 'Soledad y nuevos hogares', c: 'C03', h: 2, f: 'Genus, 2024 · OMS, 2025 · Socius, 2021', x: [
  { s: '▲', w: 'Sube', v: '53 de 75', ic: 'casa', n: 75, a: 53, l: 'países con más hogares de una sola persona' },
  { s: '▼', w: 'Baja', v: '113 de 128', ic: 'casa', n: 128, a: 113, l: 'países con hogares cada vez más pequeños' },
  { s: '%', w: 'Hoy', v: '1 de 6', ic: 'persona', n: 6, a: 1, l: 'personas en el mundo se siente sola' }],
  z: 'El problema empieza cuando no hay nadie con quien contar.', q: '¿Con quién contamos cuando vivimos solos?' },
 2: { n: 'Transición energética', c: 'C04', h: 2, f: 'Ember, electricidad del mundo en 2025', x: [
  { s: '▲', w: 'Sube', v: '33,8 %', ic: 'rayo', n: 100, a: 33.8, l: 'de la electricidad sale de renovables' },
  { s: '▼', w: 'Baja', v: '33 %', ic: 'llama', n: 100, a: 33, l: 'sale del carbón, ya detrás de las renovables' },
  { s: '%', w: 'Hoy', v: '57 %', ic: 'llama', n: 100, a: 57, l: 'de la electricidad todavía sale de combustibles fósiles' }],
  z: 'La transición avanza, aunque todavía no desplaza lo suficiente.', q: '¿Qué tan rápido podemos dejar atrás el carbón, el petróleo y el gas?' },
 24: { n: 'Pobreza y nuevos horizontes', c: 'C05', h: 0, f: 'Banco Mundial, datos de 2024 y proyección a 2030', x: [
  { s: '▼', w: 'Baja', v: '4 → 1', q: 4, ic: 'persona', n: 10, a: 1, l: 'de cada 10 personas en pobreza extrema, de 1990 a hoy' },
  { s: '%', w: 'Hoy', v: '824', ic: 'persona', n: 100, a: 10.1, l: 'millones de personas: el 10,1 % de la humanidad' },
  { s: '%', w: 'Depende', v: '2030', ic: 'moneda', n: 0, l: 'algo menos pobreza extrema que hoy, o más, según cuánto crezcan los países' }],
  z: 'Lo que funcionó hasta aquí ya no alcanza.', q: '¿Bastará lo que nos trajo hasta aquí?' },
 26: { n: 'Poder político', c: 'C06', h: 0, f: 'V-Dem, informe de democracia 2026, datos de 2025', x: [
  { s: '%', w: 'Hoy', v: '74 %', ic: 'persona', n: 100, a: 74, l: 'de la población mundial vive en autocracias' },
  { s: '▼', w: 'Baja', v: '1978', ic: 'urna', n: 0, l: 'a ese nivel volvió la democracia liberal' },
  { s: '▲', w: 'Sube', v: '18', ic: 'urna', n: 179, a: 18, l: 'de 179 países avanzan hacia la democracia' }],
  z: 'La democracia rara vez cae de golpe: se vacía por dentro.', q: '¿Cuánta democracia puede perderse sin dejar de celebrar elecciones?' }
};
var CL = { C01: ['Planeta Tierra', '#00C46A'], C02: ['Demografía', '#FF1F8E'], C03: ['Sociedad', '#FFB800'], C04: ['Tecnología', '#1F6BFF'], C05: ['Economía', '#00B8D4'], C06: ['Política', '#FF5A00'] };
function cl01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function sal(t) { t = cl01(t); return 1 - Math.pow(1 - t, 4); }
function io(t) { t = cl01(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
function L(a, b, t) { return a + (b - a) * t; }
function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
function mez(a, b, t) { a = rgb(a); b = rgb(b); return '#' + a.map(function (v, i) { v = Math.sqrt(v * v * (1 - t) + b[i] * b[i] * t); return ('0' + Math.round(v).toString(16)).slice(-2); }).join(''); }
function fuente(x, px, peso, tr, fam) { if (!x.__mp) { x.__mp = 1; var f0 = x.fillText, m0 = x.measureText; x.fillText = function (s) { arguments[0] = MP_T(s); return f0.apply(x, arguments); }; x.measureText = function (s) { return m0.call(x, MP_T(s)); }; } x.font = (peso || 400) + ' ' + px + 'px ' + (fam || 'Geist') + ', sans-serif'; try { x.letterSpacing = (tr || 0) * px + 'px'; } catch (e) { } }
function parte(x, s, w) { var r = [], l = ''; s.split(' ').forEach(function (p) { var n = l ? l + ' ' + p : p; if (x.measureText(n).width > w && l) { r.push(l); l = p; } else l = n; }); r.push(l); if (r.length > 1 && r[r.length - 1].indexOf(' ') < 0) { var a = r[r.length - 2].split(' '); if (a.length > 2) { r[r.length - 1] = a.pop() + ' ' + r[r.length - 1]; r[r.length - 2] = a.join(' '); } } return r; }
function texto(x, s, X, Y, w, lh) { var r = parte(x, s, w); r.forEach(function (t, i) { x.fillText(t, X, Y + i * lh); }); return r.length; }
function forma(x, s, cx, cy, w) {
  var h = w * K, a = w / 2, b = h / 2;
  if (s === '▲') { x.moveTo(cx - a, cy + b); x.lineTo(cx, cy - b); x.lineTo(cx + a, cy + b); x.closePath(); }
  else if (s === '▼') { x.moveTo(cx - a, cy - b); x.lineTo(cx + a, cy - b); x.lineTo(cx, cy + b); x.closePath(); }
  else { x.rect(cx - a * .92, cy - b * .72, w * .92, h * .25); x.rect(cx - a * .92, cy + b * .22, w * .92, h * .25); }
}
/* símbolo sólido, alineado por la izquierda */
function sig(x, s, X, cy, w) { if (s === '%') { var A = x.textAlign; x.textAlign = 'left'; fuente(x, w * 1.2, 500, 0); x.fillText('%', X - w * .06, cy + w * .43); x.textAlign = A; return w * 1.12; } x.beginPath(); forma(x, s, X + w / 2, cy, w); x.fill(); return w; }
var IC = {
  hoja: function (x) { x.moveTo(.07, .95); x.bezierCurveTo(-.06, .42, .22, .05, .95, .05); x.bezierCurveTo(.97, .74, .62, 1.03, .16, .87); x.closePath(); },
  corazon: function (x) { x.moveTo(.5, .95); x.bezierCurveTo(-.22, .5, .02, .06, .28, .06); x.bezierCurveTo(.4, .06, .47, .14, .5, .22); x.bezierCurveTo(.53, .14, .6, .06, .72, .06); x.bezierCurveTo(.98, .06, 1.22, .5, .5, .95); x.closePath(); },
  persona: function (x) { x.moveTo(.71, .24); x.arc(.5, .24, .21, 0, 6.284); x.closePath(); x.moveTo(.1, .98); x.lineTo(.1, .88); x.bezierCurveTo(.1, .63, .28, .53, .5, .53); x.bezierCurveTo(.72, .53, .9, .63, .9, .88); x.lineTo(.9, .98); x.closePath(); },
  rayo: function (x) { x.moveTo(.6, .01); x.lineTo(.14, .57); x.lineTo(.45, .57); x.lineTo(.36, .99); x.lineTo(.86, .4); x.lineTo(.54, .4); x.closePath(); },
  casa: function (x) { x.moveTo(.5, .04); x.lineTo(.99, .48); x.lineTo(.86, .48); x.lineTo(.86, .96); x.lineTo(.6, .96); x.lineTo(.6, .64); x.lineTo(.4, .64); x.lineTo(.4, .96); x.lineTo(.14, .96); x.lineTo(.14, .48); x.lineTo(.01, .48); x.closePath(); },
  bandera: function (x) { x.rect(.1, .03, .1, .95); x.moveTo(.2, .07); x.lineTo(.95, .07); x.lineTo(.77, .34); x.lineTo(.95, .61); x.lineTo(.2, .61); x.closePath(); },
  ave: function (x) { x.moveTo(1, .27); x.lineTo(.83, .2); x.bezierCurveTo(.76, .03, .53, .04, .49, .26); x.bezierCurveTo(.44, .42, .3, .46, 0, .5); x.lineTo(.16, .64); x.bezierCurveTo(.26, .86, .62, .9, .76, .66); x.bezierCurveTo(.83, .54, .86, .44, .84, .35); x.closePath(); x.rect(.44, .78, .06, .2); x.rect(.58, .78, .06, .2); },
  llama: function (x) { x.moveTo(.52, .01); x.bezierCurveTo(.56, .27, .9, .4, .88, .68); x.bezierCurveTo(.86, .9, .69, .99, .5, .99); x.bezierCurveTo(.3, .99, .12, .88, .12, .65); x.bezierCurveTo(.12, .5, .22, .4, .27, .27); x.bezierCurveTo(.33, .4, .38, .45, .43, .44); x.bezierCurveTo(.5, .32, .44, .15, .52, .01); x.closePath(); },
  moneda: function (x) { x.moveTo(.98, .5); x.arc(.5, .5, .48, 0, 6.2832); x.closePath(); x.moveTo(.88, .5); x.arc(.5, .5, .38, 6.2832, 0, true); x.closePath(); x.moveTo(.8, .5); x.arc(.5, .5, .3, 0, 6.2832); x.closePath(); x.moveTo(.45, .34); x.lineTo(.45, .66); x.lineTo(.55, .66); x.lineTo(.55, .34); x.closePath(); },
  urna: function (x) { x.rect(.3, .02, .4, .36); x.rect(.02, .44, .96, .11); x.rect(.08, .6, .84, .38); }
};
function icono(x, k, cx, cy, w) { x.save(); x.translate(cx - w / 2, cy - w / 2); x.scale(w, w); IC[k](x); x.restore(); }
/* detalle en blanco cuando el icono es grande */
function vena(x, k, cx, cy, w) { var DE = window.MTC_DATO.h.DE; if (w < (DE && DE[k] ? 17 : 26)) return; x.save(); x.translate(cx - w / 2, cy - w / 2); x.scale(w, w); x.strokeStyle = BL; x.lineCap = 'round'; x.lineWidth = .045; x.beginPath(); if (DE && DE[k]) DE[k](x); else if (k === 'hoja') { x.moveTo(.13, .9); x.quadraticCurveTo(.34, .56, .66, .34); } else if (k === 'ave') { x.fillStyle = BL; x.moveTo(.715, .2); x.arc(.68, .2, .035, 0, 6.3); x.fill(); x.beginPath(); x.moveTo(.3, .56); x.bezierCurveTo(.42, .74, .58, .72, .64, .52); } else if (k === 'llama') { x.fillStyle = BL; x.moveTo(.51, .56); x.bezierCurveTo(.56, .68, .68, .72, .66, .83); x.bezierCurveTo(.64, .95, .38, .95, .36, .83); x.bezierCurveTo(.35, .73, .48, .68, .51, .56); x.fill(); x.beginPath(); } else if (k === 'urna') { x.lineWidth = .06; x.moveTo(.41, .2); x.lineTo(.48, .27); x.lineTo(.6, .13); } x.stroke(); x.restore(); }
/* rejilla pegada arriba a la izquierda, con aire entre iconos */
function rej(n, X, Y, W, H, cols, lleno) { if (!n) { var g = Math.min(W, H); return [[X + g / 2, Y + g / 2, g]]; } var f = Math.ceil(n / cols), p = Math.min(W / cols, H / f), o = [], w = p * (lleno || .74), px = cols > 1 ? Math.min((W - w) / (cols - 1), p * 1.5) : p, py = f > 1 ? Math.min((H - w) / (f - 1), p * 1.12) : p; if (!lleno) { px = Math.min(px, py * 1.5); } for (var i = 0; i < n; i++) o.push([X + w / 2 + px * (i % cols), Y + w / 2 + py * Math.floor(i / cols), w]); return o; }
function colsG(n) { return n <= 3 ? n : n <= 6 ? 3 : n <= 8 ? 4 : n <= 10 ? 5 : n <= 14 ? 7 : n === 75 || n === 100 || n === 65 ? 10 : n === 128 ? 16 : 20; }
function colsP(n) { return n <= 1 ? n : n === 2 ? 2 : n <= 4 ? 2 : n <= 9 ? 3 : n <= 14 ? 4 : n === 75 ? 9 : n === 65 ? 9 : n === 128 ? 12 : n === 179 ? 14 : 10; }
/* columnas de la fila ancha (dato principal) */
function colsA(n) { return n <= 6 ? n : n <= 14 ? Math.ceil(n / 2) : 20; }

function escena(V, mt, H) {
  var M = MT[mt], S = { V: V, mt: mt, H: H, M: M, c: CL[M.c][1], cl: CL[M.c][0], y0: V === 'C' ? 94 : 100, pie: H - 88, g: [] }, Z = S.pie - S.y0, ord = window.MTC_DATO.orden ? window.MTC_DATO.orden(mt) : [0, 1, 2]; if (V === 'B') { ord = [M.h].concat(ord.filter(function (i) { return i !== M.h; })); }
  S.E = V === 'A' ? { t: [.2, 3.6, 7, 10.4], sale: 3, une: 14, fin: 15.3 } : V === 'B' ? { t: [.2, 4.2, 6.2, 8.4], sale: 2.9, une: 8.4, fin: 10 } : { t: [.3, 2.7, 5.1, 7.5], sale: 99, une: 7.5, fin: 9.2 };
  S.hz = Math.min(236, Z - 246); S.ps = V === 'A' ? (Z - 100) / 3 : 0;
  ord.forEach(function (i, j) {
    var d = M.x[i], o = { d: d }, n = d.n, hz = S.hz;
    o.G = n <= 10 && n > 0 ? rej(n, 24, S.y0 + 34, n === 6 ? 300 : 342, hz, colsG(n), .84) : n ? rej(n, 24, S.y0 + 34, 342, hz, colsG(n), .78) : rej(0, 24, S.y0 + 44, 168, Math.min(168, hz - 20));
    if (V === 'A') { var y = S.y0 + S.ps * j; o.F = rej(n, 24, y + 1, 78, Math.min(78, S.ps - 26), colsP(n), n > 10 ? .76 : .84); o.b = { X: 130, y: y, w: 236 }; }
    else if (V === 'B') { if (!j) { S.hh = Math.max(64, Math.min(150, Z - 376)); o.F = n > 0 && n <= 14 ? rej(n, 24, S.y0, 342, S.hh, colsA(n), .84) : !n ? rej(0, 24, S.y0, S.hh, S.hh) : rej(n, 24, S.y0, 342, S.hh, 20, .78); o.b = { X: 24, y: S.y0 + S.hh + 22, w: 342 }; } else { var X = j === 1 ? 24 : 207; o.b = { X: X, y: S.y0 + S.hh + 175, w: 159 }; o.F = [[X + 146, o.b.y + 35, 22]]; o.uno = 1; } }
    else { var cx = j % 2 ? 211 : 24, rh = Z / 2, cy = S.y0 + Math.floor(j / 2) * rh; o.F = rej(n, cx, cy + 34, n && n <= 10 ? 120 : 92, rh - 169, n === 8 ? 4 : n === 10 ? 5 : n <= 6 && n ? 3 : n === 128 ? 14 : colsP(n), n > 10 ? .76 : .84); o.b = { X: cx, y: cy, w: 155 }; }
    S.g.push(o);
  });
  return S;
}
function cuenta(d, t) { if (d.k == null) return d.v; var fin = parseFloat(d.v.replace(',', '.')), dec = (d.v.split(',')[1] || '').length; return t >= 1 ? d.v : L(d.k, fin, io(t)).toFixed(dec).replace('.', ','); }
/* bloque de texto: rótulo, cifra y explicación; siempre las mismas distancias */
function bloque(x, d, X, y, w, a, T, tc) {
  if (a <= 0) return; x.globalAlpha = a; x.fillStyle = NE; var sw = sig(x, d.s, X, y + T.r * .37, T.r * .82); fuente(x, T.r, 500, -.01); x.fillText(d.w, X + sw + T.r * .5, y + T.r * .74);
  fuente(x, 100, 500, -.05); var aw = x.measureText(d.v).width / 100, z = Math.min(T.n, (T.nw || w) / aw), yn = y + T.r * .74 + T.g1 + T.n * .71; x.save(); x.translate(X - z * .05, yn); x.scale(z / 100, z / 100); x.fillText(cuenta(d, tc), 0, 0); x.restore();
  x.fillStyle = G2; fuente(x, T.l, 400, -.012); texto(x, d.l, X, yn + T.g2 + T.l * .72, w, T.lh); x.globalAlpha = 1;
}
var TG = { r: 18, n: 92, l: 20, lh: 27, g1: 22, g2: 20 }, TA = { r: 13, n: 40, l: 15, lh: 20, g1: 13, g2: 12 }, TH = { r: 13, n: 60, l: 16, lh: 21, g1: 13, g2: 13 }, TC = { r: 13, n: 34, l: 14, lh: 18, g1: 13, g2: 12 };
function grupo(x, S, o, t, pos, esc) {
  /* pos(i, r) → [x, y, w]; el color marca lo que cuenta el dato */
  var d = o.d, ca = [[], [], []], n = pos.n, ll = cl01((t - .7) / 1), pr = d.q, lim = pr == null ? d.a * ll : L(pr, d.a, io(ll));
  for (var i = 0; i < n; i++) { var p = pos(i); if (p[2] < .4) continue; ca[!d.n || o.uno && esc || i < Math.floor(lim + .5) ? 0 : pr != null && i < Math.max(pr, d.a) ? 1 : 2].push(p); }
  ca.forEach(function (l, k) { x.fillStyle = [S.c, mez(S.c, BL, .62), G3][k]; x.beginPath(); l.forEach(function (p) { icono(x, d.ic, p[0], p[1], p[2]); }); x.fill(); l.forEach(function (p) { vena(x, d.ic, p[0], p[1], p[2]); }); });
}
function logo(x, H, sy) {
  x.strokeStyle = x.fillStyle = NE; x.lineWidth = 1; x.beginPath(); if (x.roundRect) x.roundRect(24.500, H - 54.500, 23, 30, 4); else x.rect(24.500, H - 54.500, 23, 30); x.stroke();
  x.textAlign = 'center'; fuente(x, 9, 400, .04, 'RF'); x.fillText('MT', 36.300, H - 41.500); x.textAlign = 'left'; x.fillText('C', 29.200, H - 30.500);
  if (sy === '%') { x.textAlign = 'center'; fuente(x, 8, 400, 0, 'RF'); x.fillText('%', 40.600, H - 30.800); x.textAlign = 'left'; } else { x.beginPath(); forma(x, sy, 40.600, H - 33.700, 6.600); x.fill(); }
  fuente(x, 11, 400, .04, 'RF'); x.fillText('MEGATRENDS CARDS', 59, H - 35.500); x.fillStyle = G2; fuente(x, 12, 400, -.005); x.textAlign = 'right'; x.fillText('megatrends.cards', 366, H - 35.500); x.textAlign = 'left';
}
function iguala(x, X, cy, w, e) { var h = w * K; x.fillRect(X - 400 * (1 - e), cy - h * .36, w, h * .25); x.fillRect(X + 400 * (1 - e), cy + h * .11, w, h * .25); }
function pregunta(x, s, X, y, w, px, lh, max) { fuente(x, px, 500, -.03); while (parte(x, s, w).length > max && px > 15) { px -= 1; lh -= 1.2; fuente(x, px, 500, -.03); } return texto(x, s, X, y + px * .74, w, lh); }

function pinta(x, S, t) {
  var M = S.M, V = S.V, E = S.E, H = S.H, j, ju = 0; for (j = 0; j < 4; j++) if (t >= E.t[j]) ju = j; var sy = ju > 2 ? '=' : S.g[ju].d.s;
  x.textBaseline = 'alphabetic'; x.textAlign = 'left'; x.globalAlpha = 1; x.fillStyle = BL; x.fillRect(0, 0, 390, H);
  x.fillStyle = NE; fuente(x, 20, 500, -.025); x.fillText(M.n, 24, 43); x.fillStyle = G2; fuente(x, 13, 400, -.005); x.fillText(S.cl, 24, 63); fuente(x, 13, 400, 0, 'GeistPixel'); x.textAlign = 'right'; x.fillText('MT' + ('0' + S.mt).slice(-2), 366, 42); x.textAlign = 'left';
  (V === 'A' ? lista : V === 'B' ? principal : cuadro)(x, S, t, ju);
  var ff = cl01((t - E.fin + .5) / .5); if (ff > 0) { x.globalAlpha = ff; x.fillStyle = G2; fuente(x, 10, 400, 0); x.fillText(M.f, 24, H - 70); x.globalAlpha = 1; }
  logo(x, H, sy);
}
/* pantalla grande de un dato: iconos arriba, texto abajo */
function grande(x, S, o, t, sale, hacia) {
  var n = o.G.length, a = cl01((t - .35) / .4) * (1 - cl01((t - sale) / .25)), f = function (i) { var g = o.G[i], e = sal((t - i / n * .5) / .65), h = hacia(i), m = io((t - sale - i / n * .12) / .75), w = g[2] * e; return [L(g[0], h[0], m), L(g[1] + (1 - e) * 24, h[1], m), L(w, h[2], m)]; }; f.n = n; grupo(x, S, o, t, f);
  bloque(x, o.d, 24, S.y0 + 34 + S.hz + 28, 342, a, TG, (t - .7) / 1);
}
/* A · lista: cada dato a pantalla completa y al final la lista */
function lista(x, S, t) {
  var E = S.E, M = S.M, U = io((t - E.une) / 1), j, y = S.y0 + 7, au = 1 - cl01((t - E.une) / .3);
  if (au > 0) for (j = 0; j < 4; j++) { x.globalAlpha = au; x.fillStyle = t >= E.t[j] ? NE : '#C9C9CD'; sig(x, j < 3 ? S.g[j].d.s : '=', 24 + j * 30, y, 13); } x.globalAlpha = 1;
  S.g.forEach(function (o, j) {
    var tt = t - E.t[j]; if (tt <= 0) return; if (t < E.une) grande(x, S, o, tt, E.sale, function () { return [30 + j * 30, y, 0]; });
    else { var f = function (i) { var p = o.F[i], e = sal((t - E.une - j * .12 - i / o.F.length * .3) / .7); return [L(30 + j * 30, p[0], e), L(y, p[1], e), p[2] * e]; }; f.n = o.F.length; grupo(x, S, o, 99, f); bloque(x, o.d, o.b.X, o.b.y, o.b.w, cl01((t - E.une - .35 - j * .12) / .4), TA, 9); }
  });
  var tt = t - E.t[3]; if (tt > 0 && t < E.une) { var a = cl01((tt - .5) / .4) * (1 - cl01((t - E.une + .3) / .3)); x.fillStyle = S.c; x.globalAlpha = 1 - cl01((t - E.une + .3) / .3); iguala(x, 24, S.y0 + 84, 64, sal(tt / .8)); x.globalAlpha = a; x.fillStyle = NE; var n = pregunta(x, M.q, 24, S.y0 + 142, 342, 36, 41, 5); x.fillStyle = G2; fuente(x, 18, 400, -.015); texto(x, M.z, 24, S.y0 + 142 + n * 41 + 34, 330, 25); x.globalAlpha = 1; }
  var c = cl01((t - E.une - .75) / .4); if (c > 0) { var yc = S.y0 + S.ps * 3; x.globalAlpha = c; x.fillStyle = LI; x.fillRect(24, yc - 4, 342, 1); x.fillStyle = S.c; iguala(x, 24, yc + 34, 34, 1); x.fillStyle = NE; pregunta(x, M.q, 130, yc + 20, 236, 20, 25, 3); x.globalAlpha = 1; }
}
/* B · principal: un dato manda, dos acompañan y la pregunta cierra */
function principal(x, S, t) {
  var E = S.E, M = S.M, o = S.g[0], t0 = t - E.t[0], m = io((t0 - E.sale) / .9); if (t0 > 0) { var n = o.G.length, f = function (i) { var g = o.G[i], h = o.F[i], e = sal((t0 - i / n * .5) / .65), k = io((t0 - E.sale - i / n * .12) / .85); return [L(g[0], h[0], k), L(g[1] + (1 - e) * 24, h[1], k), L(g[2] * e, h[2], k)]; }; f.n = n; grupo(x, S, o, t0, f); bloque(x, o.d, 24, S.y0 + 34 + S.hz + 28, 342, cl01((t0 - .35) / .4) * (1 - cl01((t0 - E.sale) / .25)), TG, (t0 - .7) / 1); bloque(x, o.d, 24, o.b.y, 342, cl01((t0 - E.sale - .6) / .4), TH, 9); }
  var yl = S.y0 + S.hh + 156; if (t > E.t[1] - .1) { x.fillStyle = LI; x.fillRect(24, yl, 342 * io((t - E.t[1] + .1) / .6), 1); }
  [1, 2].forEach(function (j) { var q = S.g[j], tt = t - E.t[j]; if (tt <= 0) return; var e = sal(tt / .6), f = function () { return [q.F[0][0], q.F[0][1], q.F[0][2] * e]; }; f.n = 1; grupo(x, S, q, 99, f, 1); bloque(x, q.d, q.b.X, q.b.y, q.b.w, cl01(tt / .4), { r: 13, n: 34, l: 14, lh: 18, g1: 13, g2: 12, nw: 130 }, (tt - .2) / 1); });
  var c = t - E.t[3]; if (c > 0) { var yc = yl + 148; x.fillStyle = LI; x.fillRect(24, yc - 4, 342 * io(c / .6), 1); x.fillStyle = S.c; iguala(x, 24, yc + 27, 28, sal(c / .7)); x.globalAlpha = cl01((c - .4) / .4); x.fillStyle = NE; pregunta(x, M.q, 70, yc + 17, 296, 20, 25, 2); x.globalAlpha = 1; }
}
/* C · cuadro: cuatro casillas, una por símbolo, como el logotipo */
function cuadro(x, S, t) {
  var E = S.E, M = S.M, rh = (S.pie - S.y0) / 2, e0 = io(t / .8); x.fillStyle = LI; x.fillRect(195, S.y0 + rh - 14 - (rh - 14) * e0, 1, (rh * 2 - 22) * e0 > 0 ? (rh - 14) * e0 + (rh - 14) * e0 : 0); x.fillRect(195 - 171 * e0, S.y0 + rh - 14, 342 * e0, 1);
  S.g.forEach(function (o, j) { var tt = t - E.t[j]; if (tt <= 0) return; var n = o.F.length, f = function (i) { var p = o.F[i], e = sal((tt - i / n * .55) / .6); return [p[0], p[1] + (1 - e) * 14, p[2] * e]; }; f.n = n; grupo(x, S, o, tt, f); bloque(x, o.d, o.b.X, o.b.y, o.b.w, 0, TC, 1); var a = cl01(tt / .35); x.globalAlpha = a; x.fillStyle = NE; var sw = sig(x, o.d.s, o.b.X, o.b.y + 5, 12); fuente(x, 13, 500, -.01); x.fillText(o.d.w, o.b.X + sw + 7, o.b.y + 9.600);
    a = cl01((tt - .3) / .4); if (a > 0) { x.globalAlpha = a; fuente(x, 100, 500, -.05); var aw = x.measureText(o.d.v).width / 100, z = Math.min(38, 153 / aw), yn = o.b.y + rh - 92; x.save(); x.translate(o.b.X - z * .05, yn); x.scale(z / 100, z / 100); x.fillText(cuenta(o.d, (tt - .7) / 1), 0, 0); x.restore(); x.fillStyle = G2; fuente(x, 14, 400, -.012); texto(x, o.d.l, o.b.X, yn + 22, o.b.w, 18); } x.globalAlpha = 1; });
  var c = t - E.t[3]; if (c > 0) { var X = 211, y = S.y0 + rh; x.fillStyle = S.c; iguala(x, X, y + 6, 30, sal(c / .7)); x.globalAlpha = cl01((c - .4) / .4); x.fillStyle = NE; pregunta(x, M.q, X, y + 34, 157, 20, 25, 7); x.globalAlpha = 1; }
}
Object.keys(MT).forEach(function (k) { MT[k].x.forEach(function (d) { d.v = d.v.replace(' %', '\u00a0%'); d.l = d.l.replace(/(\d) %/g, '$1\u00a0%'); }); });
window.MTC_DATO = { h: { K: K, NE: NE, G2: G2, G3: G3, LI: LI, BL: BL, sal: sal, io: io, L: L, cl01: cl01, mez: mez, fuente: fuente, parte: parte, texto: texto, sig: sig, icono: icono, vena: vena, rej: rej, colsG: colsG, colsP: colsP, colsA: colsA, bloque: bloque, grupo: grupo, iguala: iguala, pregunta: pregunta, IC: IC }, MT: MT, CL: CL, escena: escena, pinta: pinta };
})();
