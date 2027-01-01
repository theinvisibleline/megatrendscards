/* Megatrends Cards Report · genera un PDF A4 con jsPDF (vectorial, Fira Sans incrustada) */
(function(){
let LANGR='es';const TRD={" «Alto» y «bajo» se refieren a los tercios de los países con dato.": " “High” and “low” refer to the thirds of countries with data.", "Cómo se hizo": "How this was made", "El texto del escenario lo redactó una IA a partir del marco y de los datos; revísalo antes de usarlo.": "The scenario text was drafted by an AI from the framework and the data; review it before using it.", "En cifras · mundo, último año": "In figures · world, latest year", "Escenario exploratorio": "Exploratory scenario", "Escenario exploratorio, no un pronóstico: sirve para conversar y decidir mejor hoy.": "An exploratory scenario, not a forecast: it helps people talk and decide better today.", "Escenario · horizonte ": "Scenario · horizon ", "Fuentes: ": "Sources: ", "La síntesis se escribió automáticamente con esas relaciones.": "The synthesis was written automatically from those relationships.", "Indicador del marco: ": "Framework indicator: ", "La tensión": "The tension", "Las fuerzas detrás": "The forces behind it", "Las megatendencias": "The megatrends", "Lo que notarías": "What you would notice", "Línea continua: relación del marco · punteada: propuesta por validar · en negrita: compartido": "Solid line: framework relationship · dotted: proposal to validate · bold: shared", "Megatrends Cards organiza 30 megatendencias en 6 clústeres. Las relaciones con impulsores (fuerzas de fondo) e imponderables (sucesos raros de gran impacto) salen del Marco v02; las marcadas como propuesta están por validar. ": "Megatrends Cards organises 30 megatrends into 6 clusters. Relationships with drivers (underlying forces) and wildcards (rare, high-impact events) come from Framework v02; those marked as proposals are still to be validated. ", "Serie por conectar: Megatrends Cards aún no tiene datos de este indicador.": "Series to be connected: Megatrends Cards does not yet have data for this indicator.", "El escenario": "The scenario", "Para conversar": "To discuss", "impulsores": "drivers", "Impulsores": "Drivers", "imponderables": "wildcards", "Imponderables": "Wildcards", "Si llega el imponderable": "If the wildcard arrives", "Síntesis": "Synthesis"};const tr=x=>LANGR==='en'&&TRD[x]!=null?TRD[x]:x;
const MM=1,PW=210,PH=297,M=18,CW=PW-2*M;
const INK='#14161A',MUT='#6B717B',LINE='#D9DCE1',SOFT='#F3F4F6',IVORY='#F3EEE2';
const hex=h=>{h=h.replace('#','');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]};
const dark=c=>{const[r,g,b]=hex(c);return '#'+[r,g,b].map(v=>Math.round(v*.78).toString(16).padStart(2,'0')).join('')};
async function b64(url){const r=await fetch(url);if(!r.ok)throw new Error('font '+url);const buf=new Uint8Array(await r.arrayBuffer());let s='';for(let i=0;i<buf.length;i+=0x8000)s+=String.fromCharCode.apply(null,buf.subarray(i,i+0x8000));return btoa(s)}
async function fonts(doc,base){
  const F=[['Geist-Light','FS','light'],['Geist-Regular','FS','normal'],['Geist-SemiBold','FS','bold'],['Geist-Regular','FC','normal'],['Geist-Medium','FC','bold']];
  const cache={};for(const[f,fam,st]of F){if(!cache[f]){cache[f]=await b64(base+f+'.ttf');doc.addFileToVFS(f+'.ttf',cache[f])}doc.addFont(f+'.ttf',fam,st)}
}
window.makeAtlasReport=async function(ctx,base='pdf/'){
  LANGR=ctx.lang==='en'?'en':'es';
  const{jsPDF}=window.jspdf;
  const doc=new jsPDF({unit:'mm',format:'a4',compress:true});
  await fonts(doc,base);
  doc.setProperties({title:'Megatrends Cards Report · '+ctx.scn.titulo,subject:tr('Escenario exploratorio'),creator:'Megatrends Cards'});
  const set=(fam,st,size,color)=>{doc.setFont(fam,st);doc.setFontSize(size);doc.setTextColor(color||INK)};
  const wrap=(t,w)=>doc.splitTextToSize(String(t||''),w);
  const lh=(size,k=1.32)=>size*0.3528*k;
  const para=(t,x,y,w,size,k)=>{const ls=wrap(t,w);doc.text(ls,x,y,{lineHeightFactor:k||1.32,baseline:'top'});return y+ls.length*lh(size,k||1.32)};
  const label=(t,x,y,color)=>{set('FC','bold',8,color||MUT);doc.text(t.toUpperCase(),x,y,{charSpace:.35,baseline:'top'})};
  const rule=(y,color,w)=>{doc.setDrawColor(color||LINE);doc.setLineWidth(w||.25);doc.line(M,y,PW-M,y)};
  /* cifra con su unidad y su nombre; si no caben en la línea, la unidad sube y el nombre queda al lado del número */
  const fig=(pre,v,u,n,x,y,r)=>{if(pre){set('FS','normal',8.5,MUT);doc.text(pre,x,y);x+=doc.getTextWidth(pre)+1.5}
    set('FC','normal',22,INK);doc.text(v,x,y);x+=doc.getTextWidth(v)+1.5;set('FS','normal',8.5,MUT);const t=u+' · '+n;
    if(x+doc.getTextWidth(t)<=r){doc.text(t,x,y);return x+doc.getTextWidth(t)}
    doc.text(u,x,y-3.4);let z=8.5;while(z>6&&x+doc.getTextWidth(n)>r)doc.setFontSize(z-=.25);doc.text(n,x,y);return x+Math.max(doc.getTextWidth(n),doc.getTextWidth(u))};
  let page=1;const pages=[];
  const footer=()=>{set('FS','normal',7.5,MUT);doc.text('Megatrends Cards Report',M,PH-10);doc.text(ctx.date,PW/2,PH-10,{align:'center'});pages.push(page)};
  const newPage=(title)=>{footer();doc.addPage();page++;set('FS','bold',9,INK);doc.text('Megatrends Cards',M,14);set('FS','normal',8,MUT);doc.text(title,PW-M,14,{align:'right'});rule(17,INK,.3);return 28};
  const ensure=(y,need,title)=>y+need>PH-20?newPage(title):y;

  /* ===== Portada ===== */
  set('FS','light',27,INK);let tsz=27,ty=wrap(ctx.scn.titulo,CW);if(ty.length>2){tsz=22;set('FS','light',22);ty=wrap(ctx.scn.titulo,CW).slice(0,3)}
  const band=40+ty.length*lh(tsz,1.08)+12;
  doc.setDrawColor(INK);doc.setLineWidth(.3);doc.line(M,22,PW-M,22);
  set('FS','bold',11,INK);doc.text('Megatrends Cards',M,18);
  set('FS','normal',8.5,MUT);doc.text('Report · '+ctx.date,PW-M,18,{align:'right'});
  label(tr('Escenario · horizonte ')+ctx.hz,M,32,MUT);
  set('FS','light',tsz,INK);doc.text(ty,M,40,{baseline:'top',lineHeightFactor:1.08});
  let bx=M;const bw=CW/ctx.mix.length;ctx.mix.forEach(m=>{doc.setFillColor(m.color);doc.rect(bx,band,bw,2.4,'F');bx+=bw});
  let y=band+16;const cols=ctx.mix.length,cw=CW/cols;let maxB=0;
  ctx.mix.forEach((m,k)=>{const x=M+k*cw;
    if(m.png)doc.addImage(m.png,'PNG',x,y,13,13);
    set('FC','bold',9,dark(m.color));doc.text('MT',x,y+24);
    set('FC','bold',40,dark(m.color));doc.text(m.id.slice(2),x+5.4,y+31);
    set('FS','bold',11.5,INK);const nl=wrap(m.n,cw-6);doc.text(nl,x,y+38,{baseline:'top',lineHeightFactor:1.18});
    const yb=y+38+nl.length*lh(11.5,1.18)+1.5;set('FS','normal',8.5,MUT);doc.text(m.clName,x,yb,{baseline:'top'});maxB=Math.max(maxB,yb+5);
  });
  ctx.mix.forEach((m,k)=>{if(k){doc.setDrawColor(LINE);doc.setLineWidth(.25);doc.line(M+k*cw-4,y,M+k*cw-4,maxB)}});
  y=maxB+12;label(tr('Síntesis'),M,y);set('FS','light',14,INK);y=para(ctx.scn.sintesis,M,y+7,CW,14,1.35);
  y+=8;rule(y);y+=7;
  const withData=ctx.mix.filter(m=>m.data&&!m.data.own);
  if(withData.length){label(tr('En cifras · mundo, último año'),M,y);y+=8;const kw=CW/Math.max(withData.length,2);set('FS','normal',8.5,MUT);const dy=Math.max(21,14+lh(8.5,1.15)*Math.max(...withData.map(m=>wrap(m.data.n+' · '+m.data.yr,kw-6).length)));
    /* si una cifra con su unidad no cabe en su columna, todas bajan de tamaño a la vez */
    let nz=24;const nw=d=>{doc.setFont('FC','normal');doc.setFontSize(nz);const a=doc.getTextWidth(d.wv);doc.setFont('FS','normal');doc.setFontSize(8.5);return a+1.5+doc.getTextWidth(d.u)};while(nz>14&&withData.some(m=>nw(m.data)>kw-2))nz-=.5;
    withData.forEach((m,k)=>{const d=m.data,x=M+k*kw;set('FC','normal',nz,INK);doc.text(d.wv,x,y+8);const w0=doc.getTextWidth(d.wv);set('FS','normal',8.5,MUT);doc.text(d.u,x+w0+1.5,y+8);
      set('FS','normal',8.5,MUT);doc.text(wrap(m.data.n+' · '+d.yr,kw-6),x,y+12,{baseline:'top'});
      if(d.delta){set('FC','normal',9,'#3A3F46');doc.text(d.delta,x,y+dy,{baseline:'top'})}});
    y+=dy+9}
  /* cómo se hizo, al pie de la portada */
  set('FS','normal',7.6,'#3A3F46');
  const mtxt=tr('Megatrends Cards organiza 30 megatendencias en 6 clústeres. Las relaciones con impulsores (fuerzas de fondo) e imponderables (sucesos raros de gran impacto) salen del Marco v02; las marcadas como propuesta están por validar. ')+(ctx.scn.auto?tr('La síntesis se escribió automáticamente con esas relaciones.'):tr('El texto del escenario lo redactó una IA a partir del marco y de los datos; revísalo antes de usarlo.'))+tr(' «Alto» y «bajo» se refieren a los tercios de los países con dato.');
  const ml=wrap(mtxt,CW),sl=wrap(tr('Fuentes: ')+ctx.sources,CW);
  const fh=8+(ml.length+sl.length)*lh(7.6,1.4)+14;let fy=Math.max(y+6,PH-20-fh);
  if(fy+fh>PH-16){fy=newPage(tr('Cómo se hizo'))}
  rule(fy);label(tr('Cómo se hizo'),M,fy+5);doc.setFont('FS','normal');doc.setFontSize(7.6);doc.setTextColor('#3A3F46');
  doc.text(ml,M,fy+11,{baseline:'top',lineHeightFactor:1.4});let yy2=fy+11+ml.length*lh(7.6,1.4)+2;
  doc.setTextColor(MUT);doc.text(sl,M,yy2,{baseline:'top',lineHeightFactor:1.4});yy2+=sl.length*lh(7.6,1.4)+2;
  set('FS','bold',7.6,INK);doc.text(tr('Escenario exploratorio, no un pronóstico: sirve para conversar y decidir mejor hoy.'),M,yy2,{baseline:'top'});

  /* ===== El escenario ===== */
  y=newPage(tr('El escenario'));
  set('FS','light',22,INK);doc.text(tr('El escenario'),M,y,{baseline:'top'});y+=14;
  label(tr('Lo que notarías'),M,y);y+=8;
  (ctx.scn.senales||[]).slice(0,3).forEach((t,k)=>{set('FC','bold',16,MUT);doc.text(String(k+1).padStart(2,'0'),M,y,{baseline:'top'});set('FS','normal',11,INK);const ny=para(t,M+14,y+.8,CW-14,11,1.38);y=Math.max(ny,y+9)+5});
  y+=3;rule(y);y+=7;
  const half=(CW-10)/2;
  label(tr('La tensión'),M,y);label(tr('Si llega el imponderable'),M+half+10,y);
  set('FS','normal',10.5,INK);const ya=para(ctx.scn.tension,M,y+7,half,10.5,1.4);const yb=para(ctx.scn.quiebre||'—',M+half+10,y+7,half,10.5,1.4);
  y=Math.max(ya,yb)+8;
  set('FS','light',15,INK);const ql=wrap(ctx.scn.pregunta,CW-16);const qh=ql.length*lh(15,1.3)+16;
  doc.setDrawColor(LINE);doc.setLineWidth(.3);doc.roundedRect(M,y,CW,qh,2.5,2.5,'S');label(tr('Para conversar'),M+8,y+6,'#7A6F57');set('FS','light',15,INK);doc.text(ql,M+8,y+12,{baseline:'top',lineHeightFactor:1.3});
  y+=qh+12;

  /* mapa de fuerzas */
  const D=ctx.drivers,W=ctx.wcs;const rows=Math.max(D.length,W.length,ctx.mix.length*2,4);const room=PH-22-y-9-18-52;let rh=Math.min(6.2,92/rows,room/rows);if(rh<4){y=newPage(tr('El escenario'));rh=Math.min(6.2,92/rows)}const H=rows*rh;
  label(tr('Las fuerzas detrás'),M,y);set('FS','normal',8,MUT);doc.text(`${D.length} ${tr('impulsores')} · ${W.length} ${tr('imponderables')}`,PW-M,y,{align:'right',baseline:'top'});y+=9;
  const lx=M+42,rx=M+CW-42,cx0=M+57,cx1=M+CW-57,top=y;
  const yD=i=>top+(i+.5)*(H/Math.max(D.length,1)),yW=i=>top+(i+.5)*(H/Math.max(W.length,1)),yM=i=>top+(i+.5)*(H/ctx.mix.length);
  const mi=Object.fromEntries(ctx.mix.map((m,i)=>[m.id,i]));
  doc.setLineWidth(.25);
  const curve=(x1,y1,x2,y2,dash,col)=>{doc.setDrawColor(col);if(dash)doc.setLineDashPattern([1,1],0);else doc.setLineDashPattern([],0);const mx=(x1+x2)/2;doc.lines([[mx-x1,0,mx-x1,y2-y1,x2-x1,y2-y1]],x1,y1);doc.setLineDashPattern([],0)};
  D.forEach((d,i)=>d.links.forEach(l=>curve(lx+1.5,yD(i),cx0,yM(mi[l.mt]),l.p,d.shared?'#8A9099':'#C5C9CF')));
  W.forEach((w,i)=>w.links.forEach(l=>curve(cx1,yM(mi[l.mt]),rx-1.5,yW(i),l.p,w.shared?'#8A9099':'#C5C9CF')));
  D.forEach((d,i)=>{doc.setFillColor(d.shared?INK:'#B8BDC5');doc.circle(lx,yD(i),d.shared?1.1:.8,'F');set('FS',d.shared?'bold':'normal',7.6,d.shared?INK:MUT);doc.text(d.s+(d.shared?'  ×'+d.links.length:''),lx-3,yD(i)+1,{align:'right'})});
  W.forEach((w,i)=>{doc.setFillColor(w.shared?INK:'#B8BDC5');doc.circle(rx,yW(i),w.shared?1.1:.8,'F');set('FS',w.shared?'bold':'normal',7.6,w.shared?INK:MUT);doc.text(w.s+(w.shared?'  ×'+w.links.length:''),rx+3,yW(i)+1)});
  const mh=Math.min(13,H/ctx.mix.length-3);
  ctx.mix.forEach((m,i)=>{const yy=yM(i);const[r,g,b]=hex(m.color);doc.setFillColor(Math.round(255-(255-r)*.16),Math.round(255-(255-g)*.16),Math.round(255-(255-b)*.16));doc.setDrawColor(m.color);doc.setLineWidth(.35);doc.roundedRect(cx0,yy-mh/2,cx1-cx0,mh,2,2,'FD');
    const one=mh<11;set('FS','bold',one?7.6:8.2,INK);const ls=one?[doc.splitTextToSize(m.id+' · '+m.n,cx1-cx0-5)[0]]:wrap(m.id+' · '+m.n,cx1-cx0-6).slice(0,2);doc.text(ls,(cx0+cx1)/2,yy-(ls.length-1)*1.6+1,{align:'center',lineHeightFactor:1.15})});
  y=top+H+4;label(tr('Impulsores'),lx-20,y,'#9AA0A8');label(tr('Imponderables'),rx,y,'#9AA0A8');
  set('FS','normal',7,MUT);doc.text(tr('Línea continua: relación del marco · punteada: propuesta por validar · en negrita: compartido'),M+CW/2,y+7,{align:'center'});
  y+=13;
  /* tres lecturas */
  y=ensure(y,48,tr('El escenario'));
  const tw=(CW-12)/3;
  ctx.reads.forEach((r,k)=>{const x=M+k*(tw+6);if(k===2){doc.setFillColor(IVORY);doc.roundedRect(x,y,tw,46,2,2,'F')}else{doc.setDrawColor(LINE);doc.setLineWidth(.25);doc.roundedRect(x,y,tw,46,2,2,'S')}
    label(r.k,x+5,y+5,k===2?'#7A6F57':MUT);set('FS','bold',9.5,INK);const t=wrap(r.t,tw-10).slice(0,2);doc.text(t,x+5,y+11,{baseline:'top',lineHeightFactor:1.2});set('FS','normal',8.2,'#3A3F46');doc.text(wrap(r.p,tw-10).slice(0,6),x+5,y+12+t.length*4.2,{baseline:'top',lineHeightFactor:1.3})});

  /* ===== Megatendencias ===== */
  y=newPage(tr('Las megatendencias'));
  set('FS','light',22,INK);doc.text(tr('Las megatendencias'),M,y,{baseline:'top'});y+=14;
  for(const m of ctx.mix){
    /* alto real, para que el gráfico no llegue al pie */set('FS','normal',10.5);const hd=wrap(m.def,CW-38).length*lh(10.5,1.38);set('FS','normal',8.5);const hi=wrap(tr('Indicador del marco: ')+m.ind+' · '+m.src+(m.data&&m.data.nt?'. '+m.data.nt:''),CW-38).length*lh(8.5,1.35);
    const own=m.data&&m.data.own,gr=own&&m.data.c&&m.data.c.s.filter(v=>v!=null).length>1,need=m.data?own&&!gr?30+hd+hi:Math.max(70,53.5+hd+hi):30;y=ensure(y,need,tr('Las megatendencias'));
    rule(y,INK,.35);y+=6;
    set('FC','bold',8,dark(m.color));doc.text('MT',M,y+3.5);set('FC','bold',28,dark(m.color));doc.text(m.id.slice(2),M+4.4,y+9);
    if(m.png)doc.addImage(m.png,'PNG',M+22,y,10,10);
    set('FS','normal',8,MUT);doc.text(m.clName,M,y+15);
    const x=M+38,w=CW-38;
    set('FS','bold',14,INK);doc.text(m.n,x,y,{baseline:'top'});
    set('FS','normal',10.5,'#2A2E34');let yy=para(m.def,x,y+7.5,w,10.5,1.38);
    set('FS','normal',8.5,MUT);yy=para(tr('Indicador del marco: ')+m.ind+' · '+m.src+(m.data&&m.data.nt?'. '+m.data.nt:''),x,yy+2,w,8.5,1.35);
    if(own){/* sin cifra mundial: solo el país, con su año; gráfica si hay al menos dos años */
      const d=m.data,c=d.c;if(!c){set('FS','bold',8.5,MUT);yy=para(d.no,x,yy+3,w,8.5)}
      else{yy+=5;fig(c.pre,c.v,d.u,c.name+(c.yr?' '+c.yr:''),x,yy+7,x+w);set('FC','normal',9,MUT);doc.text(c.rk,x,yy+12);
        if(gr){const gx=x,gy=yy+16,gw=w,gh=19,vs=c.s.filter(v=>v!=null),mn=Math.min(...vs),mx=Math.max(...vs),col=dark(m.color),pt=c.s.map((v,k)=>v==null?null:[gx+k/(c.s.length-1)*gw,gy+gh-(mx===mn?.5:(v-mn)/(mx-mn))*gh]).filter(Boolean);
          doc.setDrawColor('#E6E8EB');doc.setLineWidth(.2);[0,.5,1].forEach(f=>doc.line(gx,gy+gh*f,gx+gw,gy+gh*f));
          doc.setDrawColor(col);doc.setLineWidth(.7);doc.lines(pt.slice(1).map((p,k)=>[p[0]-pt[k][0],p[1]-pt[k][1]]),pt[0][0],pt[0][1]);doc.setFillColor(col);pt.forEach(p=>doc.circle(p[0],p[1],.75,'F'));
          set('FC','normal',7.5,MUT);doc.text('2000',gx,gy+gh+4);doc.text(String(1999+c.s.length),gx+gw,gy+gh+4,{align:'right'});doc.text('— '+c.name,gx+gw/2,gy+gh+4,{align:'center'});yy=gy+gh+8}
        else yy+=15}}
    else if(m.data){const d=m.data;d.wl=d.wl||'mundo';yy+=5;
      /* cifras */
      set('FC','normal',22,INK);const xc=Math.max(x+w/2,fig('',d.wv,d.u,d.wl+' '+d.yr,x,yy+7,x+w)+5);
      if(d.delta){set('FC','normal',9,'#3A3F46');doc.text(d.delta,x,yy+12)}
      if(d.c){fig(d.c.pre,d.c.v,d.u,d.c.name,xc,yy+7,x+w);set('FC','normal',9,MUT);doc.text(d.c.rk,xc,yy+12)}
      /* gráfico */
      const gx=x,gy=yy+16,gw=w,gh=19;const all=[...d.world,...(d.c?d.c.s:[])].filter(v=>v!=null);const mn=Math.min(...all),mx=Math.max(...all);
      const P=s=>s.map((v,k)=>v==null?null:[gx+k/(s.length-1)*gw,gy+gh-(v-mn)/(mx-mn||1)*gh]).filter(Boolean);
      doc.setDrawColor('#E6E8EB');doc.setLineWidth(.2);[0,.5,1].forEach(f=>doc.line(gx,gy+gh*f,gx+gw,gy+gh*f));
      const poly=(pts,col,wd,dash)=>{if(pts.length<2)return;doc.setDrawColor(col);doc.setLineWidth(wd);doc.setLineDashPattern(dash?[1.2,1]:[],0);doc.lines(pts.slice(1).map((p,k)=>[p[0]-pts[k][0],p[1]-pts[k][1]]),pts[0][0],pts[0][1]);doc.setLineDashPattern([],0)};
      if(d.c)poly(P(d.c.s),'#8A9099',.45,true);
      const pw=P(d.world);poly(pw,dark(m.color),.7,false);const e=pw[pw.length-1];doc.setFillColor(dark(m.color));doc.circle(e[0],e[1],.9,'F');
      set('FC','normal',7.5,MUT);doc.text('2000',gx,gy+gh+4);doc.text(String(d.yr),gx+gw,gy+gh+4,{align:'right'});
      doc.text('— '+d.wl[0].toUpperCase()+d.wl.slice(1)+(d.c?'   ··· '+d.c.name:''),gx+gw/2,gy+gh+4,{align:'center'});
      yy=gy+gh+8}
    else{set('FS','normal',8.5,MUT);yy=para(tr('Serie por conectar: Megatrends Cards aún no tiene datos de este indicador.'),x,yy+3,w,8.5)}
    y=Math.max(yy,y+(m.data&&!own?31:24))+5;
  }
  footer();
  const n=doc.getNumberOfPages();for(let i=1;i<=n;i++){doc.setPage(i);set('FS','normal',7.5,MUT);doc.text(`${i} / ${n}`,PW-M,PH-10,{align:'right'})}
  return doc.output('blob');
};
})();
