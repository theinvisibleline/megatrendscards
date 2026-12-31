// Contador de Megatrends Cards. Guarda sumas por día, nunca recorridos.
// No escribe la IP, el navegador ni ningún identificador. Plan: claude/Plan_analiticas_MTC_2026-12-22.md
const SITIO = 'https://megatrends.cards';
const MT = 'MT(0[1-9]|[12][0-9]|30)';
const EV = {
  visita: /^$|^app$/,
  ficha: new RegExp('^' + MT + '$'),
  lamina: new RegExp('^' + MT + '/([1-9]|datos)$'),
  lectura: /^$/,
  fuentes: new RegExp('^' + MT + '$'),
  audio: new RegExp('^' + MT + '/(inicio|sin-audio|mitad|final)$'),
  pagina: /^[a-z0-9-]{1,24}$/,
  vista: /^(pila|fila|tablero|cuadricula|abrir)$/,
  herramienta: /^(player|mixer)$/,
  buscar: /^(con|sin)$/,
  pdf: new RegExp('^' + MT + '$'),
  compartir: /^(wa|link|share|img|save|dl|otro)$/,
  instalar: /^$/, suscribir: /^$/,
  error: /^[a-z0-9_.-]{1,24}:\d{1,6}$/,
};
const BOT = /bot|crawl|googleother|claude-|spider|headless|lighthouse|preview|facebookexternalhit|curl|python|wget/i;
const no = (s = 204) => new Response(null, { status: s, headers: { 'cache-control': 'no-store' } });
export default {
  async fetch(req, env, ctx) {
    if (new URL(req.url).pathname !== '/api/e') return no(404);
    if (req.method !== 'POST') return no(405);
    if (req.headers.get('origin') !== SITIO) return no(403);
    if (BOT.test(req.headers.get('user-agent') || '')) return no();
    try {
      // La IP solo sirve aquí para frenar abusos; no se guarda.
      const { success } = await env.FRENO.limit({ key: req.headers.get('cf-connecting-ip') || '-' });
      if (!success) return no(429);
      const txt = await req.text();
      if (txt.length > 4000) return no(413);
      const b = JSON.parse(txt);
      if (!Array.isArray(b.e)) return no(400);
      const idioma = b.l === 'en' ? 'en' : 'es', disp = b.d === 'm' ? 'celular' : 'computador';
      const pais = /^[A-Z]{2}$/.test(req.cf?.country || '') ? req.cf.country : 'XX';
      const origen = typeof b.o === 'string' && /^[a-z0-9.:-]{1,60}$/.test(b.o) ? b.o : '';
      const dia = new Date(Date.now() - 5 * 3600e3).toISOString().slice(0, 10); // día de Panamá
      const q = env.DB.prepare('INSERT INTO uso(dia,ev,det,idioma,pais,disp,origen,n) VALUES(?,?,?,?,?,?,?,1) ON CONFLICT DO UPDATE SET n=n+1');
      const vistos = new Set(), lote = [];
      for (const x of b.e.slice(0, 40)) {
        if (!Array.isArray(x)) continue;
        const ev = String(x[0]), det = String(x[1] ?? '');
        if (!Object.hasOwn(EV, ev) || !EV[ev].test(det) || vistos.has(ev + det)) continue;
        vistos.add(ev + det);
        lote.push(q.bind(dia, ev, det, idioma, pais, disp, ev === 'visita' || ev === 'lectura' ? origen : ''));
      }
      if (lote.length) await env.DB.batch(lote);
      // Conservación: 25 meses. Se limpia al azar en 1 de cada 50 envíos.
      if (Math.random() < 0.02) ctx.waitUntil(env.DB.prepare("DELETE FROM uso WHERE dia < date('now','-25 months')").run());
    } catch { return no(); }
    return no();
  },
};
