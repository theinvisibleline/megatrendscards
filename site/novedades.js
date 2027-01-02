/* Suscripción del footer: guarda el correo en la lista (/api/lista, carpeta lista/), igual que Actividades y con sus mismos avisos.
   La usan la web y la página Acerca. El footer se pinta en renderFoot (index.html); aquí solo se envía y se avisa. */
(function(){
  const D=document,idioma=(window.__LG||D.documentElement.lang)==='en'?'en':'es';
  const t={
    en:{go:'Subscribe →',va:'Sending…',ok:'Done ✓',vacio:'Write your email first.',mal:'That email looks incomplete.',fallo:'It wasn’t saved. Please try again.',freno:'Too many tries. Wait a minute and try again.',si:'We’ll write to you when there’s something new.',n:'Unsubscribe any time. <a href="/#privacidad">Privacy</a>'},
    es:{go:'Suscribirme →',va:'Enviando…',ok:'Hecho ✓',vacio:'Escribe primero tu correo.',mal:'Ese correo parece incompleto.',fallo:'No se guardó. Inténtalo de nuevo.',freno:'Demasiados intentos. Espera un minuto y prueba de nuevo.',si:'Te escribiremos cuando haya novedades.',n:'Te das de baja cuando quieras. <a href="/#privacidad">Privacidad</a>'}}[idioma];
  const VALE=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /* e: '' en reposo · nota (al tocar el campo: baja y Privacidad) · va · ok · mal (el correo) · fallo (el envío). El correo escrito se conserva siempre. */
  function pon(f,e,aviso){
    const i=f.querySelector('[type=email]'),b=f.querySelector('button'),quieto=e==='va'||e==='ok';
    f.dataset.e=e;i.readOnly=quieto;i.setAttribute('aria-invalid',e==='mal');b.setAttribute('aria-disabled',quieto);
    b.textContent=e==='va'||e==='ok'?t[e]:t.go;
    if(e==='nota'){f.querySelector('.ft-av').innerHTML=t.n;return}
    f.querySelector('.ft-av').textContent=e==='va'?t.va:e==='ok'?t.si:e?t[aviso]:''}

  async function envia(f){
    if(f.dataset.e==='va'||f.dataset.e==='ok')return;
    const i=f.querySelector('[type=email]'),correo=i.value.trim();
    if(!VALE.test(correo)){pon(f,'mal',correo?'mal':'vacio');i.focus();return}
    pon(f,'va');
    const corta=new AbortController(),reloj=setTimeout(()=>corta.abort(),12000);
    try{
      const r=await fetch('/api/lista',{method:'POST',credentials:'omit',signal:corta.signal,headers:{'content-type':'application/json'},body:JSON.stringify({correo,idioma,no:f.querySelector('.ft-no').value})});
      /* solo se da por guardado si el servidor lo dice */
      const d=await r.json().catch(()=>null);
      if(r.ok&&d&&d.ok===true){
        /* cada vista de la web tiene su footer: todos quedan iguales */
        D.querySelectorAll('[data-nov]').forEach(x=>{x.querySelector('[type=email]').value=correo;pon(x,'ok')});
        try{if(window.mtcN)mtcN('suscribir')}catch(e){}}
      else if(r.status===422)pon(f,'mal','mal');
      else pon(f,'fallo',r.status===429?'freno':'fallo');
    }catch(e){pon(f,'fallo','fallo')}finally{clearTimeout(reloj)}}

  D.addEventListener('submit',e=>{const f=e.target.closest('[data-nov]');if(f){e.preventDefault();envia(f)}});
  D.addEventListener('input',e=>{const f=e.target.closest('[data-nov]');if(f&&(f.dataset.e==='mal'||f.dataset.e==='fallo'))pon(f,'nota')});
  D.addEventListener('focusin',e=>{const f=e.target.closest('[data-nov]');if(f&&!f.dataset.e&&e.target.type==='email')pon(f,'nota')});
})();
