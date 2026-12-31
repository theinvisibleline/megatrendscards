// Lista del newsletter de Megatrends Cards.
//   POST /api/lista            guarda correo, idioma y día
//   GET  /api/lista/baja?t=…   página que pide confirmar la baja (abrirla no da de baja: los antivirus del correo abren enlaces)
//   POST /api/lista/baja?t=…   borra la fila; sirve también para el botón «Cancelar suscripción» de Gmail y Apple Mail
// No guarda la IP, el navegador ni el país. No envía correos.
const SITIO = 'https://megatrends.cards';
const VALE = /^[^\s@"<>(),;:\\[\]\x00-\x1f]{1,64}@[^\s@"<>(),;:\\[\]\x00-\x1f]+\.[^\s@"<>(),;:\\[\]\x00-\x1f.]{2,}$/;
const BOT = /bot|crawl|spider|headless|curl|python|wget/i;
const json = (d, status = 200) => Response.json(d, { status, headers: { 'cache-control': 'no-store' } });
const clave = () => [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('');

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname === '/api/lista') return req.method === 'POST' ? alta(req, env) : json({ ok: false }, 405);
    if (u.pathname === '/api/lista/baja') return baja(req, env, u);
    return json({ ok: false }, 404);
  },
};

async function alta(req, env) {
  if (req.headers.get('origin') !== SITIO || BOT.test(req.headers.get('user-agent') || '')) return json({ ok: false }, 403);
  try {
    // La IP solo sirve aquí para frenar abusos; no se guarda.
    const { success } = await env.FRENO.limit({ key: req.headers.get('cf-connecting-ip') || '-' });
    if (!success) return json({ ok: false }, 429);
    const txt = await req.text();
    if (txt.length > 1000) return json({ ok: false }, 413);
    let b; try { b = JSON.parse(txt); } catch { b = null; }
    if (!b || typeof b.correo !== 'string' || b.no) return json({ ok: false }, 400); // «no» es una casilla invisible: solo la rellenan programas
    const correo = b.correo.trim().toLowerCase();
    if (correo.length > 254 || !VALE.test(correo) || correo.includes('..')) return json({ ok: false }, 422);
    const dia = new Date(Date.now() - 5 * 3600e3).toISOString().slice(0, 10); // día de Panamá
    // Si ya estaba, no cambia nada y se responde igual: así nadie averigua quién está en la lista.
    await env.DB.prepare('INSERT INTO lista(correo,idioma,fecha,baja) VALUES(?,?,?,?) ON CONFLICT(correo) DO NOTHING')
      .bind(correo, b.idioma === 'en' ? 'en' : 'es', dia, clave()).run();
    return json({ ok: true });
  } catch { return json({ ok: false }, 503); }
}

const TX = {
  en: { t: 'Unsubscribe', p: 'You will stop receiving news from Megatrends Cards and your email will be deleted from our list.', b: 'Unsubscribe', ok: 'Done', okp: 'Your email is no longer on our list.', no: 'This link is no longer active', nop: 'That email is not on our list, or the link is incomplete.', f: 'Something went wrong', fp: 'Your email is still on our list. Please try again in a moment.', v: 'Go to Megatrends Cards' },
  es: { t: 'Darte de baja', p: 'Dejarás de recibir novedades de Megatrends Cards y borraremos tu correo de la lista.', b: 'Darme de baja', ok: 'Hecho', okp: 'Tu correo ya no está en nuestra lista.', no: 'Este enlace ya no está activo', nop: 'Ese correo no está en nuestra lista, o el enlace está incompleto.', f: 'Algo salió mal', fp: 'Tu correo sigue en nuestra lista. Inténtalo de nuevo en un momento.', v: 'Ir a Megatrends Cards' },
};
async function baja(req, env, u) {
  let l = /^\s*en\b/i.test(req.headers.get('accept-language') || '') ? 'en' : 'es';
  if (req.method !== 'GET' && req.method !== 'POST') return json({ ok: false }, 405);
  const t = u.searchParams.get('t') || '';
  try {
    const fila = /^[0-9a-f]{32}$/.test(t)
      ? await env.DB.prepare(req.method === 'POST' ? 'DELETE FROM lista WHERE baja=? RETURNING idioma' : 'SELECT idioma FROM lista WHERE baja=?').bind(t).first()
      : null;
    if (!fila) return pagina(l, TX[l].no, TX[l].nop);
    l = fila.idioma;
    return req.method === 'POST' ? pagina(l, TX[l].ok, TX[l].okp) : pagina(l, TX[l].t, TX[l].p, TX[l].b);
  } catch { return pagina(l, TX[l].f, TX[l].fp, '', 503); }
}
// El formulario vuelve a la misma dirección, así que la clave no se escribe en la página.
function pagina(l, h, p, boton = '', status = 200) {
  return new Response(`<!DOCTYPE html><html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${h} | Megatrends Cards</title><style>
@font-face{font-family:G;src:url(/fonts/Geist-Regular.woff2) format("woff2");font-weight:400}@font-face{font-family:G;src:url(/fonts/Geist-Medium.woff2) format("woff2");font-weight:500}
body{margin:0;background:#fff;color:#0a0a0a;font:400 17px/25px G,system-ui,sans-serif}main{max-width:440px;margin:0 auto;padding:18vh 20px 40px}
h1{margin:0;font-size:30px;line-height:36px;font-weight:500;letter-spacing:-.03em}p{margin:12px 0 28px;color:#5f6167}
button{all:unset;box-sizing:border-box;height:54px;padding:0 26px;border-radius:27px;background:#0a0a0a;color:#fff;font-weight:500;cursor:pointer}button:focus-visible,a:focus-visible{outline:2px solid #1f6bff;outline-offset:3px}a{color:inherit;text-underline-offset:3px}</style></head>
<body><main><h1>${h}</h1><p>${p}</p>${boton ? `<form method="post"><button>${boton}</button></form>` : `<a href="/">${TX[l].v}</a>`}</main></body></html>`, {
    status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'referrer-policy': 'no-referrer', 'x-robots-tag': 'noindex',
      'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; font-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'" },
  });
}
