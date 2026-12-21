/* Megatrends Cards · ficha «Una vida en …» · A4 mínimo para imprimir (jsPDF) */
(function(){
const PW=210,PH=297,M=18,CW=PW-2*M;
const INK='#14161A',MUT='#6B717B',LINE='#D9DCE1',SOFT='#9AA0A8';
const hex=h=>{h=h.replace('#','');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]};
const dark=c=>{const[r,g,b]=hex(c);return '#'+[r,g,b].map(v=>Math.round(v*.72).toString(16).padStart(2,'0')).join('')};
async function b64(url){const r=await fetch(url);if(!r.ok)throw new Error('font '+url);const buf=new Uint8Array(await r.arrayBuffer());let s='';for(let i=0;i<buf.length;i+=0x8000)s+=String.fromCharCode.apply(null,buf.subarray(i,i+0x8000));return btoa(s)}
async function fonts(doc,base){const F=[['Geist-Light','FS','light'],['Geist-Regular','FS','normal'],['Geist-SemiBold','FS','bold'],['Geist-Regular','FC','normal'],['Geist-Medium','FC','bold']];const cache={};for(const[f,fam,st]of F){if(!cache[f]){cache[f]=await b64(base+f+'.ttf');doc.addFileToVFS(f+'.ttf',cache[f])}doc.addFont(f+'.ttf',fam,st)}}
window.makeDayReport=async function(ctx,base='pdf/'){
  const EN=ctx.lang==='en',T=(es,en)=>EN?en:es;
  const{jsPDF}=window.jspdf;const doc=new jsPDF({unit:'mm',format:'a4',compress:true});await fonts(doc,base);
  const title=T('Una vida en ','A life in ')+ctx.hz;
  doc.setProperties({title:'Megatrends Cards · '+title+' · '+ctx.p.name,creator:'Megatrends Cards'});
  const set=(fam,st,size,color)=>{doc.setFont(fam,st);doc.setFontSize(size);doc.setTextColor(color||INK)};
  const wrap=(t,w)=>doc.splitTextToSize(String(t||''),w);
  const lh=(size,k=1.35)=>size*0.3528*k;
  const para=(t,x,y,w,size,k)=>{const ls=wrap(t,w);doc.text(ls,x,y,{lineHeightFactor:k||1.35,baseline:'top'});return y+ls.length*lh(size,k||1.35)};
  const label=(t,x,y,color)=>{set('FC','bold',7.2,color||MUT);doc.text(String(t).toUpperCase(),x,y,{charSpace:.4,baseline:'top'})};
  const rule=(y,color,w,x0,x1)=>{doc.setDrawColor(color||LINE);doc.setLineWidth(w||.25);doc.line(x0??M,y,x1??PW-M,y)};
  const dot=(x,y,c,r)=>{doc.setFillColor(c);doc.circle(x,y,r||1.1,'F')};
  let page=1;
  const head=()=>{set('FS','bold',8.5,INK);doc.text('Megatrends Cards',M,13);set('FS','normal',8,MUT);doc.text(title+' · '+ctx.p.name,PW-M,13,{align:'right'});rule(16,INK,.3)};
  const foot=()=>{set('FS','normal',7.2,MUT);doc.text('megatrendscards.com',M,PH-9);doc.text(ctx.date,PW/2,PH-9,{align:'center'});doc.text(String(page),PW-M,PH-9,{align:'right'})};
  const newPage=()=>{foot();doc.addPage();page++;head();return 26};
  const ensure=(y,need)=>y+need>PH-18?newPage():y;
  /* ===== portada: persona ===== */
  head();let y=28;
  label(ctx.horizon+' · '+ctx.hz,M,y);y+=6;
  set('FS','light',26,INK);doc.text(title,M,y,{baseline:'top'});y+=12.5;
  set('FS','light',11.5,INK);y=para(ctx.sum,M,y,CW*.94,11.5,1.4)+6;
  rule(y);y+=6;
  const facts=[[T('Nombre','Name'),ctx.p.name],[T('Edad en ','Age in ')+ctx.hz,String(ctx.p.age)],[T('Actividad','Activity'),ctx.p.actL],[T('Lugar','Place'),ctx.place]];
  const fw=CW/4;facts.forEach(([l,v],i)=>{const x=M+i*fw;label(l,x,y);set('FS','normal',10,INK);doc.text(wrap(v,fw-4),x,y+5,{baseline:'top',lineHeightFactor:1.25})});
  y+=14;if(ctx.longev){set('FS','normal',8,MUT);doc.text(T('Supuesto explícito: longevidad extraordinaria al seguir a la misma persona en el tiempo.','Explicit assumption: extraordinary longevity when following the same person through time.'),M,y-3.5,{baseline:'top'});y+=3}rule(y);y+=5;
  const tri=[[T('Hoy quiere','Today they want'),ctx.p.want],[T('Su vínculo','Their bond'),ctx.p.bond],[T('Su margen','Their margin'),ctx.p.margin]];
  const tw=(CW-12)/3;let my=y;tri.forEach(([l,v],i)=>{const x=M+i*(tw+6);label(l,x,y);set('FS','normal',9.5,INK);my=Math.max(my,para(v,x,y+5,tw,9.5,1.38))});
  y=my+4;
  if(ctx.ext.length){rule(y);y+=6;label(T('Más detalles','More detail'),M,y);y+=6;ctx.ext.forEach(e=>{set('FS','normal',8,MUT);doc.text(e.l,M,y,{baseline:'top'});set('FS','normal',9.5,INK);y=Math.max(para(e.v,M+44,y-.4,CW-44,9.5,1.35),y+4.5)+1.8});y+=3}
  /* ===== su día ===== */
  y+=1;rule(y,INK,.3);y+=6;set('FS','light',16,INK);doc.text(T('Su día','Their day'),M,y,{baseline:'top'});y+=10;
  const LX=M+24,RW=CW-24;
  ctx.moments.forEach((m,i)=>{
    set('FS','normal',8.8);const ql=wrap(m.q,RW);set('FS','normal',9.8);const al=m.a?wrap(m.a,RW):null;
    const need=6+ql.length*lh(8.8,1.36)+(al?al.length*lh(9.8,1.42):15)+8;
    y=ensure(y,Math.min(need,110));
    set('FC','normal',14,INK);doc.text(m.h,M,y,{baseline:'top'});set('FS','normal',7.5,MUT);doc.text(m.n,M,y+6.5,{baseline:'top'});
    let ry=y;
    if(m.card){if(m.card.w){doc.setDrawColor(INK);doc.setLineWidth(.3);const cx=LX+1.2,cy=ry+1.6;doc.lines([[1.2,1.2],[-1.2,1.2],[-1.2,-1.2],[1.2,-1.2]],cx,cy-1.2,[1,1],'S',true)}else dot(LX+1.2,ry+1.6,m.card.color);
      set('FC','bold',7.2,m.card.w?INK:dark(m.card.color));doc.text((m.card.w?T('IMPONDERABLE · ','WILDCARD · '):'')+m.card.id+' · '+m.card.n.toUpperCase(),LX+4,ry,{baseline:'top',charSpace:.3});ry+=5}
    set('FS','normal',8.8,MUT);ry=para(m.q,LX,ry,RW,8.8,1.36)+2;
    if(al){set('FS','normal',9.8,INK);al.forEach(l=>{if(ry+lh(9.8,1.42)>PH-18){ry=newPage()}doc.text(l,LX,ry,{baseline:'top'});ry+=lh(9.8,1.42)})}
    else{doc.setDrawColor(LINE);doc.setLineWidth(.2);doc.setLineDashPattern([.6,1],0);for(let k=0;k<3;k++){doc.line(LX,ry+4.5+k*5.5,PW-M,ry+4.5+k*5.5)}doc.setLineDashPattern([],0);ry+=17}
    y=Math.max(ry,y+11)+3;if(i<ctx.moments.length-1){rule(y,LINE,.2,LX,PW-M);y+=4}});
  /* ===== las cartas ===== */
  if(y+160<PH-18){y+=6;rule(y,INK,.3);y+=6}else y=newPage();set('FS','light',18,INK);doc.text(T('Las cartas','The cards'),M,y,{baseline:'top'});y+=9;
  set('FS','normal',8.5,MUT);y=para(T('Tres fuerzas de cambio de grupos distintos y un imponderable. Los datos de las cartas son observados, con su fuente; lo demás es elaboración de la historia.','Three forces of change from different groups and one wildcard. The card data is observed, with its source; everything else is part of the story.'),M,y,CW,8.5,1.4)+6;
  const gw=(CW-8)/2,gh=64;
  const all=[...ctx.cards.map(c=>({t:'c',...c})),{t:'w',...ctx.w}];
  all.forEach((c,i)=>{const x=M+(i%2)*(gw+8),cy=y+Math.floor(i/2)*(gh+6);
    doc.setDrawColor(c.t==='w'?INK:LINE);doc.setLineWidth(c.t==='w'?.4:.3);doc.roundedRect(x,cy,gw,gh,3,3,'S');
    if(c.t==='c'){doc.setDrawColor(c.color);doc.setLineWidth(1.1);doc.line(x+3,cy+.55,x+gw-3,cy+.55)}
    let yy=cy+7;const ix=x+6,iw=gw-12;
    if(c.t==='c'){dot(ix+1,yy+1.4,c.color,1.2);set('FC','bold',7.2,dark(c.color));doc.text(c.id+'  ·  '+c.cl.toUpperCase(),ix+4,yy,{baseline:'top',charSpace:.3})}
    else{label(T('Imponderable','Wildcard')+' · '+c.id,ix,yy,INK)}
    yy+=7;set('FS','bold',13,INK);yy=para(c.n,ix,yy,iw,13,1.15)+2.5;
    if(c.t==='c'){set('FS','normal',8,MUT);const dl=wrap(c.def,iw).slice(0,2);doc.text(dl,ix,yy,{baseline:'top',lineHeightFactor:1.38});
      const ey=cy+gh-26;rule(ey,LINE,.2,ix,ix+iw);
      if(c.ev){label(T('Dato observado','Observed data'),ix,ey+3.5);set('FC','normal',17,INK);doc.text(c.ev.v,ix,ey+9,{baseline:'top'});const w0=doc.getTextWidth(c.ev.v);set('FS','normal',8,MUT);doc.text(c.ev.u,ix+w0+1.5,ey+13.5,{baseline:'top'});
        set('FS','normal',7.3,MUT);doc.text(wrap(`${c.ev.lab} · ${c.ev.geo}, ${c.ev.y} · ${T('Fuente','Source')}: ${c.ev.src}`,iw).slice(0,2),ix,ey+18,{baseline:'top',lineHeightFactor:1.3})}
      else{label(T('Sin serie conectada','No series connected'),ix,ey+3.5);set('FS','normal',8,MUT);doc.text(wrap(T('Tendencia cualitativa del marco.','Qualitative trend from the framework.'),iw),ix,ey+9,{baseline:'top'})}}
    else{set('FS','normal',8.5,MUT);yy=para(T('Un suceso raro y de gran impacto. En la historia llega como un aviso o una consecuencia local, no entero a una hora.','A rare, high-impact event. In the story it arrives as a warning or a local consequence, not all at once.'),ix,yy,iw,8.5,1.4)+4;
      if(c.hit){label(T('Golpea sobre todo','Hits above all'),ix,yy);set('FS','normal',9,INK);para(c.hit,ix,yy+5,iw,9,1.35)}}});
  y+=2*(gh+6)+2;
  /* cómo leer */
  y=ensure(y,40);rule(y,INK,.3);y+=5;label(T('Cómo leer esta ficha','How to read this sheet'),M,y);y+=7;
  const rows=[[T('Dato observado','Observed data'),T('El indicador de cada carta, con su fuente, año, unidad y geografía.','Each card’s indicator, with its source, year, unit and geography.')],
    [T('Proyección atribuida','Attributed projection'),T('Esta ficha no usa proyecciones. Si las añades, cita quién las hizo.','This sheet uses no projections. If you add any, cite who made them.')],
    [T('Elaboración ficticia','Fictional elaboration'),T('La persona, el lugar y lo que ocurre en su día. Cada carta llega a su vida así: fuerza de cambio → cambio en su lugar → lo que le pasa → qué hace. El cambio local es una hipótesis de la historia.','The person, the place and what happens in their day. Each card reaches their life like this: force of change → change in their place → what happens to them → what they do. The local change is a hypothesis of the story.')]];
  rows.forEach(([k,v])=>{set('FS','bold',8.5,INK);doc.text(k,M,y,{baseline:'top'});set('FS','normal',8.5,'#3A3F46');y=Math.max(para(v,M+42,y,CW-42,8.5,1.4),y+4.5)+2.5});
  y+=2;set('FS','bold',8,INK);doc.text(T('Imaginación, no pronóstico. Relaciones entre cartas: Marco v02 de Megatrends Cards.','Imagination, not a forecast. Card relationships: Megatrends Cards Framework v02.'),M,y,{baseline:'top'});
  foot();
  return doc.output('blob')};
})();
