/* Página Acerca (/es/acerca/ y /en/about/): capítulos, menú, hilos, tarjetas de usos y filtro de evaluadores. Sin este archivo el texto se lee entero, seguido. */
(function(){
const D=document,H=D.documentElement,$=i=>D.getElementById(i),en=H.lang==='en',menos=matchMedia('(prefers-reduced-motion: reduce)').matches;
H.classList.add('js');
/* ---- capítulos ---- */
const G=[...D.querySelectorAll('.abg')],tb=D.querySelector('.abt');
function ver(g){G.forEach(x=>x.classList.toggle('ver',x===g));tb.querySelectorAll('a').forEach(a=>{const on=a.hash==='#'+g.id;a.classList.toggle('on',on);a.setAttribute('aria-current',on)});if(g.id==='que-es')hilos()}
function ir(carga){let t=null;try{t=location.hash.length>1&&$(decodeURIComponent(location.hash.slice(1)))}catch(e){}const g=t&&t.closest('.abg');
  if(!g){if(carga||!location.hash)ver(G[0]);return}
  ver(g);const d=t.closest('details')||(t.id==='referencias'&&t.querySelector('details'));if(d)d.open=true;
  const mueve=()=>{const y=t===g?tb.getBoundingClientRect().top+scrollY-(innerWidth<900?16:24):t.getBoundingClientRect().top+scrollY-76;scrollTo({top:y,behavior:carga||menos?'auto':'smooth'})};
  mueve();if(carga)addEventListener('load',mueve,{once:true})}
addEventListener('hashchange',()=>ir());
/* tocar un capítulo no salta de sitio si los botones ya se ven; y volver a tocar el mismo enlace también responde */
D.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;
  if(a.hash.length<2){e.preventDefault();scrollTo({top:0,behavior:menos?'auto':'smooth'});return}
  const g=$(a.hash.slice(1));if(a.closest('.abt')&&g){e.preventDefault();history.replaceState(null,'',a.hash);ver(g);return}
  if(a.hash===location.hash){e.preventDefault();ir()}});
/* ---- menú ---- */
const menu=$('menu'),bg=$('burger');
function abre(o){menu.classList.toggle('open',o);D.body.classList.toggle('locked',o);bg.setAttribute('aria-expanded',o);(o?menu.querySelector('.mnu-x'):bg).focus({preventScroll:true})}
bg.addEventListener('click',()=>abre(!menu.classList.contains('open')));
menu.addEventListener('click',e=>{const t=e.target.closest('[data-mtab]');
  if(t){menu.querySelectorAll('[data-mtab]').forEach(x=>x.setAttribute('aria-selected',x===t));menu.querySelectorAll('.mnu-b').forEach(x=>x.hidden=x.id!=='mp-'+t.dataset.mtab);return}
  if(e.target===menu||e.target.closest('[data-mhx]')){abre(false);return}
  const a=e.target.closest('a');if(a&&a.pathname===location.pathname&&!a.hash){e.preventDefault();abre(false);scrollTo(0,0)}});
addEventListener('keydown',e=>{if(!menu.classList.contains('open'))return;if(e.key==='Escape'){abre(false);return}
  if(e.key==='Tab'){const f=[...menu.querySelectorAll('a,button')].filter(x=>x.offsetParent),a=f[0],z=f[f.length-1];if(e.shiftKey&&D.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&D.activeElement===z){e.preventDefault();a.focus()}}});
addEventListener('pageshow',e=>{if(e.persisted&&menu.classList.contains('open'))abre(false)});
/* el símbolo de arriba se retira al bajar y vuelve al subir, como en la web */
{let ly=scrollY,r=0;const pie=D.querySelector('.foot');addEventListener('scroll',()=>{if(!r)r=requestAnimationFrame(()=>{r=0;const y=scrollY,c=D.body.classList,f=pie.getBoundingClientRect().top<innerHeight*.9;if(y<60)c.remove('sym-off');else if(y>ly+2||f)c.add('sym-off');else if(y<ly-2)c.remove('sym-off');ly=y})},{passive:true})}
/* ---- idioma: la otra página se abre en el mismo capítulo ---- */
D.addEventListener('click',e=>{const a=e.target.closest('a[data-otra]');if(!a)return;try{localStorage.setItem('ma-lang',a.lang)}catch(x){}const g=D.querySelector('.abg.ver');a.hash=g&&g!==G[0]?'#'+g.id:''},true);
/* ---- correo de novedades: igual que en la web ---- */
D.addEventListener('submit',e=>{const f=e.target.closest('[data-sub]');if(!f)return;e.preventDefault();const m=f.querySelector('input[type=email]');if(!m.value||!m.checkValidity()){m.reportValidity();return}
  location.href='mailto:contact@megatrends.cards?subject='+encodeURIComponent(en?'Megatrends Cards subscription':'Suscripción a Megatrends Cards')+'&body='+encodeURIComponent((en?'Please send updates to: ':'Quiero recibir las novedades en: ')+m.value)});
/* ---- evaluadores por causa ---- */
const ev=D.querySelector('.ev');ev.addEventListener('click',e=>{const b=e.target.closest('[data-evf]');if(!b)return;const k=b.dataset.evf;ev.querySelectorAll('[data-evf]').forEach(x=>x.setAttribute('aria-pressed',x===b));ev.querySelectorAll('[data-c]').forEach(c=>c.classList.toggle('off',k!=='all'&&c.dataset.c!==k))});
/* ---- tarjetas de usos ---- */
{const h=$('abu'),tr=$('abmtr'),n=tr.children.length,d=k=>String(k).padStart(2,'0'),paso=()=>tr.firstElementChild.getBoundingClientRect().width+12,b=s=>h.querySelector(`[data-abm="${s}"]`);let i=0;
tr.addEventListener('scroll',()=>{i=Math.max(0,Math.min(n-1,Math.round(tr.scrollLeft/paso())));h.querySelectorAll('.abm-pg i').forEach((x,k)=>{x.classList.toggle('on',k===i);x.classList.toggle('done',k<i)});$('abmn').textContent=d(i+1)+' / '+d(n);b(-1).disabled=i===0;b(1).disabled=i===n-1},{passive:true});
h.querySelector('.abm-ct').addEventListener('click',e=>{const x=e.target.closest('[data-abm]');if(x)tr.scrollTo({left:paso()*Math.max(0,Math.min(n-1,i+ +x.dataset.abm)),behavior:menos?'auto':'smooth'})})}
/* ---- los 30 hilos: el mismo dibujo que tenía la web ---- */
let on=false;function hilos(){if(on)return;const cv=$('abfc'),S=JSON.parse($('hilos').textContent),ctx=cv.getContext('2d');if(!ctx)return;on=true;
  let W,A,cl='',k=-1,raf=0,vis=true;const caja=cv.closest('.abf');caja.classList.add('viva');
  const mide=()=>{const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);if(!r.width)return;W=r.width;A=r.height;cv.width=W*d;cv.height=A*d;ctx.setTransform(d,0,0,d,0,0)};mide();new ResizeObserver(mide).observe(cv);
  const P=Array.from({length:2600},(_,i)=>({s:i%S.length,t:Math.random(),v:.0005+Math.random()*.0007,j:(Math.random()-.5)*.6}));
  const Y=(s,t)=>{const n=s.v,f=t*(n.length-1),i=Math.min(n.length-2,Math.floor(f)),u=f-i,a=n[Math.max(0,i-1)],b=n[i],c=n[i+1],d=n[Math.min(n.length-1,i+2)];return A*.9-(.5*((2*b)+(-a+c)*u+(2*a-5*b+4*c-d)*u*u+(-a+3*b-3*c+d)*u*u*u)+s.o)*A*.8};
  function pinta(){raf=0;if(!vis)return;ctx.globalAlpha=1;ctx.fillStyle=`rgba(255,255,255,${menos?1:.1})`;ctx.fillRect(0,0,W,A);
    for(const p of P){const s=S[p.s];if(!menos){p.t+=p.v;if(p.t>1)p.t-=1}const r=k===p.s?2:1.5;ctx.globalAlpha=k===p.s?1:!cl||s.cl===cl?.6:.07;ctx.fillStyle=s.c;ctx.fillRect(p.t*W,Y(s,p.t)+p.j*3,r,r)}
    if(k>=0){const s=S[k];ctx.strokeStyle=s.c;ctx.lineWidth=1;ctx.globalAlpha=.5;ctx.beginPath();for(let i=0;i<=80;i++)i?ctx.lineTo(i/80*W,Y(s,i/80)):ctx.moveTo(0,Y(s,0));ctx.stroke()}
    raf=requestAnimationFrame(pinta)}
  new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis&&!raf){mide();raf=requestAnimationFrame(pinta)}}).observe(cv);
  const di=()=>{const p=S.map((_,i)=>i).filter(i=>!cl||S[i].cl===cl);k=p[(p.indexOf(k)+1)%p.length];const s=S[k],n=$('abfnow');n.innerHTML='<i></i><b></b><span></span>';n.children[0].style.background=s.c;n.children[1].textContent=s.n;n.children[2].textContent=s.d};
  di();setInterval(()=>{if(vis)di()},3200);
  caja.addEventListener('click',e=>{const b=e.target.closest('[data-abcl]');if(!b)return;cl=b.dataset.abcl;k=-1;caja.querySelectorAll('[data-abcl]').forEach(x=>x.classList.toggle('on',x===b));di()})}
ir(true);
})();
