/* MTC Player · bodegones animados. Las 30 animaciones son las del sitio: anim.js (27) y las de MT01, MT03 y MT07, que allí viven en index.html.
   [data-malla="n"] es un cuadro de 640 × 640 que coincide con la foto fija de la megatendencia n. */
MTC.malla = MTC.bode = (function () {
'use strict';
const anNS = 'http://www.w3.org/2000/svg', anR = (a, b) => a + Math.random() * (b - a);
const anWT=[[1160,746,972],[1170,746,972],[1189,742,975],[1207,741,976],[1226,744,974],[1245,741,977],[1263,743,973],[1282,739,975],[1300,739,975],[1320,739,975]];
function anWW(y){for(let i=1;i<anWT.length;i++)if(y<=anWT[i][0]){const a=anWT[i-1],b=anWT[i],k=(y-a[0])/(b[0]-a[0]);return[a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k]}const z=anWT[anWT.length-1];return[z[1],z[2]]}
const anW0=1174.5,anW1=1229.7;
function anWaterMk(x){const S='http://www.w3.org/2000/svg',mk=(t,a,p)=>{const e=document.createElementNS(S,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
  x.pt=[];for(let i=0;i<16;i++){const c=mk('circle',{r:(1.4+Math.random()*2.6).toFixed(1),fill:'#'+(i%3?'4A3B2C':'6B5A44'),opacity:'0'},x.g);
    x.pt.push({c,ph:Math.random()*6.28,sp:.15+Math.random()*.35,ax:.2+Math.random()*.75,ay:.15+Math.random()*.7,dy:Math.random()})}
  x.sl=mk('path',{fill:'none',stroke:'#'+'5C503F','stroke-opacity':'.55','stroke-width':'2.2'},x.g);x.sh=mk('path',{fill:'none',stroke:'#'+'FFFFFF','stroke-opacity':'.7','stroke-width':'1.4'},x.g)}
function anWater(x,t){const k=Math.min(1,Math.max(0,(t-.8)/4.5)),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,L=anW0+(anW1-anW0)*e;
  x.oc.setAttribute('height',Math.max(0,L-1160).toFixed(1));
  const [l,r]=anWW(L),w=Math.sin(t*2.3)*.8;
  x.sl.setAttribute('d',`M${(l+2).toFixed(1)} ${(L+w).toFixed(1)} Q${((l+r)/2).toFixed(1)} ${(L+1.5-w).toFixed(1)} ${(r-2).toFixed(1)} ${(L+w).toFixed(1)}`);
  x.sh.setAttribute('d',`M${(l+6).toFixed(1)} ${(L-2+w).toFixed(1)} L${(r-6).toFixed(1)} ${(L-2+w).toFixed(1)}`);
  x.sl.setAttribute('opacity',Math.min(1,e*6).toFixed(2));x.sh.setAttribute('opacity',Math.min(1,e*6).toFixed(2));
  const top=L+10,bot=1310;
  for(const p of x.pt){const a=p.ph+t*p.sp,[pl,pr]=anWW(top+(bot-top)*.5),cx=(pl+pr)/2,hw=(pr-pl)/2-10;
    const X=cx+Math.cos(a)*hw*p.ax,Y=top+(bot-top)*(.5+.45*Math.sin(a*1.3+p.dy*6)*p.ay);
    p.c.setAttribute('cx',X.toFixed(1));p.c.setAttribute('cy',Y.toFixed(1));p.c.setAttribute('opacity',(.55+.3*Math.sin(t*1.7+p.ph)).toFixed(2))}}
const anCL=[[456.1,722.5,199.8,32.6],[447.2,757.3,225.7,14.8],[447.2,801.7,230.9,34],[453.1,855.7,222,34],[456.1,903.1,229.4,14.8],[460.5,937.1,235.3,42.9],[465,974.1,229.4,14.8],[467.9,1021.5,230.9,34],[470.9,1054.8,162.8,31.1]];
const anCS=-.075,anCX=368,anC35=991.5,anCD=74.59,anCB=1079.2;
function anClimMk(x){const S='http://www.w3.org/2000/svg',mk=(t,a,p)=>{const e=document.createElementNS(S,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
  x.pp=anCL.map(()=>mk('polygon',{points:''},x.cp));
  x.col=mk('rect',{x:(anCX-1.9).toFixed(1),width:'3.8',rx:'1.9',fill:`url(#cg${x.u})`},x.g);
  x.cg=mk('rect',{x:(anCX-5).toFixed(1),width:'10',rx:'5',fill:'#'+'FF3B2F',opacity:'0',filter:`url(#cb${x.u})`},x.g)}
function anClimSet(x,T,rv){const top=anC35-(T-35)*anCD,h=Math.max(0,anCB-top);
  x.col.setAttribute('y',top.toFixed(1));x.col.setAttribute('height',h.toFixed(1));
  x.cg.setAttribute('y',(top-3).toFixed(1));x.cg.setAttribute('height',Math.min(40,h).toFixed(1));x.cg.setAttribute('opacity',(T>37?Math.min(.6,(T-37)*.5):0).toFixed(2));
  anCL.forEach((l,i)=>{const [xl,yc,w,hh]=l,r=Math.max(0,Math.min(1,rv[i])),xa=xl-6+r*(w+12),xb=xl+w+8,y=k=>yc+anCS*(k-xl);
    x.pp[i].setAttribute('points',r>=1?'':`${xa.toFixed(1)},${(y(xa)-hh/2-4).toFixed(1)} ${xb.toFixed(1)},${(y(xb)-hh/2-4).toFixed(1)} ${xb.toFixed(1)},${(y(xb)+hh/2+4).toFixed(1)} ${xa.toFixed(1)},${(y(xa)+hh/2+4).toFixed(1)}`)})}
function anClim(x,t){const k=Math.min(1,Math.max(0,(t-.5)/3.2)),e=1-Math.pow(1-k,3);let T=34.6+(38.19-34.6)*e;
  if(k>=1)T+=Math.sin(t*9)*.025+Math.sin(t*2.3)*.015;
  const rv=anCL.map((l,i)=>(t-(.9+i*.36))/(l[3]<20?.16:.3));anClimSet(x,T,rv)}
const anSrc=[[565,552,869,608],[593,690,869,932],[607,966,869,1022],[262,622,538,966],[407,732,565,801],[282,932,524,987]];
function anBub(x,now){if(now-x.lb>anR(35,110)&&x.bs.length<70){x.lb=now;const s=anSrc[Math.floor(Math.random()*anSrc.length)],r=Math.random()<.15?anR(7,12):anR(2,7),e=document.createElementNS(anNS,'circle');
    e.setAttribute('r',r.toFixed(1));e.setAttribute('fill',x.b.dataset.g);e.setAttribute('stroke','#'+'8AA3B1');e.setAttribute('stroke-opacity','.55');e.setAttribute('stroke-width','1.4');x.b.appendChild(e);
    x.bs.push({e,x:anR(s[0],s[2]),y:anR(s[1],s[3]),r,v:anR(65,120)*(.7+r/12),ph:anR(0,6),a:anR(2,6),t:now})}
  for(const b of x.bs){const dt=(now-b.t)/1000,y=b.y-b.v*dt,xx=b.x+Math.sin(dt*6+b.ph)*b.a;
    if(y<=528+b.r){b.dead=1;b.e.remove()}else{b.e.setAttribute('cx',xx.toFixed(1));b.e.setAttribute('cy',y.toFixed(1))}}
  x.bs=x.bs.filter(b=>!b.dead)}

var u0 = 0, IM = (f) => '<image href="img/' + f + '.jpg" x="0" y="0" width="1152" height="2048" preserveAspectRatio="none"/>';
var EX = {
  1: { html: function (u) { return '<svg viewBox="0 0 1152 2048" preserveAspectRatio="none">' + IM('x01n') + '<defs><clipPath id="cp' + u + '" class="an-cp"></clipPath><linearGradient id="cg' + u + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B3140C"/><stop offset=".45" stop-color="#F0352A"/><stop offset="1" stop-color="#9E1009"/></linearGradient><filter id="cb' + u + '" x="-2" y="-1" width="5" height="3"><feGaussianBlur stdDeviation="3"/></filter></defs><image href="img/x01np.jpg" x="0" y="0" width="1152" height="2048" preserveAspectRatio="none" clip-path="url(#cp' + u + ')"/><g class="an-c1"></g></svg>'; },
    mk: function (o, u) { var x = { u: u, g: o.querySelector('.an-c1'), cp: o.querySelector('.an-cp') }; anClimMk(x); return x; }, f: anClim, st: 9 },
  3: { html: function (u) { return '<svg viewBox="0 0 1152 2048" preserveAspectRatio="none">' + IM('x03') + '<defs><clipPath id="wc' + u + '"><rect class="an-wc" x="700" y="1160" width="320" height="15"/></clipPath><clipPath id="wp' + u + '"><rect x="735" y="1160" width="250" height="160"/></clipPath></defs><image href="img/x03e.jpg" x="0" y="0" width="1152" height="2048" preserveAspectRatio="none" clip-path="url(#wc' + u + ')"/><g class="an-w" clip-path="url(#wp' + u + ')"></g></svg>'; },
    mk: function (o) { var x = { g: o.querySelector('.an-w'), oc: o.querySelector('.an-wc') }; anWaterMk(x); return x; }, f: anWater, st: 6 },
  7: { html: function (u) { return '<svg viewBox="0 0 1152 2048" preserveAspectRatio="none">' + IM('x07') + '<defs><radialGradient id="bg' + u + '" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".95"/><stop offset=".35" stop-color="#FFFFFF" stop-opacity=".25"/><stop offset="1" stop-color="#9FB4C0" stop-opacity=".35"/></radialGradient></defs><g class="an-b" data-g="url(#bg' + u + ')"></g></svg>'; },
    mk: function (o) { return { b: o.querySelector('.an-b'), bs: [], lb: 0 }; }, f: function (x, t) { anBub(x, 1e4 + t * 1000); }, st: 0 } };
/* segundos que dura cada una (los del sitio) */
var DUR = { 1: 4.5, 2: 8.6, 3: 6, 4: 16, 5: 9, 6: 11, 8: 5.2, 9: 5.6, 10: 12, 11: 9, 12: 6, 13: 9.5, 14: 6, 15: 6, 16: 6, 17: 3, 18: 6.2, 19: 5, 20: 9, 21: 8, 22: 6.5, 23: 2, 24: 5, 25: 4, 26: 8.8, 27: 5.3, 28: 5.5, 29: 4, 30: 7 };
/* estas ya se repiten solas; las demás vuelven a empezar con un fundido */
var SOLA = { 4: 1, 7: 1, 10: 1, 11: 1, 12: 1, 13: 1, 14: 1, 15: 1, 20: 1, 21: 1, 23: 1, 28: 1 };
/* escala y posición de la animación (1152 × 2048) dentro del cuadro de la foto */
var REG = /*REG*/{1:[0.593,-2.13,-143.64],2:[0.5025,5.69,-54.04],3:[0.4985,29.16,-88.18],4:[0.57,-25.6,-114.49],5:[0.5785,-12.8,-124.44],6:[0.4155,92.44,0.0],7:[0.6945,-80.36,-233.24],8:[0.59,-24.18,-151.47],9:[0.544,17.07,-83.2],10:[0.495,35.56,-20.62],11:[0.4655,52.62,11.38],12:[0.5515,1.42,-84.62],13:[0.4675,50.49,11.38],14:[0.556,-12.8,-74.67],15:[0.4705,45.51,5.69],16:[0.5645,-21.33,-248.89],17:[0.625,-39.82,-192.71],18:[0.4785,42.67,-3.56],19:[0.479,44.09,-25.6],20:[0.4925,36.27,-20.62],21:[0.5,32.0,-27.73],22:[0.5225,6.4,-55.47],23:[0.5494,3.30,-138.44],24:[0.554,-2.13,-152.18],25:[0.5555,-2.84,-257.42],26:[0.509,27.73,-29.87],27:[0.506,28.44,-27.02],28:[0.495,34.13,-20.62],29:[0.525,17.78,-57.6],30:[0.5545,-0.71,-91.02]}/*FIN*/, FUNDE = 1.1, quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
function id(n) { return 'MT' + ('0' + n).slice(-2); }
function ciclo(n) { return SOLA[n] ? Infinity : Math.max(11, DUR[n] + 6); }
function crea(n) {
  var o = document.createElement('div'), r = REG[n] || [.55, 0, 0], u = 'e' + (++u0), E = EX[n]; o.setAttribute('aria-hidden', 'true');
  o.style.cssText = 'position:absolute;left:' + r[1] + 'px;top:' + r[2] + 'px;width:' + 1152 * r[0] + 'px;height:' + 2048 * r[0] + 'px'; o.innerHTML = MP_RUTA(E ? E.html(u) : MTX.html(id(n))); o.firstChild.style.cssText = 'display:block;width:100%;height:100%;overflow:visible';
  var x = E ? E.mk(o, u) : MTX.mk(id(n), o); if (!E) MTX.rs(id(n), x);
  return { o: o, f: function (t) { if (E) E.f(x, t); else MTX.f(id(n), x, t); }, st: E ? E.st : MTX.st(id(n)) };
}
var listas = {};
function carga(n) { if (listas[n]) return listas[n]; var h = EX[n] ? EX[n].html('q') : MTX.html(id(n)), s = {}; h.replace(/href="(img\/[^"]+)"/g, function (_, f) { s[f] = 1; }); return listas[n] = Promise.all(Object.keys(s).map(function (f) { return new Promise(function (ok, no) { var i = new Image(); i.onload = ok; i.onerror = function () { no(f); }; i.src = MP_IMG[f] || f; }); })); }
var C = null, anda = false;
function pon() {
  var h = document.querySelectorAll('[data-malla]'), u = h[h.length - 1]; if (!u) return; var n = +u.getAttribute('data-malla'); if (!n) return;
  if (!C || C.n !== n) {
    var sale = document.querySelector('[data-sale]'); if (sale && C) sale.replaceChildren(C.caja); var c = { n: n, caja: document.createElement('div'), t0: 0 }; c.caja.style.cssText = 'position:absolute;inset:0'; C = c;
    var f = document.createElement('img'); f.src = MTC_DATOS.img[n - 1]; f.alt = ''; f.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; c.caja.appendChild(f); if (n === 27) { var v = document.createElement('div'); v.style.cssText = 'position:absolute;z-index:2;left:0;right:0;top:91%;height:70%;background:linear-gradient(rgba(255,255,255,0),#FFF 11%)'; c.caja.appendChild(v); }
    carga(n).then(function () { if (C !== c) return; c.a = crea(n); c.a.f(quieto ? c.a.st || DUR[n] || 0 : 0); c.a.o.style.opacity = 0; c.a.o.style.transition = 'opacity .35s'; c.caja.appendChild(c.a.o); c.a.o.getBoundingClientRect(); c.a.o.style.opacity = 1; setTimeout(function () { f.remove(); if (c.a) c.a.o.style.transition = 'none'; }, 420); c.t0 = 0; }, function () { /* sin capas se queda la foto fija */ });
    carga(n % 30 + 1).catch(function () { });
  }
  if (C.caja.parentNode !== u) { u.replaceChildren(C.caja); }
  if (!anda && !quieto) { anda = true; requestAnimationFrame(paso); }
}
function paso(ms) {
  requestAnimationFrame(paso); var c = C; if (!c || !c.a || !c.caja.isConnected) return; if (!c.t0) c.t0 = ms; var t = (ms - c.t0) / 1000 - .5, L = ciclo(c.n); if (MTC.bode.fija != null) t = MTC.bode.fija;
  if (t > L - FUNDE && !c.b) { c.b = crea(c.n); c.b.f(0); c.caja.insertBefore(c.b.o, c.a.o); }
  if (t >= L) { c.a.o.remove(); c.a = c.b; c.b = null; c.a.o.style.opacity = 1; c.t0 = ms - 500; t = 0; }
  c.a.f(Math.max(0, t)); if (c.b) c.a.o.style.opacity = Math.max(0, Math.min(1, (L - t) / FUNDE));
}
return { pon: pon, crea: crea, carga: carga, DUR: DUR, REG: REG, fija: null };
})();
