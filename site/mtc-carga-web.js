/* Megatrends Cards · iconos de espera de la web. Necesita comun/mtc-carga.js antes */
(() => {
  'use strict';
  const {
    pieza,
    u: {
      RE,
      GL,
      CW,
      CH,
      TL,
      LE,
      SG,
      GEO,
      e,
      sal,
      ies,
      sen,
      n,
      mix,
      reb,
      vez,
      signo,
      letras,
      linea,
      fondo,
      anc,
      tx,
      junto,
      uid,
      paso,
      luz,
      dentro,
      filaW,
    },
  } = MTCCarga;
  const DO = '#FBFBFC';
  /* 3 · Cargar datos: la carta se voltea y el trabajo pasa en el dorso; al terminar vuelve con otro signo. No dice cuánto falta: avanza, se completa y empieza de nuevo */
  const prep = (k, nom, dib) => {
    pieza(k, {
      texto: 'Preparando tu PDF',
      h: CH,
      q: 4.6,
      f(t, c) {
        const T = RE * 3,
          i = Math.floor(t / T),
          u = t % T,
          v = ies(e(u, 0.8, 1.4)) + ies(e(u, 6, 6.6)),
          co = Math.cos(v * Math.PI),
          w = Math.max(GL + 0.1, CW * Math.abs(co)),
          x = (CW - w) / 2,
          W = c.solo ? CW : filaW(c.tx),
          p = paso(t, W),
          fr = co >= 0,
          gi = (d) => `<g transform="translate(16 0) scale(${n(Math.max(0.01, Math.abs(co)))} 1) translate(-16 0)">${d}</g>`,
          [fo, ink] = fr ? ['', ''] : dib(u, t);
        return (
          fondo(x, 0, w, CH, 6.8, fr ? undefined : DO) +
          (fr ? '' : gi(fo)) +
          (c.luz ? dentro(p, Math.max(26, W * 0.24), x, 0, w, CH, 6.8) : '') +
          luz(linea(x, 0, w, CH) + gi(fr ? letras() + signo(vez(i + (u > 3 ? 1 : 0), 3)) : ink) + (c.solo ? '' : junto(c.tx)), p, W, c.luz)
        );
      },
    });
  };
  /* el documento se va armando: título, imagen y renglones */
  prep('cargar', 'El documento se arma', (u) => {
    const g = (a, b) => ies(e(u, a, b)),
      re = (y, l, a, b) => {
        const q = g(a, b);
        return q <= 0.01 ? '' : `<path d="M7 ${y}h${n(l * q)}" stroke="currentColor" stroke-width="${GL}" stroke-linecap="round"/>`;
      },
      q = g(2.1, 3);
    return [
      q > 0.01 ? `<rect x="6.2" y="13.4" width="${n(19.6 * q)}" height="9.2" rx="1.6" fill="#DFE0E4"/>` : '',
      re(9, 9, 1.5, 2.1) + re(27, 18, 3, 3.7) + re(31, 18, 3.7, 4.4) + re(35, 10.5, 4.4, 4.9),
    ];
  });

  /* 9 · MT Mixer: la carta se abre como un libro, se vuelve escenario y se levantan las dos fuerzas */
  /* las fuerzas de ejemplo; en la web se le pasan los iconos de ICO, en una cuadrícula de 48 × 48; la pieza mide cada dibujo y apoya su base en la línea del escenario. flota: true la mece un poco, con la base en y = 38 */
  const alza = (fz) => {
    if (fz.alza == null) {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      g.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
      g.innerHTML = '<g>' + fz.icono + '</g>';
      document.body.append(g);
      const b = g.firstChild.getBBox();
      g.remove();
      fz.alza = 42 - b.y - b.height;
    }
    return fz.alza;
  };
  const EJ = [
    {
      nombre: 'Desarrollo urbano',
      icono: '<path d="M9 42V22h10v20M19 42V10h12v32M31 42V18h9v24M23 16h4M23 22h4M23 28h4M12 28h4M35 24h2"/>',
    },
    {
      nombre: 'Agua',
      flota: true,
      icono: '<path d="M24 6C24 6 13 19 13 27a11 11 0 0 0 22 0C35 19 24 6 24 6Z"/><path d="M19 29a5 5 0 0 0 5 5"/>',
    },
  ];
  const hoja = (x0, x1, yc, h, f0, f1, r0, r1) => {
    const s = Math.sign(x1 - x0) || 1,
      w = Math.abs(x1 - x0),
      a = Math.min(r0, w / 2) * s,
      b = Math.min(r1, w / 2) * s,
      yi = (x) => {
        const k = w ? Math.abs(x - x0) / w : 0;
        return (h / 2) * mix(f0, f1, k);
      };
    return `M${n(x0 + a)} ${n(yc - yi(x0 + a))}L${n(x1 - b)} ${n(yc - yi(x1 - b))}Q${n(x1)} ${n(yc - yi(x1))} ${n(x1)} ${n(yc - yi(x1) + Math.min(r1, w / 2))}V${n(yc + yi(x1) - Math.min(r1, w / 2))}Q${n(x1)} ${n(yc + yi(x1))} ${n(x1 - b)} ${n(yc + yi(x1 - b))}L${n(x0 + a)} ${n(yc + yi(x0 + a))}Q${n(x0)} ${n(yc + yi(x0))} ${n(x0)} ${n(yc + yi(x0) - Math.min(r0, w / 2))}V${n(yc - yi(x0) + Math.min(r0, w / 2))}Q${n(x0)} ${n(yc - yi(x0))} ${n(x0 + a)} ${n(yc - yi(x0 + a))}Z`;
  };
  /* un nombre de más de 150 px va en dos líneas: las más parejas que se pueda, sin dejar «y», «de» o «el» al final de la primera, y mejor si la segunda empieza con ese enlace. Así nunca chocan los dos nombres, que están a 158 px */
  const ENL = /^(y|e|o|u|de|del|el|la|los|las|en|a|al|con|and|or|of|the|in|to|for|&)$/i;
  const renglones = (s) => {
    if (!s) return [];
    if (anc(s) <= 150) return [s];
    const P = s.split(' ');
    let B = [s],
      m = 1e9;
    for (let i = 1; i < P.length; i++) {
      if (ENL.test(P[i - 1])) continue;
      const R = [P.slice(0, i).join(' '), P.slice(i).join(' ')],
        w = Math.max(...R.map((x) => anc(x))) + (ENL.test(P[i]) ? 0 : 15);
      if (w < m) {
        m = w;
        B = R;
      }
    }
    return B;
  };
  /* la apertura corre una vez; después el escenario se queda con la luz pasando hasta que se quita */
  pieza('escenario', {
    texto: 'Escribiendo el escenario',
    w: () => 330,
    h: 236,
    q: 9.2,
    t: (t) => (t < 7.2 ? t : 7.2 + ((t - 7.2) % (RE * 2))),
    f(t, c) {
      const u = t,
        i = 0,
        ci = ies(e(u, 12.3, 13.5)),
        cre = ies(e(u, 1, 1.8)) * (1 - e(ci, 0.75, 1)),
        ab = ies(e(u, 1.75, 3.05)) * (1 - e(ci, 0.3, 0.8)),
        an = ies(e(u, 2.95, 3.7)) * (1 - e(ci, 0, 0.4)),
        yc = 102,
        X = 165,
        es = e(ci, 0, 0.35),
        on = c.luz;
      const w = mix(CW, 104, cre),
        h = mix(CH, 143, cre),
        r = mix(6.8, 11, cre);
      let fo = '',
        ink = '';
      /* luz del escenario: aparece detrás de las dos fuerzas */
      const k = uid(),
        lz = an;
      if (an < 1) {
        const th = ab * Math.PI,
          hx = X - w / 2 + (ab * w) / 2,
          fx = hx + w * Math.cos(th),
          pr = 1 / (1 - (Math.sin(th) * w) / 430),
          ri = r * (1 - e(ab, 0, 0.06)),
          am = an;
        if (am <= 0) {
          if (ab > 0) {
            fo += `<path d="${hoja(hx, hx + w, yc, h, 1, 1, ri, r)}" fill="#14161A"/>`;
            ink += `<path d="${hoja(hx, hx + w, yc, h, 1, 1, ri, r)}" fill="none" stroke="currentColor" stroke-width="${GL}"/>`;
          }
          const ho = hoja(hx, fx, yc, h, 1, pr, ri, r);
          if (ab > 0 && ab < 1) fo += `<path d="${ho}" fill="${th < Math.PI / 2 ? '#0A0B0D' : '#14161A'}"/>`;
          const tapa = `<path d="${ho}" fill="${ab > 0 ? (th < Math.PI / 2 ? '#101215' : '#14161A') : 'none'}" stroke="currentColor" stroke-width="${GL}" stroke-linejoin="round"/>`;
          const lo = 1 - e(ab, 0.12, 0.42),
            z = w / CW,
            cc = Math.max(0.02, Math.cos(th));
          ink +=
            tapa +
            (lo > 0 && th < Math.PI / 2
              ? `<g opacity="${n(lo)}" transform="translate(${n(hx)} ${n(yc - h / 2)}) scale(${n(z * cc)} ${n(z)})">${letras()}${signo(vez(i, 2))}</g>`
              : '');
        } else {
          const ww = mix(2 * w, 330, am),
            hh = mix(h, 200, am),
            d = hoja(X - ww / 2, X + ww / 2, yc, hh, 1, 1, mix(r, 16, am), mix(r, 16, am));
          fo += `<path d="${d}" fill="#14161A"/>`;
          ink +=
            `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${GL}"/>` +
            (am < 0.6
              ? `<path d="M${X} ${n(yc - hh / 2)}v${n(hh)}" stroke="currentColor" stroke-width="${GL}" opacity="${n(1 - am / 0.6)}"/>`
              : '');
        }
      } else {
        const d = hoja(0.8, 329.2, yc, 200, 1, 1, 16, 16);
        fo += `<path d="${d}" fill="#14161A"/>`;
        ink += `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${GL}"/>`;
      }
      if (lz > 0)
        fo += `<radialGradient id="${k}" gradientUnits="userSpaceOnUse" cx="${n(X - Math.cos((u / RE) * Math.PI) * 66)}" cy="112" r="135" gradientTransform="translate(0 50) scale(1 .55)"><stop offset="0" stop-color="#fff" stop-opacity=".17"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><clipPath id="${k}c"><rect x="2" y="3" width="326" height="109"/></clipPath><rect x="2" y="3" width="326" height="109" fill="url(#${k})" opacity="${n(lz)}"/>`;
      const su = ies(e(u, 3.45, 4.25)) * (1 - es);
      if (su > 0)
        ink += `<path d="M${n(X - 138 * su)} 112H${n(X + 138 * su)}" stroke="currentColor" stroke-width="${GL}" stroke-linecap="round"/>`;
      const PAR = (c.datos || EJ).slice(0, 2),
        RN = PAR.map((f) => renglones(f.nombre)),
        ba = RN.some((R) => R.length > 1) ? 11 : 0;
      PAR.forEach((fz, j) => {
        const x = [86, 244][j],
          a = [4.1, 4.5][j];
        const p = reb(e(u, a, a + 0.75)) * (1 - es),
          o = e(u, a, a + 0.15) * (1 - es),
          no = sal(e(u, a + 0.55, a + 1)) * (1 - es);
        if (o > 0)
          ink += `<g transform="translate(${x} 111.2) scale(1.75 ${n(1.75 * Math.max(0.01, p))}) translate(-24 -42)" opacity="${n(o)}" fill="none" stroke="currentColor" stroke-width="${n(GL / 1.75)}" stroke-linecap="round" stroke-linejoin="round">${fz.flota ? `<g transform="translate(0 ${n(3.2 + Math.sin((u / RE) * Math.PI) * 0.8)})">${fz.icono}</g>` : Math.abs(alza(fz)) > 0.05 ? `<g transform="translate(0 ${n(alza(fz))})">${fz.icono}</g>` : fz.icono}</g>`;
        if (no > 0)
          RN[j].forEach((R, i) => {
            ink += tx(R, x, 134 + i * 16, TL, { a: 'middle', o: no });
          });
      });
      [
        [27, 158 + ba, 214, 5.4, 0.9],
        [27, 173 + ba, 150, 6.2, 0.7],
      ].forEach(([x, y, l, a, d]) => {
        const v = sal(e(u, a, a + d)) * (1 - es);
        if (v > 0) ink += `<rect x="${x}" y="${y}" width="${n(Math.max(6, l * v))}" height="6" rx="3" fill="currentColor" opacity=".5"/>`;
      });
      const L = c.tx,
        W = anc(L),
        p = paso(u, 330);
      return (
        fo +
        luz(ink, p, 330, on, 0.2) +
        `<g transform="translate(${n(165 - W / 2)} 0)">${luz(`<g class="mc-it">${tx(L, 0, 232)}</g>`, paso(u, W), W, on)}</g>`
      );
    },
  });
})();
