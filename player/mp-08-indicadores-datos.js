/* indicadores de las 24 megatendencias restantes. Cifras tomadas de los guiones aprobados. t: segundo en que la voz lo dice */
(function () {
var D = MTC_DATO, N = {
 1: { f: 'NASA GISTEMP · Organización Meteorológica Mundial', h: 0, x: [
  { t: 129.6, s: '▲', w: 'Sube', v: '+1,19 °C', ic: 'termometro', n: 0, l: 'más que la media de 1951 a 1980, en 2025' },
  { t: 140.8, s: '%', w: 'Hoy', v: '11 años', ic: 'globo', n: 11, a: 11, l: 'seguidos, de 2015 a 2025, los más cálidos registrados' },
  { t: 149.4, s: '▲', w: 'Se superó', v: '1,5 °C', ic: 'termometro', n: 0, l: 'sobre la era preindustrial en 2024, según varias series' }] },
 3: { f: 'OMS y UNICEF, datos de 2024', h: 0, x: [
  { t: 54.2, s: '%', w: 'Hoy', v: '3 de 4', ic: 'persona', n: 4, a: 3, l: 'personas tienen en casa agua potable segura' },
  { t: 107.4, s: '▲', w: 'Sube', v: '74 %', k: 68, q: 68, ic: 'gota', n: 100, a: 74, l: 'de la población, seis puntos más que en 2015' },
  { t: 117.3, s: '%', w: 'Hoy', v: '2.100', ic: 'persona', n: 0, l: 'millones de personas siguen sin ella' }] },
 4: { f: 'Naciones Unidas, 2024 · FAO, datos de 2025', h: 1, x: [
  { t: 61.4, s: '▲', w: 'Va a subir', v: '10.000', ic: 'espiga', n: 0, l: 'millones de personas por alimentar en las próximas décadas' },
  { t: 97.5, s: '▼', w: 'Baja', v: '7,8 %', ic: 'persona', n: 100, a: 7.8, l: 'de la humanidad pasó hambre: tercer año seguido de baja' },
  { t: 113.4, s: '%', w: 'Hoy', v: '309', ic: 'espiga', n: 0, l: 'millones con hambre en África, más que en Asia (292)' }] },
 5: { f: 'OMM, 2026 · OCDE · NOAA, Mauna Loa', h: 1, x: [
  { t: 36.6, s: '%', w: 'Hoy', v: '53 %', ic: 'nube', n: 0, l: 'más dióxido de carbono en el aire que antes de la industria' },
  { t: 44.1, s: '▲', w: 'Sube', v: '2 → 460', ic: 'botella', n: 0, l: 'millones de toneladas de plástico al año, de 1950 a 2019' },
  { t: 104, s: '▲', w: 'Sube', v: '427', ic: 'nube', n: 0, l: 'partes por millón de CO₂ en 2025, unas 26 más que en 2015' }] },
 7: { f: 'Naciones Unidas · Banco Mundial, datos de 2025', h: 1, x: [
  { t: 33.9, s: '▼', w: 'Baja', v: '2019', ic: 'chupete', n: 0, l: 'desde ese año hay menos niños de menos de 5 que personas de 65 años o más' },
  { t: 80.7, s: '%', w: 'Hoy', v: '1 de 10', ic: 'mayor', n: 10, a: 1, l: 'personas en el mundo tiene 65 años o más' },
  { t: 85.6, s: '▲', w: 'Sube', v: '10,4 %', ic: 'mayor', n: 100, a: 10.4, l: 'de la población mundial tenía 65 años o más en 2025' }] },
 8: { f: 'UIP 2026 · Pew Research 2025 · ILGA World 2026', h: 0, x: [
  { t: 69, s: '▲', w: 'Sube', v: '27,5 %', k: 11.3, q: 11.3, ic: 'mujer', n: 100, a: 27.5, l: 'de los escaños son de mujeres. En 1995, el 11,3 %' },
  { t: 158.8, s: '▲', w: 'Sube', v: '0 → 39', ic: 'aros', n: 0, l: 'jurisdicciones con matrimonio igualitario, de 2000 a 2025' },
  { t: 173.5, s: '%', w: 'Hoy', v: '65', ic: 'aros', n: 0, l: 'Estados de la ONU aún penalizan las relaciones homosexuales' }] },
 10: { f: 'Naciones Unidas · Banco Mundial, datos de 2025', h: 1, x: [
  { t: 76.9, s: '%', w: 'Hoy', v: '81 %', ic: 'persona', n: 100, a: 81, l: 'vive en ciudades o pueblos, con el método común de la ONU' },
  { t: 84.6, s: '▲', w: 'Sube', v: '58 %', ic: 'edificio', n: 100, a: 58, l: 'vive en zonas urbanas, según cada país. En 2015, tres puntos menos' },
  { t: 95.6, s: '▲', w: 'Va a subir', v: '7 países', ic: 'edificio', n: 7, a: 7, l: 'sumarán más de la mitad del aumento urbano hasta 2050' }] },
 11: { f: 'Naciones Unidas 2024 · ACNUR 2026', h: 0, x: [
  { t: 46.4, s: '▲', w: 'Sube', v: '304', ic: 'maleta', n: 0, l: 'millones de personas viven fuera del país donde nacieron' },
  { t: 53, s: '%', w: 'Hoy', v: '3,7 %', ic: 'persona', n: 100, a: 3.7, l: 'de la humanidad vive fuera de su país' },
  { t: 111.9, s: '%', w: 'Hoy', v: '118', ic: 'maleta', n: 0, l: 'millones viven desplazados por guerras, violencia y persecución' }] },
 12: { f: 'UNESCO · Banco Mundial, datos de 2025', h: 2, x: [
  { t: 35.8, s: '▲', w: 'Sube', v: '5 → 8', q: 5, ic: 'libro', n: 8, a: 8, l: 'años de escuela: menos de 5 en 1970, más de 8 en 2015' },
  { t: 49.7, s: '%', w: 'Antes de la pandemia', v: 'Más del 50 %', ic: 'libro', n: 0, l: 'no leía bien a los 10 años en países de ingreso bajo y medio' },
  { t: 88.6, s: '▲', w: 'Sube', v: '44 %', k: 37, q: 37, ic: 'birrete', n: 100, a: 44, l: 'de matrícula en educación superior, siete puntos más en diez años' }] },
 13: { f: 'OCDE, 2020 · OIT, 2025', h: 1, x: [
  { t: 52.1, s: '▼', w: 'Baja', v: 'Medios', ic: 'maletin', n: 0, l: 'los empleos de salario medio pierden peso en economías avanzadas' },
  { t: 92, s: '%', w: 'Hoy', v: '58 %', ic: 'persona', n: 100, a: 58, l: 'de las personas de 15 años o más tiene empleo, casi como en 2015' },
  { t: 121.2, s: '%', w: 'Hoy', v: '1 de 4', ic: 'maletin', n: 4, a: 1, l: 'trabajadores hace tareas expuestas a la IA generativa' }] },
 14: { f: 'Unión Internacional de Telecomunicaciones, 2026', h: 2, x: [
  { t: 42.7, s: '▲', w: 'Sube', v: '6.300', ic: 'telefono', n: 0, l: 'millones de personas en internet. En 2005 eran mil' },
  { t: 72.8, s: '%', w: 'Hoy', v: '32 %', ic: 'persona', n: 100, a: 32, l: 'usa internet en países de ingreso bajo; en los de ingreso alto, el 93 %' },
  { t: 105.5, s: '▲', w: 'Sube', v: '76 %', ic: 'telefono', n: 100, a: 76, l: 'de la población usa internet. En 2016, menos de la mitad' }] },
 15: { f: 'Programa de la ONU para el Medio Ambiente, 2022', h: 0, x: [
  { t: 57, s: '▲', w: 'Sube', v: '9 → 14', q: 9, ic: 'carrito', n: 14, a: 14, l: 'toneladas de materiales por persona al año, desde 2000' },
  { t: 138.7, s: '▲', w: 'Sube', v: '× 3', q: 1, ic: 'caja', n: 3, a: 3, l: 'la extracción mundial de materiales desde 1970' },
  { t: 147, s: '%', w: 'Hoy', v: '23,3', ic: 'caja', n: 0, l: 'toneladas por persona en países de ingreso alto; 3,1 en los de ingreso bajo' }] },
 17: { f: 'Epoch AI', h: 0, x: [
  { t: 57.2, s: '▲', w: 'Sube', v: '× 5', q: 1, ic: 'chip', n: 5, a: 5, l: 'cada año, el cómputo para entrenar los modelos más avanzados' },
  { t: 106, s: '%', w: 'Hoy', v: '500', ic: 'chip', n: 0, l: 'cuatrillones de operaciones para entrenar un modelo de 2025' },
  { t: 146, s: '%', w: 'Hoy', v: '1 tecla', ic: 'tecla', n: 0, l: 'basta para que una máquina escriba, traduzca o programe' }] },
 18: { f: 'Unión Internacional de Telecomunicaciones · AIE, 2025', h: 0, x: [
  { t: 98, s: '▲', w: 'Sube', v: '20', k: 11, q: 11, ic: 'disco', n: 100, a: 20, l: 'suscripciones de banda ancha fija por cada 100 personas. En 2015, 11' },
  { t: 111, s: '%', w: 'Hoy', v: '1,5 %', ic: 'rayo', n: 100, a: 1.5, l: 'de la electricidad mundial la consumen los centros de datos' },
  { t: 119, s: '▲', w: 'Va a subir', v: 'Casi × 2', q: 1, ic: 'rayo', n: 2, a: 2, l: 'el consumo de los centros de datos de aquí a 2030' }] },
 19: { f: 'NHGRI, 2022 · UNESCO y Banco Mundial, 2023', h: 0, x: [
  { t: 53.2, s: '▼', w: 'Baja', v: '525', ic: 'adn', n: 0, l: 'dólares por leer un genoma en 2022. En 2007, 9,4 millones' },
  { t: 108, s: '%', w: 'Hoy', v: '2,6 %', ic: 'matraz', n: 100, a: 2.6, l: 'del PIB mundial va a investigación y desarrollo' },
  { t: 117.2, s: '▲', w: 'Avanza', v: '1.ª', ic: 'adn', n: 0, l: 'terapia CRISPR aprobada' }] },
 20: { f: 'ONU y Our World in Data · Asociación de la Industria de Satélites', h: 0, x: [
  { t: 56.2, s: '▲', w: 'Sube', v: '4.510', ic: 'cohete', n: 0, l: 'objetos lanzados al espacio en 2025. En 2001 fueron 86' },
  { t: 106.2, s: '%', w: 'Antes', v: '2.903', ic: 'cohete', n: 0, l: 'era el máximo anterior, en 2023' },
  { t: 118.5, s: '▲', w: 'Sube', v: '14.266', ic: 'satelite', n: 0, l: 'satélites activos. A finales de 2015 eran 1.381' }] },
 21: { f: 'Fondo Monetario Internacional, octubre de 2026', h: 1, x: [
  { t: 64.9, s: '▲', w: 'Cambia', v: '1 → varios', ic: 'globo', n: 0, l: 'centros económicos que compiten y se necesitan' },
  { t: 109, s: '▲', w: 'Sube', v: '47 %', k: 42, q: 42, ic: 'moneda', n: 100, a: 47, l: 'del PIB mundial (PPA), de Asia y el Pacífico: cinco puntos más en diez años' },
  { t: 125, s: '%', w: 'Hoy', v: '2 países', ic: 'globo', n: 2, a: 2, l: 'China e India explican la mayor parte' }] },
 22: { f: 'Fondo Monetario Internacional, 2024 · UNCTAD, 2023', h: 1, x: [
  { t: 105.9, s: '%', w: 'Hoy', v: '235 %', k: 258, ic: 'moneda', n: 0, l: 'del PIB mundial: deuda de gobiernos, hogares y empresas no financieras. En 2020, el 258 %' },
  { t: 114, s: '▲', w: 'Sube', v: '93 %', ic: 'banco', n: 100, a: 93, l: 'del PIB mundial es deuda pública, otra vez al alza' },
  { t: 129, s: '%', w: 'Hoy', v: '3.700', ic: 'moneda', n: 0, l: 'millones, en países que gastan más en intereses que en salud o educación' }] },
 23: { f: 'World Inequality Lab, informe de 2026', h: 0, x: [
  { t: 108, s: '%', w: 'Hoy', v: '75 %', ic: 'saco', n: 100, a: 75, l: 'de la riqueza es del 10 % con mayor patrimonio' },
  { t: 114.5, s: '%', w: 'Hoy', v: '2 %', ic: 'saco', n: 100, a: 2, l: 'de la riqueza es de la mitad con menor patrimonio' },
  { t: 120.5, s: '%', w: 'Hoy', v: '53 %', ic: 'persona', n: 100, a: 53, l: 'del ingreso lo recibe el 10 % con mayores ingresos' }] },
 25: { f: 'Banco Mundial, datos de 2024', h: 2, x: [
  { t: 37.4, s: '▲', w: 'Subía', v: '1960–2007', ic: 'barco', n: 0, l: 'el comercio creció más rápido que la economía' },
  { t: 52.8, s: '▼', w: 'Se frena', v: '2008', ic: 'caja', n: 0, l: 'desde la crisis, el comercio perdió impulso' },
  { t: 88.8, s: '▼', w: 'Baja', v: '57 %', k: 58, q: 58, ic: 'barco', n: 100, a: 57, l: 'es el comercio, como parte del PIB mundial. En 2014, el 58 %' }] },
 27: { f: 'OCDE, datos finales de 2025', h: 2, x: [
  { t: 53, s: '▼', w: 'Va a bajar', v: '2026', ic: 'globo', n: 0, l: 'la OCDE prevé otra caída de la ayuda neta' },
  { t: 74.4, s: '%', w: 'La meta', v: '0,7 %', ic: 'globo', n: 0, l: 'del ingreso nacional para ayuda al desarrollo' },
  { t: 98.5, s: '▼', w: 'Baja', v: '−20,5 %', q: 100, ic: 'moneda', n: 100, a: 79.5, l: 'ayuda de los donantes del CAD en 2025' }] },
 28: { f: 'Access Now, datos de 2025 · V-Dem', h: 1, x: [
  { t: 47.8, s: '▼', w: 'Baja', v: 'La libre expresión', ic: 'ojo', n: 0, l: 'es lo que más retrocede dentro de la democracia' },
  { t: 95, s: '▲', w: 'Sube', v: '313', ic: 'wifi', n: 0, l: 'cortes de internet en 2025, el máximo desde que hay registro' },
  { t: 111.3, s: '%', w: 'Hoy', v: '40 %', ic: 'wifi', n: 100, a: 40, l: 'de los cortes tuvo como primer motivo el conflicto' }] },
 29: { f: 'Programa de Datos de Conflictos de Uppsala, 2025', h: 0, x: [
  { t: 53.8, s: '▲', w: 'Sube', v: '65', ic: 'dron', n: 65, a: 65, l: 'conflictos con algún Estado en 2025, el máximo desde 1946' },
  { t: 65, s: '▲', w: 'Sube', v: '2 → 8', q: 2, ic: 'dron', n: 8, a: 8, l: 'conflictos entre Estados, de 2023 a 2025' },
  { t: 105, s: '%', w: 'Hoy', v: '153.600', ic: 'persona', n: 0, l: 'muertes en combate en 2025, cerca del 62 % en la guerra de Ucrania' }] },
 30: { f: 'OCDE, encuesta de confianza de 2025', h: 1, x: [
  { t: 66.6, s: '%', w: 'Hoy', v: '39 %', ic: 'banco', n: 100, a: 39, l: 'cree que participar en una consulta pública influye' },
  { t: 116.5, s: '%', w: 'Hoy', v: '40 %', ic: 'persona', n: 100, a: 40, l: 'confía mucho o bastante en su gobierno, en la OCDE' },
  { t: 124.7, s: '%', w: 'Hoy', v: '43 %', ic: 'persona', n: 100, a: 43, l: 'confía poco o nada en su gobierno' }] }
};
/* la pregunta y los textos los pone mp-10-idioma.js; los segundos, MTC.anclas() */
Object.keys(N).forEach(function (k) { var m = N[k], n = +k, q = MTC_DATOS.x[n].q;
  m.n = MTC_DATOS.es[n - 1]; m.c = MTC.clDe(n); m.z = ''; m.q = q; m.x.forEach(function (d) { d.v = d.v.replace(/ (%|°C)/g, '\u00a0$1'); d.l = d.l.replace(/(\d) %/g, '$1\u00a0%'); }); D.MT[n] = m; D.TI[n] = { x: m.x.map(function (d) { return d.t; }), q: 0 }; });
})();
