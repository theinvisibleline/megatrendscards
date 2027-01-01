/* MTC Player · monta la pantalla desde su plantilla y la conecta con el sitio. El sitio llama a MTC.escucha, MTC.linea y MTC.entra */
(function () {
  var EV = { onclick: 'onClick', onchange: 'onChange', onpointerdown: 'onPointerDown', onpointerup: 'onPointerUp' }, memo = new Map(), h = MPR.h, $ = function (i) { return document.getElementById('mp-' + i); };
  function lee(s, p) { return p.split('.').reduce(function (a, k) { return a == null ? a : a[k]; }, s); }
  function pone(t, s) { return t.replace(/\{\{\s*([^}]+?)\s*\}\}/g, function (_, p) { var x = lee(s, p); return x == null ? '' : x; }); }
  function valor(v, s) { var m = v.match(/^\{\{\s*([^}]+?)\s*\}\}$/); return m ? (m[1] === 'true' ? true : m[1] === 'false' ? false : lee(s, m[1])) : v.indexOf('{{') < 0 ? v : pone(v, s); }
  function css(t) {
    var o = memo.get(t); if (o) return o; o = {};
    t.split(/;(?![^(]*\))/).forEach(function (x) { if (!x.trim()) return; var i = x.indexOf(':'), k = x.slice(0, i).trim(), v = x.slice(i + 1).trim(); if (k === 'animation' && v !== 'none') v = 'mp-' + v; o[k.indexOf('--') === 0 ? k : k.replace(/^-webkit-/, 'Webkit-').replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); })] = v; });
    if (memo.size > 3000) memo.clear(); memo.set(t, o); return o;
  }
  function nodo(n, s, k) {
    if (n.nodeType === 3) return MP_T(n.data.indexOf('{{') < 0 ? n.data : pone(n.data, s)); if (n.nodeType !== 1) return null;
    function hijos(z) { return Array.prototype.map.call(n.childNodes, function (c, i) { return nodo(c, z, i); }); }
    if (n.hasAttribute('data-sc-if')) return valor(n.getAttribute('value'), s) ? h.apply(null, [MPR.FR, {}].concat(hijos(s))) : null;
    if (n.hasAttribute('data-sc-for')) return h.apply(null, [MPR.FR, {}].concat((valor(n.getAttribute('list'), s) || []).map(function (it) { var z = Object.assign({}, s); z[n.getAttribute('as')] = it; return h.apply(null, [MPR.FR, {}].concat(hijos(z))); })));
    var p = {}; Array.prototype.forEach.call(n.attributes, function (a) { var v = valor(a.value, s), m = a.name; if (m === 'style') p.style = css(v); else if (m === 'class') p.className = String(v).split(/\s+/).filter(Boolean).map(function (c) { return 'mp-' + c; }).join(' '); else p[EV[m] || m] = m === 'aria-label' || m === 'alt' ? MP_T(v) : v; });
    var tag = n.namespaceURI.indexOf('svg') > 0 ? n.nodeName : n.nodeName.toLowerCase(); return h.apply(null, [tag, p].concat(n.childNodes.length ? hijos(s) : []));
  }
  /* pone en fila las palabras y suelta las más viejas cuando no caben */
  var regla = document.createElement('canvas').getContext('2d');
  MTC.cabe = function (L, ancho, filas) {
    var an = L.map(function (q) { regla.font = '400 ' + q.fs + ' Geist'; return Math.max(60, regla.measureText(q.w).width * .97 + 2 * parseFloat(q.pad)); });
    for (;;) { var n = 1, x = 0; an.forEach(function (w) { if (x && x + 8 + w > ancho) { n++; x = w; } else x += (x ? 8 : 0) + w; }); if (n <= filas || L.length < 2) return L; do { L.shift(); an.shift(); } while (L.length && L[0].cls === 'pp em'); }
  };
  var raiz = $('plantilla').content.firstElementChild, marco = $('marco'), host = document.getElementById('mtc-mp'), app, S = window.MTC_SITIO;
  class App extends MTC.opcionB { componentDidUpdate() { super.componentDidUpdate(); pinta(); } render() { if (!MTC.abierto) return null; MTC.plan(); this.vv = this.renderVals(); return nodo(raiz, this.vv, 0); } }
  MTC.abierto = false;
  /* carátula, título y botones de la pantalla de bloqueo y de la lista de altavoces: una sola mediaSession en todo el sitio.
     mp/bloqueo/ solo se usa aquí; el player y la tarjeta para compartir siguen con MTC.D.img (30-12-2026) */
  var ms = '', msP = 0, SS = navigator.mediaSession;
  function caratula() {
    if (!SS || !app.r.activo) return; var s = app.state, n = s.mt, ya = Date.now();
    if (ms !== n && window.MediaMetadata) { ms = n; try { SS.metadata = new MediaMetadata({ title: MTC.D.es[n - 1], artist: 'Megatrends Cards', album: 'MT' + ('0' + n).slice(-2), artwork: [{ src: new URL('mp/bloqueo/mt' + ('0' + n).slice(-2) + '.png', document.baseURI).href, sizes: '512x512', type: 'image/png' }] }); } catch (e) { } }
    try { SS.playbackState = s.suena || s.paso ? 'playing' : 'paused'; } catch (e) { }
    if (SS.setPositionState && ya - msP > 1000) { msP = ya; try { SS.setPositionState({ duration: app.r.dur(), playbackRate: s.vel, position: Math.max(0, Math.min(app.r.dur(), s.t)) }); } catch (e) { } }
  }
  function mandos() {
    if (!SS) return; var r = app.r; function pon(k, f) { try { SS.setActionHandler(k, f); } catch (e) { } }
    pon('play', function () { r.toca(); app.setState({ suena: true, carga: 0 }, function () { r.suenaReal(true); }); }); pon('pause', function () { app.setState({ suena: false }, function () { r.suenaReal(false); }); });
    pon('nexttrack', function () { r.avanza(1); }); pon('previoustrack', function () { r.avanza(-1); }); pon('seekto', function (e) { if (e.seekTime != null) { msP = 0; r.busca(e.seekTime); } });
  }
  /* ---- compartir ---- */
  function hoja(b) { $('foto').src = URL.createObjectURL(b); $('hoja').hidden = false; $('cie').focus(); }
  function imagen(n) { return new Promise(function (ok) { MTC_DATO.tarjeta('B', n).toBlob(ok, 'image/png'); }); }
  function cierraHoja() { $('hoja').hidden = true; URL.revokeObjectURL($('foto').src); }
  $('cie').onclick = cierraHoja;
  MTC.comparte = function (a, que, seg) {
    var n = app.state.mt, L = MTC.enlace(n, que === 'tar' ? null : seg || 0), tx = MTC.D.es[n - 1] + ' · Megatrends Cards', nada = function () { }, C = { copiar: que === 'tar' ? 'img' : 'link', whats: 'wa' }; if (window.mtcN) mtcN('compartir', C[a] || 'share');
    function manda(b, sin) { var f = b && new File([b], 'MT' + ('0' + n).slice(-2) + '.png', { type: 'image/png' }), o = f && navigator.canShare && navigator.canShare({ files: [f] }) ? { files: [f], text: tx + ' ' + L } : null; if (o) return navigator.share(o).catch(function (e) { if (!e || e.name !== 'AbortError') sin(b); }); sin(b); }
    if (a === 'copiar') { if (que === 'tar') { imagen(n).then(hoja); return; } var P = navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(L) : Promise.reject(); P.then(function () { app.avisa('ENLACE COPIADO'); }, function () { app.avisa(L); }); return; }
    if (a === 'whats') { if (que === 'tar') { imagen(n).then(function (b) { manda(b, hoja); }); return; } var w = window.open('https://wa.me/?text=' + encodeURIComponent(tx + ' ' + L), '_blank'); if (!w) location.href = 'https://wa.me/?text=' + encodeURIComponent(tx + ' ' + L); return; }
    if (a === 'hist') { imagen(n).then(function (b) { manda(b, hoja); }); return; }
    if (a === 'mens') { location.href = 'sms:?&body=' + encodeURIComponent(tx + ' ' + L); return; }
    if (que === 'tar') imagen(n).then(function (b) { manda(b, hoja); }); else if (navigator.share) navigator.share({ title: tx, url: L }).catch(nada); else MTC.comparte('copiar', que, seg);
  };
  /* ---- abrir y cerrar ---- */
  var foco = null, tAbre = 0;
  function muestra(desde) { if (MTC.abierto) return; MTC.abierto = true; foco = document.activeElement; host.hidden = false; host.classList.add('mp-abre'); clearTimeout(tAbre); tAbre = setTimeout(function () { host.classList.remove('mp-abre'); }, 650); S.abre(); mide(); MTC.malla.pon(); }
  MTC.cierra = function () { if (!MTC.abierto) return; if (app.state.paso) app.pasaYa(); app.guardaOi(true); if (!$('hoja').hidden) cierraHoja(); MTC.abierto = false; app.setState({ comp: false, alt: false, limpia: false, ent: false, avT: '' }); host.hidden = true; document.body.classList.remove('mp-esc'); S.cierra(); if (foco && foco.isConnected) foco.focus({ preventScroll: true }); };
  function seg0(n) { var x = app.oi[n] || 0; return x > .02 && x < .95 ? x * MTC.D.dur[n - 1] : 0; }
  function cual() { var n = 0, i; for (i = 1; i <= 30; i++) if (app.oi[i] > .02 && app.oi[i] < .95) n = i; if (n) return n; for (i = 1; i <= 30; i++) if (app.oi[i] !== 1) return i; return 1; }
  /* desde: 'ficha' o 'menu'; seg: segundo exacto, o nada para seguir donde iba */
  MTC.entra = function (n, desde, seg, suena) {
    var r = app.r, s = app.state, otra = !r.activo || s.mt !== n; if (s.paso) app.pasaYa(false); app.toco(); app.tocoV = false; app.bYa = false; app.bSola = false; app.bAbre = Date.now(); r.activo = true; mandos();
    var o = { pan: 'player', modo: 'portada', suena: suena !== false, comp: false, alt: false, limpia: false, rAb: false, desde: desde, carga: 0, soloM: otra ? false : s.soloM }; if (otra) { o.mt = n; o.t = seg != null ? seg : seg0(n); } else if (seg != null) o.t = seg;
    if (desde === 'ficha') { o.ent = true; o.sinA = true; }
    muestra(desde); app.setState(o, function () { r.suenaReal(o.suena); if (desde === 'ficha') { requestAnimationFrame(function () { requestAnimationFrame(function () { app.setState({ ent: false }); }); }); setTimeout(function () { app.setState({ sinA: false }); }, 60); } host.focus({ preventScroll: true }); });
  };
  MTC.activo = function (n) { return app.r.activo && (n == null || app.state.mt === n); };
  /* botón redondo: pausa si es la que suena; si no, abre y suena */
  MTC.escucha = function (n, desde) { if (MTC.activo(n) && app.state.suena) { app.r.alterna(); return; } MTC.entra(n, desde); };
  /* línea de tiempo: vuelve al player sin cambiar nada */
  MTC.linea = function (n, desde) { if (MTC.activo(n)) { app.toco(); app.setState({ pan: 'player', desde: desde, comp: false, alt: false }); muestra(desde); return; } MTC.entra(n, desde); };
  /* pausa: abre sin sonar (enlace a la lista de las 30) */
  MTC.menu = function (pausa) { if (app.r.activo) { if (pausa) MTC.pausa(); MTC.linea(app.state.mt, 'menu'); } else MTC.entra(cual(), 'menu', null, !pausa); };
  /* botón de la tarjeta del menú: suena sin abrir el player */
  MTC.menuPausa = function () { var r = app.r, n; if (r.activo) { if (app.state.carga === 2) app.reintenta(); else r.alterna(); return; } n = cual(); app.toco(); r.activo = true; mandos(); app.setState({ mt: n, t: seg0(n), suena: true, carga: 0, soloM: false }, function () { r.suenaReal(true); }); };
  MTC.pausa = function () { if (app.state.suena) app.r.alterna(); };
  function estado() { var s = app.state; return { mt: s.mt, activo: !!app.r.activo, suena: !!s.suena || !!s.paso, carga: s.carga, ya: MTC.mmss(s.t), total: MTC.mmss(app.r.dur()), nombre: MTC.D.es[s.mt - 1] }; }
  var tono = ''; function pinta() {
    caratula(); if (MTC.abierto) { MTC.escena(app); var f = app.vv && app.vv.fondo, l = app.state.pan === 'lista'; f = l ? '#F2F2F2' : app.state.pan === 'player' && app.state.modo === 'texto' ? MTC_LUZ.plano(app.state.mt) : f || '#FFFFFF'; var pf = f; if (MTC.esc) f = '#FFFFFF'; if (f !== tono) { tono = f; S.tono(f); if ((innerWidth < 600 || innerHeight >= 480) && !MTC.esc) host.style.background = f; else host.style.background = MTC.esc ? pf : ''; } if (MTC.esc && host.__pf !== pf) { host.__pf = pf; host.style.background = pf; } } else tono = '';
    S.pinta(estado());
  }
  function mide() {
    if (!MTC.abierto) return; var era = MTC.esc, si = MTC.plan().esc; if (era !== si) { tono = ''; host.__pf = ''; } if (era || si) setTimeout(function () { var l = app.li; if (l && l.isConnected && l.clientHeight) { app.li = null; app.rIndice(l); } }, 80); if (si) { app.forceUpdate(); return; } document.body.classList.remove('mp-esc');
    var H = host.clientHeight || innerHeight, V = innerWidth, movil = V < 600 || H >= 480, e = movil ? Math.min(H / 755, V / 390) : Math.min(1, (H - 24) / 755), w = movil ? Math.min(V < 600 ? 520 : V / e, V / e) : 390, aire = Math.max(0, Math.floor((H - 755 * e) / 2));
    MTC.ancho = Math.round(w); MTC.eM = e; marco.style.width = w + 'px'; marco.style.transform = 'scale(' + e + ')'; marco.style.borderRadius = movil ? 0 : '28px'; marco.style.marginTop = (movil ? aire : 12) + 'px'; app.forceUpdate();
  }
  document.addEventListener('keydown', function (e) {
    if (!MTC.abierto) return; if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); if (!$('hoja').hidden) cierraHoja(); else if (app.state.comp || app.state.alt) app.setState({ comp: false, alt: false }); else if (app.state.pan === 'lista') app.setState({ pan: 'player' }); else MTC.cierra(); return; }
    if (e.key === 'Tab') { var L = Array.prototype.filter.call(($('hoja').hidden ? host : $('hoja')).querySelectorAll('button,input'), function (b) { return b.offsetParent && !b.closest('[hidden]'); }), a = L[0], z = L[L.length - 1]; if (!L.length) return; if (!host.contains(document.activeElement)) { a.focus(); e.preventDefault(); } else if (e.shiftKey && document.activeElement === a) { z.focus(); e.preventDefault(); } else if (!e.shiftKey && document.activeElement === z) { a.focus(); e.preventDefault(); } }
  }, true);
  app = MTC.app = new App({}); Object.assign(app.state, { pan: 'ficha', modo: 'portada', mt: 1, t: 0, suena: false }); app.r.activo = false; MPR.monta(app, marco); host.querySelectorAll('[data-t]').forEach(function (x) { if (x.dataset.t === 'alt') x.alt = MP_T(x.alt); else if (x.dataset.t === 'aria') x.setAttribute('aria-label', MP_T(x.getAttribute('aria-label'))); else x.textContent = MP_T(x.textContent); });
  addEventListener('resize', mide); addEventListener('orientationchange', mide);
})();
