/* Megatrends Cards · frase de la entrada, en dos líneas como máximo. Textos aprobados por David, 1 ene 2027, 15:26 (los largos, de las 14:20, están en mtc-frases-entrada).
   D = site/data.json · i = ISO3 sacado de la zona horaria (TZC), nunca de «ma-pais» · a2 = ISO2 · L = 'es' | 'en'
   La web no carga este archivo: carga site/entrada.js, que sale de aquí con «node entrada/generar.js». */
const ORDEN=[11,20,3,22,13,26,7,15,2,24,6,28,10,17,25,1,14,29,8,21,19,4,30,16,9,23,18,5,27,12].map(n=>'MT'+String(n).padStart(2,'0'));
/* países donde la carta de guerra no sale en la entrada: 1.000 muertes o más en la capa btl, y Palestina, cuyas muertes cuenta la fuente en la cifra de Israel */
const GUERRA=D=>{const b=D.layers.find(l=>l.id==='btl').v;return new Set([...Object.keys(b).filter(i=>b[i]>=1000),'PSE'])};

/* ---- nombres de país dentro de una frase ---- */
const ES_EN={BES:'el Caribe Neerlandés',SXM:'San Martín',SHN:'Santa Elena',VAT:'el Vaticano',COG:'el Congo',COD:'la R. D. del Congo',GUF:'la Guayana Francesa',PYF:'la Polinesia Francesa',NLD:'los Países Bajos',GBR:'el Reino Unido',DOM:'la República Dominicana',CAF:'la República Centroafricana',MDV:'Maldivas',BMU:'Bermudas'};
const EN_IN={BES:'the Caribbean Netherlands',SXM:'Sint Maarten',SHN:'Saint Helena',VAT:'Vatican City',COG:'the Republic of the Congo',COD:'the DR Congo',HKG:'Hong Kong',MAC:'Macao',MMR:'Myanmar',PSE:'Palestine',KNA:'Saint Kitts and Nevis',LCA:'Saint Lucia',VCT:'Saint Vincent and the Grenadines',SPM:'Saint Pierre and Miquelon',TTO:'Trinidad and Tobago',ATG:'Antigua and Barbuda',STP:'São Tomé and Príncipe',BIH:'Bosnia and Herzegovina',WLF:'Wallis and Futuna',TCA:'the Turks and Caicos Islands',NLD:'the Netherlands',GBR:'the United Kingdom',USA:'the United States',ARE:'the United Arab Emirates',PHL:'the Philippines',BHS:'the Bahamas',MDV:'the Maldives',GMB:'the Gambia',SYC:'Seychelles',COM:'the Comoros',DOM:'the Dominican Republic',CAF:'the Central African Republic',VGB:'the British Virgin Islands',FRO:'the Faroe Islands',COK:'the Cook Islands',MHL:'the Marshall Islands',SLB:'the Solomon Islands'};
/* nombre inglés: el mismo que ya usa la web (Intl.DisplayNames), salvo los de arriba */
function pais(D,i,L,a2){if(L==='en'){if(EN_IN[i])return EN_IN[i];try{return new Intl.DisplayNames(['en'],{type:'region'}).of(a2)||D.names[i]}catch(e){return D.names[i]}}
  const n=D.names[i];return ES_EN[i]||(/^Islas /.test(n)?'las '+n:n)}
/* territorios: «nació fuera», no «nació en otro país» */
const TERR=new Set('ABW AIA BES BMU CUW COK FRO GLP GRL GUF HKG MAC MSR MTQ MYT NCL NIU PSE PYF REU SHN SPM SXM TCA TWN VGB WLF'.split(' '));

/* ---- dos líneas: ancho de cada letra en la entrada (Geist Regular, 13,5 px, cifras de ancho fijo), medido en el navegador el 1 ene 2027.
   Si cambian la letra, el tamaño o los 250 px de «.intro .hl .ph», hay que volver a medir y cambiar ANCHO. ---- */
const ANCHO=245,LETRA=Object.fromEntries(Object.entries({2.4:"'",2.7:'.,’',3:'ií',3.4:' \u00a0jIÍ',3.5:'l',3.7:'()',4:':',4.2:'f',4.4:'t',4.6:'r',4.7:'₂',5.5:'°',5.7:'-',6.9:'s',7:'z',7.2:'cvyç',7.3:'kZ',7.4:'aexLáéã',7.5:'¿?',7.6:'noTóñô',7.7:'FJ',7.8:'huúü',7.9:'bdgpq',8:'EYÉ',8.1:'0123456789',8.2:'X',8.4:'K',8.5:'P',8.6:'S',8.9:'V',9:'AÁ',9.1:'BR',9.3:'UÚ',9.4:'H',9.5:'CDG',9.8:'NÑ',9.9:'Q',10:'OÓ',10.8:'%',11.1:'w',11.6:'mM',12.6:'W'}).flatMap(([w,s])=>[...s].map(k=>[k,+w])));
const ancho=t=>[...t].reduce((n,k)=>n+(LETRA[k]||12),0);
/* ¿cabe en dos líneas? Parte solo en los espacios normales, como el navegador */
function cabe(t){let n=1,x=0;for(const p of t.split(' ')){const w=ancho(p);if(w>ANCHO)return false;if(x&&x+3.4+w>ANCHO){n++;x=w}else x+=(x?3.4:0)+w}return n<=2}

/* ---- proporciones ---- */
const FR=[[1,2],[2,3],[3,4],[2,5],[3,5],[4,5],[3,10],[7,10],[9,10],...[3,4,5,6,7,8,9,10].map(n=>[1,n])];
/* v en %. Por debajo de 9,5, «de cada cien». Sin «casi» ni «más de» si la diferencia es de 1 punto y del 6 % como mucho */
function prop(v){if(v>=99)return{k:'todo'};if(v>=95)return{k:'casi'};if(v<9.5){const a=Math.round(v),d=v-a;return{k:'n',a,n:100,s:Math.abs(d)<=.25?0:d<0?-1:1}}
  const c=FR.reduce((a,b)=>Math.abs(b[0]/b[1]*100-v)<Math.abs(a[0]/a[1]*100-v)?b:a),x=c[0]/c[1]*100,d=v-x;
  return{k:c[1]===2?'mitad':'n',a:c[0],n:c[1],s:Math.abs(d)<=Math.min(1,x*.06)+1e-9?0:d<0?-1:1}}
/* quiénes, de la forma más larga a la más corta: «1 de cada 9 personas nació…», «1 de cada 9 nació…». g = el grupo, si no son todas las personas */
function gente(v,L,sg,pl,g){const p=prop(v);if(L==='en'){const a=p.s<0?'almost ':p.s>0?'more than ':'',n=g||'people';
    return p.k==='todo'?[`practically everyone ${sg}`]:p.k==='casi'?[`almost everyone ${sg}`]:p.k==='mitad'?[`${a}half of ${n} ${pl}`]:[`${a}${p.a} in ${p.n} ${n} ${p.a===1?sg:pl}`]}
  const a=p.s<0?'casi ':p.s>0?'más de ':'',n=`${a}${p.a} de cada ${p.n}`,x=p.a===1?sg:pl;
  return p.k==='todo'?[`prácticamente toda la gente ${sg}`]:p.k==='casi'?[`casi toda la gente ${sg}`]:p.k==='mitad'?[g?`${a}la mitad de los ${g} ${sg}`:`${a}la mitad de la gente ${sg}`]:g?[`${n} ${g} ${x}`]:[`${n} personas ${x}`,`${n} ${x}`]}
const r0=Math.round,pc=(v,L)=>L==='en'?`${r0(v)}%`:`el ${r0(v)}\u00a0%`,d1=(v,L)=>L==='en'?`${r0(v*10)/10}%`:`el ${String(r0(v*10)/10).replace('.',',')}\u00a0%`;
/* «de» + país: del Congo, de la R. D. del Congo, de El Salvador */
const de=n=>('de '+n).replace(/^de el /,'del ');

/* ---- año del dato del país: la capa no lo trae; se deduce de la serie ---- */
function anio(D,l,i){const s=(D.ts[l.id]||{})[i]||[];let k=s.length-1;while(k>=0&&s[k]==null)k--;if(k<0)return 0;const v=l.v[i];return k===24&&l.yr>2024&&Math.abs(s[k]-v)>1e-3?l.yr:2000+k}

/* ---- las 30 cartas ----
   c(v,L,x) = el dato con el país, sin «En …» (o entero, si empieza en mayúscula): una o varias formas, de la mejor a la más corta; null si ahí conviene la mundial. x = {n: país, s: serie, terr}
   w = el dato mundial · q = pregunta · h = [desde, hasta, pregunta] · hm = la pregunta de la hora también vale con el mundo. Cada texto: [español, inglés]; cada idioma, una o varias formas.
   Sale la primera pareja de dato y pregunta que cabe en dos líneas; si con el país no cabe ninguna, la mundial */
const NOCHE=[20,5],E=(L,es,en)=>L==='en'?en:es;
const C={
MT01:{w:['El planeta se calentó casi 1,2\u00a0°C desde mediados del siglo XX.','The planet is almost 1.2\u00a0°C warmer than in the mid-20th century.'],q:['¿Quién pagará?','Who will pay?']},
MT02:{l:'ren',c:(v,L)=>v<5?null:v>=99?E(L,['prácticamente toda la electricidad es renovable',v===100?'el 100\u00a0% de la electricidad es renovable':'casi toda la electricidad es renovable'],['practically all electricity is renewable']):E(L,`${pc(v,L)} de la electricidad es renovable`,`${pc(v,L)} of electricity is renewable`),
  w:['Un tercio de la electricidad del mundo ya es renovable.','A third of the world’s electricity is now renewable.'],q:[['¿Qué tan rápido cambiará el resto?','¿Y el resto?'],['How fast can the rest change?','And the rest?']],q2:v=>v>=95?[['¿Y la energía que mueve los carros?','¿Y los carros?'],['And the energy that moves the cars?','And the cars?']]:null,h:[...NOCHE,[['¿También a esta hora?','¿Y a esta hora?'],['At this hour too?']]]},
MT03:{l:'h2o',c:(v,L)=>{if(v<50)return null;if(L==='en')return[...gente(v,L,'has safe drinking water at home','have safe drinking water at home'),...gente(v,L,'has safe water at home','have safe water at home')];const a=gente(v,L,'tiene agua potable segura en casa','tienen agua potable segura en casa'),b=gente(v,L,'tiene agua segura en casa','tienen agua segura en casa');return a[1]?[a[0],b[0],a[1],b[1]]:[a[0],b[0]]},
  w:[['3 de cada 4 personas tienen agua potable segura en casa.','3 de cada 4 personas tienen agua segura en casa.','3 de cada 4 tienen agua segura en casa.'],'3 in 4 people have safe drinking water at home.'],q:[['¿Alcanzará para todos?','¿Alcanzará siempre?','¿Alcanzará?'],['Will there be enough for everyone?','Will there be enough?']],h:[5,12,[['¿De dónde vino la que usaste hoy?','¿De dónde vino la de hoy?','¿De dónde viene?'],['Where did yours come from today?','Where did yours come from?','Where is it from?']]],hm:1},
MT04:{w:['Casi 8 de cada 100 personas pasaron hambre en 2025.','Almost 8 in 100 people went hungry in 2025.'],q:['¿Y si somos más?','How will we feed 10 billion?']},
MT05:{w:['El aire ya tiene 427 partes de CO₂ por millón.','The air now holds 427 parts per million of CO₂.'],q:['¿Adónde va lo que quemamos?','Where does what we burn go?']},
MT06:{l:'frst',c:(v,L,x)=>v<10?null:E(L,`El bosque cubre ${pc(v,L)} ${de(x.n)}`,`Forest covers ${pc(v,L)} of ${x.n}`),
  w:[['Los bosques cubren casi un tercio de la tierra firme.','El bosque cubre casi un tercio de la tierra firme.'],'Forests cover almost a third of the world’s land.'],q:['¿Quién más vive ahí?','Who else lives there?'],h:[...NOCHE,[['¿Quién está despierto ahí a esta hora?','¿Quién está despierto ahí?','¿Quién sigue despierto?'],['Who is awake in there at this hour?','Who is awake in there?']]],hm:1},
MT07:{l:'old',c:(v,L)=>v<5?E(L,[`${r0(100-v)} de cada 100 personas tienen menos de 65 años`,`${r0(100-v)} de cada 100 tienen menos de 65 años`],`${r0(100-v)} in 100 people are under 65`):gente(v,L,...E(L,['tiene 65 años o más','tienen 65 años o más'],['is 65 or older','are 65 or older'])),
  w:[['1 de cada 10 personas del mundo tiene 65 años o más.','1 de cada 10 personas tiene 65 años o más.'],['1 in 10 people in the world is 65 or older.','1 in 10 people is 65 or older.']],q:[['¿Qué haremos con los años que ganamos?','¿Qué haremos con más años?','¿Qué hacer con más años?','¿Cómo queremos envejecer?','¿Cómo envejecerás?'],['What will we do with the years we’ve gained?','What will we do with the extra years?','What will we do with more years?','How do we want to age?']],q2:v=>v<5?[['¿Cómo será cuando los cumplan?','¿Y cuando los cumplan?','¿Y a esa edad?'],['What will it be like when they get there?','What happens when they get there?','And when they get there?']]:null},
MT08:{l:'parl',min:2023,c:(v,L)=>v<5?null:E(L,`las mujeres ocupan ${pc(v,L)} del parlamento`,`women hold ${pc(v,L)} of seats in parliament`),
  w:['En el mundo, el 27,5\u00a0% de los escaños es de mujeres.','Women hold 27.5% of the world’s parliamentary seats.'],q:[['¿Y del resto del poder?','¿Y el resto del poder?','¿Y del resto?'],['And the rest of the power?','And the rest?']]},
MT09:{l:'lex',c:(v,L,x)=>{const d=x.s[0]==null?0:r0(v-x.s[0]);return d<3?null:E(L,`la esperanza de vida creció ${d} años desde 2000`,[`life expectancy is ${d} years longer than in 2000`,`life expectancy is up ${d} years since 2000`])},
  w:['La esperanza de vida mundial creció casi 6 años desde 2000.','World life expectancy is almost 6 years longer than in 2000.'],q:[['¿Cuántos con buena salud?','¿Con buena salud?','¿Con salud?'],['How many in good health?','In good health?']]},
MT10:{l:'urb',c:(v,L)=>gente(v,L,...E(L,['vive en zonas urbanas','viven en zonas urbanas'],['lives in an urban area','live in urban areas'])),
  w:['Casi 6 de cada 10 personas viven en zonas urbanas.','Almost 6 in 10 people live in urban areas.'],q:[['¿Cómo serán esos lugares en 2035?','¿Cómo serán en 2035?','¿Y en 2035?'],['What will those places be like in 2035?','What will they be like in 2035?','And in 2035?']],h:[...NOCHE,[['¿Quién las mantiene en marcha ahora?','¿Quién las mantiene ahora?','¿Quién las cuida ahora?','¿Quién las cuida?'],['Who keeps them running at this hour?','Who keeps them running now?','Who runs them now?']]],hm:1},
MT11:{l:'mig',c:(v,L,x)=>v<2?null:L==='en'?(x.terr?gente(v,L,'was born elsewhere','were born elsewhere'):[...gente(v,L,'was born in another country','were born in another country'),...gente(v,L,'was born abroad','were born abroad')]):gente(v,L,...(x.terr?['nació fuera','nacieron fuera']:['nació en otro país','nacieron en otro país'])),
  w:['Casi 4 de cada 100 personas viven fuera de su país natal.','Almost 4 in 100 people live outside their birth country.'],q:[['¿Elegimos dónde vivir o nos toca?','¿Elección o azar?'],['Do we choose where we live?','Choice or chance?']]},
MT12:{l:'ter',c:(v,L)=>{const n=r0(v/10);return v<15||v>120?null:E(L,[`hay ${n} matrículas por cada 10 jóvenes en edad universitaria`,`hay ${n} matrículas por cada 10 en edad universitaria`,`por cada 10 en edad universitaria hay ${n} matrículas`],[`there are ${n} enrolments for every 10 people of college age`,`there are ${n} enrolments per 10 people of college age`,`there are ${n} enrolments per 10 college-age people`])},
  w:['Hay 4 matrículas por cada 10 jóvenes en edad universitaria.',['There are 4 enrolments for every 10 people of college age.','There are 4 enrolments per 10 people of college age.']],q:[['¿Qué vale la pena aprender?','¿Qué aprender?'],['What is worth learning?','Learning what?']]},
MT13:{l:'emp',c:(v,L)=>v<35?null:L==='en'?gente(v,L,'has a job','have a job','people over 14'):['mayores de 14 años','mayores de 14'].flatMap(g=>gente(v,L,'tiene empleo','tienen empleo',g)),
  w:['Casi 6 de cada 10 mayores de 14 años tienen empleo.','Almost 6 in 10 people over 14 have a job.'],q:[['¿Les alcanza para vivir?','¿Les alcanza?'],['Is it enough to live on?','Is it enough?']],h:[...NOCHE,[['¿Quién trabaja a esta hora?','¿Quién trabaja ahora?','¿Y a esta hora?'],['Who is working at this hour?','Who is working now?']]],hm:1},
MT14:{l:'net',c:(v,L)=>v<50?null:gente(v,L,...E(L,['usa internet','usan internet'],['uses the internet','use the internet'])),
  w:['3 de cada 4 personas del mundo usan internet.',['3 in 4 people in the world use the internet.','3 in 4 people use the internet.']],q:[['¿Cuándo nos desconectamos?'],['When do we stop being available?','When do we switch off?']],h:[...NOCHE,[['¿Quién sigue conectado a esta hora?','¿Quién sigue conectado?'],['Who is still online at this hour?','Who is still online?']]],hm:1},
MT15:{w:['Al año usamos casi 14 toneladas de materiales por persona.','We use almost 14 tonnes of materials per person a year.'],q:['¿Cuánto basta?','What is enough?']},
MT16:{w:['Vivir solo se volvió más común en 53 de 75 países.',['Living alone has become more common in 53 of 75 countries.','Living alone has grown in 53 of 75 countries.']],q:['¿Con quién contamos?','Who can we count on?']},
MT17:{w:['Entrenar una sola IA pudo tomar 500 cuatrillones de operaciones.','Training a single AI may have taken 500 septillion operations.'],q:['¿Y usarla?','And using it?']},
MT18:{l:'bb',c:(v,L)=>v<10?null:E(L,[`hay ${r0(v)} conexiones fijas a internet por cada 100 personas`,`hay ${r0(v)} conexiones fijas a internet por 100 personas`,`hay ${r0(v)} líneas de internet fijo por 100 personas`],[`there are ${r0(v)} fixed internet connections per 100 people`,`there are ${r0(v)} fixed internet lines per 100 people`]),
  w:['Hay 20 conexiones fijas a internet por 100 personas.','There are 20 fixed internet connections per 100 people.'],q:[['¿Para quién trabajan tus datos?','¿Quién usa tus datos?'],['Who do your data work for?','Who uses your data?']]},
MT19:{l:'rd',c:(v,L)=>v<1?null:E(L,`${d1(v,L)} del PIB va a investigación`,`${d1(v,L)} of GDP goes to research`),
  w:['El 2,6\u00a0% del PIB mundial va a investigación.','2.6% of world GDP goes to research.'],q:[['¿Quién decide qué se investiga?','¿Quién decide en qué?'],['Who decides what gets researched?','Who decides on what?']]},
MT20:{w:[['Cada día salen al espacio unos 12 objetos nuevos.','Cada día salen unos 12 objetos al espacio.'],['About 12 new objects are launched into space every day.','About 12 new objects go into space every day.']],q:['¿De quién es el cielo?','Who owns the sky?'],h:[...NOCHE,['Mira arriba: ¿de quién es?','Look up: who owns the sky?']],hm:1},
MT21:{w:['Asia y el Pacífico suman casi la mitad del PIB mundial.','Asia and the Pacific make up almost half of world GDP.'],q:['¿Qué más se mueve?','What else is moving?']},
MT22:{w:['El mundo debe más de dos años de su producción.','The world owes more than two years of its output.'],q:['¿Quién termina pagando?','Who ends up paying?']},
MT23:{w:['El 10\u00a0% más rico tiene el 75\u00a0% de la riqueza mundial.','The wealthiest 10% hold 75% of the world’s wealth.'],q:['¿Cabe en democracia?','Can democracy cope?']},
MT24:{w:['Desde 2000, la pobreza extrema bajó del 36\u00a0% al 10\u00a0%.','Extreme poverty has fallen from 36% to 10% since 2000.'],q:['¿Bastará seguir igual?','Will that be enough?']},
MT25:{l:'trade',c:(v,L)=>v<15?null:E(L,[`el comercio exterior equivale al ${r0(v)}\u00a0% de la economía`,`el comercio exterior equivale al ${r0(v)}\u00a0% del PIB`],[`foreign trade equals ${pc(v,L)} of the economy`,`foreign trade equals ${pc(v,L)} of GDP`]),
  w:['El comercio entre países equivale al 57\u00a0% del PIB mundial.','Trade between countries equals 57% of world GDP.'],q:[['¿Y si fuera solo entre aliados?','¿Solo entre aliados?','¿Solo con aliados?','¿Con quién?'],['What if only allies traded?','Only between allies?']]},
MT26:{w:[['Según V-Dem, 1 de cada 4 personas vive en democracia.','Según V-Dem, 1 de cada 4 vive en una democracia.'],'According to V-Dem, 1 in 4 people lives in a democracy.'],q:['¿Basta con votar?','Is voting enough?']},
MT27:{l:'oda',c:(v,L)=>v<.1?null:E(L,`${d1(v,L)} del ingreso nacional va a ayuda exterior`,`${d1(v,L)} of national income goes to foreign aid`),
  w:['Los países donantes dan el 0,27\u00a0% de su ingreso en ayuda.','Donor countries give 0.27% of their income as aid.'],q:[['¿Qué no se resuelve a solas?','¿Podemos solos?'],['What can’t be solved alone?','Can we go it alone?']]},
MT28:{w:['En 2025 se cortó internet al menos 313 veces.','In 2025, the internet was shut down at least 313 times.'],q:[['¿Más seguros sin ser menos libres?','¿Podemos ser libres y seguros?'],['Can we be safe and free?','Safer and still free?']]},
MT29:{w:[['En 2025, los combates causaron unas 153.600 muertes.','En 2025 hubo unas 153.600 muertes por combates.'],'In 2025, fighting caused about 153,600 deaths.'],q:[['¿Es cada vez más fácil la guerra?','¿Es más fácil la guerra?'],['Is war getting easier?']]},
MT30:{l:'trust',c:(v,L)=>{if(L==='en')return gente(v,L,'trusts the national government','trust the national government');return gente(v,L,'confía en su gobierno nacional','confían en su gobierno nacional')},
  w:['En la OCDE, 4 de cada 10 confían en su gobierno nacional.','In the OECD, 4 in 10 people trust their national government.'],q:[['¿De qué depende que confiemos?','¿De qué depende?','¿Por qué?'],['What does trust depend on?','What does it depend on?','What builds trust?','Why?']]}};

/* ---- fechas señaladas: mes-día: [carta, es, en] ---- */
const F={
'01-24':['MT12','Hoy es el Día Internacional de la Educación. ¿Qué vale la pena aprender?','Today is the International Day of Education. What is worth learning?'],
'01-26':['MT02','Hoy es el Día Internacional de la Energía Limpia. ¿Qué tan rápido llegará?','Today is the International Day of Clean Energy. How fast will it come?'],
'02-20':['MT23','Hoy es el Día Mundial de la Justicia Social. ¿Cuánta desigualdad cabe?','Today is the World Day of Social Justice. How unequal can we be?'],
'03-08':['MT08','Hoy es el Día Internacional de la Mujer. ¿Cómo se reparte el poder?','Today is International Women’s Day. How is power shared?'],
'03-22':['MT03','Hoy es el Día Mundial del Agua. 1 de cada 4 no la tiene segura en casa.','Today is World Water Day. 1 in 4 people has no safe water at home.'],
'03-30':['MT15','Hoy es el Día Internacional de Cero Desechos. ¿Cuánto es suficiente?','Today is the International Day of Zero Waste. How much is enough?'],
'04-07':['MT09','Hoy es el Día Mundial de la Salud. ¿Cuántos años vivimos con salud?','Today is World Health Day. How many years do we live in good health?'],
'04-12':['MT20','Hoy es el Día Internacional de los Vuelos Espaciales Tripulados. ¿Irías?','Today is the International Day of Human Space Flight. Who owns the sky?'],
'05-15':['MT16','Hoy es el Día Internacional de las Familias. ¿Con quién contamos?','Today is the International Day of Families. Who can we count on?'],
'05-17':['MT14','Hoy es el Día Mundial de las Telecomunicaciones. ¿Y el descanso?','Today is World Telecommunication Day. When do we stop being available?'],
'05-22':['MT06','Hoy es el Día Internacional de la Diversidad Biológica. ¿Quién nos falta?','Today is the International Day for Biological Diversity. Who else is here?'],
'06-05':['MT01','Hoy es el Día Mundial del Medio Ambiente. ¿Quién pagará el costo?','Today is World Environment Day. Who will bear the cost?'],
'09-15':['MT26','Hoy es el Día Internacional de la Democracia. ¿Basta con votar?','Today is the International Day of Democracy. Is voting enough?'],
'09-21':['MT29','Hoy es el Día Internacional de la Paz. ¿Qué hace falta para construirla?','Today is the International Day of Peace. What does it take to build it?'],
'10-01':['MT07','Hoy es el Día Internacional de las Personas de Edad. ¿Cómo envejecerás?','Today is the International Day of Older Persons. How do we want to age?'],
'10-16':['MT04','Hoy es el Día Mundial de la Alimentación. ¿Y si somos más?','Today is World Food Day. How will we feed 10 billion people?'],
'10-17':['MT24','Hoy es el Día Internacional para la Erradicación de la Pobreza. ¿Qué falta?','Today is the International Day for the Eradication of Poverty. What’s missing?'],
'10-24':['MT27','Hoy es el Día de las Naciones Unidas. ¿Qué no se resuelve a solas?','Today is United Nations Day. What can’t be solved alone?'],
'10-31':['MT10','Hoy es el Día Mundial de las Ciudades. ¿Cómo serán en 2035?','Today is World Cities Day. What will cities be like in 2035?'],
'11-10':['MT19','Hoy es el Día Mundial de la Ciencia para la Paz y el Desarrollo. ¿Quién decide?','Today is World Science Day for Peace and Development. Who decides?'],
'12-10':['MT28','Hoy es el Día de los Derechos Humanos. ¿Seguros y libres a la vez?','Today is Human Rights Day. Can we be safer without being less free?'],
'12-18':['MT11','Hoy es el Día Internacional del Migrante. ¿Elegimos dónde vivir?','Today is International Migrants Day. Do we choose where we live?']};
/* el 7 de abril Ruanda recuerda el genocidio de 1994: allí sale la frase normal */
const SIN_FECHA={'04-07':['RWA']};

const MIN=2022,md=d=>String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const turno=d=>{const n=Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2027,0,1))/864e5);return((n%30)+30)%30};
const enHora=(h,[a,b])=>a<b?h>=a&&h<b:h>=a||h<b;
const lista=x=>Array.isArray(x)?x:[x];
/* la mejor pareja que cabe: a la par, se acorta antes el dato que la pregunta */
function une(S,Q){const o=[];S.forEach((s,a)=>Q.forEach((q,b)=>o.push([a+b,b,`${s} ${q}`])));o.sort((x,y)=>x[0]-y[0]||x[1]-y[1]);const r=o.find(x=>cabe(x[2]));return r?r[2]:''}
/* una carta, dicha: con el país si se puede; si no, con el mundo */
function carta(D,id,i,a2,L,h){const k=L==='en'?1:0,c=C[id],l=c.l&&D.layers.find(x=>x.id===c.l),hora=c.h&&enHora(h,c.h)?lista(c.h[2][k]):null;
  if(l&&i&&l.v[i]!=null&&anio(D,l,i)>=(c.min||MIN)){const v=l.v[i],n=pais(D,i,L,a2),x=c.c(v,L,{n,s:(D.ts[l.id]||{})[i]||[],terr:TERR.has(i)});
    if(x){const q2=c.q2&&c.q2(v),t=une(lista(x).map(s=>/^(El|Forest) /.test(s)?s+'.':`${L==='en'?'In':'En'} ${n}, ${s}.`),q2?lista(q2[k]):hora||lista(c.q[k]));if(t)return{id,pais:1,t}}}
  return{id,pais:0,t:une(lista(c.w[k]),c.hm&&hora||lista(c.q[k]))}}
/* la frase de la entrada. d = Date del aparato · i, a2 = país por zona horaria, o '' */
function frase(D,d,i,a2,L){const m=md(d),k=L==='en'?2:1;if(F[m]&&!(SIN_FECHA[m]||[]).includes(i))return{id:F[m][0],fecha:1,pais:0,t:F[m][k]};
  let n=turno(d);if(ORDEN[n]==='MT29'&&GUERRA(D).has(i))n=(n+1)%30;return carta(D,ORDEN[n],i,a2,L,d.getHours())}
if(typeof module!=='undefined')module.exports={ORDEN,C,F,cabe,ancho,GUERRA,SIN_FECHA,pais,prop,gente,anio,turno,carta,frase,TERR,MIN};
