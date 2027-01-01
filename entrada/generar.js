/* Genera site/entrada.js: lo justo para escribir la frase de la entrada antes de que lleguen data.json y content.js.
   Lleva las frases, las cifras por país de las 16 cartas que nombran el país y la tabla de zonas horarias.
   Uso: node entrada/generar.js            escribe el archivo
        node entrada/generar.js --check    sale con código 1 si el archivo no corresponde a los datos de hoy
   Hay que correrlo, y subir el ?v= de entrada.js en site/index.html, cada vez que cambien site/data.json, TZC (content.js) o entrada/frases.js. */
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),lee=f=>fs.readFileSync(path.join(R,f),'utf8');
const M=require('./frases.js'),D=JSON.parse(lee('site/data.json'));
const TZC=lee('site/content.js').match(/TZC=Object\.fromEntries\('([^']+)'/)[1];
const A2=lee('site/index.html').match(/A2=Object\.fromEntries\('([^']+)'/)[1];
const lay=id=>D.layers.find(l=>l.id===id),V={},S={};
for(const id of M.ORDEN){const c=M.C[id];if(!c.l)continue;const l=lay(c.l),v=V[c.l]={};
  for(const i of Object.keys(l.v))if(l.v[i]!=null&&D.names[i]&&M.anio(D,l,i)>=(c.min||M.MIN))v[i]=l.v[i];
  if(c.l==='lex'){S.lex={};for(const i of Object.keys(v)){const s=(D.ts.lex[i]||[])[0];if(s!=null)S.lex[i]=[s]}}}
/* de la capa de guerra, solo los países que la regla aparta */
const b=lay('btl').v;V.btl=Object.fromEntries(Object.keys(b).filter(i=>b[i]>=1000).map(i=>[i,b[i]]));
/* mismo código que frases.js; aquí ya no están los datos viejos, así que el año siempre vale */
let src=lee('entrada/frases.js').replace(/^\/\*[\s\S]*?\*\/\n/,'').replace(/\nif\(typeof module[\s\S]*$/,'\n');
const n=src.length;src=src.replace(/function anio\(D,l,i\)\{.*\}\n/,'const anio=()=>9999;\n');if(src.length===n)throw new Error('no encuentro anio()');
const pares=o=>JSON.stringify(Object.entries(o).map(([k,v])=>k+v).join('|'));
const out=`/* Megatrends Cards · frase de la entrada. ARCHIVO GENERADO por entrada/generar.js: no editar a mano.
   Todo ocurre en este aparato: no mide ni envía nada. mtcFrase(fecha, 'es'|'en') da la frase; el país sale de la zona horaria. */
(function(){
const T=(s,f)=>Object.fromEntries(s.split('|').map(f)),num=s=>T(s,x=>[x.slice(0,3),+x.slice(3)]);
const D={names:${JSON.stringify(D.names)},
layers:[${Object.entries(V).map(([k,v])=>`{id:'${k}',v:num(${pares(v)})}`).join(',\n')}],
ts:{lex:T(${pares(Object.fromEntries(Object.entries(S.lex).map(([k,v])=>[k,v[0]])))},x=>[x.slice(0,3),[+x.slice(3)]])}};
const A3=T('${A2}',x=>[x.slice(2),x.slice(0,2)]);
const TZC=T('${TZC}',x=>{const k=x.lastIndexOf(':');return[x.slice(0,k),x.slice(k+1)]});
${src.trim()}
window.mtcFrase=function(d,L){let z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}let i=TZC[z]||'';if(!D.names[i])i='';return frase(D,d,i,A3[i],L).t};
window.__frases&&window.__frases();
})();
`;
const f=path.join(R,'site/entrada.js');
if(process.argv[2]==='--check'){if(!fs.existsSync(f)||fs.readFileSync(f,'utf8')!==out){console.error('✗ site/entrada.js no está al día: corre «node entrada/generar.js»');process.exit(1)}console.log('✓ site/entrada.js está al día')}
else{fs.writeFileSync(f,out);console.log('site/entrada.js',Buffer.byteLength(out),'bytes;',require('zlib').gzipSync(out).length,'comprimido')}
