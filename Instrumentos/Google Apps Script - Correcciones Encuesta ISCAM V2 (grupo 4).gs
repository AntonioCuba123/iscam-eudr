/**
 * Correcciones del grupo 4 a «Encuesta ISCAM V2»: redacción más clara (2026-12-04).
 *
 * Revisión de enunciados y alternativas que se prestaban a confusión:
 *  - Preguntas que se leían casi iguales: las dos cuadrículas «Indique el grado…» (5.4 y 6.5) y
 *    producto vendido (3.1) frente a estado en que se compra (3.5).
 *  - La 6.2 (resultados de los controles del comprador) aparecía antes de la 6.1.
 *  - Enunciados ambiguos (2B.1, 3.10, 11.6), la sección 2B (también recibe a la industria nacional),
 *    el límite de «tres países» sin control y alternativas poco claras (9.3, 12.5).
 *  - Casillas con una opción excluyente («Ninguno», «No sabe») sin aviso.
 *
 * Ejecutar aplicarCorreccionesGrupo4() después de los grupos 1 a 3. Es idempotente: conserva los
 * fragmentos de texto con que los otros scripts encuentran cada pregunta. Al final vuelve a numerar
 * y asegura las rutas.
 */
function aplicarCorreccionesGrupo4() {
  var form = FormApp.openById(FORM_ID_V2);
  var log = [];
  var PREFIJO = /^\d+[A-C]?\.\d+\.\s+/;

  function items(tipo) { return tipo ? form.getItems(tipo) : form.getItems(); }
  function buscar(frag, tipo) {
    var hits = items(tipo).filter(function (it) { return it.getTitle().indexOf(frag) !== -1; });
    if (hits.length !== 1) throw new Error('«' + frag + '»: ' + hits.length + ' coincidencias.');
    return hits[0];
  }
  function existe(frag) {
    return items().some(function (it) { return it.getTitle().indexOf(frag) !== -1; });
  }
  function retitular(it, titulo) {
    var m = it.getTitle().match(PREFIJO);
    var nuevo = (m ? m[0] : '') + titulo;
    if (it.getTitle() !== nuevo) { it.setTitle(nuevo); log.push('~ Enunciado: ' + titulo.slice(0, 70)); }
    return it;
  }
  function cambiarTitulo(viejo, nuevo) {
    return existe(nuevo) ? buscar(nuevo) : retitular(buscar(viejo), nuevo);
  }
  function ayuda(it, texto) {
    if ((it.getHelpText() || '') !== texto) { it.setHelpText(texto); log.push('? Ayuda: ' + it.getTitle().slice(0, 60)); }
  }
  function agregarAyuda(it, frase) {
    var actual = it.getHelpText() || '';
    if (actual.indexOf(frase) !== -1) return;
    it.setHelpText(actual ? actual + '\n' + frase : frase);
    log.push('? Aviso: ' + it.getTitle().slice(0, 60));
  }
  function comoOpciones(it) {
    return it.getType() === FormApp.ItemType.CHECKBOX ? it.asCheckboxItem() : it.asMultipleChoiceItem();
  }
  function renombrarOpciones(it, mapa, agregarAlFinal) {
    var q = comoOpciones(it);
    var vals = q.getChoices().map(function (c) { return c.getValue(); });
    var nuevos = vals.map(function (v) { return mapa[v] || v; });
    (agregarAlFinal || []).forEach(function (v) { if (nuevos.indexOf(v) === -1) nuevos.push(v); });
    if (nuevos.join('|') !== vals.join('|')) {
      q.setChoiceValues(nuevos);
      log.push('~ Alternativas: ' + it.getTitle().slice(0, 60));
    }
  }
  function moverDespues(it, ancla) {
    var i = it.getIndex(), a = ancla.getIndex();
    if (i === a + 1) return;
    form.moveItem(i, i < a ? a : a + 1);
    if (it.getIndex() !== ancla.getIndex() + 1) throw new Error('No se pudo ubicar «' + it.getTitle().slice(0, 50) + '».');
    log.push('↕ Movida: ' + it.getTitle().slice(0, 60));
  }

  // ===== Parte 1 =====
  ayuda(buscar('Número de RUC'), 'Sin espacios ni guiones. Si la organización no tiene RUC, deje en blanco.');

  // ===== Parte 2 =====
  var qPaises = retitular(buscar('tres principales países de destino'),
    '¿Cuáles son sus tres principales países de destino? Marque hasta tres.');
  qPaises.asCheckboxItem().setValidation(
    FormApp.createCheckboxValidation().setHelpText('Marque como máximo tres países.').requireSelectAtMost(3).build());

  var pb2B = buscar('Parte 2B.', FormApp.ItemType.PAGE_BREAK);
  var T_2B = 'Parte 2B. Venta a otro comprador nacional (exportadora, cooperativa, intermediario o industria)';
  if (pb2B.getTitle() !== T_2B) { pb2B.setTitle(T_2B); log.push('~ Sección: ' + T_2B); }
  cambiarTitulo('¿Sabe si su comprador destina el producto a la Unión Europea?',
    '¿Su comprador principal lleva el producto a la Unión Europea?');

  // ===== Parte 3 =====
  var q31 = cambiarTitulo('¿Sobre qué producto, y en qué estado, reportará los volúmenes de esta parte? (el de mayor volumen)',
    '¿Cuál es el producto principal que vende la organización (el de mayor volumen) y en qué estado lo vende?');
  ayuda(q31, 'Los volúmenes de las dos preguntas siguientes se piden en este mismo estado.');
  ayuda(buscar('¿En qué estado compra el producto a los socios?'),
    'Puede ser distinto del estado en que lo vende: por ejemplo, compra café pergamino seco y vende café verde.');
  cambiarTitulo('Precio promedio pagado al socio por el segundo producto en el último año (soles por kilogramo)',
    'Precio promedio pagado al socio por el segundo producto en el último año (soles por kilogramo, en el estado en que lo compra)');

  // ===== Casillas con opción excluyente =====
  [['algún comprador pagó una prima', '«Ningún comprador pagó prima» o «No sabe»'],
   ['algún lote fue rechazado u observado', '«Ningún lote fue rechazado u observado» o «No sabe»'],
   ['¿Qué exigencias europeas sabe la organización', '«Ninguna / No conoce estas exigencias»'],
   ['los socios han renovado o ampliado', '«No hubo renovación ni ampliación» o «No sabe»'],
   ['¿Quién asumió el costo', '«Todavía no se ha incurrido en costos» o «No sabe»'],
   ['¿Qué fuentes ha usado o gestionado', '«Ninguna todavía» o «No sabe»']
  ].forEach(function (p) {
    agregarAyuda(buscar(p[0]), 'Si marca ' + p[1] + ', no marque otras opciones.');
  });
  var qActores = cambiarTitulo('Marque los actores con los que la organización tiene contacto o apoyo activo.',
    '¿Con qué actores tiene la organización contacto o apoyo activo? Marque todos los que correspondan.');
  agregarAyuda(qActores, 'Si marca «Ninguno», no marque otras opciones.');

  // ===== Cuadrículas con el mismo enunciado (5.4 y 6.5) =====
  var grids = items(FormApp.ItemType.GRID).filter(function (it) {
    return it.getTitle().indexOf('Indique el grado de implementación de cada práctica.') !== -1;
  });
  if (grids.length !== 2) throw new Error('Se esperaban 2 cuadrículas «Indique el grado…» y hay ' + grids.length + '.');
  retitular(grids[0], 'Trazabilidad y no deforestación. Indique el grado de implementación de cada práctica.');
  retitular(grids[1], 'Derechos laborales, derechos humanos y gobernanza. Indique el grado de implementación de cada práctica.');

  // ===== Parte 6: la pregunta de resultados va después de la cuadrícula de solicitudes =====
  moverDespues(buscar('la organización recibe los resultados?'), buscar('qué le han solicitado sus compradores'));

  // ===== Alternativas poco claras =====
  renombrarOpciones(buscar('autorización de uso de agua'), {
    'Sí, todas las fuentes verificadas': 'Sí, todos los socios que la necesitan',
    'Parcialmente': 'Solo una parte de los socios que la necesitan',
    'No': 'Ninguno de los socios que la necesitan',
    'No aplica': 'No aplica: los socios no necesitan autorización'
  });
  renombrarOpciones(buscar('asambleas o reuniones con los socios'), {
    '0 — No existe / No sabe': '0 — No se han realizado',
    '1 — Informal o parcial': '1 — Una reunión aislada o informal',
    '2 — En desarrollo': '2 — Algunas reuniones, sin continuidad',
    '3 — Implementado': '3 — Reuniones periódicas con la mayoría de los socios',
    '4 — Implementado y verificado por un tercero': '4 — Reuniones periódicas con registro (actas y lista de asistencia)'
  }, ['No sabe']);

  Logger.log(log.join('\n'));
  Logger.log('Cambios aplicados: ' + log.length + '.');
  numerarPreguntas();
  asegurarRutas();
}
