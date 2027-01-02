/* MTC Player · iPad y computador: el bodegón siempre a la vista. Más ancho que alto: foto a la izquierda y panel a la derecha. Más alto que ancho: foto arriba y panel abajo.
   El panel (Datos, Texto, Palabras o Las 30) es la misma pantalla del teléfono, recortada y a la escala que cabe. Mismo estado que en el teléfono.
   MTC.plan() decide las zonas ANTES de dibujar: así nada queda del tamaño anterior al girar el iPad o cambiar la ventana. */
MTC.ipad = /iPad/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
MTC.plan = function () {
  var M = MTC, s = M.app ? M.app.state : {}, W = innerWidth, H = window.altoVis ? altoVis() : innerHeight, R = Math.round, lim = function (a, x, b) { return Math.max(a, Math.min(b, x)); };
  var lado = W > H * 1.02 || W >= 760 && H < 900, P = M.P = { W: W, H: H, lado: lado, hoja: !!(s.comp || s.alt), lista: s.pan === 'lista' };
  /* donde caben la foto y el panel a la vez; si no, la pantalla del teléfono */
  /* celular acostado: lado a lado, compacto */
  P.ac = lado && W >= 560 && H >= 300 && H <= 500 && matchMedia('(pointer:coarse)').matches; document.getElementById('mtc-mp').classList.toggle('mp-acos', P.ac);
  P.esc = M.esc = P.ac || (lado ? W >= 760 && H >= 480 : W >= 600 && H >= 900); if (!P.esc) return P;
  var modo = P.modo = P.lista ? 'lista' : s.modo === 'portada' ? 'color' : s.modo, gr = W >= 900 && H >= 900, bh, fin = M.app && s.t >= M.guion(s.mt).col && !s.paso, x0 = P.x0 = P.ac ? 16 : W < 700 ? 24 : 32;
  P.toda = P.hoja && !lado; P.oscuro = modo === 'texto' && !(P.hoja && lado);
  if (P.ac) {
    /* el panel de color es una ficha con aire alrededor: así los laterales del iPhone, que Safari pinta de un solo color, siguen blancos */
    var aw = R(lim(308, W * .445, 384)), ca = P.ca = !P.hoja && modo !== 'color' ? 8 : 0; bh = 58;
    P.foto = { x: 0, y: 0, w: W - aw, h: H - bh }; P.panel = { x: W - aw, y: 48, w: aw - ca, h: H - bh - 48 - ca }; P.tabs = { x: W - aw + 4, y: ca / 2, w: aw - 56, h: 44 };
  } else if (lado) {
    var pw = R(lim(360, W * .4, 680)); if (W >= 1050) pw = Math.max(420, pw); bh = H < 600 ? 76 : 88;
    P.foto = { x: 0, y: 0, w: W - pw, h: H - bh }; P.panel = { x: W - pw, y: 64, w: pw, h: H - bh - 64 }; P.tabs = { x: W - pw + 8, y: 0, w: pw - 70, h: 64 };
  } else {
    bh = 92; var fh = R((H - bh) * .545); P.foto = { x: 0, y: 0, w: W, h: fh }; P.tabs = { x: x0 - 12, y: fh + 2, w: W - 2 * x0, h: 54 }; P.panel = { x: 0, y: fh + 56, w: W, h: H - bh - fh - 56 };
  }
  P.bar = { x: 0, y: H - bh, w: W, h: bh };
  /* subtítulo: dos renglones, o la nota y los botones al terminar */
  P.gr = gr && P.foto.w >= 700; P.fz = P.gr ? 34 : P.foto.w < 520 ? 23 : P.foto.w < 690 ? 26 : 28; P.lh = P.gr ? 46 : P.foto.w < 520 ? 32 : P.foto.w < 690 ? 36 : 38; P.sub = (P.foto.w < 620 ? 3 : 2) * P.lh + (lado ? 34 : 28);
  if (P.ac) { P.gr = false; var ch = H < 360 || P.foto.w < 430; P.fz = ch ? 17 : 19; P.lh = ch ? 23 : 26; P.sub = (P.foto.w < 430 ? 3 : 2) * P.lh + 12; if (fin) P.sub = P.foto.w < 440 ? 116 : 102; }
  else if (fin) P.sub = Math.max(P.sub, P.foto.w < 480 ? 196 : P.foto.w < 720 ? 158 : 128);
  /* escala del panel: la letra pequeña nunca por debajo de la del teléfono cuando el alto lo permite */
  var p = P.p = P.panel, e; P.ancha = !lado; P.arr = 46;
  if (P.ac) {
    if (P.hoja) { P.arr = 0; e = Math.min(p.h / (s.alt ? 272 : 232), p.w / 390, 1.1); }
    else if (P.lista) { P.arr = 0; e = lim(.84, p.w / 400, 1); }
    else if (modo === 'color') { P.arr = 58; e = 1; while (e > .72 && (p.w / e < 320 || MTC_DATO.cabeE(s.paso ? s.pasoN : s.mt, p.w / e).al * e > p.h)) e -= .01; }
    else e = modo === 'texto' ? p.w < 320 ? .7 : .78 : .72;
  } else if (P.toda) { P.p = { x: 0, y: 0, w: W, h: H }; P.arr = 0; e = Math.min(H / 560, W / 390, gr ? 1.35 : 1.15); }
  else if (P.hoja) { P.p = { x: p.x, y: 0, w: p.w, h: p.y + p.h }; P.arr = 0; e = Math.min(P.p.h / 500, p.w / 390, 1.4); }
  else if (P.lista) { P.arr = 0; e = lim(1, p.w / (lado ? 440 : 760), 1.15); }
  else if (modo === 'color') { P.arr = 58; e = Math.min(p.h / (lado ? 514 : 372), lado ? p.w / 392 : p.w / 620, 1.5); }
  else if (modo === 'texto') { e = lado ? lim(.95, p.h / 616, 1.5) : lim(1, p.h / 300, 1.45); e = Math.min(e, p.w / 380); }
  else e = Math.min(lim(.95, p.h / (lado ? 616 : 340), 1.4), p.w / (lado ? 370 : 560));
  P.e = e; var alto = P.p.h / e; P.w = R((P.p.w - (lado || P.toda ? 0 : 2 * (x0 - 20 * e))) / e); P.alto = P.lista || P.hoja ? alto : 755;
  P.txT = P.arr + R(lado ? lim(24, alto - 330, 106) : lim(14, (alto - 200) / 2, 40)); P.palT = P.arr + 8; P.palH = R(lim(120, alto - 28, 576)); if (P.ac) P.txT = P.arr + R(Math.max(10, (alto - (p.w < 320 ? 290 : H < 360 ? 190 : 230)) / 2)); P.filas = Math.max(2, Math.min(6, Math.floor((P.palH + 8) / 68)));
  M.ancho = P.w;
  /* antes de dibujar, para que la lista mida bien dónde está la carta que suena */
  document.getElementById('mtc-mp').classList.toggle('mp-ancho', P.ancha && P.lista); document.getElementById('mp-marco').style.setProperty('--mh', P.alto.toFixed(1) + 'px'); return P;
};
MTC.escena = (function () {
  var M = MTC, app, caja = document.getElementById('mp-esc'), marco = document.getElementById('mp-marco'), hueco = document.getElementById('mp-hueco'), host = document.getElementById('mtc-mp'), base, G = null, kSub = '', kFoto = '', kTam = '', lin, tg;
  var PATH = { play: '<svg width="19" height="19" viewBox="0 0 22 22" fill="currentColor"><path d="M6 4.100v13.800a1.300 1.300 0 002 1.100l10.600-6.900a1.300 1.300 0 000-2.200L8 3a1.300 1.300 0 00-2 1.100z"/></svg>', pausa: '<svg width="19" height="19" viewBox="0 0 22 22" fill="currentColor"><rect x="5.200" y="3" width="4" height="16" rx="2"/><rect x="12.800" y="3" width="4" height="16" rx="2"/></svg>', otra: '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"><path d="M16.500 10a6.500 6.500 0 11-2-4.700M16.800 2.200v3.600h-3.600"/></svg>', sig: '<svg width="17" height="16" viewBox="0 0 17 16" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"><path d="M2 2l9 6-9 6z" fill="currentColor"/><path d="M14.500 2v12"/></svg>', alta: '<svg width="21" height="18" viewBox="0 0 21 18" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3H2.500A1.500 1.500 0 001 4.500v7A1.500 1.500 0 002.500 13H7M4 16.500h3"/><rect x="10.200" y="1" width="9.800" height="16" rx="2"/><circle cx="15.100" cy="11.200" r="2.500"/><path d="M15.100 4.800h.010" stroke-width="2.200"/></svg>', comp: '<svg width="16" height="19" viewBox="0 0 17 20" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"><path d="M8.500 12V1.800M5.300 5l3.200-3.200L11.700 5M4.500 8.500h-1a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-1"/></svg>' };
  M.aviso = function (el) { if (!window.MTCCarga) return function () { }; var p = MTCCarga.pon(el, 'texto', { texto: MP_T('Cargando el audio') }); p.el.removeAttribute('role'); p.el.setAttribute('aria-hidden', 'true'); return p.quita; };
  function px(el, z) { el.style.left = z.x + 'px'; el.style.top = z.y + 'px'; el.style.width = z.w + 'px'; el.style.height = z.h + 'px'; }
  function hazlo(k) { return function (e) { var v = app.renderVals(); v[k] && v[k](e); }; }
  function el(tag, cls, dentro, papa) { var x = document.createElement(tag); if (cls) x.className = cls; if (dentro) x.innerHTML = dentro; (papa || caja).append(x); return x; }
  function b(papa, nombre, dentro, fn, cls) { var x = el('button', cls, dentro, papa); if (nombre) x.setAttribute('aria-label', MP_T(nombre)); x.onclick = fn; return x; }
  function arma() {
    if (!base) { base = document.createElement('div'); base.id = 'mp-base'; host.insertBefore(base, host.firstChild); } base.replaceChildren();
    G = { foto: el('div', 'mp-e-foto', '', base), fT: el('div', 'mp-e-ft', '', base), sub: el('div', 'mp-e-sub'), marca: el('div', 'mp-e-marca', 'MEGATRENDS CARDS'), tabs: el('div', 'mp-e-tabs'), ra: el('div', 'mp-e-ra'), bar: el('div', 'mp-e-bar'), t: {} };
    [['color', 'Datos'], ['texto', 'Texto'], ['palabras', 'Palabras'], ['lista', 'Las 30']].forEach(function (x) { G.t[x[0]] = b(G.tabs, '', MP_T(x[1]), function () { app.toco(); if (x[0] === 'lista') app.setState({ pan: 'lista', alt: false, comp: false }); else app.setState({ pan: 'player', modo: x[0], alt: false, comp: false }); }); });
    G.sale = b(caja, 'Cerrar el reproductor', '<svg width="18" height="10" viewBox="0 0 18 11" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"><path d="M1.500 1.500L9 9l7.500-7.500"/></svg>', function () { if (M.P.ac && M.P.hoja) app.setState({ comp: false, alt: false }); else M.cierra(); }, 'mp-e-x');
    var li = el('div', 'mp-e-lin', '<canvas></canvas>', G.bar); G.rg = el('input', '', '', G.bar); G.rg.type = 'range'; G.rg.max = 1000; G.rg.setAttribute('aria-label', MP_T('Avance del episodio')); G.rg.oninput = hazlo('mueve');
    var f = el('div', 'mp-e-fila', '', G.bar); G.fila = f; G.play = b(f, 'Reproducir', '', hazlo('play'), 'mp-e-play'); var ti = el('div', 'mp-e-tit', '<b></b><span role="status"></span>', f); G.n = ti.firstChild; G.h = ti.lastChild;
    b(f, 'Retroceder 15 segundos', '−15', hazlo('menos15')); b(f, 'Avanzar 15 segundos', '+15', hazlo('mas15')); b(f, 'Siguiente', PATH.sig, function () { app.r.avanza(1); }); el('span', '', '', f).style.width = '28px';
    G.alta = b(f, 'Escuchar en otro dispositivo', PATH.alta, hazlo('altavoz')); G.alta.hidden = !M.hayAlt(); G.cor = b(f, 'Tus megatendencias', '', hazlo('gCambia')); b(f, 'Compartir', PATH.comp, hazlo('comparte'));
    lin = li.firstChild;
  }
  function pal(mt, t) { var g = M.guion(mt), k = -1; while (k < g.t.length - 1 && g.t[k + 1] <= t + .04) k++; var f = 0; while (f < g.fr.length - 1 && g.fr[f][1] < k) f++; return { g: g, k: k, f: f, z: g.fr[f] }; }
  function fondo(s, P) { return P.lista ? '#F2F2F2' : P.hoja && P.lado || s.pan !== 'player' ? '#FFFFFF' : P.modo === 'texto' ? MTC_LUZ.plano(s.paso ? s.pasoN : s.mt) : P.modo === 'palabras' ? '#F2F2F2' : '#FFFFFF'; }
  /* la foto entera, lo más grande que cabe. Desigualdad va de borde a borde, porque sus cables salen de la imagen;
     si el alto no alcanza, va centrada y sus dos lados se funden, como en su ficha */
  function cuadro(mt, P) {
    var f = P.foto, y0 = P.ac ? 42 : 64, y1 = f.h - P.sub - (P.ac ? 8 : 14), lat = P.ac ? 16 : f.w < 620 ? 28 : 56, q, fu = false;
    if (mt === 23) { y0 = P.ac ? 8 : 20; var k = (y1 - y0) / .774; fu = k < f.w * .96; if (!fu) k = f.w; q = { s: k, x: (f.w - k) / 2, y: (y0 + y1 - k) / 2 }; } else q = M.r3.encuadre(mt, f.w - 2 * lat, y1 - y0, f.w / 2, (y0 + y1) / 2);
    return { t: 'translate(' + Math.round(q.x) + 'px,' + Math.round(q.y) + 'px) scale(' + (q.s / 640).toFixed(4) + ')', m: fu ? 'linear-gradient(90deg,transparent 0,#000 18%,#000 82%,transparent 100%)' : mt === 6 && f.w < 620 ? 'linear-gradient(180deg,transparent 0,#000 ' + Math.round(640 * 50 / q.s) + 'px)' : '' };
  }
  function coloca(el, mt, P) { var q = cuadro(mt, P); el.style.transform = q.t; el.style.webkitMaskImage = el.style.maskImage = q.m; }
  function pinta(a) {
    app = a; if (!M.abierto) return; var P = M.P || M.plan(), si = P.esc; document.body.classList.toggle('mp-esc', si); caja.hidden = !si; host.classList.toggle('mp-toda', si && !!P.toda);
    if (!si) { if (base) { base.hidden = true; } if (G) { G.foto.replaceChildren(); kFoto = ''; kTam = ''; } host.classList.remove('mp-ancho'); hueco.style.cssText = ''; marco.style.position = ''; marco.style.opacity = ''; marco.style.removeProperty('--mh'); return; }
    if (!G) arma(); base.hidden = false; var s = app.state, v = app.vv || app.renderVals(), mt = s.paso ? s.pasoN : s.mt;
    /* al girar o cambiar la ventana, todo a su sitio sin animar */
    if (kTam !== P.W + 'x' + P.H) { kTam = P.W + 'x' + P.H; host.classList.add('mp-gira'); clearTimeout(tg); tg = setTimeout(function () { host.classList.remove('mp-gira'); }, 160); }
    px(G.foto, P.foto); var k = s.mt + '|' + (s.paso ? s.pasoN : '');
    if (k !== kFoto) { /* al terminar el paso, la que entró se queda donde está */
      kFoto = k; G.foto.replaceChildren(); if (s.paso) { var o = el('div', 'mp-e-mar ' + (s.paso < 0 ? 'mp-vaD' : 'mp-vaI'), '<div class="mp-e-640" data-sale="1"></div>', G.foto); coloca(o.firstChild, s.mt, P); }
      var i = el('div', 'mp-e-mar' + (s.paso ? s.paso < 0 ? ' mp-viI' : ' mp-viD' : ''), '<div class="mp-e-640" role="img"></div>', G.foto); i.firstChild.setAttribute('data-malla', mt); i.firstChild.setAttribute('aria-label', M.D.es[mt - 1]); M.malla.pon();
    }
    coloca(G.foto.lastChild.firstChild, mt, P);
    /* panel; mientras pasa a otra carta se apaga, para no mostrar cifras de la anterior */
    var fo = fondo(s, P), p = P.p; hueco.style.cssText = 'left:' + p.x + 'px;top:' + p.y + 'px;width:' + p.w + 'px;height:' + p.h + 'px;right:auto;bottom:auto;background:' + (P.toda ? 'none;z-index:5' : fo);
    marco.style.width = P.w + 'px'; marco.style.transform = 'translate(' + Math.round((p.w - P.w * P.e) / 2) + 'px,' + Math.round(-P.arr * P.e) + 'px) scale(' + P.e.toFixed(4) + ')'; marco.style.opacity = s.paso && s.pan === 'player' ? 0 : '';
    host.classList.toggle('mp-ficha', !!(P.ac && P.ca)); px(G.fT, P.ac ? { x: P.panel.x, y: P.ca, w: P.panel.w, h: P.panel.y - P.ca + 1 } : P.lado ? { x: P.panel.x, y: 0, w: P.panel.w, h: 65 } : { x: 0, y: P.foto.h, w: P.W, h: 57 }); G.fT.style.background = fo;
    var tap = P.hoja && P.lado && !P.ac, cl = P.oscuro ? '#FFF' : '#0A0A0A'; px(G.tabs, P.tabs); G.tabs.style.color = cl; G.tabs.style.display = tap ? 'none' : ''; G.sale.hidden = tap; G.sale.style.color = P.lado ? cl : '#0A0A0A';
    G.ra.style.cssText = fo !== '#FFFFFF' ? 'display:none' : P.lado ? 'top:0;width:1px;height:' + P.foto.h + 'px;left:' + P.foto.w + 'px' : 'left:' + P.x0 + 'px;right:' + P.x0 + 'px;height:1px;top:' + P.foto.h + 'px';
    for (var q in G.t) G.t[q].setAttribute('aria-pressed', q === P.modo && !(P.ac && P.hoja)); G.marca.style.left = P.x0 + 'px';
    /* subtítulos */
    var g = M.guion(s.mt), jin = g.jin && s.t >= g.jin[0] && s.t < g.jin[1], cie = g.cie && s.t >= g.cie[0] && s.t < g.cie[1], fin = s.t >= g.col, W = pal(s.mt, s.t), ks, ht;
    if (s.paso) { ks = 'p' + mt; ht = '<small>' + MP_T(v.pasoT) + '</small><i>' + v.pasoNum + '</i>' + M.D.es[mt - 1]; }
    else if (s.carga === 2) { ks = 'e'; ht = '<div class="mp-e-err" role="alert" style="position:relative;display:inline-flex">' + MP_T('No pudimos cargar el audio') + '<button>' + MP_T('Reintentar') + '</button></div>'; }
    else if (jin || cie) { ks = 'j'; ht = '<span style="font:9px RF,sans-serif;letter-spacing:.05em">MEGATRENDS CARDS</span> <span style="font:9px GeistPixel;letter-spacing:.08em;opacity:.6">' + MP_T(jin ? 'JINGLE' : 'CIERRE') + '</span>'; }
    else if (fin) { ks = 'f' + s.mt; ht = '<div class="mp-e-nota">' + g.ps[g.ps.length - 1] + '</div><div class="mp-e-acc"><button>' + MP_T('Ver las fuentes') + '</button><button>' + MP_T('Compartir') + '</button></div>'; }
    else if (s.pan === 'player' && s.modo === 'texto') { ks = 'v'; ht = ''; }
    else { ks = 'w' + s.mt + '-' + W.k; ht = ''; for (var n = W.z[0]; n <= W.z[1]; n++) ht += '<b style="' + (n === W.k ? 'background:#0A0A0A;color:#FFF;box-shadow:-5px 0 0 #0A0A0A,5px 0 0 #0A0A0A' : n < W.k ? '' : 'color:rgba(10,10,10,.5)') + '">' + g.pal[n][0] + '</b> '; }
    if (ks !== kSub) { kSub = ks; G.sub.innerHTML = ht; var bs = G.sub.querySelectorAll('button'); if (s.carga === 2) { if (bs[0]) bs[0].onclick = function () { app.reintenta(); }; } else if (fin && bs.length) { bs[0].onclick = hazlo('aFuentes'); bs[1].onclick = hazlo('comparte'); } }
    G.sub.style.left = P.x0 + 'px'; G.sub.style.width = Math.min(P.gr ? 920 : 760, P.foto.w - 2 * P.x0) + 'px'; G.sub.style.top = P.foto.h - P.sub + 'px'; G.sub.style.fontSize = P.fz + 'px'; G.sub.style.lineHeight = P.lh + 'px';
    /* barra */
    px(G.bar, P.bar); G.fila.style.left = P.x0 + 'px'; G.fila.style.top = P.ac ? '4px' : P.bar.h < 88 ? '13px' : '19px'; G.n.textContent = v.bNom; G.h.textContent = MP_T(v.bT);
    if (!!G.cg !== (s.carga === 1)) { if (G.cg) { G.cg(); G.cg = null; G.h.style.opacity = ''; } else { var ln = el('div', 'mc-linea', '', lin.parentNode), av = el('span', 'mp-e-av', '', G.h.parentNode), qa = M.aviso(av); ln.style.cssText = av.style.position = 'absolute'; ln.style.inset = '0'; ln.setAttribute('aria-hidden', 'true'); av.setAttribute('aria-hidden', 'true'); av.style.cssText = 'position:absolute;left:0;top:23px;height:20px;margin:0;opacity:1'; if (window.MTCCarga) G.h.style.opacity = 0; G.cg = function () { qa(); ln.remove(); av.remove(); }; } } G.rg.value = v.rango; var ic = s.carga === 2 ? 'otra' : v.icoS ? 'pausa' : 'play', kp = ic + (s.carga === 1); if (G.kp !== kp) { G.kp = kp; G.play.innerHTML = PATH[ic]; G.play.setAttribute('aria-label', MP_T(v.bAria)); }
    if (G.kc !== v.gKey) { G.kc = v.gKey; G.cor.setAttribute('aria-label', MP_T(v.gAria)); G.cor.setAttribute('aria-pressed', v.gSi); G.cor.innerHTML = '<svg width="19" height="18" viewBox="0 0 19 18" fill="' + (v.gSi ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.600" stroke-linejoin="round"><path d="M9.500 16.300C3.600 12.300 1.300 9.400 1.300 6.100 1.300 3.500 3.200 1.500 5.600 1.500c1.600 0 3 .9 3.900 2.300.900-1.400 2.300-2.300 3.900-2.300 2.400 0 4.300 2 4.300 4.600 0 3.300-2.300 6.200-8.200 10.200z"/></svg>'; }
    if (!lin.__mtc) v.cvBarraE(lin); /* lienzo propio: si usa el de la barra del celular, al girar a vertical la línea queda gris */
  }
  addEventListener('keydown', function (e) { if (!M.esc || !app || !M.abierto || /INPUT|TEXTAREA/.test(e.target.tagName) && e.key !== ' ' || e.metaKey || e.ctrlKey) return; var v = app.renderVals(), k = e.key; if (k === ' ' && e.target.tagName !== 'BUTTON') { v.play(); e.preventDefault(); } else if (k === 'ArrowLeft') v.menos15(); else if (k === 'ArrowRight') v.mas15(); else if (k === 'n' || k === 'N') app.r.avanza(1); });
  pinta.nueva = function () { G = null; kSub = kFoto = ''; caja.replaceChildren(); };
  return pinta;
})();
