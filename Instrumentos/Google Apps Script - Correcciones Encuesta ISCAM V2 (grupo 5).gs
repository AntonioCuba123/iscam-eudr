/**
 * Correcciones del grupo 5 a «Encuesta ISCAM V2»: canales en orden, 2.2 y 5.15 (2026-12-04).
 *
 *  1. Canales de venta: la casilla «todos los canales» (que se leía igual que la del canal principal)
 *     se reemplaza por una cuadrícula que ordena los demás canales. Queda primero el canal principal
 *     (opción única, decide la ruta, porque Google Forms no puede tomar rutas de una cuadrícula) y
 *     después la cuadrícula.
 *  2. «Vende solo en el mercado nacional» chocaba con «canal principal»: se quita «solo» y la 2C.1
 *     admite que la organización exporte una parte menor.
 *  3. 5.15 mezclaba cuánto se verificó con lo que se encontró. Ahora pregunta solo cuánto se verificó,
 *     y lo encontrado va en una pregunta nueva de la sección «Fuente de la verificación».
 *
 * Ejecutar aplicarCorreccionesGrupo5() después de los grupos 1 a 4. Es idempotente. Al final vuelve
 * a numerar y asegura las rutas (RUTAS_V2 ya acepta los textos nuevos).
 */
function aplicarCorreccionesGrupo5() {
  var form = FormApp.openById(FORM_ID_V2);
  var log = [];
  var PREFIJO = /^\d+[A-C]?\.\d+\.\s+/;

  function items(tipo) { return tipo ? form.getItems(tipo) : form.getItems(); }
  function hallar(frag) { return items().filter(function (it) { return it.getTitle().indexOf(frag) !== -1; }); }
  function buscar(frag) {
    var hits = hallar(frag);
    if (hits.length !== 1) throw new Error('«' + frag + '»: ' + hits.length + ' coincidencias.');
    return hits[0];
  }
  function retitular(it, titulo) {
    var m = it.getTitle().match(PREFIJO);
    var nuevo = (m ? m[0] : '') + titulo;
    if (it.getTitle() !== nuevo) { it.setTitle(nuevo); log.push('~ Enunciado: ' + titulo.slice(0, 70)); }
    return it;
  }
  function ayuda(it, texto) {
    if ((it.getHelpText() || '') !== texto) { it.setHelpText(texto); log.push('? Ayuda: ' + it.getTitle().slice(0, 60)); }
  }
  function moverDespues(it, ancla) {
    var i = it.getIndex(), a = ancla.getIndex();
    if (i === a + 1) return;
    form.moveItem(i, i < a ? a : a + 1);
    if (it.getIndex() !== ancla.getIndex() + 1) throw new Error('No se pudo ubicar «' + it.getTitle().slice(0, 50) + '».');
    log.push('↕ Movida: ' + it.getTitle().slice(0, 60));
  }
  // Cambia el texto de las opciones de una pregunta con rutas, conservando el destino de cada una.
  // Las opciones que se mapean a null se quitan.
  function renombrarConRuta(it, mapa) {
    var q = it.asMultipleChoiceItem();
    var antes = q.getChoices();
    var cambia = false;
    var nuevas = [];
    antes.forEach(function (c) {
      var v = c.getValue();
      var n = mapa.hasOwnProperty(v) ? mapa[v] : v;
      if (n !== v) cambia = true;
      if (n === null) return;
      nuevas.push(q.createChoice(n, c.getGotoPage() || c.getPageNavigationType()));
    });
    if (cambia) { q.setChoices(nuevas); log.push('~ Alternativas: ' + it.getTitle().slice(0, 60)); }
  }

  // ===== 1. Canales de venta =====
  var T_PRINCIPAL = '¿Cómo vende la organización la mayor parte de su producción?';
  var qPrincipal = buscar(T_PRINCIPAL);

  // 2. (antes de crear la cuadrícula) Sin «solo» en la opción de mercado nacional.
  var MERCADO = 'Vende en el mercado nacional, para consumo interno (ferias, tiendas o consumidores finales)';
  renombrarConRuta(qPrincipal, { 'Vende solo en el mercado nacional, para consumo interno': MERCADO });

  hallar('¿Por qué canales vende la organización su producción?').forEach(function (it) {
    form.deleteItem(it);
    log.push('- Quitada: casillas con todos los canales (la reemplaza la cuadrícula)');
  });
  retitular(qPrincipal, T_PRINCIPAL + ' Marque el canal principal.');
  ayuda(qPrincipal, 'Marque uno solo: el canal por el que vende el mayor volumen. En la pregunta siguiente podrá ordenar los demás canales que usa. Según su respuesta, la encuesta le mostrará las preguntas que le corresponden.');

  var T_ORDEN = '¿Qué otros canales usa la organización y en qué orden según el volumen vendido?';
  if (!hallar(T_ORDEN).length) {
    form.addGridItem()
      .setTitle(T_ORDEN)
      .setRows(['Exporta directamente', 'Vende a una empresa exportadora nacional',
        'Vende a otra cooperativa o central que exporta', 'Vende a un intermediario o acopiador',
        'Vende a la industria nacional (tostadora, chocolatera u otra procesadora)',
        'Vende en el mercado nacional, para consumo interno', 'Otro canal'])
      .setColumns(['Segundo canal en volumen', 'Tercer canal en volumen', 'Uso menor', 'No lo usa'])
      .setRequired(false);
    log.push('+ Pregunta nueva: orden de los demás canales (cuadrícula)');
  }
  var qOrden = buscar(T_ORDEN);
  ayuda(qOrden, 'Deje en blanco la fila del canal principal que marcó en la pregunta anterior. Marque «Segundo» y «Tercer canal» en una sola fila cada uno; «Uso menor» y «No lo usa» pueden repetirse.');
  moverDespues(qOrden, qPrincipal);

  // 2C.1: quien vende sobre todo en el mercado nacional puede exportar una parte menor.
  var q2C = buscar('ha exportado antes o planea hacerlo').asMultipleChoiceItem();
  var EXPORTA_MENOR = 'Exporta una parte menor, directamente o a través de un tercero';
  var vals2C = q2C.getChoices().map(function (c) { return c.getValue(); });
  if (vals2C.indexOf(EXPORTA_MENOR) === -1) {
    q2C.setChoiceValues([EXPORTA_MENOR].concat(vals2C));
    log.push('+ ' + EXPORTA_MENOR + '  →  2C.1');
  }

  // ===== 3. 5.15: cuánto se verificó (lo encontrado va aparte) =====
  var qVerif = buscar('Se verificó si hubo pérdida de bosque');
  renombrarConRuta(qVerif, {
    'No verificado': 'No se ha verificado',
    'Verificación parcial': 'Se verificó una parte de las parcelas',
    'Verificado sin hallazgos': 'Se verificaron todas las parcelas, sin documentar el resultado',
    'Casos detectados sin resolver': null,
    'Verificado sistemáticamente y documentado': 'Se verificaron todas las parcelas y el resultado está documentado'
  });
  ayuda(qVerif, 'Esta pregunta trata de cuánto se verificó. Lo que encontró la verificación se pregunta más adelante.');

  var T_HALLAZGO = '¿La verificación encontró pérdida de bosque o cambio de uso del suelo después del 31 de diciembre de 2020?';
  if (!hallar(T_HALLAZGO).length) {
    form.addMultipleChoiceItem()
      .setTitle(T_HALLAZGO)
      .setChoiceValues(['No se encontraron casos', 'Se encontraron casos y ya están resueltos o aclarados',
        'Se encontraron casos que siguen sin resolver', 'No sabe'])
      .setRequired(true);
    log.push('+ Pregunta nueva (Parte 5. Fuente): resultado de la verificación');
  }
  moverDespues(buscar(T_HALLAZGO), buscar('¿Qué fuente o herramienta se usó para la verificación?'));

  var n = items().filter(function (it) {
    var t = it.getType();
    return t !== FormApp.ItemType.PAGE_BREAK && t !== FormApp.ItemType.SECTION_HEADER;
  }).length;
  Logger.log(log.join('\n'));
  Logger.log('Cambios aplicados: ' + log.length + '. Preguntas ahora: ' + n + ' (esperadas: 97).');
  numerarPreguntas();
  asegurarRutas();
}
