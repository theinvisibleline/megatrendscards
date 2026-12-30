/* fondo de la pantalla 3 (Texto) */
(function () {
var T = { /* arriba, medio, abajo, dos luces y el bloque de la palabra */
  C01: ['#00663C', '#04402B', '#03160F', '#5E8F00', '#007C78', '#00C46A', '#0A0A0A'],
  C02: ['#8F0F52', '#570A3C', '#1C0415', '#B01A2E', '#5A1C8C', '#FF1F8E', '#0A0A0A'],
  C03: ['#8A5600', '#573000', '#1C0F02', '#A33A00', '#6B6200', '#FFB800', '#0A0A0A'],
  C04: ['#1743A8', '#0E2768', '#050C22', '#0A6EA0', '#4A2AA8', '#1F6BFF', '#FFFFFF'],
  C05: ['#00687C', '#04404F', '#02161C', '#0A7A55', '#1D4BA0', '#00B8D4', '#0A0A0A'],
  C06: ['#983200', '#5C1B06', '#1E0903', '#A81434', '#8A5A00', '#FF5A00', '#0A0A0A'] };
function de(n) { return T[MTC.clDe(n)]; }
window.MTC_LUZ = function (n) { var q = de(n); return { vivo: q[5], on: q[6] }; };
/* un solo color por clúster, plano: sin degradado ni luces (David, 30-12 10:56) */
var P = { C01: '#004B33', C02: '#6B0A41', C03: '#633D00', C04: '#12337C', C05: '#004C5B', C06: '#762803' };
MTC_LUZ.plano = function (n) { return P[MTC.clDe(n)]; };
MTC_LUZ.pinta = function (c, w, h, t, n) { c.fillStyle = MTC_LUZ.plano(n); c.fillRect(0, 0, w, h); };
})();
