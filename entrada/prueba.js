/* node entrada/prueba.js : site/entrada.js dice lo mismo que entrada/frases.js con data.json, país por país, día por día y hora por hora,
   ninguna pasa de dos líneas según la tabla de anchos, y la regla de idioma de la línea 17 de index.html y la de 404.html coinciden en todas las zonas. */
const fs=require('fs'),path=require('path'),vm=require('vm'),R=path.join(__dirname,'..'),lee=f=>fs.readFileSync(path.join(R,f),'utf8');
const M=require('./frases.js'),D=JSON.parse(lee('site/data.json')),src=lee('site/entrada.js'),idx=lee('site/index.html');
const TZ=lee('site/content.js').match(/TZC=Object\.fromEntries\('([^']+)'/)[1].split('|').map(x=>{const k=x.lastIndexOf(':');return[x.slice(0,k),x.slice(k+1)]});
const A2=Object.fromEntries(idx.match(/A2=Object\.fromEntries\('([^']+)'/)[1].split('|').map(x=>[x.slice(2),x.slice(0,2)]));
let zona='';const IN={DateTimeFormat:()=>({resolvedOptions:()=>({timeZone:zona})}),DisplayNames:Intl.DisplayNames};
const w={};vm.runInNewContext(src,{window:w,Intl:IN,Date});
const porPais=new Map(TZ.map(([z,i])=>[D.names[i]?i:'',z]));porPais.set('','Etc/UTC');
let n=0,mal=0,max=['',''];const ok=(c,t)=>{n++;if(!c&&mal++<10)console.log('MAL',t)};
for(let d=0;d<365;d++)for(const h of d<30?[...Array(24).keys()]:[9,22])for(const[i,z]of porPais){zona=z;const f=new Date(2027,0,1+d,h);
  for(const L of['es','en']){const a=w.mtcFrase(f,L),b=M.frase(D,f,i,A2[i],L).t;ok(a===b,[i,d,h,L,a,b].join(' · '));ok(a&&M.cabe(a)&&!/undefined|NaN|null|  |\.\./.test(a),'dos líneas: '+a);if(a.length>max[0].length)max=[a,i]}}
console.log('frases',n,'fallos',mal,'· países',porPais.size,'· la más larga',max[0].length,max[0]);
/* idioma */
const L17=idx.match(/<script>(\/\* idioma[\s\S]*?)<\/script>/)[1],L404=lee('site/404.html').match(/<script>(\/\* idioma[\s\S]*?)<\/script>/)[1];n=mal=0;
const corre=(s,z,nav,el,ruta)=>{const d={documentElement:{lang:'es'}},g={window:{},document:d,location:{pathname:ruta},navigator:{language:nav,languages:nav?[nav]:[]},localStorage:{getItem:()=>el},Intl:{DateTimeFormat:()=>({resolvedOptions:()=>({timeZone:z})})}};vm.runInNewContext(s,g);return d.documentElement.lang};
for(const z of[...TZ.map(x=>x[0]),'Etc/UTC','UTC','',undefined])for(const nav of['es-CO','en-US','fr',''])for(const el of[null,'es','en']){
  const a=corre(L17,z,nav,el,'/');ok(a===corre(L404,z,nav,el,'/x'),['404',z,nav,el].join(' '));if(el)ok(a===el,'elegido');
  ok(corre(L404,z,nav,el,'/es/x')==='es'&&corre(L404,z,nav,el,'/en/x')==='en','dirección '+z)}
console.log('idioma',n,'fallos',mal);process.exit(mal?1:0);
