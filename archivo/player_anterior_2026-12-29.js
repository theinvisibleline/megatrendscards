/* ===== Escuchar la megatendencia + modo lectura + MTC Player ===== */
const LSN_TX={"MT01": {"es": ["En un termómetro clínico, el mercurio sube de treinta y cinco a treinta y ocho grados y dos décimas. Prendido a él, se imprime un ticket de caja: «Climate invoice». Cobra un grado y diecinueve centésimas de calentamiento, y más eventos extremos, a nombre de la próxima generación. Pago vencido. El planeta tiene fiebre. Y la cuenta la pagará otro.", "Megatendencia uno. Cambio climático.", "El planeta se calienta por los gases que emitimos. Y el clima se vuelve más extremo.", "Desde la Revolución Industrial quemamos carbón, petróleo y gas a un ritmo que el planeta no puede absorber. El dióxido de carbono atrapa calor. Entre dos mil dieciséis y dos mil veinticinco, la temperatura media del mundo superó en un grado y veintiséis centésimas la de mil ochocientos cincuenta a mil novecientos. Y casi todo ese calentamiento se debió a la actividad humana.", "El calentamiento no se siente como una temperatura más alta. Se siente como olas de calor más largas. Lluvias más violentas. Sequías más secas. Y un mar que sube. Lo que pase con las emisiones en esta década decide cuánto más se calienta el mundo hacia dos mil cincuenta.", "¿Cómo se mide? Con la anomalía de temperatura global: cuánto más cálido está el planeta, en promedio, que entre mil novecientos cincuenta y uno y mil novecientos ochenta. La NASA la calcula con miles de estaciones en tierra y mediciones del océano. En el mapa de la carta, cada país muestra otra medida: sus emisiones anuales de dióxido de carbono por habitante.", "Un año suelto no es la tendencia. Lo que importa es la pendiente. Un año por encima de un grado y medio no significa todavía haber superado el límite de París. Y una sola cifra mundial no muestra los extremos, el océano ni el nivel del mar.", "En dos mil veinticinco, el planeta estuvo un grado y diecinueve centésimas más caliente que la media de mil novecientos cincuenta y uno a mil novecientos ochenta, según la NASA. Los once años de dos mil quince a dos mil veinticinco fueron los más cálidos registrados, según la Organización Meteorológica Mundial. Y dos mil veinticuatro fue el primer año en que varias series superaron el grado y medio sobre la era preindustrial.", "Las emisiones siguen cerca de su máximo histórico. Para detener el calentamiento causado por el ser humano hay que alcanzar el cero neto de dióxido de carbono, y reducir con fuerza las emisiones de otros gases de efecto invernadero.", "Lo aceleran las emisiones de dióxido de carbono y de metano, que siguen altas. Menos aerosoles de los que antes enfriaban el planeta, porque el aire está más limpio. Y una tierra y un océano que absorben una proporción menor de lo que emitimos.", "Lo frenan la expansión rápida de la energía solar y eólica. La eficiencia y la electrificación del transporte. Y, solo por un tiempo, las grandes erupciones volcánicas.", "El calentamiento ya tiene precio. Pero la factura no llega a quien la generó: se carga a la próxima generación. La pregunta no es solo cuánto más subirá la temperatura, sino quién pagará la cuenta, y cuándo.", "Quedan preguntas abiertas. ¿Cuándo tocarán techo las emisiones globales? ¿Estamos cerca de puntos de no retorno, como la circulación de vuelco del Atlántico o el permafrost? ¿Cuánto se adaptarán a tiempo las ciudades y la agricultura?", "¿Cuánto más se calentará el planeta, y quién pagará el costo?"]}};
const LSN_C={C01:['#00C46A','#0A0A0A'],C02:['#FF1F8E','#FFFFFF'],C03:['#FFB800','#0A0A0A'],C04:['#1F6BFF','#FFFFFF'],C05:['#00B8D4','#0A0A0A'],C06:['#FF5A00','#0A0A0A']};
const LSN_WPS=2.5,LSN_PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>',LSN_PAUSE='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5.5" y="4.5" width="4.5" height="15" rx="1" fill="currentColor"/><rect x="14" y="4.5" width="4.5" height="15" rx="1" fill="currentColor"/></svg>';
const LSN_EXP='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><g class="a" style="--dx:-2px;--dy:-2px"><path d="M4 9V4h5"/></g><g class="a" style="--dx:2px;--dy:-2px"><path d="M15 4h5v5"/></g><g class="a" style="--dx:2px;--dy:2px"><path d="M20 15v5h-5"/></g><g class="a" style="--dx:-2px;--dy:2px"><path d="M9 20H4v-5"/></g></svg>';
const LSN={m:null,lines:[],wd:[],tot:0,li:0,ms:0,on:false,paused:false,t:null,sim:0,view:null,auto:false,jump:0,g:-1,im:null,aa:null};
/* Rótulos de Fuerzas: respecto a la tendencia, no a la cifra. MT30 no tiene una sola dirección (24-12-2026, decisión C) */
const fwL=m=>m.id==='MT30'?[L2('Refuerza la confianza','Builds trust'),L2('La debilita','Erodes it')]:[L2('Acelera la tendencia','Drives the trend'),L2('La frena','Holds it back')];
function lsnLines(m){const en=LANG==='en',x=LSN_TX[m.id];if(x&&x[en?'en':'es'])return x[en?'en':'es'];
  const st=STILL[m.id],cv=COVER[m.id],c=cv&&cv[en?1:0],d=DP(m.id),q=QST[m.id],out=[];
  if(IMGTX[m.id])out.push(IMGTX[m.id][en?1:0]);else if(st&&st.alt)out.push(String(st.alt[en?1:0]).replace(/\.?$/,'.'));
  out.push(`${L2('Megatendencia','Megatrend')} ${+m.id.slice(2)}. ${en?T(m.n):m.n}.`);out.push(en?T(m.def):m.def);
  if(c){out.push(c[0],c[1],L2('Qué mide. ','What it measures. ')+c[2],L2('Cómo leerlo. ','How to read it. ')+c[3])}
  if(d){if(d.sit)out.push(d.sit);if(d.up&&d.up.length)out.push(fwL(m)[0]+': '+d.up.join('; ')+'.');if(d.dn&&d.dn.length)out.push(fwL(m)[1]+': '+d.dn.join('; ')+'.');if(d.q&&d.q.length)out.push(L2('Preguntas abiertas. ','Open questions. ')+d.q.join(' '))}
  if(q)out.push(q[en?1:0]);return out.filter(Boolean)}
/* ---- Audios grabados (29-12-2026): audio/mtNN_es|en.mp3 (solo en el sitio público; dentro de Claude sigue la voz de Claude).
   audio/tiempos.json, por idioma y carta: [duración, [palabra, segundo, …]] para que el texto siga a la voz. ---- */
const LSN_MP=!window.claude&&!/claude/.test(location.hostname),LSN_T={d:null,p:null};
function lsnTm(){if(!LSN_MP||LSN_T.p)return;LSN_T.p=fetch('audio/tiempos.json').then(r=>r.ok?r.json():Promise.reject()).then(d=>{LSN_T.d=d;if(LSN.view==='list'){const R=$('lsnR'),B=R&&R.querySelector('.b'),y=B?B.scrollTop:0;lsnRender();const B2=R&&R.querySelector('.b');if(B2)B2.scrollTop=y}lsnUI()}).catch(()=>{LSN_T.p=null})}
function lsnTq(m){const d=LSN_T.d&&LSN_T.d[LANG==='en'?'en':'es'];return d&&m&&d[m.id]||null}
function lsnDur(){const a=LSN.au,q=lsnTq(LSN.m);return a&&a._id===(LSN.m&&LSN.m.id)&&isFinite(a.duration)&&a.duration>0?a.duration:q?q[0]:LSN.tot/LSN_WPS}
function lsnCur(){const a=LSN.au;return a&&LSN.m&&a._id===LSN.m.id?(LSN.sk!=null?LSN.sk:a.currentTime||0):0}
/* segundo → palabra y palabra → segundo, por interpolación entre las marcas */
function lsnMap(x,i,o,end){const q=lsnTq(LSN.m),K=q?q[1]:[0,0,LSN.tot,lsnDur()],n=K.length;if(x<=K[i])return K[o];for(let k=2;k<n;k+=2)if(x<K[k+i]){const a=K[k-2+i],b=K[k+i];return K[k-2+o]+(K[k+o]-K[k-2+o])*(b>a?(x-a)/(b-a):1)}return end}
function lsnWat(t){return lsnMap(t,1,0,LSN.tot)}
function lsnTat(w){return lsnMap(w,0,1,lsnDur())}
function lsnAu(){if(LSN.au)return LSN.au;const a=LSN.au=document.createElement('audio');a.preload='none';a.setAttribute('playsinline','');
  a.addEventListener('loadedmetadata',()=>{if(LSN.sk!=null){const k=LSN.sk;LSN.sk=null;if(k>0)try{a.currentTime=k}catch{}}lsnUI()});
  a.addEventListener('playing',()=>{if(!LSN.on)return;LSN.paused=false;if(!a._ct){a._ct=1;if(window.mtcN)lsnCta('inicio')}lsnMs();lsnUI()});
  a.addEventListener('pause',()=>{if(LSN.on&&!a.ended&&!a._sw){LSN.paused=true;lsnMs();lsnUI()}});
  a.addEventListener('timeupdate',()=>{if(LSN.on){lsnMsPos();lsnUI()}});
  a.addEventListener('ended',()=>{if(!LSN.on)return;LSN.on=false;LSN.paused=false;LSN.fin=true;lsnMs();lsnEnd()});
  a.addEventListener('error',()=>{if(!LSN.on||!a._id)return;lsnNoMp()});return a}
/* si el archivo no carga, el texto avanza solo desde donde iba y se avisa */
function lsnNoMp(){const g=Math.floor(lsnWat(lsnCur()));LSN.mp=false;LSN.sk=null;let n=g,i=0;while(i<LSN.wd.length-1&&n>=LSN.wd[i]){n-=LSN.wd[i];i++}LSN.li=i;LSN.ms=n/LSN_WPS*1000;LSN.g=-1;if(window.mtcN)lsnCta('sin-audio');lsnSimGo();mtcSoon();lsnUI()}
function lsnMpGo(from){const a=lsnAu(),m=LSN.m,id=m.id,src='audio/'+id.toLowerCase()+(LANG==='en'?'_en':'_es')+'.mp3';clearInterval(LSN.sim);
  a._sw=1;if(a._id!==id||a.error){a._id=id;a._ct=0;a.src=src;LSN.sk=0}
  if(from==null&&LSN.fin)from=0;LSN.fin=false;
  if(from!=null){let w=0;for(let i=0;i<from&&i<LSN.wd.length;i++)w+=LSN.wd[i];const t=from?lsnTat(w):0;if(a.readyState>0){LSN.sk=null;try{a.currentTime=t}catch{}}else LSN.sk=t;LSN.g=-1}
  LSN.mp=true;LSN.on=true;LSN.paused=false;const pr=a.play();setTimeout(()=>{a._sw=0},0);
  if(pr)pr.catch(e=>{if(LSN.on&&LSN.mp&&a._id===id&&e&&e.name==='NotAllowedError'){LSN.paused=true;lsnMs();lsnUI()}});
  clearInterval(LSN.ck);LSN.ck=setInterval(()=>{if(!LSN.on||!LSN.mp){clearInterval(LSN.ck);return}if(!LSN.paused&&!document.hidden)lsnUI()},120);lsnMs();lsnUI()}
/* pantalla de bloqueo: título, imagen, pausa, saltar y, en el MTC Player, anterior y siguiente */
function lsnJump(d){if(!LSN.m)return;const k=MTS.indexOf(LSN.m),n=MTS[(k+d+MTS.length)%MTS.length];lsnLoad(n);if(LSN.view==='read')lsnRender();lsnPlay(0)}
function lsnMs(){const S=navigator.mediaSession;if(!S||!LSN.m||!LSN.mp)return;const m=LSN.m;
  if(S._id!==m.id&&window.MediaMetadata){S._id=m.id;try{S.metadata=new MediaMetadata({title:LANG==='en'?T(m.n):m.n,artist:'Megatrends Cards',album:'MTC Player · '+m.id,artwork:[{src:new URL('img/f/'+m.id.toLowerCase()+'.jpg',location.href.split('#')[0]).href,sizes:'900x900',type:'image/jpeg'}]})}catch{}}
  S.playbackState=LSN.on?(LSN.paused?'paused':'playing'):'none';
  const h=(k,f)=>{try{S.setActionHandler(k,f)}catch{}};h('play',()=>lsnPlay());h('pause',()=>lsnPause());h('seekto',e=>{const a=LSN.au;if(a&&e.seekTime!=null){a.currentTime=e.seekTime;LSN.g=-1;lsnMsPos();lsnUI()}});h('previoustrack',LSN.auto?()=>{if(lsnCur()>5)lsnPlay(0);else lsnJump(-1)}:null);h('nexttrack',LSN.auto?()=>lsnJump(1):null)}
function lsnMsPos(){const S=navigator.mediaSession,a=LSN.au;if(S&&S.setPositionState&&a&&isFinite(a.duration)&&a.duration>0)try{S.setPositionState({duration:a.duration,playbackRate:1,position:Math.min(a.duration,a.currentTime)})}catch{}}
function lsnMins(m){const q=lsnTq(m);return q?Math.max(1,Math.round(q[0]/60)):lsnMin(lsnLines(m).join(' ').split(/\s+/).length)}
function lsnLoad(m){lsnTm();if(LSN.m&&LSN.m.id===m.id)return;lsnStop();LSN.m=m;LSN.lines=lsnLines(m);LSN.wd=LSN.lines.map(s=>s.split(/\s+/).filter(Boolean).length);LSN.tot=LSN.wd.reduce((a,b)=>a+b,0);LSN.li=0;LSN.ms=0;LSN.g=-1;LSN.mp=LSN_MP;LSN.sk=null;LSN.fin=false}
function lsnDone(){if(LSN.mp)return LSN.fin?LSN.tot:lsnWat(lsnCur());let w=0;for(let i=0;i<LSN.li&&i<LSN.wd.length;i++)w+=LSN.wd[i];if(LSN.li<LSN.wd.length)w+=Math.min(LSN.wd[LSN.li],LSN.ms/1000*LSN_WPS);return w}
function lsnMin(n){return Math.max(1,Math.round(n/LSN_WPS/60))}
function lsnTime(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
async function lsnTts(){if(LSN.t!==null)return LSN.t;LSN.t=0;let t=null;
  try{t=await Promise.race([window.claude?.use?.('tts'),new Promise(r=>setTimeout(()=>r(null),4000))])}catch{t=null}
  if(t){LSN.t=t;t.onLine(({id})=>{if(typeof id==='string'&&id.startsWith('L')&&LSN.on){LSN.li=+id.slice(1);LSN.ms=0;lsnUI()}});
    t.onPosition(({ms})=>{if(LSN.on&&!LSN.paused){LSN.ms=ms;LSN.pa=Date.now();lsnUI()}});
    t.onState(({state,reason})=>{if(!LSN.on)return;if(state==='paused')LSN.paused=true;else if(state==='speaking')LSN.paused=false;
      else if(state==='idle'&&Date.now()-LSN.jump>900){LSN.on=false;LSN.paused=false;if(reason==='completed'){LSN.li=LSN.lines.length;LSN.ms=0;lsnEnd()}}lsnUI()})}
  return LSN.t}
function mtcSoon(k){const P=k==='pdf'?[L2('PDF en camino','PDF on its way'),L2('Estamos terminando las fichas para imprimir. Vuelve pronto.','We are finishing the printable cards. Check back soon.')]:[L2('No pudimos cargar el audio','We couldn\'t load the audio'),L2('Revisa tu conexión. Mientras tanto, el texto avanza a ritmo de lectura.','Check your connection. Meanwhile, the text moves along at reading pace.')];let t=document.getElementById('mtc-soon');if(!t){t=document.createElement('div');t.id='mtc-soon';t.setAttribute('role','status');document.body.appendChild(t)}t.innerHTML='<b>'+P[0]+'</b><span>'+P[1]+'</span>';t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),5200);t.onclick=()=>t.classList.remove('on')}
const PDF_SOON=false;
function lsnSimGo(){clearInterval(LSN.sim);LSN.sim=setInterval(()=>{if(!LSN.on||LSN.paused)return;LSN.ms+=100;if(LSN.ms>=LSN.wd[LSN.li]/LSN_WPS*1000){LSN.li++;LSN.ms=0;if(LSN.li>=LSN.lines.length){clearInterval(LSN.sim);LSN.on=false;lsnEnd()}}lsnUI()},100)}
async function lsnPlay(from){if(!LSN.m)return;
  if(LSN_MP&&(from!=null||!LSN.on||LSN.mp)){if(from!=null||!LSN.on||LSN.paused){LSN.mp=true;lsnMpGo(from)}return}
  if(from==null&&LSN.on&&LSN.paused){LSN.paused=false;if(LSN.t)try{LSN.t.resume()}catch{}else mtcSoon();lsnUI();return}
  if(from==null&&LSN.on)return;
  if(from!=null){LSN.li=from;LSN.ms=0;LSN.g=-1}else if(LSN.li>=LSN.lines.length){LSN.li=0;LSN.ms=0;LSN.g=-1}
  LSN.on=true;LSN.paused=false;LSN.jump=Date.now();lsnUI();
  const t=await lsnTts();if(!LSN.on)return;
  if(t){const lang=LANG==='en'?'en':'es';LSN.jump=Date.now();lsnClock();t.speak(LSN.lines.slice(LSN.li).map((text,k)=>({text,id:'L'+(LSN.li+k),language:lang}))).catch(()=>{})}
  if(window.mtcN)lsnCta(t?'inicio':'sin-audio')
  if(!t){lsnSimGo();mtcSoon()}}
function lsnClock(){clearInterval(LSN.ck);LSN.pa=0;LSN.ck=setInterval(()=>{if(!LSN.on){clearInterval(LSN.ck);return}if(LSN.paused||!LSN.t)return;if(Date.now()-(LSN.pa||0)>450){const cap=(LSN.wd[LSN.li]||0)/LSN_WPS*1000;if(LSN.ms<cap){LSN.ms=Math.min(cap,LSN.ms+100);lsnUI()}}},100)}
function lsnPause(){if(!LSN.on)return;LSN.paused=true;if(LSN.mp&&LSN.au){LSN.au.pause();lsnMs()}if(LSN.t)try{LSN.t.pause()}catch{};lsnUI()}
function lsnStop(){const was=LSN.on;LSN.on=false;LSN.paused=false;clearInterval(LSN.sim);if(LSN.au){LSN.au.pause();LSN.au._id=null;LSN.sk=null;if(navigator.mediaSession)navigator.mediaSession.playbackState='paused'}if(was&&LSN.t)try{LSN.t.stop()}catch{};lsnUI()}
function lsnNext(){const k=MTS.indexOf(LSN.m);return MTS[(k+1)%MTS.length]}
/* aviso al contador; el detalle se une aquí sin escribir rutas sueltas: Google las tomaba por páginas (27-12-2026) */
function lsnCta(p){try{mtcN('audio',[LSN.m.id,p].join('/'))}catch(e){}}
function lsnEnd(){if((LSN.t||LSN.mp)&&window.mtcN)lsnCta('final');lsnUI();if(LSN.auto&&LSN.view){const n=lsnNext();lsnLoad(n);lsnRender();lsnPlay(0)}}
function lsnRow(m){return `<div class="lsn" data-nt data-id="${m.id}"><button type="button" class="lsn-pb" data-lsn="pp" aria-label="${L2('Escuchar esta megatendencia','Listen to this megatrend')}">${LSN_PLAY}</button><span class="lsn-t" data-lsn="pp">${L2('Escucha esta megatendencia','Listen to this megatrend')}</span><span class="lsn-bar"><i></i></span><button type="button" class="lsn-rd" data-lsn="rd" aria-label="${L2('Modo lectura','Reading mode')}">${LSN_EXP}<span>${L2('Leer','Read')}</span></button></div>`}
function lsnUI(){const act=LSN.m&&(LSN.on||LSN.li>0||LSN.fin||LSN.mp&&lsnCur()>0),D=LSN.mp?lsnDur():LSN.tot/LSN_WPS,N=LSN.mp?(LSN.fin?D:lsnCur()):lsnDone()/LSN_WPS,f=D?Math.min(1,N/D):0;if(LSN.on&&(LSN.t||LSN.mp)&&f>=.5&&window.mtcN)lsnCta('mitad');
  document.querySelectorAll('.lsn').forEach(r=>{const mine=act&&LSN.m&&r.dataset.id===LSN.m.id;r.classList.toggle('on',!!mine);const b=r.querySelector('.lsn-pb');const pl=mine&&LSN.on&&!LSN.paused;b.innerHTML=pl?LSN_PAUSE:LSN_PLAY;b.setAttribute('aria-label',pl?L2('Pausa','Pause'):L2('Escuchar esta megatendencia','Listen to this megatrend'));r.querySelector('.lsn-bar i').style.width=(mine?f*100:0)+'%'});
  const R=$('lsnR');if(!R||R.hidden||LSN.view!=='read')return;
  const pp=R.querySelector('.pp');if(pp){const pl=LSN.on&&!LSN.paused;pp.innerHTML=pl?LSN_PAUSE:LSN_PLAY;pp.setAttribute('aria-label',pl?L2('Pausa','Pause'):L2('Reproducir','Play'))}
  const bi=R.querySelector('.bar i');if(bi)bi.style.width=f*100+'%';const tm=R.querySelector('.tm');if(tm)tm.textContent=lsnTime(N)+' / '+lsnTime(D);
  if(R.dataset.im){const t1=R.querySelector('.t1'),t2=R.querySelector('.t2');if(t1)t1.textContent=lsnTime(N);if(t2)t2.textContent=lsnTime(D);lsnImUI(R);return}
  const g=Math.floor(lsnDone()),ws=R.querySelectorAll('.w');if(g===LSN.g)return;
  if(g<LSN.g)ws.forEach(w=>w.classList.remove('on'));for(let i=Math.max(0,LSN.g);i<g&&i<ws.length;i++)ws[i].classList.add('on');LSN.g=g;
  const cw=ws[Math.min(g,ws.length-1)],B=R.querySelector('.b');if(cw&&B&&LSN.on){const r=cw.getBoundingClientRect(),rb=B.getBoundingClientRect();if(r.top>rb.top+rb.height*.6||r.bottom<rb.top)B.scrollTo({top:B.scrollTop+r.top-rb.top-rb.height*.15,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}}
/* velo negro del texto completo (20-12-2026): el color de clúster se oscurece un 42 % y ese es el fondo (así la barra de estado del iPhone coincide) */
const LSN_VEIL=.42;
function lsnVeil(h){const n=parseInt(h.slice(1),16);return '#'+[n>>16&255,n>>8&255,n&255].map(v=>Math.round(v*(1-LSN_VEIL)).toString(16).padStart(2,'0')).join('')}
/* modo imagen (20-12-2026): se recuerda en ma-player = modo (c|i) + Aa (0|1) */
function lsnPref(){let v='';try{v=localStorage.getItem('ma-player')||''}catch{}return{im:v[0]==='i',aa:v[1]==='1'}}
function lsnPrefSet(){try{localStorage.setItem('ma-player',(LSN.im?'i':'c')+(LSN.aa?'1':'0'))}catch{}}
function lsnMdHTML(im){return `<div class="md" role="group" aria-label="${L2('Modo','Mode')}"><button type="button" data-lsn="md" data-m="c" aria-pressed="${!im}">Color</button><button type="button" data-lsn="md" data-m="i" aria-pressed="${im}">${L2('Imagen','Image')}</button></div>`}
function lsnMode(im){if(LSN.view!=='read'||!LSN.m||!STILL[LSN.m.id]||!!LSN.im===im)return;LSN.im=im;lsnPrefSet();lsnRender()}
function lsnSents(){const S=[];let g=0;LSN.lines.forEach(p=>{const ws=p.split(/\s+/).filter(Boolean);let cur=[];ws.forEach((w,k)=>{cur.push(w);if(/[.?!…][»"”)]?$/.test(w)||k===ws.length-1){S.push({a:g,w:cur});g+=cur.length;cur=[]}})});return S}
function lsnImUI(R){const X=R.querySelector('.itx'),S=LSN.ss;if(!X||!S||!S.length)return;const g=Math.floor(lsnDone());let i=0;while(i+1<S.length&&S[i+1].a<=g)i++;
  if(i!==LSN.si){LSN.si=i;LSN.g=-1;const s=S[i],p=S[i-1],q=S[i+1];
    X.innerHTML=`${p?`<p class="ps">${esc(p.w.join(' '))}</p>`:''}<p class="cs${s.w.length>34?' lg':''}">${s.w.map((w,k)=>`<span class="w" data-g="${s.a+k}">${esc(w)}</span>`).join(' ')}</p>${q?`<p class="ns">${esc(q.w.join(' '))}</p>`:''}`}
  if(g===LSN.g)return;LSN.g=g;X.querySelectorAll('.cs .w').forEach(w=>w.classList.toggle('on',+w.dataset.g<g))}
function lsnRenderIm(R,m,st){const n=esc(LANG==='en'?T(m.n):m.n),k=MTS.indexOf(m);
  R.style.setProperty('--lc','rgb(10,10,10)');R.style.setProperty('--li','rgb(255,255,255)');delete R.dataset.vl;R.dataset.im='1';R.dataset.aa=LSN.aa?'1':'0';R.dataset.lt='0';lsnTc('rgb(10,10,10)');R.setAttribute('aria-label','MTC Player: '+m.n);
  LSN.ss=lsnSents();LSN.si=-1;
  R.innerHTML=`<div class="imw"><div class="imc" role="img" aria-label="${esc(L2(st.alt[0],st.alt[1]))}" style="background-image:url(${st.f}.jpg)">${AN[m.id]?anOv(m.id):''}</div></div><div class="imv" aria-hidden="true"></div>
   <div class="h"><span class="k">${m.id} · ${esc(L2(CLN[m.cl],T(CLN[m.cl])))}</span><div class="hb"><button type="button" class="ib" data-lsn="list">MTC Player</button><button type="button" class="ib" data-lsn="x" aria-label="${L2('Cerrar','Close')}">✕</button></div></div>
   ${lsnMdHTML(true)}<div class="isp"></div><div class="itx"></div>
   <div class="ihd"><h2>${n}</h2><span>MTC Player · ${k+1} ${L2('de','of')} ${MTS.length}</span></div>
   <div class="f"><button type="button" class="pp" data-lsn="p2">${LSN_PLAY}</button><div class="ibr"><div class="bar"><i></i></div><div class="tms"><span class="t1"></span><span class="t2"></span></div></div><button type="button" class="aa" data-lsn="aa" aria-pressed="${!!LSN.aa}" aria-label="${L2('Texto sobre la imagen','Text over the image')}">Aa</button></div>`;
  R.hidden=false;document.body.classList.add('locked');LSN.g=-1;lsnUI()}
(function(){let x0=null,y0=0;
  document.addEventListener('touchstart',e=>{x0=null;const R=$('lsnR');if(!R||R.hidden||LSN.view!=='read'||!e.target.closest||!e.target.closest('#lsnR')||e.target.closest('#lsnR .f,#lsnR .md'))return;x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
  document.addEventListener('touchend',e=>{if(x0==null)return;const t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;x0=null;if(Math.abs(dx)>70&&Math.abs(dy)<Math.abs(dx)*.5)lsnMode(dx<0)},{passive:true})})();
function lsnTc(c){const e=document.getElementById('mtc-tc');if(!e)return;if(c){if(LSN.tc==null)LSN.tc=e.getAttribute('content');e.setAttribute('content',c)}else if(LSN.tc!=null){e.setAttribute('content',LSN.tc);LSN.tc=null}}
function lsnShell(){let R=$('lsnR');if(!R){R=document.createElement('div');R.id='lsnR';R.hidden=true;R.setAttribute('data-nt','');R.setAttribute('role','dialog');R.setAttribute('aria-modal','true');document.body.appendChild(R)}return R}
function lsnRender(){const R=lsnShell();lsnTm();
  if(LSN.view==='list'){R.style.setProperty('--lc','#F2F2F2');R.style.setProperty('--li','#0A0A0A');delete R.dataset.vl;delete R.dataset.im;delete R.dataset.aa;lsnTc('#F2F2F2');R.setAttribute('aria-label','MTC Player');
    R.innerHTML=`<div class="h"><span class="k">Megatrends Cards</span><div class="hb"><button type="button" class="ib" data-lsn="x" aria-label="${L2('Cerrar','Close')}">✕</button></div></div><div class="b"><h2 class="lh">MTC Player</h2><p class="lp">${L2('Las 30 megatendencias, narradas de principio a fin. Elige una y sigue escuchando: al terminar pasa a la siguiente.','All 30 megatrends, narrated from start to finish. Pick one and keep listening: when it ends, the next one starts.')}</p><ul class="ls">${MTS.map(m=>{const c=LSN_C[m.cl]||['#0A0A0A'];return `<li><button type="button" data-lsn="pick" data-id="${m.id}" class="${LSN.m&&LSN.m.id===m.id?'cur':''}"><i style="background:${c[0]}"></i><small>${m.id}</small><b>${esc(LANG==='en'?T(m.n):m.n)}</b><em>${lsnMins(m)} min</em></button></li>`}).join('')}</ul></div>`;R.hidden=false;document.body.classList.add('locked');return}
  const m=LSN.m,c=LSN_C[m.cl]||['#F2F2F2','#0A0A0A'],st=STILL[m.id],nx=lsnNext();let gi=0;
  if(LSN.im==null){const p=lsnPref();LSN.im=p.im;LSN.aa=p.aa}if(LSN.im&&st){lsnRenderIm(R,m,st);return}delete R.dataset.im;delete R.dataset.aa;
  R.style.setProperty('--lc',lsnVeil(c[0]));R.style.setProperty('--li','rgb(255,255,255)');R.dataset.vl='1';lsnTc(lsnVeil(c[0]));R.dataset.lt='0';R.setAttribute('aria-label',L2('Modo lectura','Reading mode')+': '+m.n);
  R.innerHTML=`<div class="h"><span class="k">${m.id} · ${esc(L2(CLN[m.cl],T(CLN[m.cl])))}</span><div class="hb"><button type="button" class="ib" data-lsn="list">MTC Player</button><button type="button" class="ib" data-lsn="x" aria-label="${L2('Cerrar','Close')}">✕</button></div></div>
   ${st?lsnMdHTML(false):''}<div class="b">
   <div class="tt">${esc(LANG==='en'?T(m.n):m.n)} · ${lsnMins(m)} min</div>
   <div class="tx">${LSN.lines.map((p,i)=>`<p data-lsn="para" data-i="${i}">${p.split(/\s+/).filter(Boolean).map(w=>`<span class="w" data-g="${gi++}">${esc(w)}</span>`).join(' ')}</p>`).join('')}</div>
   <div class="end">${LSN.auto?`<button type="button" data-lsn="pick" data-id="${nx.id}"><span>${L2('Siguiente','Next')}: ${esc(LANG==='en'?T(nx.n):nx.n)}</span><span>${nx.id} →</span></button>`:`<a href="#ficha-${nx.id.toLowerCase()}" data-lsn="go"><span>${L2('Siguiente','Next')}: ${esc(LANG==='en'?T(nx.n):nx.n)}</span><span>${nx.id} →</span></a>`}</div></div>
   <div class="f"><button type="button" class="pp" data-lsn="p2">${LSN_PLAY}</button><div class="bar"><i></i></div><span class="tm"></span></div>`;
  R.hidden=false;document.body.classList.add('locked');LSN.g=-1;lsnUI()}
function lsnClose(){if(LSN.mp&&LSN.on&&!LSN.paused&&![...document.querySelectorAll('.lsn')].some(r=>r.dataset.id===LSN.m.id&&r.offsetParent))lsnPause();lsnTc(null);[60,450].forEach(d=>setTimeout(()=>{try{tcLast='';tcSet()}catch{}},d));const R=$('lsnR');if(R){R.hidden=true;R.innerHTML=''}LSN.view=null;LSN.auto=false;document.body.classList.remove('locked');lsnUI()}
document.addEventListener('click',e=>{const mp=e.target.closest('[data-mtcp]');if(mp){e.preventDefault();e.stopPropagation();try{openMenu(false)}catch{}LSN.view='list';lsnRender();return}
  const b=e.target.closest('[data-lsn]');if(!b)return;const k=b.dataset.lsn;
  if(k==='pp'){e.preventDefault();const r=b.closest('.lsn'),m=r&&MT[r.dataset.id];if(!m)return;lsnLoad(m);if(LSN.on&&!LSN.paused)lsnPause();else lsnPlay();return}
  if(k==='rd'){e.preventDefault();{const r=b.closest('.lsn'),m=r&&MT[r.dataset.id];if(m)lsnLoad(m)}if(!LSN.m)return;LSN.view='read';LSN.auto=false;lsnRender();return}
  if(k==='p2'){e.preventDefault();if(LSN.on&&!LSN.paused)lsnPause();else lsnPlay();return}
  if(k==='para'){lsnPlay(+b.dataset.i);return}
  if(k==='md'){e.preventDefault();lsnMode(b.dataset.m==='i');return}
  if(k==='aa'){e.preventDefault();LSN.aa=!LSN.aa;lsnPrefSet();const R=$('lsnR');if(R)R.dataset.aa=LSN.aa?'1':'0';b.setAttribute('aria-pressed',String(LSN.aa));return}
  if(k==='x'){e.preventDefault();lsnClose();return}
  if(k==='list'){e.preventDefault();LSN.view='list';lsnRender();return}
  if(k==='go'){lsnStop();lsnClose();return}
  if(k==='pick'){e.preventDefault();const m=MT[b.dataset.id];if(!m)return;lsnLoad(m);LSN.view='read';LSN.auto=true;lsnRender();lsnPlay(0);return}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&LSN.view)lsnClose()});