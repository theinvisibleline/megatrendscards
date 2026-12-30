/* MTC Player · motor de pantallas propio, sin librerías: componentes con estado y actualización solo de lo que cambia */
var MPR = (function () {
  var SVG = 'http://www.w3.org/2000/svg', FR = {};
  function h(tipo, p) { return { tipo: tipo, p: p || {}, k: Array.prototype.slice.call(arguments, 2) }; }
  /* aplana fragmentos y da a cada nodo una ruta estable */
  function plano(k, ruta, out) {
    k.forEach(function (n, i) {
      if (n == null || n === false || n === true) return;
      if (typeof n !== 'object') { out.push({ t: String(n), r: ruta + '/' + i }); return; }
      if (Array.isArray(n)) { plano(n, ruta + '/' + i, out); return; }
      var r = ruta + '/' + i + (n.p.key != null ? ':' + n.p.key : ''); if (n.tipo === FR) plano(n.k, r, out); else out.push({ n: n, r: r });
    });
    return out;
  }
  function ev(m) { return m === 'onChange' ? 'input' : m.slice(2).toLowerCase(); }
  function pon(el, a, b) {
    var m; for (m in a) if (!(m in b)) quita(el, m, a[m]);
    for (m in b) { var x = b[m], y = a[m]; if (m === 'key' || m === 'ref' || (x === y && m !== 'value')) continue;
      if (m === 'style') { var s; y = y || {}; for (s in y) if (!(s in x)) el.style[s] = ''; for (s in x) if (x[s] !== y[s]) { if (s.indexOf('--') === 0) el.style.setProperty(s, x[s]); else el.style[s] = x[s]; } }
      else if (/^on[A-Z]/.test(m)) { if (y) el.removeEventListener(ev(m), y); if (x) el.addEventListener(ev(m), x); }
      else if (m === 'className') el.setAttribute('class', x); else if (m === 'value') { if (String(el.value) !== String(x) && document.activeElement !== el || !el.__v) { el.value = x; el.__v = 1; } }
      else if (x == null || (x === false && m.indexOf('aria-') < 0)) el.removeAttribute(m); else el.setAttribute(m, x); }
  }
  function quita(el, m, v) { if (m === 'key' || m === 'ref') return; if (m === 'style') el.removeAttribute('style'); else if (/^on[A-Z]/.test(m)) { if (v) el.removeEventListener(ev(m), v); } else el.removeAttribute(m === 'className' ? 'class' : m); }
  function crea(q, svg) {
    if (q.t != null) { q.el = document.createTextNode(q.t); return q.el; }
    var n = q.n, s = svg || n.tipo === 'svg', el = q.el = s ? document.createElementNS(SVG, n.tipo) : document.createElement(n.tipo); pon(el, {}, n.p); q.h = plano(n.k, '', []); q.h.forEach(function (c) { el.appendChild(crea(c, s)); }); if (n.p.ref) refs.push([n.p.ref, el]); return el;
  }
  var refs = [];
  function suelta(q) { if (q.n) { if (q.n.p.ref) q.n.p.ref(null); q.h.forEach(suelta); } }
  function cambia(padre, A, B, svg) {
    var de = {}; A.forEach(function (q) { de[q.r] = q; });
    B.forEach(function (q) { var a = de[q.r]; if (!a || (a.t != null) !== (q.t != null) || (a.n && a.n.tipo !== q.n.tipo)) return; q.vi = a; a.sigue = 1; });
    A.forEach(function (q) { if (!q.sigue) { suelta(q); if (q.el.parentNode === padre) padre.removeChild(q.el); } });
    var ant = null; B.forEach(function (q) {
      var a = q.vi; if (a) { q.el = a.el; q.vi = null; if (q.t != null) { if (a.t !== q.t) q.el.data = q.t; } else { pon(q.el, a.n.p, q.n.p); q.h = plano(q.n.k, '', []); if (q.h.length || a.h.length) cambia(q.el, a.h, q.h, svg || q.n.tipo === 'svg'); if (a.n.p.ref !== q.n.p.ref) { if (a.n.p.ref) a.n.p.ref(null); if (q.n.p.ref) refs.push([q.n.p.ref, q.el]); } } } else crea(q, svg);
      var sig = ant ? ant.nextSibling : padre.firstChild; if (sig !== q.el) padre.insertBefore(q.el, sig); ant = q.el; });
  }
  function C(p) { this.props = p || {}; this.state = {}; this.__c = []; }
  C.prototype.setState = function (o, cb) { this.__c.push([o, cb]); this.__pide(); };
  C.prototype.forceUpdate = function () { this.__c.push([null, null]); this.__pide(); };
  C.prototype.__pide = function () { var me = this; if (me.__p || !me.__caja) return; me.__p = 1; queueMicrotask(function () { me.__p = 0; var c = me.__c; me.__c = []; c.forEach(function (x) { if (x[0]) me.state = Object.assign({}, me.state, x[0]); }); me.__pinta(); me.componentDidUpdate && me.componentDidUpdate(); c.forEach(function (x) { if (x[1]) x[1].call(me); }); }); };
  C.prototype.__pinta = function () { var B = plano([this.render()], '', []); refs = []; cambia(this.__caja, this.__v || [], B); this.__v = B; var r = refs; refs = []; r.forEach(function (x) { x[0](x[1]); }); };
  function monta(comp, caja) { comp.__caja = caja; caja.replaceChildren(); comp.__pinta(); comp.componentDidMount && comp.componentDidMount(); if (comp.__c.length) comp.__pide(); return comp; }
  return { h: h, FR: FR, C: C, monta: monta };
})();
