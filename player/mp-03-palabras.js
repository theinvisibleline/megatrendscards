/* MTC Player · ronda 3 (Perla): palabras y emojis, botón de la ficha y encuadre de las fotos */
(function () {
  var M = window.MTC, Q = M.r2, TAU = Math.PI * 2;
  var DIC = [["huev",0,"🥚"],["hilo",0,"🧵"],["red",1,"🕸️"],["trama",0,"🕸️"],["malla",0,"🕸️"],["bolsa",1,"👜"],["vida",1,"🌱"],["plastic",0,"🧴"],["telecomunic",0,"📡"],["personas",1,"👥"],["poblacion",0,"👥"],["especie",0,"🦋"],["ecosistem",0,"🌿"],["agricult",0,"🌾"],["tala",1,"🪓"],["clima",0,"🌡️"],["bosque",0,"🌳"],["arrecif",0,"🪸"],["insect",0,"🐝"],["polin",0,"🐝"],["aves",0,"🐦"],["mamifer",0,"🐘"],["anfibi",0,"🐸"],["corales",0,"🪸"],["cicada",0,"🌴"],["extin",0,"🦤"],["conserv",0,"🛡️"],["protegid",0,"🛡️"],["planeta",0,"🌍"],["mundo",0,"🌍"],["mundial",0,"🌍"],["tierra",0,"🌍"],["global",0,"🌍"],["gases",0,"💨"],["factura",0,"🧾"],["ticket",0,"🧾"],["termometr",0,"🌡️"],["costo",0,"💸"],["pagar",0,"💸"],["pagand",0,"💸"],["calent",0,"🔥"],["calient",0,"🔥"],["bombilla",0,"💡"],["petrole",0,"🛢️"],["carbon",0,"🪨"],["sol",1,"☀️"],["viento",0,"🌬️"],["electric",0,"⚡"],["botella",0,"🍾"],["agua",0,"💧"],["oceano",0,"🌊"],["marin",0,"🌊"],["lujo",0,"💎"],["lata",1,"🥫"],["comida",0,"🍽️"],["aliment",0,"🍎"],["comer",0,"🍽️"],["antirrob",0,"🔒"],["teclado",0,"🔢"],["suelo",0,"🌱"],["cultivo",0,"🌾"],["ganad",0,"🐄"],["esponja",0,"🧽"],["mancha",0,"🖤"],["limpi",0,"🧼"],["aire",0,"💨"],["dentadura",0,"🦷"],["dientes",0,"🦷"],["vaso",0,"🥛"],["chupete",0,"🍼"],["niños",0,"👶"],["nacen",0,"👶"],["mayores",0,"👵"],["noche",0,"🌙"],["años",0,"📅"],["banco",0,"🏦"],["parlament",0,"🏛️"],["mujeres",0,"👩"],["hombres",0,"👨"],["poder",0,"👑"],["trabajo",0,"💼"],["trabaja",0,"💼"],["empleo",0,"💼"],["casa",0,"🏠"],["diversidad",0,"🌈"],["cremallera",0,"🤐"],["enferm",0,"🤒"],["salud",0,"🩺"],["ciudad",0,"🏙️"],["urban",0,"🏙️"],["zonas",0,"📍"],["fosforo",0,"🔥"],["garra",0,"🕹️"],["pasaporte",0,"🛂"],["suerte",0,"🎲"],["pais",0,"🗺️"],["migr",0,"🧳"],["conflicto",0,"⚠️"],["calculadora",0,"🧮"],["respuesta",0,"💬"],["responder",0,"💬"],["pregunt",0,"❓"],["aprend",0,"📚"],["credencial",0,"🪪"],["bateria",0,"🪫"],["tecnolog",0,"💻"],["almohada",0,"🛏️"],["interruptor",0,"🔌"],["pantalla",0,"📱"],["redes",0,"🌐"],["conectad",0,"📶"],["descanso",0,"😴"],["carrito",0,"🛒"],["hierro",0,"🔩"],["madera",0,"🪵"],["arena",0,"🏖️"],["compart",0,"🤝"],["material",0,"🧱"],["lasaña",0,"🍝"],["vela",1,"🕯️"],["cumpleaños",0,"🎂"],["celebracion",0,"🎉"],["solos",0,"🧍"],["sola",1,"🧍"],["familia",0,"👪"],["tecla",1,"⌨️"],["teclas",0,"🧮"],["placas",0,"🖥️"],["computo",0,"🖥️"],["maquinas",1,"🤖"],["miel",0,"🍯"],["panal",0,"🐝"],["frasco",0,"🫙"],["manos",0,"🙌"],["datos",0,"📊"],["selector",0,"🎚️"],["adn",0,"🧬"],["editar",0,"✂️"],["edita",0,"✂️"],["medicina",0,"💊"],["dueño",0,"🔑"],["turno",0,"🎟️"],["orbita",0,"🛰️"],["cohete",0,"🚀"],["espacio",0,"🌌"],["satelite",0,"🛰️"],["cielo",0,"🌌"],["supermercado",0,"🛒"],["sillon",0,"🛋️"],["asia",0,"🌏"],["embala",0,"📦"],["muda",1,"🚚"],["economi",0,"📈"],["copas",0,"🥂"],["champaña",0,"🍾"],["brinda",0,"🥂"],["deuda",0,"💳"],["crisis",0,"📉"],["riesgo",0,"⚠️"],["regleta",0,"🔌"],["ingreso",0,"💵"],["riqueza",0,"💰"],["democracia",0,"🗳️"],["eleccion",0,"🗳️"],["hotel",0,"🛎️"],["campana",0,"🛎️"],["plato",0,"🍽️"],["moneda",0,"🪙"],["dolar",0,"💵"],["pobreza",0,"🪙"],["zapatilla",0,"👟"],["comercio",0,"🚢"],["comerciar",0,"🚢"],["alianza",0,"🤝"],["amigos",0,"🤝"],["microfono",0,"🎙️"],["voz",1,"🗣️"],["transfusion",0,"🩸"],["acuerdo",0,"🤝"],["frontera",0,"🚧"],["osito",0,"🧸"],["peluche",0,"🧸"],["camara",0,"📷"],["lente",0,"👁️"],["observa",0,"👁️"],["proteg",0,"🛡️"],["control",0,"🎛️"],["segur",0,"🔐"],["libre",0,"🕊️"],["dron",0,"🛸"],["drones",0,"🛸"],["guerra",0,"🪖"],["ciber",0,"💻"],["desinform",0,"📰"],["oferta",0,"🏷️"],["vitrina",0,"🔍"],["document",0,"📄"],["transparen",0,"🪟"],["confia",0,"🤝"],["institucion",0,"🏛️"],["meta",1,"🎯"],["indice",0,"📉"],["caza",0,"🏹"],["pesca",0,"🎣"]], FON = [["🌡️","🔥","🧾","🌍"],["⚡","💡","☀️","🛢️"],["💧","🚰","🏔️","🌍"],["🥫","🌾","🍽️","🔒"],["🧽","💨","🏭","🧴"],["🥚","🕸️","🌳","🦋"],["🦷","🍼","👵","🎂"],["⚖️","🏛️","👩","🌈"],["🩺","❤️‍🩹","💊","⏳"],["🏙️","🔥","🚇","🏠"],["🧳","🛂","🌍","🎲"],["🧮","❓","📚","💡"],["🪪","🪫","💼","⏰"],["🛏️","📶","📱","😴"],["🛒","🧱","🪵","📦"],["🕯️","🍝","🏠","🧍"],["🤖","🖥️","💬","⚡"],["🍯","🐝","📊","🫙"],["🧬","🎚️","🔬","🌱"],["🚀","🛰️","🎟️","🌌"],["🌏","📦","📈","👑"],["🥂","💳","📉","⚠️"],["🔌","💰","⚖️","👑"],["🪙","🍽️","📉","🌍"],["👟","🚢","🌐","✂️"],["🎙️","🗳️","🏛️","🔇"],["🩸","🤝","🌍","📉"],["🧸","📷","🔐","👁️"],["🛸","🪖","📡","💻"],["🔍","📄","🤝","🏛️"]], BB = [[0.29,0.053,0.707,0.947],[0.21,0.053,0.793,0.943],[0.16,0.053,0.83,0.94],[0.177,0.053,0.8,0.947],[0.187,0.06,0.82,0.943],[0.203,0.0,0.797,0.893],[0.1,0.053,0.9,0.947],[0.053,0.073,0.933,0.927],[0.33,0.057,0.673,0.943],[0.243,0.053,0.753,0.947],[0.323,0.073,0.68,0.947],[0.203,0.077,0.793,0.943],[0.3,0.053,0.7,0.947],[0.09,0.057,0.9,0.943],[0.18,0.053,0.82,0.947],[0.053,0.22,0.943,0.807],[0.097,0.087,0.913,0.943],[0.293,0.053,0.703,0.947],[0.313,0.053,0.687,0.947],[0.277,0.053,0.723,0.947],[0.223,0.053,0.777,0.947],[0.15,0.06,0.863,0.947],[0.053,0.236,0.947,0.763],[0.2,0.133,0.943,0.863],[0.053,0.333,0.943,0.677],[0.253,0.053,0.75,0.947],[0.313,0.0,0.687,1.0],[0.143,0.06,0.86,0.947],[0.1,0.053,0.9,0.947],[0.147,0.053,0.853,0.95]];
  var VACIAS = ' que como para pero sino sus los las del una uno unos unas con por este esta esto estos estas entre desde hasta cada mas muy son sea ser fue han hay sin sobre tan todo toda todos todas otro otra otros donde quien cual cuanto cuanta tras sigue lleva dice hace mucho algo nadie nunca siempre aunque cuando mientras tambien solo aun mismo misma menos cerca frente cuan sean estan esta tiene tienen puede pueden cual porque tres dos cuatro cinco seis veces dentro debajo encima encima hacia aqui ahora luego casi algun alguna algunos queda quedan falta edition budget menos segun mide pregunta pagina megatendencia dicen tenia habia eran sera unas poco mitad ellos ';
  function limpia(w) { return w.toLowerCase().normalize('NFD').replace(/[\u0300-\u0302\u0304-\u036f]/g, '').normalize('NFC').replace(/[^a-zñ0-9%]/g, ''); }
  function emoji(w) { if (M.len === 'en') return M.emojiEn(w); var x = limpia(w); for (var i = 0; i < DIC.length; i++) { var d = DIC[i]; if (d[1] ? x === d[0] : x.indexOf(d[0]) === 0) return d[2]; } return ''; }
  function clave(w) { if (M.len === 'en') return M.claveEn(w); var x = limpia(w); return x.length > 3 && VACIAS.indexOf(' ' + x + ' ') < 0; }
  function lum(h) { var a = [1, 3, 5].map(function (i) { var v = parseInt(h.substr(i, 2), 16) / 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * a[0] + .7152 * a[1] + .0722 * a[2]; }
  function sobre(h) { return (lum(h) + .05) / .053 >= 1.05 / (lum(h) + .05) ? '#0A0A0A' : '#FFFFFF'; }
  /* la frase que suena, con sus palabras clave, sus emojis y lo que ya se dijo */
  function frase(mt, t) {
    var g = M.guion(mt), i = -1, k = 0, a = 0, b = g.t.length; while (a < b) { var m = (a + b) >> 1; if (g.t[m] <= t) a = m + 1; else b = m; } i = a - 1;
    while (k < g.fr.length - 1 && g.fr[k][1] < i) k++;
    var f = g.fr[k], fo = FON[mt - 1], C = M.CL[M.clDe(mt)], P = [C.c, '#FFFFFF', C.p[1], C.p[2], C.a[M.kDe(mt)], C.p[7]], out = [], ne = 0;
    for (var j = f[0]; j <= f[1]; j++) { var w = g.pal[j][0], e = emoji(w), c = clave(w); if (e === '🏦' && mt === 8) e = '🪑'; if (e) ne++; out.push({ w: w.replace(/[;:«»¿?¡!“”]|[.,](?!\d)/g, ''), cruda: w, e: e, clave: c, dicho: j <= i, ahora: j === i }); }
    var ks = out.filter(function (x) { return x.clave; }); if (!ne && ks.length) ks[ks.length - 1].e = fo[k % 4];
    var u = null; ks.forEach(function (x) { if (x.dicho) u = x; }); u = u || ks[0] || out[0];
    var ue = null; out.forEach(function (x) { if (x.dicho && x.e) ue = x.e; });
    return { n: k, todas: out, claves: ks, ultima: u.w, emoji: ue || fo[k % 4], extra: fo[(k + 1) % 4], extra2: fo[(k + 2) % 4], P: P, idx: ks.indexOf(u) };
  }
  /* foto en grande: cada objeto se escala por su contorno, sin cortarlo */
  function encuadre(mt, W, H, cx, cy) { var b = BB[mt - 1], s = Math.min(W / (b[2] - b[0]), H / (b[3] - b[1]), 900); return { s: Math.round(s), x: Math.round(cx - s * (b[0] + b[2]) / 2), y: Math.round(cy - s * (b[1] + b[3]) / 2) }; }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function claro(mt) { var c = M.CL[M.clDe(mt)]; return M.rampa('claro' + mt, [c.c, c.p[2], c.c, c.p[7], c.p[2], c.c]); }
  /* el botón negro no se mueve ni cambia de tamaño: la animación sale de él y vuelve */
  function boton(c, w, h, t, mt, o) {
    var r = 20, x = r + 14, y = h / 2, T = 7, u = (t + .6) % T, ab = suave(u / .9) * (1 - suave((u - 3.6) / .9));
    if (o.tipo === 'pildora') {
      if (o.suena) ab = 0; if (ab > .004) { var L = o.largo * ab; Q.capsula(c, x, y, x + L, y, r * (.9 + .1 * ab), t * .05, .5, claro(mt)); }
      if (o.suena) { var p = r + 2 + 4 * o.voz; Q.capsula(c, x - 3, y, x + 3, y, p, t * .08, .3, Q.fino(mt)); }
    } else if (o.tipo === 'brote') {
      var ex = o.suena ? .3 + .7 * o.voz : ab, R = Q.fino(mt), an = [-.62, 0, .62, -1.05, 1.05][(mt + 4) % 5], cs = Math.cos(an), sn = Math.sin(an); if (ex > .02) for (var i = 0; i < 4; i++) {
        var d = -12.6 + i * 8.4, me = Math.sqrt(400 - d * d), l = (6 + 7 * (.5 + .5 * Math.sin(t * 1.7 + i * 1.9))) * ex, k = (6 + 7 * (.5 + .5 * Math.cos(t * 1.4 + i * 2.3))) * ex, px = o.cx - sn * d, py = y + cs * d;
        Q.capsula(c, px - cs * (me + k - 4), py - sn * (me + k - 4), px + cs * (me + l - 4), py + sn * (me + l - 4), 3.4, i * .17 + t * .05, .4, R); }
    }
  }
  function ventana(c, w, h, t, mt, o) { /* las cápsulas de la megatendencia, vivas dentro del botón */
    c.save(); c.beginPath(); c.arc(w / 2, h / 2, w / 2, 0, TAU); c.clip(); c.globalAlpha = o.alfa; c.translate(w * .02, h * .02); Q.color(c, w * .96, h * .96, t * 1.6, mt, { v: o.voz }); c.restore(); var g = c.createRadialGradient(w / 2, h / 2, 6, w / 2, h / 2, 15); g.addColorStop(0, 'rgba(14,15,20,.96)'); g.addColorStop(1, 'rgba(14,15,20,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  }
  /* renglones de texto que suben; el desenfoque se dibuja por capas porque Safari no admite filter en canvas */
  function renglon(c, x, y, L, g, b, col, a) {
    if (a < .01 || L < .5) return; var n = b < .3 ? 1 : 9, i, p; c.strokeStyle = col; c.lineCap = 'round';
    if (n === 1) { c.globalAlpha = a; c.lineWidth = g; c.beginPath(); c.moveTo(x + g / 2, y); c.lineTo(x + Math.max(g / 2 + .01, L - g / 2), y); c.stroke(); c.globalAlpha = 1; return; }
    p = 1 - Math.pow(1 - Math.min(.97, a * g / (g + b * .75)), 1 / n);
    for (i = n; i > 0; i--) { var k = i / n, w = Math.max(.6, g * .5 + 2.5 * b * k * k); c.globalAlpha = p; c.lineWidth = w; c.beginPath(); c.moveTo(x + g / 2, y); c.lineTo(x + Math.max(g / 2 + .01, L - g / 2), y); c.stroke(); }
    c.globalAlpha = 1;
  }
  function largo(mt, i) { var s = Math.sin((i + 1) * 12.9898 + mt * 78.233) * 43758.5453, r = s - Math.floor(s); return ((i % 6) + 6) % 6 === 4 ? .34 + .2 * r : .72 + .28 * r; }
  function rayas(c, w, h, t, mt, o) {
    var cl = M.CL[M.clDe(mt)], m = o.m, W = w - 2 * m, n = 6, sep = (h - 2 * m) / (n - 1), g = o.g, T = o.T / (o.suena ? 1.35 : 1), u = t / T, q = Math.floor(u), f = u - q;
    var pas = o.tipo === 'lee' ? suave((f - .72) / .28) : o.tipo === 'nace' ? f : suave((f - .35) / .65), i;
    for (i = -1; i <= n; i++) {
      var id = q + i, y = m + (i - pas) * sep, v = (y - m) / (h - 2 * m), L = W * largo(mt, id), e = Math.abs(v - .5) * 2, a = 1 - suave((e - .72) / .5), k = ((id % 3) + 3) % 3;
      var g1 = c.createLinearGradient(m, 0, m + W, 0); g1.addColorStop(0, o.negro ? '#0A0A0A' : cl.c); g1.addColorStop(1, o.negro ? '#0A0A0A' : [cl.p[1], cl.p[7], cl.c][k]);
      if (o.tipo === 'lee') {
        var r = 2 + pas, d = i - 2, llena = d < 0 ? 1 : d === 0 ? suave(f / .72) : 0, lejos = Math.max(0, (2 - (i - pas)) / 2.4);
        renglon(c, m, y, L, g, 0, '#D5D5DA', a * (d < 0 ? 0 : d === 0 ? 1 - llena * .4 : 1));
        if (llena > 0) renglon(c, m, y, L * llena, g, d < 0 ? 4.2 * Math.min(1, lejos) : 0, g1, a);
      } else if (o.tipo === 'nace') { var b = v > .42 ? 7 * suave((v - .42) / .6) : 5 * suave((.3 - v) / .4); renglon(c, m, y, L, g, b, g1, 1 - suave((e - .86) / .4)); }
      else { var bm = o.b == null ? 4.6 : o.b; renglon(c, m, y, L, g, bm * suave((e - (bm < 2 ? .62 : .3)) / (bm < 2 ? .5 : .75)), g1, a); }
    }
  }
  M.r3 = { frase: frase, encuadre: encuadre, boton: boton, rayas: rayas, claro: claro, ventana: ventana, sobre: sobre, emoji: emoji, FON: FON };
})();
