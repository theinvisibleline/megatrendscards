/* la proyección dentro de la carta (2-1-2027). Generado: editar en proyecciones/base.js */
(function () {
  var yo = document.currentScript, dir = yo ? yo.src.replace(/base\.js.*$/, '') : 'proyecciones/', ver = yo && /\?.*$/.test(yo.src) ? yo.src.match(/\?.*$/)[0] : '', en = {}, borra = null;
  function carga(l) {
    if (en[l]) return en[l];
    if (window.MTP_D && MTP_D[l]) return en[l] = Promise.resolve(MTP_D[l]);
    return en[l] = new Promise(function (ok, no) {
      var s = document.createElement('script'); s.src = dir + l + '.js' + ver; s.async = true;
      s.onload = function () { window.MTP_D && MTP_D[l] ? ok(MTP_D[l]) : no(new Error(l)) }; s.onerror = function () { s.remove(); no(new Error(l)) }; document.head.appendChild(s);
    }).catch(function (e) { delete en[l]; throw e });
  }
  /* d: {p, f: [[año, valor]], m: linea|puntos|otra|nada, dec, u, c, cf, marks, txt, lab: [dato, futuro], msg, raros, en}. Trazos solo si la fuente publica cada año; otra medida: la cifra se escribe, no se dibuja */
  function num(v, d, en) { var s = Math.abs(v).toFixed(d).split('.'); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, en ? ',' : '.'); return (v < 0 ? '−' : '') + s.join(en ? '.' : ',') }
  function dibuja(d, r, W, id) {
    var H = W < 520 ? 236 : 288, INK = '#0a0a0a', MUT = '#5f646b', LIN = '#dfe1e5', GR = '#f4f4f2', P = r === 'all' ? d.p : d.p.filter(function (q) { return q[0] >= d.p[d.p.length - 1][0] - r }), Q = d.f, n = function (v) { return num(v, d.dec, d.en) };
    var y0 = P[0][0], u = P[P.length - 1], cu = u[0], yn = u[1], box = !Q.length, x1 = box ? cu : Q[Q.length - 1][0], pl = 4, pr = 50, pt = 34, pb = 26, b = H - pb, R = W - pr, F = P.concat(Q).map(function (q) { return q[1] }), mn = Math.min.apply(0, F), mx = Math.max.apply(0, F), ms = Math.max(mx - mn, Math.abs(mx) * .04), pad = ms * .14 + (ms - mx + mn) / 2, lo = mn < 0 ? mn - pad : Math.max(0, mn - pad), hi = mx + pad;
    var xe = box ? pl + (W - pl) * (W < 330 ? .5 : W < 520 ? .6 : .72) : R, X = function (y) { return x1 === y0 ? xe : pl + (y - y0) / (x1 - y0) * (xe - pl) }, Y = function (v) { return pt + (1 - (v - lo) / (hi - lo)) * (b - pt) }, xc = X(cu), f2 = function (y, v) { return d.txt && d.txt[y] || n(v) };
    var T = function (x, y, s, z, c, a, w) { return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" font-size="' + z + '" fill="' + c + '" text-anchor="' + (a || 'start') + '" font-weight="' + (w || 400) + '">' + s + '</text>' };
    var o = '<svg class="mtp-s" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="' + d.aria + '"><defs><linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="0" y1="' + pt + '" x2="0" y2="' + b + '"><stop offset="0" stop-color="' + d.c + '" stop-opacity=".35"/><stop offset="1" stop-color="' + d.c + '" stop-opacity="0"/></linearGradient></defs><rect x="' + xc.toFixed(1) + '" y="0" width="' + ((box ? W : R) - xc).toFixed(1) + '" height="' + b + '" fill="' + GR + '"/>';
    [0, .5, 1].forEach(function (k) { var v = lo + (hi - lo) * k, y = Y(v); o += '<line x1="' + pl + '" x2="' + (box ? xc : R).toFixed(1) + '" y1="' + y.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="' + LIN + '" stroke-dasharray="2 4"/>'; if (!box && Math.abs(y - Y(Q[Q.length - 1][1])) > 17) o += T(R + 9, y + 4, n(v), 12, MUT) });
    if (P.length > 1) { var L = P.map(function (q, i) { return (i ? 'L' : 'M') + X(q[0]).toFixed(1) + ' ' + Y(q[1]).toFixed(1) }).join(' ');
    o += '<path d="' + L + ' L' + xc.toFixed(1) + ' ' + b + ' L' + X(y0).toFixed(1) + ' ' + b + 'Z" fill="url(#' + id + ')"/><path d="' + L + '" fill="none" stroke="' + d.c + '" stroke-width="2" stroke-linejoin="round"/>' }
    if (d.raros) P.slice(0, -1).forEach(function (q) { o += '<circle cx="' + X(q[0]).toFixed(1) + '" cy="' + Y(q[1]).toFixed(1) + '" r="3" fill="' + d.c + '"/>' });
    if (box && P.length > 1) { var v0 = P[0][1], cerca = P.filter(function (q) { return X(q[0]) < pl + 36 }); if (cerca.length < 2) cerca = P.slice(0, 2); var ys = cerca.map(function (q) { return Y(q[1]) }), baja = Math.max.apply(0, ys) + 16, sube = Math.min.apply(0, ys) - 9; o += T(pl, baja < b - 2 && cerca[cerca.length - 1][1] >= v0 ? baja : sube, n(v0), 12, MUT) }
    o += '<line x1="' + xc.toFixed(1) + '" x2="' + xc.toFixed(1) + '" y1="0" y2="' + b + '" stroke="' + INK + '"/>' + T(xc - 7, 15, d.lab[0], 12, INK, 'end', 500) + T(xc + 7, 15, d.lab[1], 12, INK, 'start', 500);
    if (d.m === 'linea') o += '<path d="M' + xc.toFixed(1) + ' ' + Y(yn).toFixed(1) + Q.map(function (q) { return ' L' + X(q[0]).toFixed(1) + ' ' + Y(q[1]).toFixed(1) }).join('') + '" fill="none" stroke="' + d.cf + '" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/>';
    Q.forEach(function (q) { var mk = d.marks.indexOf(q[0]) > -1, s = q[1] >= yn; if (d.m === 'puntos' || mk || q[0] === x1) o += '<circle cx="' + X(q[0]).toFixed(1) + '" cy="' + Y(q[1]).toFixed(1) + '" r="4" fill="#fff" stroke="' + d.cf + '" stroke-width="2"/>'; if (mk) o += T(X(q[0]) + (s ? 2 : -2), Y(q[1]) + (s ? 20 : -11), f2(q[0], q[1]), 12, INK, s ? 'start' : 'middle') });
    if (Q.length) { var z = Q[Q.length - 1], yy = Y(z[1]); o += '<rect x="' + (R + 6) + '" y="' + (yy - 10).toFixed(1) + '" width="' + (pr - 7) + '" height="20" rx="3" fill="#fff" stroke="' + d.cf + '" stroke-width="1.4"/>' + T(R + 11, yy + 4.2, f2(z[0], z[1]), 12, INK, 'start', 500) }
    var yl = Y(yn), an = n(yn).length * 8 + 12, al = P.filter(function (q) { return X(q[0]) >= xc - an }).map(function (q) { return Y(q[1]) }), prev = P.filter(function (q) { return X(q[0]) < xc - an }); if (prev.length) { var A = prev[prev.length - 1], B = P[prev.length]; al.push(Y(A[1]) + (Y(B[1]) - Y(A[1])) * (xc - an - X(A[0])) / (X(B[0]) - X(A[0]))) }
    var ar = Math.min.apply(0, al) - 9, ab = Math.max.apply(0, al) + 19, yt = ar >= 32 && yl - ar < 46 || ab > b - 4 ? Math.max(ar, 30) : ab; o += T(xc - 9, yt, n(yn), 14, INK, 'end', 500); o += '<circle cx="' + xc.toFixed(1) + '" cy="' + yl.toFixed(1) + '" r="4" fill="' + d.c + '"/>';
    var my = 66; (d.msg || []).forEach(function (m) { o += T(xc + 13, my + (m[1] ? 10 : 0), m[0], m[1] ? 24 : 13, INK, 'start', m[1] ? 300 : 400); my += m[1] ? 32 : 18 });
    o += (P.length > 1 ? T(X(y0), H - 6, y0, 12, MUT) : '') + T(box ? xc : Math.max(56, Math.min(X(cu), X(x1) - 38)), H - 6, cu, 12, MUT, !box && X(x1) - xc < 66 ? 'end' : 'middle') + (Q.length ? T(R, H - 6, x1, 12, MUT, 'end') : '');
    o += '<g class="x" style="display:none"><line y1="0" y2="' + b + '" stroke="' + INK + '" stroke-opacity=".45"/><circle r="4" fill="' + INK + '"/></g></svg>';
    return { svg: o, V: P.map(function (q) { return [q[0], X(q[0]), Y(q[1]), n(q[1]), 0] }).concat(Q.map(function (q) { return [q[0], X(q[0]), Y(q[1]), f2(q[0], q[1]), 1] })), W: W, ch: yn - P[0][1], y0: y0, cu: cu }
  }
  /* al tocar o pasar por la gráfica se lee el año más cercano con valor publicado. Con el dedo, el valor se queda hasta tocar fuera; con ratón, hasta salir */
  function lee(s, rd, V, W, dice) {
    var x = s.querySelector('.x');
    function fuera() { x.style.display = 'none'; rd.textContent = '\u00a0'; if (borra && borra.s === s) borra = null }
    function mv(e) {
      var r = s.getBoundingClientRect(), k = (e.clientX - r.left) / r.width * W, p = V[0]; V.forEach(function (q) { if (Math.abs(q[1] - k) < Math.abs(p[1] - k)) p = q });
      if (borra && borra.s !== s) borra(); borra = fuera; fuera.s = s; x.style.display = ''; var l = x.children[0], c = x.children[1]; l.setAttribute('x1', p[1]); l.setAttribute('x2', p[1]); c.setAttribute('cx', p[1]); c.setAttribute('cy', p[2]); rd.textContent = dice(p);
    }
    s.addEventListener('pointermove', mv); s.addEventListener('pointerdown', mv); s.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'touch') fuera() });
  }
  document.addEventListener('pointerdown', function (e) { if (borra && !borra.s.contains(e.target)) borra() });
  /* gráficas ya dibujadas de las páginas fijas */
  function une(caja) {
    [].forEach.call(caja.querySelectorAll('svg.mtp-s[data-x]'), function (s) {
      if (s.__mtp) return; s.__mtp = 1; var ing = !!s.closest('[lang=en]');
      lee(s, s.nextElementSibling, s.dataset.x.split(';').map(function (p) { return p.split(':') }), +s.getAttribute('width'), function (p) { return p[0] + ' · ' + p[3] + ' · ' + (p[4] === '1' ? (ing ? 'future' : 'futuro') : (ing ? 'data' : 'dato')) });
    });
  }
  /* la gráfica principal de la ficha, con sus periodos y a la medida de la pantalla */
  function viva(c, d, id) {
    var r = 'all', B = c.querySelectorAll('[data-r]'), h = c.querySelector('.mtp-g'), rd = c.querySelector('.mtp-r'), ch = c.querySelector('.mtp-ch'), w = 0;
    function pinta() {
      w = h.clientWidth; var g = dibuja(d, r, Math.max(280, Math.min(1000, Math.round(w || 760))), 'mtpg' + id); if (borra) borra(); h.innerHTML = g.svg;
      if (d.p.length > 1) ch.textContent = (g.ch >= 0 ? '+' : '−') + num(Math.abs(g.ch), d.dec, d.en) + (d.en ? ' over the period · ' : ' en el periodo · ') + g.y0 + '\u2060–\u2060' + g.cu;
      lee(h.firstChild, rd, g.V, g.W, function (p) { return p[0] + ' · ' + p[3] + (d.u.charAt(0) === '%' && d.en ? '' : '\u00a0') + d.u + ' · ' + d.lab[p[4]].toLowerCase() });
    }
    [].forEach.call(B, function (b) { b.addEventListener('click', function () { r = b.dataset.r === 'all' ? 'all' : +b.dataset.r; [].forEach.call(B, function (q) { q.setAttribute('aria-pressed', q === b) }); pinta() }) });
    pinta(); if (window.ResizeObserver) new ResizeObserver(function () { if (h.isConnected && h.clientWidth && h.clientWidth !== w) pinta() }).observe(h);
  }
  window.MTP = {
    carga: carga, une: une,
    titulo: function (l) { return l === 'en' ? 'Where it is heading' : 'Hacia dónde va' },
    texto: function (id, l) { var d = window.MTP_D && MTP_D[l]; return d && d[id] ? d[id][0] : '' },
    /* ficha: #f-deep recién pintado. Si los datos no llegan, la carta se queda con su gráfica de siempre */
    pon: function (ficha, id, l) {
      if (!ficha) return; var m = ficha.firstElementChild, box = ficha.querySelector('#dp-chart'), ver = function () { if (box) box.style.visibility = '' };
      if (box && !(window.MTP_D && MTP_D[l])) { box.style.visibility = 'hidden'; setTimeout(ver, 2500) }
      carga(l).then(function (D) {
        var d = D[id]; ver(); if (!m || !m.isConnected || !d) return; var b = document.createElement('div'); b.className = 'mtp-b'; b.lang = l; b.innerHTML = d[2];
        if (box && d[3]) { box.classList.add('mtp-c'); box.innerHTML = d[1]; box.after(b); viva(box, d[3], id) } else m.after(b);
      }).catch(ver);
    }
  };
  if (document.querySelector('svg.mtp-s')) une(document);
})();
