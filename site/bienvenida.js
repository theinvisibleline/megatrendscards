/* Megatrends Cards · tour de bienvenida (wl-)
   mtcWelcome({ lang:'en'|'es', front:'MT21', onDone(result), onMore(), geo(), start })
   - geo: medidas reales de la baraja, para que la carta coincida con la portada en cualquier pantalla. start: carta en la que abre (4 = privacidad).
   - 4 cartas que cuentan (se deslizan) + hoja de privacidad, la única con botón.
   - Sin librerías. Anima transform y opacidad; el barrido del borde gira un conic-gradient (@property --wl-a).
   - Con «reducir movimiento»: sin animaciones, solo fundidos cortos. */
(function () {
  var CSS = `
:root{
  --wl-bg-top:#24252A; --wl-bg-bot:#1A1B1F;
  --wl-card-top:#131417; --wl-card-bot:#0A0B0D;
  --wl-ink:#FFFFFF; --wl-mute:#7C8088; --wl-label:#8E939A; --wl-faint:rgba(255,255,255,.28);
  --wl-sheet:#2A2B30; --wl-sheet-text:#B4B8BE; --wl-btn:#F2F1EC; --wl-btn-ink:#0A0A0A;
  --wl-dim:rgba(10,11,13,.55);
  --wl-c01:#00C46A; --wl-c02:#FF1F8E; --wl-c03:#FFB800; --wl-c04:#1F6BFF; --wl-c05:#00B8D4; --wl-c06:#FF5A00;
  --wl-radius:20px;
}
.wl-root{position:fixed;inset:0;z-index:2147483000;font-family:"MA Card","Geist",system-ui,sans-serif;color:var(--wl-ink);-webkit-tap-highlight-color:transparent;touch-action:pan-y;user-select:none;-webkit-user-select:none}
.wl-bg{position:absolute;inset:0;background:linear-gradient(180deg,var(--wl-bg-top),var(--wl-bg-bot));transition:opacity .6s ease}
.wl-dimmer{position:absolute;inset:0;background:var(--wl-dim);opacity:0;transition:opacity .5s ease;pointer-events:none}
.wl-back{position:absolute;box-sizing:border-box;border-radius:var(--wl-radius);transition:opacity .5s ease}
.wl-card{position:absolute;box-sizing:border-box;width:298px;height:512px;border-radius:var(--wl-radius);border:1px solid transparent;
  background:linear-gradient(180deg,var(--wl-card-top),var(--wl-card-bot)) padding-box,linear-gradient(170deg,rgba(255,255,255,.75),rgba(255,255,255,.14) 45%,rgba(255,255,255,.06)) border-box;
  box-shadow:0 34px 70px rgba(0,0,0,.55);padding:22px 22px 26px;display:flex;flex-direction:column;transform-origin:0 0;will-change:transform,opacity}
.wl-brand{display:flex;align-items:center;gap:10px}
.wl-brand span{font-family:"MA RF";font-size:10px;letter-spacing:.28em}
.wl-vis{margin-top:30px;height:232px;position:relative}
.wl-vis svg{display:block;overflow:visible}
.wl-h{margin:auto 0 0;font-weight:500;font-size:27px;line-height:1.1;letter-spacing:-.02em}
.wl-h .wl-gris{color:var(--wl-mute)}
.wl-w{display:inline-block;opacity:1}
@property --wl-a{syntax:'<angle>';inherits:false;initial-value:200deg}
.wl-card::after{content:'';position:absolute;inset:-1px;border-radius:inherit;padding:1px;pointer-events:none;
  background:conic-gradient(from var(--wl-a),transparent 0deg,transparent 250deg,rgba(255,255,255,.10) 290deg,rgba(255,255,255,.42) 322deg,rgba(255,255,255,.10) 350deg,transparent 360deg);
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);
  opacity:0;transition:opacity 1.2s ease}
.wl-card.wl-on::after{opacity:1;animation:wl-spin 14s linear infinite}
@keyframes wl-spin{to{--wl-a:560deg}}
.wl-nav{position:absolute;left:0;right:0;display:flex;flex-direction:column;align-items:center;gap:14px;transition:opacity .4s ease}
.wl-dots{display:flex;gap:4px}
.wl-dot{width:22px;height:22px;display:flex;align-items:center;justify-content:center;background:none;border:0;padding:0;cursor:pointer}
.wl-dot i{display:block;width:6px;height:6px;border-radius:3px;background:var(--wl-faint);transition:width .3s ease,background .3s ease}
.wl-dot[aria-current="step"] i{width:18px;background:var(--wl-ink)}
.wl-px{font-family:"MA Pixel Sq","Geist Pixel Square",monospace;font-size:10px;letter-spacing:.16em;color:var(--wl-label);text-transform:uppercase}
.wl-skip{position:absolute;right:12px;top:12px;padding:12px;background:none;border:0;cursor:pointer;transition:opacity .4s ease}
.wl-sheet{position:absolute;left:0;right:0;bottom:0;margin:0 auto;max-width:460px;box-sizing:border-box;padding:14px 26px calc(30px + env(safe-area-inset-bottom));border-radius:26px 26px 0 0;background:var(--wl-sheet);box-shadow:0 -20px 50px rgba(0,0,0,.45);display:flex;flex-direction:column;transform:translateY(110%);transition:transform .55s cubic-bezier(.2,.8,.2,1)}
.wl-sheet.wl-up{transform:translateY(0)}
.wl-grab{width:36px;height:4px;border-radius:2px;background:rgba(255,255,255,.22);align-self:center}
.wl-sheet .wl-px{margin-top:22px;color:#9A9FA6}
.wl-sheet h2{margin:12px 0 0;font-weight:500;font-size:24px;line-height:1.12;letter-spacing:-.02em}
.wl-sheet p{margin:10px 0 0;font-size:15px;line-height:1.45;color:var(--wl-sheet-text)}
.wl-ok{margin-top:22px;height:50px;border-radius:25px;border:0;background:var(--wl-btn);color:var(--wl-btn-ink);font:500 16px "MA Card","Geist",system-ui,sans-serif;cursor:pointer}
.wl-foot{margin-top:16px;display:flex;justify-content:space-between;align-items:center}
.wl-more{font-size:13px;color:#D4D6DA;text-decoration:underline;text-underline-offset:3px;background:none;border:0;padding:6px 0;cursor:pointer;font-family:inherit}
.wl-mini{display:flex;gap:6px}
.wl-mini i{width:5px;height:5px;border-radius:3px;background:var(--wl-faint)}
.wl-mini i:last-child{width:14px;background:var(--wl-ink)}
@media (min-width:768px){.wl-sheet{bottom:24px;border-radius:26px;padding-bottom:28px}}
/* ---- animaciones (solo con la carta activa) ---- */
.wl-on .wl-w{animation:wl-up .6s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(.9s + var(--d,0s))}
.wl-a{transform-box:fill-box}
.wl-on .wl-fade{animation:wl-fade .5s ease both;animation-delay:var(--d,0s)}
.wl-on .wl-rise{animation:wl-rise .55s cubic-bezier(.2,.8,.2,1) both;animation-delay:var(--d,0s)}
.wl-on .wl-slide{animation:wl-slide .55s cubic-bezier(.2,.8,.2,1) both;animation-delay:var(--d,0s)}
.wl-on .wl-pop{transform-origin:center;animation:wl-pop .45s cubic-bezier(.3,1.6,.5,1) both;animation-delay:var(--d,0s)}
.wl-on .wl-pulse{transform-origin:center;animation:wl-pulse 1.8s ease-in-out infinite;animation-delay:var(--d,0s)}
.wl-on .wl-reveal{transform-origin:left center;animation:wl-reveal 1.4s cubic-bezier(.45,0,.2,1) both;animation-delay:var(--d,0s)}
.wl-on .wl-type{transform-origin:left center;animation:wl-reveal .9s steps(5,end) both;animation-delay:var(--d,0s)}
.wl-on .wl-caret{animation:wl-caret .9s steps(5,end) both,wl-blink 1s steps(1) 1.5s infinite;animation-delay:var(--d,0s),calc(var(--d,0s) + .9s)}
.wl-on .wl-bend{transform-origin:left center;animation:wl-bend .7s cubic-bezier(.2,.8,.2,1) both;animation-delay:var(--d,0s)}
.wl-on .wl-sweep{animation:wl-sweep 6s ease-in-out infinite;animation-delay:var(--d,0s)}
.wl-on .wl-ripple{transform-origin:center;animation:wl-ripple 3.2s cubic-bezier(.2,.6,.3,1) infinite;animation-delay:var(--d,0s)}
@keyframes wl-up{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes wl-fade{from{opacity:0}to{opacity:1}}
@keyframes wl-rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes wl-slide{from{opacity:0;transform:translateX(-10px)}to{opacity:1;transform:none}}
@keyframes wl-pop{0%{opacity:0;transform:scale(0)}100%{opacity:1;transform:scale(1)}}
@keyframes wl-pulse{0%,100%{opacity:.35;transform:scale(1)}50%{opacity:1;transform:scale(1.18)}}
@keyframes wl-reveal{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes wl-caret{from{transform:translateX(-40px)}to{transform:translateX(0)}}
@keyframes wl-blink{50%{opacity:0}}
@keyframes wl-bend{from{transform:rotate(-28deg);opacity:.2}to{transform:none;opacity:1}}
@keyframes wl-sweep{0%,100%{opacity:0}7%{opacity:.85}22%{opacity:0}}
@keyframes wl-ripple{0%{opacity:.55;transform:scale(1)}70%,100%{opacity:0;transform:scale(5)}}
@media (prefers-reduced-motion:reduce){
  .wl-root *{animation:none!important}
  .wl-card,.wl-sheet{transition:opacity .25s ease!important}
}`;

  var T = {
    en: { skip:'Skip', swipe:'Swipe', next:'Next card', step:'Card', of:'of', search:'Japan', world:'World', japan:'Japan',
      lenses:['Demographic','Economic','Social','Technological','Ecological','Political'],
      drivers:['Climate','Technology','Inequality','Values'], wild:'Wildcard',
      h:[['30 cards to understand','where the world is heading.'],['Read through six lenses,','from demography to politics.'],['Open data,','with country maps where they exist.'],['What pushes each trend,','and what could break it.']],
      k:'Before you start', ph:'We only remember what’s needed.', pt:'Your language and country, so everything stays as you left it. They stay on your device. No tracking, no ads.', ok:'Got it', more:'What we store →', label:'Welcome to Megatrends Cards' },
    es: { skip:'Saltar', swipe:'Desliza', next:'Carta siguiente', step:'Carta', of:'de', search:'Japón', world:'Mundo', japan:'Japón',
      lenses:['Demográfico','Económico','Social','Tecnológico','Ecológico','Político'],
      drivers:['Clima','Tecnología','Desigualdad','Valores'], wild:'Imponderable',
      h:[['30 cartas para entender','hacia dónde va el mundo.'],['Leídas con seis lentes,','de la demografía a la política.'],['Datos abiertos,','con mapa por país cuando existe.'],['Qué empuja cada tendencia,','y qué podría romperla.']],
      k:'Antes de empezar', ph:'Solo recordamos lo justo.', pt:'Tu idioma y tu país, para que todo siga como lo dejaste. Se quedan en tu dispositivo. Sin rastreo ni publicidad.', ok:'Entendido', more:'Qué guardamos →', label:'Bienvenida a Megatrends Cards' }
  };
  /* series de migración del sitio (UN DESA vía Banco Mundial), % de la población */
  var JPN = [[2000,1.3],[2005,1.5],[2010,1.7],[2015,2.0],[2020,2.6],[2024,2.8]];
  var WLD = [[2000,2.83],[2005,2.93],[2010,3.15],[2015,3.34],[2020,3.49],[2024,3.73]];
  var GEO = { m:{w:390,front:[46,117,298,512],back:[[54,83,281,484],[63,55,265,455],[71,50,248,427]]},
              d:{w:1280,front:[478,117,324,557],back:[[487,83,306,526],[496,55,288,495],[505,50,270,465]]} };
  var NS = 'http://www.w3.org/2000/svg';
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  var GRAD = '<defs><linearGradient id="wl-lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity=".22"/></linearGradient><filter id="wl-gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.4"/></filter></defs>';
  var SEAL = '<svg width="16" height="22" viewBox="0 0 16 22" aria-hidden="true"><rect x=".5" y=".5" width="15" height="21" rx="3.4" fill="none" stroke="#fff" stroke-width=".9"/><text x="1.944" y="9.626" font-family="MA RF" font-size="6.6" fill="#fff">M</text><text x="8.644" y="9.626" font-family="MA RF" font-size="6.6" fill="#fff">T</text><text x="1.944" y="17.126" font-family="MA RF" font-size="6.6" fill="#fff">C</text><path d="M9.2 12.55H13.5L11.35 16.95Z" fill="#fff"/></svg>';
  var CC = ['var(--wl-c01)','var(--wl-c02)','var(--wl-c03)','var(--wl-c04)','var(--wl-c05)','var(--wl-c06)'];

  function v1(){var s='<svg width="254" height="232" viewBox="0 0 254 232" aria-hidden="true">'+GRAD,w=20,h=36,gx=5.5,gy=30;
    for(var r=0;r<3;r++)for(var k=0;k<10;k++){var x=.5+k*(w+gx),y=20.5+r*(h+gy),d=(r*10+k)*.025;
      s+='<g class="wl-a wl-rise" style="--d:'+d.toFixed(3)+'s"><rect x="'+x.toFixed(1)+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3.2" fill="none" stroke="url(#wl-lg)"/><circle cx="'+(x+5.6).toFixed(1)+'" cy="'+(y+5.6)+'" r="2.1" fill="'+CC[r*2+Math.floor(k/5)]+'"/></g>'+
      '<rect class="wl-a wl-sweep" style="--d:'+(1.6+(k+r*1.5)*.07).toFixed(2)+'s;opacity:0" x="'+x.toFixed(1)+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3.2" fill="#fff" fill-opacity=".05" stroke="#fff" stroke-width="1.1"/>'}
    return s+'</svg>'}
  function v2(t){var L=['D','E','S','T','E','P'],C=[1,4,2,3,0,5],s='<svg width="254" height="232" viewBox="0 0 254 232" aria-hidden="true">'+GRAD;
    for(var i=0;i<6;i++){var y=4+i*38,d=i*.12;
      s+='<g class="wl-a wl-slide" style="--d:'+d.toFixed(2)+'s"><circle cx="4" cy="'+(y+14)+'" r="3.2" fill="'+CC[C[i]]+'"/><text x="16" y="'+(y+22)+'" font-family="MA Card" font-size="24" fill="#fff">'+L[i]+'</text><text x="44" y="'+(y+18)+'" font-family="MA Pixel Sq" font-size="8.5" letter-spacing="1.2" fill="#8E939A">'+esc(t.lenses[i].toUpperCase())+'</text></g>';
      for(var k=0;k<5;k++)s+='<rect class="wl-a wl-fade" style="--d:'+(d+.25+k*.05).toFixed(2)+'s" x="'+(150.5+k*21)+'" y="'+(y+.5)+'" width="15" height="27" rx="2.6" fill="none" stroke="url(#wl-lg)"/>';
      s+='<line x1="0" y1="'+(y+34)+'" x2="254" y2="'+(y+34)+'" stroke="#fff" stroke-opacity=".06"/>'}
    return s+'</svg>'}
  function poly(a,X0,X1,Y0,Y1){return a.map(function(p){return (X0+(p[0]-2000)/24*(X1-X0)).toFixed(1)+','+(Y0-(p[1]-1)/3*(Y0-Y1)).toFixed(1)}).join(' ')}
  function v3(t){var X0=6,X1=196,Y0=200,Y1=70,J=poly(JPN,X0,X1,Y0,Y1),W=poly(WLD,X0,X1,Y0,Y1),je=J.split(' ').pop().split(','),we=W.split(' ').pop().split(',');
    var s='<svg width="254" height="232" viewBox="0 0 254 232" aria-hidden="true">'+GRAD+'<defs><clipPath id="wl-cq"><rect class="wl-a wl-type" style="--d:.35s" x="34" y="4" width="60" height="26"/></clipPath><clipPath id="wl-cc"><rect class="wl-a wl-reveal" style="--d:1.3s" x="0" y="40" width="200" height="170"/></clipPath></defs>';
    s+='<g class="wl-a wl-fade" style="--d:.05s"><rect x=".5" y=".5" width="200" height="34" rx="17" fill="none" stroke="#fff" stroke-opacity=".5"/><circle cx="20" cy="16.5" r="5.5" fill="none" stroke="#fff" stroke-width="1.3"/><line x1="24" y1="20.5" x2="27.5" y2="24" stroke="#fff" stroke-width="1.3"/></g>';
    s+='<text clip-path="url(#wl-cq)" x="36" y="22.5" font-family="MA Card" font-size="14" fill="#fff">'+esc(t.search)+'</text><rect class="wl-a wl-caret" style="--d:.35s" x="76" y="9" width="1.5" height="16" fill="#fff"/>';
    [Y1,(Y0+Y1)/2,Y0].forEach(function(yy){s+='<line class="wl-a wl-fade" style="--d:1.1s" x1="'+X0+'" y1="'+yy+'" x2="'+X1+'" y2="'+yy+'" stroke="#fff" stroke-opacity="'+(yy===Y0?.18:.06)+'" stroke-dasharray="'+(yy===Y0?'none':'2 4')+'"/>'});
    s+='<g clip-path="url(#wl-cc)"><polygon points="'+J+' '+X1+','+Y0+' '+X0+','+Y0+'" fill="url(#wl-lg)" opacity=".12"/><polyline points="'+W+'" fill="none" stroke="#8E939A" stroke-width="1.6" stroke-dasharray="2 4" stroke-linecap="round"/><polyline points="'+J+'" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/></g>';
    s+='<circle class="wl-a wl-pop" style="--d:2.6s" cx="'+we[0]+'" cy="'+we[1]+'" r="3" fill="#8E939A"/><circle class="wl-a wl-pop" style="--d:2.7s" cx="'+je[0]+'" cy="'+je[1]+'" r="4.2" fill="var(--wl-c02)"/>';
    s+='<g class="wl-a wl-fade" style="--d:2.8s"><text x="204" y="'+(+we[1]+3.5)+'" font-family="MA Pixel Sq" font-size="8.5" letter-spacing="1" fill="#8E939A">'+esc(t.world.toUpperCase())+'</text><text x="204" y="'+(+je[1]+3.5)+'" font-family="MA Pixel Sq" font-size="8.5" letter-spacing="1" fill="#fff">'+esc(t.japan.toUpperCase())+'</text></g>';
    s+='<g class="wl-a wl-fade" style="--d:1.1s"><text x="'+X0+'" y="222" font-family="MA Pixel Sq" font-size="8.5" letter-spacing="1" fill="#6E737B">2000</text><text x="'+X1+'" y="222" text-anchor="end" font-family="MA Pixel Sq" font-size="8.5" letter-spacing="1" fill="#6E737B">2024</text></g>';
    return s+'</svg>'}
  function v4(t){
    var P=[[8,150],[60,138],[110,122],[150,100]];
    function yAt(x){for(var i=1;i<P.length;i++)if(x<=P[i][0]){var a=P[i-1],b=P[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])}return P[P.length-1][1]}
    var B=[[150,100],[182,96],[206,112],[246,170]];
    function bz(u){var m=1-u;return [m*m*m*B[0][0]+3*m*m*u*B[1][0]+3*m*u*u*B[2][0]+u*u*u*B[3][0],m*m*m*B[0][1]+3*m*m*u*B[1][1]+3*m*u*u*B[2][1]+u*u*u*B[3][1]]}
    var wx=204,u=0,q;for(u=0;u<=1;u+=.01){q=bz(u);if(q[0]>=wx)break}
    var L='font-family="MA Pixel Sq" font-size="8" letter-spacing="1.2" text-anchor="middle"';
    var s='<svg width="254" height="232" viewBox="0 0 254 232" aria-hidden="true">'+GRAD+'<defs><clipPath id="wl-cl"><rect class="wl-a wl-reveal" style="--d:.2s" x="0" y="80" width="152" height="80"/></clipPath><clipPath id="wl-cb"><rect class="wl-a wl-reveal" style="--d:2.9s" x="150" y="90" width="100" height="90"/></clipPath></defs>';
    // fuerzas: dos desde arriba, dos desde abajo, que llegan a la línea
    [[36,0,1,1],[112,1,0,1],[66,2,1,0],[146,3,0,0]].forEach(function(d,i){
      var x=d[0],on=d[2],top=d[3],yl=yAt(x),y0=top?42:196,op=on?.55:.16,de=(.9+i*.18).toFixed(2);
      s+='<g class="wl-a wl-fade" style="--d:'+de+'s"><line x1="'+x+'" y1="'+y0+'" x2="'+x+'" y2="'+(top?yl-5:yl+5).toFixed(1)+'" stroke="#fff" stroke-opacity="'+op+'" stroke-dasharray="1 3" stroke-linecap="round"/>'+
         '<circle cx="'+x+'" cy="'+yl.toFixed(1)+'" r="'+(on?2.4:1.8)+'" fill="#fff" fill-opacity="'+(on?.9:.3)+'"/>'+
         '<text x="'+x+'" y="'+(top?y0-10:y0+16)+'" '+L+' fill="#fff" fill-opacity="'+(on?.95:.32)+'">'+esc(t.drivers[d[1]].toUpperCase())+'</text></g>'});
    s+='<polyline clip-path="url(#wl-cl)" points="'+P.map(function(p){return p.join(',')}).join(' ')+'" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>';
    s+='<circle class="wl-a wl-pop" style="--d:1.6s" cx="150" cy="100" r="4" fill="#fff"/>';
    // futuro esperado
    s+='<path class="wl-a wl-fade" style="--d:1.9s" d="M150 100 C180 92, 214 84, 246 78" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.4" stroke-dasharray="1 4" stroke-linecap="round"/>';
    // wildcard: aparece, ondas suaves, baja un hilo y la tendencia se quiebra
    s+='<text class="wl-a wl-fade" style="--d:2.3s" x="'+wx+'" y="30" '+L+' fill="#fff" fill-opacity=".9">'+esc(t.wild.toUpperCase())+'</text>';
    s+='<circle class="wl-a wl-ripple" style="--d:2.4s;opacity:0" cx="'+wx+'" cy="46" r="3.4" fill="none" stroke="#fff" stroke-width=".8"/>';
    s+='<circle class="wl-a wl-pop" style="--d:2.2s" cx="'+wx+'" cy="46" r="3.4" fill="#fff"/>';
    s+='<line class="wl-a wl-fade" style="--d:2.7s" x1="'+wx+'" y1="53" x2="'+wx+'" y2="'+(q[1]-4).toFixed(1)+'" stroke="#fff" stroke-opacity=".35" stroke-dasharray="1 3" stroke-linecap="round"/>';
    s+='<path clip-path="url(#wl-cb)" d="M'+B[0].join(' ')+' C'+B[1].join(' ')+', '+B[2].join(' ')+', '+B[3].join(' ')+'" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="1.6" stroke-dasharray="1 4" stroke-linecap="round"/>';
    return s+'</svg>'}
  function head(h){var out='',i=0;[0,1].forEach(function(p){h[p].split(' ').forEach(function(w){out+='<span class="wl-w'+(p?' wl-gris':'')+'" style="--d:'+(i++*.06).toFixed(2)+'s">'+esc(w)+'</span> '})});return out.trim()}

  window.mtcWelcome = function (opt) {
    opt = opt || {};
    var lang = opt.lang === 'es' ? 'es' : 'en', t = T[lang], done = false;
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.getElementById('wl-css')) { var st = document.createElement('style'); st.id = 'wl-css'; st.textContent = CSS; document.head.appendChild(st); }
    var root = document.createElement('div'); root.className = 'wl-root'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', t.label); root.lang = lang;
    var html = '<div class="wl-bg"></div><div class="wl-dimmer"></div>';
    for (var b = 2; b >= 0; b--) html += '<div class="wl-back" data-b="' + b + '"></div>';
    var vis = [v1(), v2(t), v3(t), v4(t)];
    for (var i = 0; i < 4; i++) html += '<section class="wl-card" data-i="' + i + '" aria-roledescription="slide" aria-label="' + t.step + ' ' + (i + 1) + ' ' + t.of + ' 4"><div class="wl-brand">' + SEAL + '<span>MEGATRENDS CARDS</span></div><div class="wl-vis">' + vis[i] + '</div><h2 class="wl-h">' + head(t.h[i]) + '</h2>' +'</section>';
    html += '<nav class="wl-nav"><div class="wl-dots">';
    for (i = 0; i < 5; i++) html += '<button class="wl-dot" data-go="' + i + '" aria-label="' + t.step + ' ' + (i + 1) + ' ' + t.of + ' 5"><i></i></button>';
    html += '</div><div class="wl-px">' + esc(t.swipe) + ' →</div></nav><button class="wl-skip wl-px">' + esc(t.skip) + '</button>';
    html += '<div class="wl-sheet" role="region" aria-label="' + esc(t.k) + '"><div class="wl-grab"></div><div class="wl-px">' + esc(t.k) + '</div><h2>' + esc(t.ph) + '</h2><p>' + esc(t.pt) + '</p><button class="wl-ok">' + esc(t.ok) + '</button><div class="wl-foot"><button class="wl-more">' + esc(t.more) + '</button><div class="wl-mini" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div></div></div>';
    root.innerHTML = html;
    (opt.root || document.body).appendChild(root);
    var $ = function (s) { return root.querySelector(s) }, $$ = function (s) { return [].slice.call(root.querySelectorAll(s)) };
    var cards = $$('.wl-card'), backs = $$('.wl-back'), nav = $('.wl-nav'), sheet = $('.wl-sheet'), bg = $('.wl-bg'), dim = $('.wl-dimmer'), skip = $('.wl-skip');
    var pos = opt.start || 0, drag = 0, G, S, ox;

    function layout() {
      var W = innerWidth, m = opt.geo && opt.geo(), g = m || (W >= 768 ? GEO.d : GEO.m); G = g; ox = m ? 0 : (W - g.w) / 2; S = g.front[2] / 298;
      backs.forEach(function (el) { var r = g.back[+el.dataset.b]; el.style.cssText = 'left:' + (ox + r[0]) + 'px;top:' + r[1] + 'px;width:' + r[2] + 'px;height:' + r[3] + 'px;border:1px solid rgba(255,255,255,' + [.16, .11, .07][+el.dataset.b] + ');background:' + ['#111215', '#141518', 'transparent'][+el.dataset.b] });
      nav.style.top = (g.front[1] + g.front[3] + 20) + 'px';
      render();
    }
    function render() {
      var W = innerWidth, p = Math.min(pos, 3) - drag / W;
      cards.forEach(function (el, i) {
        var d = i - p, x = ox + G.front[0] + d * (W * .9), op = Math.max(0, 1 - Math.abs(d) * .9);
        if (pos === 4) op = 0;
        el.style.left = '0px'; el.style.top = G.front[1] + 'px';
        el.style.transform = 'translate3d(' + x + 'px,0,0) scale(' + S + ')';
        el.style.opacity = op; el.style.visibility = op < .01 ? 'hidden' : 'visible';
        el.setAttribute('aria-hidden', i === pos ? 'false' : 'true');
      });
      $$('.wl-dot').forEach(function (d, i) { if (i === pos) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current') });
    }
    function play(i) { cards.forEach(function (el, k) { el.classList.remove('wl-on') }); if (i < 4 && !reduce) { void cards[i].offsetWidth; cards[i].classList.add('wl-on') } }
    function go(i, force) {
      i = Math.max(0, Math.min(4, i)); var was = pos; pos = i;
      cards.forEach(function (el) { el.style.transition = drag ? 'none' : (reduce ? 'opacity .25s ease' : 'transform .5s cubic-bezier(.2,.8,.2,1), opacity .4s ease') });
      var priv = i === 4;
      bg.style.opacity = priv ? 0 : 1; dim.style.opacity = priv ? 1 : 0;
      backs.forEach(function (b) { b.style.opacity = priv ? 0 : 1 }); nav.style.opacity = priv ? 0 : 1; nav.style.pointerEvents = priv ? 'none' : '';
      skip.style.opacity = priv ? 0 : 1; skip.style.pointerEvents = priv ? 'none' : '';
      sheet.classList.toggle('wl-up', priv);
      if (priv) setTimeout(function () { $('.wl-ok').focus({ preventScroll: true }) }, 450);
      render(); if (force || i !== was) play(i);
    }
    function finish(how) {
      if (done) return; done = true; sheet.classList.remove('wl-up'); dim.style.opacity = 0;
      removeEventListener('resize', layout); removeEventListener('keydown', key);
      setTimeout(function () { root.remove(); if (opt.onDone) opt.onDone({ accepted: how === 'ok', lang: lang, front: opt.front || null }) }, reduce ? 250 : 520);
    }
    /* deslizar */
    var sx = 0, sy = 0, act = false, lock = 0, moved = false;
    root.addEventListener('pointerdown', function (e) { moved = false; if (pos === 4 || e.target.closest('button')) return; act = true; lock = 0; moved = false; sx = e.clientX; sy = e.clientY; drag = 0 });
    root.addEventListener('pointermove', function (e) {
      if (!act) return; var dx = e.clientX - sx, dy = e.clientY - sy;
      if (!lock) { if (Math.abs(dx) > 8 || Math.abs(dy) > 8) lock = Math.abs(dx) > Math.abs(dy) ? 1 : 2; else return }
      if (lock !== 1) return; moved = true; drag = (pos === 0 && dx > 0) ? dx * .3 : dx; cards.forEach(function (el) { el.style.transition = 'none' }); render();
    });
    function up() { if (!act) return; act = false; var d = drag; drag = 0; if (lock === 1 && Math.abs(d) > 50) go(pos + (d < 0 ? 1 : -1)); else go(pos) }
    root.addEventListener('pointerup', up); root.addEventListener('pointercancel', up);
    root.addEventListener('click', function (e) {
      if (moved) { moved = false; return }
      var g = e.target.closest('[data-go]'); if (g) { go(+g.dataset.go); return }
      if (e.target.closest('.wl-skip')) { go(4); return }
      if (e.target.closest('.wl-ok')) { finish('ok'); return }
      if (e.target.closest('.wl-more')) { if (opt.onMore) opt.onMore(); return }
      if (pos === 4 && !e.target.closest('.wl-sheet')) go(3);
    });
    function key(e) { if (e.key === 'ArrowRight') go(pos + 1); else if (e.key === 'ArrowLeft') go(pos - 1); else if (e.key === 'Escape') go(4) }
    addEventListener('keydown', key); addEventListener('resize', layout);
    if (pos === 4) bg.style.cssText = 'transition:none;opacity:0';
    layout(); void root.offsetWidth; /* la carta aparece ya en su sitio */ go(pos, true);
    return { go: go, close: function () { finish('close') } };
  };
})();
