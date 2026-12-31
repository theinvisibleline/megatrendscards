/* Contador propio de Megatrends Cards (22-12-2026).
   Cuenta usos en conjunto: sin cookies, sin identificadores y sin recorridos. Se apaga desde la página de Privacidad.
   Cada uso cuenta una vez por visita; tras 30 minutos sin actividad empieza una visita nueva. */
(function(){
  var W=window,D=document;
  W.mtcN=function(){};
  function off(){try{return localStorage.getItem('ma-nocuenta')==='1'}catch(e){return false}}
  if(location.hostname!=='megatrends.cards'||navigator.webdriver&&!W.__mtcPrueba)return;
  var K='ma-cuenta',S=null,cola=[],tm=0;
  function lee(){if(S)return S;try{S=JSON.parse(sessionStorage.getItem(K))}catch(e){}if(!S||!S.v)S={t:0,v:[]};if(S.o===undefined)S.o=origen();return S}
  function guarda(){try{sessionStorage.setItem(K,JSON.stringify(S))}catch(e){}}
  /* de dónde llegó la visita: se recuerda en la pestaña, para no perderlo al pasar de una página a otra */
  function origen(){
    var q=(/[?&](?:de|utm_source)=([a-z0-9-]{1,24})(?:&|$)/i.exec(location.search)||[])[1];
    if(q)return 'de:'+q.toLowerCase();
    try{var h=new URL(D.referrer).hostname.replace(/^www\./,'').toLowerCase();return h&&h!=='megatrends.cards'?h:''}catch(e){return ''}}
  function envia(){clearTimeout(tm);tm=0;if(!cola.length)return;
    var b=JSON.stringify({l:(D.documentElement.lang||'').slice(0,2)==='en'?'en':'es',d:Math.min(screen.width,screen.height)<600?'m':'c',o:lee().o,e:cola.splice(0,40)});
    try{fetch('/api/e',{method:'POST',body:b,keepalive:true,credentials:'omit',headers:{'content-type':'text/plain'}}).catch(function(){})}catch(e){}
    if(cola.length)envia()}
  function n(ev,det){
    if(off())return;det=det||'';var s=lee(),ya=Date.now();
    if(ya-s.t>18e5){S=s={t:ya,v:[],o:origen()||s.o};if(ev!=='visita'){pon('visita',app())}}
    s.t=ya;pon(ev,det)}
  function pon(ev,det){var k=ev+(det?' '+det:'');if(S.v.indexOf(k)>=0){guarda();return}
    S.v.push(k);guarda();cola.push([ev,det]);if(!tm)tm=setTimeout(envia,4000)}
  function app(){try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true?'app':''}catch(e){return ''}}
  W.mtcN=function(ev,det){try{n(ev,det)}catch(e){}};
  var N=W.mtcN;
  function ficha(){var m=/^#ficha-(mt\d\d)/i.exec(location.hash);return m?m[1].toUpperCase():''}
  /* página fija /es/mtNN-…/ */
  var fija=((/^\/(?:es|en)\/(mt\d\d)-/.exec(location.pathname)||[])[1]||'').toUpperCase();
  function ruta(){if(/^\/(es|en)\//.test(location.pathname)){N('pagina',fija?'fija-'+fija.toLowerCase():'fija-indice');return}
    var h=location.hash.slice(1).toLowerCase(),p=h.split('/'),f=ficha();
    if(f){N('ficha',f);if(/^(fuentes|sources)$/.test(p[1]||''))N('fuentes',f)}
    else if(p[0]&&/^[a-z0-9-]{1,24}$/.test(p[0]))N('pagina',/^pais/.test(p[0])?'pais':p[0])}
  N('visita',app());ruta();addEventListener('hashchange',ruta);
  /* láminas de la ficha: las avanza la persona o el tiempo de lectura */
  new MutationObserver(function(rs){rs.forEach(function(r){var e=r.target;if(!e.classList||!e.classList.contains('fk')||!e.closest('#f-cover'))return;
    var f=ficha(),i=+e.dataset.s;if(!f||!(i>=1))return;N('lamina',f+'/'+i);if(i>=2)N('lectura')})}).observe(D.documentElement,{subtree:true,attributes:true,attributeFilter:['data-s']});
  addEventListener('scroll',function(){var f=ficha();if(f&&scrollY>innerHeight*.8){N('lamina',f+'/datos');N('lectura')}else if(fija&&scrollY>innerHeight*.8)N('lectura')},{passive:true});
  D.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;var x,f=ficha()||fija;
    if(t.closest('[data-prt]')&&f)N('pdf',f);
    if(t.closest('.fk-all'))N('vista','abrir');
    if((x=t.closest('[data-d3m]')))N('vista',x.dataset.d3m);
    if((x=t.closest('[data-d3v]')))setTimeout(function(){var d=D.querySelector('#fk-grid:not([hidden]) .d3')||D.getElementById('hv-A');if(d)N('vista',d.dataset.mode==='plano'?'cuadricula':'pila')},300);
    if(t.closest('[data-mtcp]'))N('herramienta','player');
    if(t.closest('#scn-go'))N('herramienta','mixer');
    if((x=t.closest('[data-sha]')))N('compartir',/^(wa|link|share|img|save|dl)$/.test(x.dataset.sha)?x.dataset.sha:'otro');
    if(f&&(x=t.closest('#v-ficha a[target="_blank"],.rf a')))N('fuentes',f)},true);
  var bt=0;D.addEventListener('input',function(e){if(!e.target||e.target.id!=='m-q')return;clearTimeout(bt);bt=setTimeout(function(){
    if(e.target.value.trim().length<3)return;var r=D.getElementById('m-res');N('buscar',r&&r.querySelector('a')?'con':'sin')},1500)});
  D.addEventListener('submit',function(e){var f=e.target.closest&&e.target.closest('[data-sub]'),m=f&&f.querySelector('input[type=email]');if(m&&m.value&&m.checkValidity())N('suscribir')},true);
  addEventListener('appinstalled',function(){N('instalar')});
  addEventListener('error',function(e){if(!e.filename||e.filename.indexOf(location.origin)!==0)return;var a=(e.filename.split(/[?#]/)[0].split('/').pop()||'index').toLowerCase();N('error',a.slice(0,24)+':'+(e.lineno||0))});
  D.addEventListener('visibilitychange',function(){if(D.hidden)envia()});addEventListener('pagehide',envia);
})();
