/* iconos de las 24 megatendencias restantes: silueta llena (todo gira en el mismo sentido; los huecos, al revés) */
(function () {
'use strict';
var IC = MTC_DATO.h.IC, DE = MTC_DATO.h.DE = {}, P2 = 6.2832;
function re(x, a, b, w, h) { x.moveTo(a, b); x.lineTo(a + w, b); x.lineTo(a + w, b + h); x.lineTo(a, b + h); x.closePath(); }
function ho(x, a, b, w, h) { x.moveTo(a, b); x.lineTo(a, b + h); x.lineTo(a + w, b + h); x.lineTo(a + w, b); x.closePath(); }
function ci(x, a, b, r) { x.moveTo(a + r, b); x.arc(a, b, r, 0, P2); x.closePath(); }
function ch(x, a, b, r) { x.moveTo(a + r, b); x.arc(a, b, r, P2, 0, true); x.closePath(); }
function rr(x, a, b, w, h, r) { x.moveTo(a + r, b); x.lineTo(a + w - r, b); x.arc(a + w - r, b + r, r, -P2 / 4, 0); x.lineTo(a + w, b + h - r); x.arc(a + w - r, b + h - r, r, 0, P2 / 4); x.lineTo(a + r, b + h); x.arc(a + r, b + h - r, r, P2 / 4, P2 / 2); x.lineTo(a, b + r); x.arc(a + r, b + r, r, P2 / 2, P2 * .75); x.closePath(); }
function po(x, p) { var s = 0, i, n = p.length; for (i = 0; i < n; i++) { var q = p[(i + 1) % n]; s += p[i][0] * q[1] - q[0] * p[i][1]; } if (s < 0) p = p.slice().reverse(); x.moveTo(p[0][0], p[0][1]); for (i = 1; i < n; i++) x.lineTo(p[i][0], p[i][1]); x.closePath(); }
function li(x, a, b, c, d, w) { var l = Math.hypot(c - a, d - b), u = -(d - b) / l * w / 2, v = (c - a) / l * w / 2; po(x, [[a + u, b + v], [c + u, d + v], [c - u, d - v], [a - u, b - v]]); }
function el(x, a, b, p, q, g) { x.moveTo(a + p * Math.cos(g || 0), b + p * Math.sin(g || 0)); x.ellipse(a, b, p, q, g || 0, 0, P2); x.closePath(); }
function s(x, p) { x.moveTo(p[0], p[1]); for (var i = 2; i < p.length; i += 2) x.lineTo(p[i], p[i + 1]); }
Object.assign(IC, {
  termometro: function (x) { rr(x, .33, .01, .3, .75, .15); ci(x, .48, .76, .23); ho(x, .445, .14, .07, .4); re(x, .7, .12, .18, .06); re(x, .7, .27, .12, .06); re(x, .7, .42, .18, .06); },
  globo: function (x) { ci(x, .5, .5, .48); },
  gota: function (x) { x.moveTo(.5, .01); x.bezierCurveTo(.58, .22, .87, .42, .87, .65); x.bezierCurveTo(.87, .86, .7, .99, .5, .99); x.bezierCurveTo(.3, .99, .13, .86, .13, .65); x.bezierCurveTo(.13, .42, .42, .22, .5, .01); x.closePath(); },
  espiga: function (x) { re(x, .465, .3, .07, .69); el(x, .5, .13, .085, .13); [.32, .51, .7].forEach(function (y) { el(x, .32, y, .075, .15, -.7); el(x, .68, y, .075, .15, .7); }); },
  nube: function (x) { ci(x, .27, .6, .23); ci(x, .52, .42, .28); ci(x, .76, .6, .22); re(x, .27, .6, .49, .23); },
  botella: function (x) { rr(x, .28, .32, .44, .67, .1); po(x, [[.4, .16], [.6, .16], [.72, .42], [.28, .42]]); rr(x, .37, .01, .26, .11, .03); },
  mayor: function (x) { ci(x, .36, .16, .155); rr(x, .14, .37, .42, .62, .17); rr(x, .76, .44, .08, .55, .03); rr(x, .58, .44, .26, .08, .03); },
  chupete: function (x) { ci(x, .5, .75, .23); ch(x, .5, .75, .13); rr(x, .08, .4, .84, .18, .09); ci(x, .5, .17, .16); po(x, [[.4, .2], [.6, .2], [.64, .44], [.36, .44]]); },
  mujer: function (x) { ci(x, .5, .14, .135); po(x, [[.38, .31], [.62, .31], [.88, .74], [.12, .74]]); re(x, .33, .72, .13, .27); re(x, .54, .72, .13, .27); },
  aros: function (x) { ci(x, .32, .55, .31); ch(x, .32, .55, .21); ci(x, .68, .55, .31); ch(x, .68, .55, .21); },
  edificio: function (x) { re(x, .06, .34, .4, .65); re(x, .52, .03, .42, .96); [.44, .62, .8].forEach(function (y) { ho(x, .14, y, .09, .09); ho(x, .29, y, .09, .09); }); [.13, .31, .49, .67].forEach(function (y) { ho(x, .6, y, .09, .09); ho(x, .77, y, .09, .09); }); },
  maleta: function (x) { rr(x, .05, .27, .9, .67, .1); rr(x, .32, .07, .36, .26, .06); ho(x, .4, .15, .2, .12); },
  libro: function (x) { po(x, [[.5, .2], [.98, .08], [.98, .8], [.5, .94], [.02, .8], [.02, .08]]); },
  birrete: function (x) { po(x, [[.5, .1], [1, .35], [.5, .6], [0, .35]]); po(x, [[.2, .52], [.5, .67], [.8, .52], [.8, .76], [.5, .9], [.2, .76]]); re(x, .9, .38, .055, .36); },
  maletin: function (x) { rr(x, .02, .3, .96, .62, .09); rr(x, .31, .12, .38, .26, .06); ho(x, .39, .2, .22, .1); },
  telefono: function (x) { rr(x, .22, .01, .56, .98, .1); ho(x, .295, .11, .41, .69); },
  carrito: function (x) { po(x, [[.2, .2], [.98, .2], [.87, .6], [.31, .6]]); re(x, 0, .05, .16, .08); li(x, .13, .06, .35, .76, .08); re(x, .32, .69, .55, .075); ci(x, .42, .9, .09); ci(x, .77, .9, .09); },
  caja: function (x) { po(x, [[.5, .02], [.93, .25], [.93, .75], [.5, .98], [.07, .75], [.07, .25]]); },
  chip: function (x) { rr(x, .18, .18, .64, .64, .06); ho(x, .36, .36, .28, .28); [.3, .47, .64].forEach(function (p) { re(x, p, .02, .06, .17); re(x, p, .81, .06, .17); re(x, .02, p, .17, .06); re(x, .81, p, .17, .06); }); },
  tecla: function (x) { rr(x, .04, .04, .92, .92, .17); },
  disco: function (x) { el(x, .5, .17, .42, .155); re(x, .08, .17, .84, .66); el(x, .5, .83, .42, .155); },
  adn: function (x) { var n = 18, f = function (i, k) { return [.5 + k * .32 * Math.cos(i / n * Math.PI * 1.9), .02 + .96 * i / n]; }, i; [1, -1].forEach(function (k) { for (i = 0; i < n; i++) { var a = f(i - .12, k), b = f(i + 1.12, k); li(x, a[0], Math.max(0, a[1]), b[0], Math.min(1, b[1]), .1); } }); [1, 3, 8, 11, 16].forEach(function (j) { var a = f(j, 1), b = f(j, -1); re(x, Math.min(a[0], b[0]), a[1] - .025, Math.abs(a[0] - b[0]), .05); }); },
  matraz: function (x) { rr(x, .3, .01, .4, .09, .03); po(x, [[.38, .06], [.62, .06], [.62, .38], [.95, .88], [.88, .99], [.12, .99], [.05, .88], [.38, .38]]); },
  cohete: function (x) { x.moveTo(.5, 0); x.bezierCurveTo(.76, .16, .78, .46, .7, .76); x.lineTo(.3, .76); x.bezierCurveTo(.22, .46, .24, .16, .5, 0); x.closePath(); po(x, [[.3, .48], [.3, .78], [.06, .9], [.1, .64]]); po(x, [[.7, .48], [.7, .78], [.94, .9], [.9, .64]]); po(x, [[.4, .81], [.6, .81], [.5, 1]]); },
  satelite: function (x) { rr(x, .37, .28, .26, .4, .04); re(x, 0, .36, .3, .24); re(x, .7, .36, .3, .24); re(x, .28, .455, .44, .05); re(x, .475, .66, .05, .12); x.moveTo(.3, .78); x.lineTo(.7, .78); x.bezierCurveTo(.66, .98, .34, .98, .3, .78); x.closePath(); },
  barco: function (x) { po(x, [[0, .6], [1, .6], [.84, .94], [.14, .94]]); [.1, .37, .64].forEach(function (a) { re(x, a, .37, .24, .19); }); [.235, .505].forEach(function (a) { re(x, a, .14, .24, .19); }); },
  wifi: function (x) { ci(x, .5, .84, .095); [.24, .46, .68].forEach(function (r) { var a = -P2 * .375, b = -P2 * .125; x.moveTo(.5 + r * Math.cos(b), .84 + r * Math.sin(b)); x.arc(.5, .84, r, b, a, true); x.lineTo(.5 + (r + .12) * Math.cos(a), .84 + (r + .12) * Math.sin(a)); x.arc(.5, .84, r + .12, a, b); x.closePath(); }); },
  ojo: function (x) { x.moveTo(0, .5); x.bezierCurveTo(.26, .08, .74, .08, 1, .5); x.bezierCurveTo(.74, .92, .26, .92, 0, .5); x.closePath(); ch(x, .5, .5, .23); ci(x, .5, .5, .13); },
  dron: function (x) { [[.19, .22], [.81, .22], [.19, .78], [.81, .78]].forEach(function (p) { ci(x, p[0], p[1], .19); ch(x, p[0], p[1], .115); }); li(x, .19, .22, .81, .78, .075); li(x, .81, .22, .19, .78, .075); rr(x, .35, .33, .3, .34, .09); },
  banco: function (x) { po(x, [[.5, .01], [.98, .31], [.02, .31]]); [.1, .33, .56, .79].forEach(function (a) { re(x, a, .39, .11, .4); }); re(x, .03, .86, .94, .13); },
  saco: function (x) { x.moveTo(.34, .02); x.lineTo(.66, .02); x.lineTo(.6, .22); x.lineTo(.4, .22); x.closePath(); rr(x, .34, .24, .32, .06, .03); x.moveTo(.38, .32); x.lineTo(.62, .32); x.bezierCurveTo(.84, .46, .96, .66, .93, .84); x.bezierCurveTo(.91, .95, .84, .99, .74, .99); x.lineTo(.26, .99); x.bezierCurveTo(.16, .99, .09, .95, .07, .84); x.bezierCurveTo(.04, .66, .16, .46, .38, .32); x.closePath(); }
});
/* líneas blancas de detalle, solo cuando el icono es grande */
Object.assign(DE, {
  globo: function (x) { s(x, [.02, .5, .98, .5]); s(x, [.5, .02, .5, .98]); x.moveTo(.73, .5); x.ellipse(.5, .5, .23, .48, 0, 0, P2); x.moveTo(.1, .28); x.quadraticCurveTo(.5, .4, .9, .28); x.moveTo(.1, .72); x.quadraticCurveTo(.5, .6, .9, .72); },
  gota: function (x) { x.moveTo(.28, .64); x.quadraticCurveTo(.3, .82, .48, .85); }, botella: function (x) { s(x, [.28, .52, .72, .52]); s(x, [.28, .78, .72, .78]); },
  maleta: function (x) { s(x, [.27, .27, .27, .94]); s(x, [.73, .27, .73, .94]); }, libro: function (x) { s(x, [.5, .2, .5, .94]); s(x, [.14, .31, .38, .37]); s(x, [.14, .5, .38, .56]); s(x, [.86, .31, .62, .37]); s(x, [.86, .5, .62, .56]); },
  maletin: function (x) { s(x, [.02, .6, .42, .6]); s(x, [.58, .6, .98, .6]); s(x, [.5, .53, .5, .67]); }, caja: function (x) { s(x, [.07, .25, .5, .49, .93, .25]); s(x, [.5, .49, .5, .98]); }, carrito: function (x) { s(x, [.46, .2, .5, .6]); s(x, [.72, .2, .69, .6]); },
  tecla: function (x) { x.moveTo(.27, .16); x.lineTo(.73, .16); x.quadraticCurveTo(.8, .16, .8, .23); x.lineTo(.8, .65); x.quadraticCurveTo(.8, .72, .73, .72); x.lineTo(.27, .72); x.quadraticCurveTo(.2, .72, .2, .65); x.lineTo(.2, .23); x.quadraticCurveTo(.2, .16, .27, .16); },
  disco: function (x) { [.17, .4, .63].forEach(function (y) { x.moveTo(.08, y); x.bezierCurveTo(.1, y + .2, .9, y + .2, .92, y); }); }, matraz: function (x) { s(x, [.24, .66, .76, .66]); }, cohete: function (x) { x.moveTo(.59, .36); x.arc(.5, .36, .09, 0, P2); },
  satelite: function (x) { s(x, [.15, .36, .15, .6]); s(x, [.85, .36, .85, .6]); }, saco: function (x) { x.moveTo(.6, .55); x.bezierCurveTo(.56, .47, .4, .48, .4, .57); x.bezierCurveTo(.4, .68, .61, .63, .61, .75); x.bezierCurveTo(.61, .85, .43, .85, .39, .76); s(x, [.5, .44, .5, .89]); }, nube: null
});
})();
