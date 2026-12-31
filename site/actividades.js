/* Banner de Actividades · «La mesa» (31-12-2026).
   Mientras no haya actividades publicadas, ocupa la pestaña del menú que hoy se llama «Juega» y la nombra «Actividades».
   index.html lo llama desde una línea junto al menú (busca «mtcBanner»). Sin este archivo el menú sigue como estaba.
   El correo va a /api/lista (carpeta lista/). El dibujo es fijo; solo se mueven la mesa, los círculos y el campo. */
(function(){
  const T={
    en:{tab:'Activities',h:'Throughout 2027 we’ll be publishing several activities.',s:'If you’d like to keep up, subscribe to our newsletter.',
      ph:'you@email.com',lab:'Your email',go:'Subscribe',va:'Sending…',ok:'Done',n:'Unsubscribe any time. <a href="#privacidad">Privacy</a>',
      vacio:'Write your email first.',mal:'That email looks incomplete.',fallo:'It wasn’t saved. Please try again.',freno:'Too many tries. Wait a minute and try again.',si:'We’ll write to you when there’s something new.'},
    es:{tab:'Actividades',h:'A lo largo de 2027 iremos publicando varias actividades.',s:'Si quieres estar al tanto, suscríbete a nuestro newsletter.',
      ph:'tu@correo.com',lab:'Tu correo',go:'Suscribirme',va:'Enviando…',ok:'Hecho',n:'Te das de baja cuando quieras. <a href="#privacidad">Privacidad</a>',
      vacio:'Escribe primero tu correo.',mal:'Ese correo parece incompleto.',fallo:'No se guardó. Inténtalo de nuevo.',freno:'Demasiados intentos. Espera un minuto y prueba de nuevo.',si:'Te escribiremos cuando haya novedades.'}};
  const SV='width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  const VALE=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const t=T[window.__LG==='en'?'en':'es'],idioma=t===T.en?'en':'es';
  let nodo=null,estado='',aviso='',antes=false,anims=[];
  const q=s=>nodo.querySelector(s);

  function crea(){
    nodo=document.createElement('section');nodo.className='mesa';nodo.setAttribute('aria-label',t.tab);
    nodo.innerHTML=`<div class="mesa-t"><h2>${t.h}</h2><p class="mesa-s">${t.s}</p></div>
      <form novalidate><div class="mesa-d"><i class="mesa-c"></i><img src="img/actividades/mesa.webp" width="1240" height="510" alt=""><i class="mesa-c h"></i></div>
      <div class="mesa-f"><input type="email" id="mesa-correo" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" maxlength="254" placeholder="${t.ph}" aria-label="${t.lab}" aria-describedby="mesa-n"><button type="submit" class="mesa-go"><span></span><svg class="ar" stroke-width="1.6" ${SV}><path d="M2 9h13.5M10 3.2 15.7 9 10 14.8"/></svg><svg class="ck" stroke-width="1.8" ${SV}><path d="M3 9.6 7.2 14 15 4.8"/></svg></button></div>
      <div class="mesa-no" aria-hidden="true"><input type="text" name="mesa-no" tabindex="-1" autocomplete="off"></div>
      <p class="mesa-n" id="mesa-n" role="status"></p></form>`;
    q('#mesa-correo').addEventListener('input',()=>{if(estado==='mal'||estado==='fallo')pon('')});
    q('form').addEventListener('submit',e=>{e.preventDefault();envia()});
    pon('')}

  function pon(e,a){
    estado=e;aviso=a||'';if(!nodo)return;const i=q('#mesa-correo'),n=e==='mal'?t[aviso||'mal']:e==='fallo'?t[aviso||'fallo']:e==='ok'?t.si:t.n;
    nodo.dataset.e=e;i.readOnly=e==='va'||e==='ok';i.setAttribute('aria-invalid',e==='mal');
    q('.mesa-go').setAttribute('aria-disabled',e==='va'||e==='ok');q('.mesa-go span').textContent=e==='va'?t.va:e==='ok'?t.ok:t.go;
    if(q('.mesa-n').innerHTML!==n)q('.mesa-n').innerHTML=n}

  async function envia(){
    if(estado==='va'||estado==='ok')return;
    const correo=q('#mesa-correo').value.trim();
    if(!VALE.test(correo)){pon('mal',correo?'mal':'vacio');q('#mesa-correo').focus();return}
    pon('va');
    const corta=new AbortController(),reloj=setTimeout(()=>corta.abort(),12000);
    try{
      const r=await fetch('/api/lista',{method:'POST',credentials:'omit',signal:corta.signal,headers:{'content-type':'application/json'},body:JSON.stringify({correo,idioma,no:q('[name=mesa-no]').value})});
      /* solo se da por guardado si el servidor lo dice */
      const d=await r.json().catch(()=>null);
      if(r.ok&&d&&d.ok===true){pon('ok');bravo();try{if(window.mtcN)mtcN('suscribir')}catch(e){}}
      else if(r.status===422)pon('mal','mal');
      else pon('fallo',r.status===429?'freno':'fallo');
    }catch(e){pon('fallo','fallo')}finally{clearTimeout(reloj)}}

  /* ---- movimiento: el final está en el CSS; esto solo cuenta cómo se llega ---- */
  const quieto=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
  const EO='cubic-bezier(.2,.75,.2,1)',REB='cubic-bezier(.3,1.45,.5,1)',RE='cubic-bezier(.5,0,.15,1)';
  const an=(el,kf,delay,duration,easing=EO,op)=>anims.push(el.animate(kf,{delay,duration,easing,fill:'backwards',...op}));
  function entra(){
    anims.forEach(a=>a.cancel());anims=[];if(quieto()||!nodo.animate)return;
    const sube=[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],ve=[{opacity:0},{opacity:1}];
    an(q('h2'),sube,120,650);an(q('.mesa-s'),sube,250,650);
    an(q('.mesa-f'),[{transform:'scale(0,.02)',transformOrigin:'50% 0'},{transform:'scale(1,.02)',transformOrigin:'50% 0',offset:.6},{transform:'none',transformOrigin:'50% 0'}],300,1150,RE,{pseudoElement:'::before'});
    an(q('.mesa-d img'),ve,900,700,'ease-out');
    an(q('.mesa-c'),[{transform:'scale(0)'},{transform:'none'}],1450,620,REB);
    an(q('.mesa-c.h'),[{transform:'translate(-70%,-90%) scale(0)'},{transform:'none'}],1710,700,REB);
    an(q('.mesa-go'),[{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0 0 0 0)'}],1450,520,RE);
    an(q('#mesa-correo'),ve,1450,450);an(q('.mesa-n'),ve,1750,450)}
  function bravo(){if(quieto()||!nodo.animate)return;nodo.querySelectorAll('.mesa-c').forEach((e,i)=>an(e,[{transform:'none'},{transform:'scale(1.35)'},{transform:'none'}],i*110,620,'ease-in-out'))}

  /* ---- enganche con el menú ---- */
  const menu=document.getElementById('menu');
  function mira(){
    const en=MNTAB==='pla',v=en&&menu.classList.contains('open');menu.classList.toggle('mesa-on',en);
    if(v&&!antes)entra();antes=v}
  window.mtcBanner={mira,
    /* el menú se repinta por muchos motivos: el banner se guarda y se devuelve con lo escrito y el foco */
    pinta(mnH){
      const a=document.activeElement,foco=nodo&&nodo.contains(a)?a:null,r=mnH(),b=document.getElementById('mnu-b');
      const tab=document.querySelector('#m-h [data-mtab="pla"]');if(tab)tab.textContent=t.tab;
      if(b&&MNTAB==='pla'){if(!nodo)crea();b.replaceChildren(nodo);if(foco)foco.focus({preventScroll:true})}
      mira();return r}};
  try{window.mtcBanner.pinta(()=>mnH((location.hash.slice(1)||'inicio').toLowerCase()))}catch(e){console.error(e)}
})();
