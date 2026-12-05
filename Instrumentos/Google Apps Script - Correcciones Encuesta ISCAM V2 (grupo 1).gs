/**
 * Correcciones del grupo 1 a «Encuesta ISCAM V2» (formulario nuevo; NO toca el formulario 03 vigente).
 * - Opciones de respuesta que faltaban.
 * - Preguntas obligatorias sin salida (RUC, volúmenes, precios, «hace tres años»).
 * - Producto y estado (pergamino, verde, baba, seco) y un segundo producto opcional.
 * - Organizaciones que no acopian o cuyo beneficio lo hace cada socio en su finca.
 *
 * Se puede ejecutar más de una vez: no duplica opciones ni preguntas ya agregadas.
 * Se detiene si el formulario ya tiene respuestas.
 */
var FORM_ID_V2 = '1AgbkF9QlAUNTPDRe9oketrkSWGB3fU2jY-0qIqBDTEM';

function aplicarCorreccionesGrupo1() {
  var form = FormApp.openById(FORM_ID_V2);
  if (form.getResponses().length > 0) {
    throw new Error('El formulario ya tiene respuestas: revisar antes de modificar.');
  }
  var log = [];

  function buscar(frag, tipo) {
    var items = tipo ? form.getItems(tipo) : form.getItems();
    var hits = items.filter(function (it) { return it.getTitle().indexOf(frag) !== -1; });
    if (hits.length !== 1) throw new Error('Se esperaba 1 elemento con «' + frag + '» y hay ' + hits.length + '.');
    return hits[0];
  }
  function existe(frag) {
    return form.getItems().some(function (it) { return it.getTitle().indexOf(frag) !== -1; });
  }
  function pagina(frag) { return buscar(frag, FormApp.ItemType.PAGE_BREAK).asPageBreakItem(); }
  function comoOpciones(it) {
    return it.getType() === FormApp.ItemType.MULTIPLE_CHOICE ? it.asMultipleChoiceItem() : it.asCheckboxItem();
  }
  // Agrega opciones (sin duplicar) antes de «antesDe», o al final.
  function agregar(frag, nuevas, antesDe) {
    var q = comoOpciones(buscar(frag));
    var vals = q.getChoices().map(function (c) { return c.getValue(); });
    var faltan = nuevas.filter(function (v) { return vals.indexOf(v) === -1; });
    if (!faltan.length) return;
    var pos = antesDe ? vals.indexOf(antesDe) : -1;
    if (pos === -1) pos = vals.length;
    vals.splice.apply(vals, [pos, 0].concat(faltan));
    q.setChoiceValues(vals);
    log.push('+ ' + faltan.join(' | ') + '  →  ' + frag);
  }
  // Reemplaza una opción por una o más opciones nuevas.
  function reemplazar(frag, viejo, nuevos) {
    var q = comoOpciones(buscar(frag));
    var vals = q.getChoices().map(function (c) { return c.getValue(); });
    var pos = vals.indexOf(viejo);
    if (pos === -1) return;
    vals.splice.apply(vals, [pos, 1].concat(nuevos.filter(function (v) { return vals.indexOf(v) === -1; })));
    q.setChoiceValues(vals);
    log.push('~ «' + viejo + '» → ' + nuevos.join(' | ') + '  →  ' + frag);
  }
  // Agrega opciones a una pregunta con rutas, conservando las rutas existentes.
  function agregarConRuta(frag, nuevas, antesDe) {
    var q = buscar(frag).asMultipleChoiceItem();
    var pares = q.getChoices().map(function (c) {
      var g = c.getGotoPage();
      return [c.getValue(), g ? g : c.getPageNavigationType()];
    });
    var vals = pares.map(function (p) { return p[0]; });
    var faltan = nuevas.filter(function (n) { return vals.indexOf(n[0]) === -1; });
    if (!faltan.length) return;
    var pos = antesDe ? vals.indexOf(antesDe) : -1;
    if (pos === -1) pos = pares.length;
    pares.splice.apply(pares, [pos, 0].concat(faltan));
    q.setChoices(pares.map(function (p) { return q.createChoice(p[0], p[1]); }));
    log.push('+ (con ruta) ' + faltan.map(function (n) { return n[0]; }).join(' | ') + '  →  ' + frag);
  }
  function texto(frag) { return buscar(frag, FormApp.ItemType.TEXT).asTextItem(); }
  function numero(it) {
    return it.setValidation(FormApp.createTextValidation()
      .setHelpText('Escriba solo la cifra, sin puntos de miles ni letras.').requireNumber().build());
  }

  // ===== 1. Producto, estado y unidades =====
  pagina('Parte 3. Desempeño comercial').setHelpText(
    'En esta parte, «último año» es la última campaña cerrada. Use kilogramos y soles, y reporte el producto ' +
    'en el estado que indique en la primera pregunta. Si su registro está en quintales, multiplique por 46 para obtener kilogramos.');

  if (existe('¿Sobre qué producto reportará los datos de esta parte?')) {
    var qProd = buscar('¿Sobre qué producto reportará los datos de esta parte?').asMultipleChoiceItem();
    qProd.setTitle('¿Sobre qué producto, y en qué estado, reportará los volúmenes de esta parte? (el de mayor volumen)')
      .setChoiceValues(['Café pergamino seco', 'Café verde (oro)', 'Cacao seco (fermentado)', 'Cacao en baba']);
    log.push('~ Producto y estado de los volúmenes (Parte 3)');
  }

  var tVolUlt = texto('volumen total vendido en el último año');
  tVolUlt.setTitle('¿Cuál fue el volumen total vendido en el último año? (en kilogramos, en el estado indicado arriba)')
    .setRequired(false).setHelpText('Deje en blanco si no tiene el dato.');
  var tVol3 = texto('volumen total vendido hace tres años');
  tVol3.setTitle('¿Cuál fue el volumen total vendido hace tres años? (en kilogramos, en el mismo estado)')
    .setHelpText('Escriba 0 si la organización no operaba hace tres años. Deje en blanco si no tiene el dato.');

  if (!existe('¿En qué estado compra el producto a los socios?')) {
    form.addMultipleChoiceItem()
      .setTitle('¿En qué estado compra el producto a los socios?')
      .setChoiceValues(['Café cerezo', 'Café pergamino húmedo', 'Café pergamino seco', 'Cacao en baba', 'Cacao seco (fermentado)'])
      .showOtherOption(true).setRequired(true);
    log.push('+ Pregunta nueva: estado en que compra al socio');
  }
  // Ubicarla justo antes del precio del último año (también si quedó mal ubicada en una ejecución anterior).
  var desdeE = buscar('¿En qué estado compra el producto a los socios?').getIndex();
  var hastaE = texto('precio promedio pagado al socio en el último año').getIndex();
  if (desdeE !== hastaE - 1) form.moveItem(desdeE, desdeE > hastaE ? hastaE : hastaE - 1);
  var tPrecioUlt = texto('precio promedio pagado al socio en el último año');
  tPrecioUlt.setTitle('¿Cuál fue el precio promedio pagado al socio en el último año? (soles por kilogramo, en el estado en que lo compra)')
    .setRequired(false).setHelpText('Ejemplo: 9.50 (use punto para los decimales). Deje en blanco si no tiene el dato.');
  var tPrecio3 = texto('precio promedio pagado al socio hace tres años');
  tPrecio3.setTitle('¿Cuál fue el precio promedio pagado al socio hace tres años? (soles por kilogramo, en el mismo estado)')
    .setHelpText('Escriba 0 si la organización no compraba a sus socios hace tres años. Deje en blanco si no tiene el dato.');

  if (!existe('segundo producto')) {
    form.addMultipleChoiceItem()
      .setTitle('Si la organización comercializa un segundo producto, ¿cuál es y en qué estado lo vende?')
      .setChoiceValues(['No comercializa un segundo producto', 'Café pergamino seco', 'Café verde (oro)',
        'Cacao seco (fermentado)', 'Cacao en baba'])
      .showOtherOption(true).setRequired(false);
    numero(form.addTextItem()
      .setTitle('Volumen vendido del segundo producto en el último año (en kilogramos)')
      .setHelpText('Opcional. Deje en blanco si no aplica o no tiene el dato.').setRequired(false));
    numero(form.addTextItem()
      .setTitle('Precio promedio pagado al socio por el segundo producto en el último año (soles por kilogramo)')
      .setHelpText('Opcional. Deje en blanco si no aplica o no tiene el dato.').setRequired(false));
    log.push('+ Preguntas nuevas: segundo producto (producto, volumen, precio)');
  }
  // Ubicarlas justo después del precio de hace tres años.
  ['Si la organización comercializa un segundo producto', 'Volumen vendido del segundo producto',
   'Precio promedio pagado al socio por el segundo producto'].forEach(function (frag, k) {
    var destino = texto('precio promedio pagado al socio hace tres años').getIndex() + 1 + k;
    var desde = buscar(frag).getIndex();
    if (desde !== destino) form.moveItem(desde, desde > destino ? destino : destino - 1);
  });

  // ===== 2. Obligatorias sin salida =====
  texto('Número de RUC').setRequired(false)
    .setHelpText('11 dígitos, sin espacios. Si la organización no tiene RUC, deje en blanco.');
  texto('socios productores tiene la organización').setHelpText('Si no tiene la cifra exacta, indique una aproximación.');
  texto('hectáreas suman en total').setHelpText('Si no tiene la cifra exacta, indique una aproximación.');
  log.push('~ RUC opcional; ayuda de aproximación en socios y hectáreas; volúmenes y precios opcionales con regla del 0');

  // ===== 3. Opciones que faltaban =====
  reemplazar('certificaciones voluntarias tiene vigentes', 'Orgánico',
    ['Orgánico UE (Reglamento 2018/848)', 'Orgánico USDA (NOP)', 'Orgánico JAS (Japón)']);
  agregar('certificaciones voluntarias tiene vigentes',
    ['Símbolo de Pequeños Productores (SPP)', 'C.A.F.E. Practices (Starbucks)', 'Nespresso AAA', 'Bird Friendly (Smithsonian)'],
    'Ninguna');
  agregar('¿Qué tipo de organización es?', ['Comité o grupo de productores sin personería jurídica']);
  agregarConRuta('¿Cómo vende la organización la mayor parte de su producción?',
    [['Vende a la industria nacional (tostadora, chocolatera u otra procesadora)', pagina('Parte 2B')]],
    'Vende solo en el mercado nacional, para consumo interno');
  agregar('tres principales países de destino', ['Reino Unido', 'Suiza'], 'Estados Unidos');
  agregar('años consecutivos lleva exportando', ['Exporta de forma intermitente (no todos los años)']);
  agregar('ha exportado antes o planea hacerlo', ['Intentó exportar, pero no lo logró']);
  reemplazar('ingresos totales por ventas', 'Menos de S/ 500 mil',
    ['Menos de S/ 100 mil', 'De S/ 100 mil a menos de S/ 500 mil']);
  agregar('pagó una prima o un precio adicional', ['Calidad o producto especial (taza, origen, perfil)'],
    'Ningún comprador pagó prima');
  agregar('algún lote fue rechazado u observado',
    ['Ocratoxina A', 'Calidad física o sensorial (humedad, defectos, taza)'], 'Certificación');
  agregar('mezclan lotes de distinto origen',
    ['La organización no acopia físicamente (los socios entregan directamente al comprador)', 'No sabe']);
  agregar('superpuestas a áreas naturales protegidas', ['Sí, en ambos casos'], 'No, ninguna');
  agregarConRuta('Se verificó si hubo pérdida de bosque',
    [['La verificó el comprador o exportador', pagina('Fuente de la verificación')], ['No sabe', pagina('Parte 6.')]]);
  var grid = buscar('qué le han solicitado sus compradores').asGridItem();
  var cols = grid.getColumns();
  if (cols.indexOf('No sabe') === -1) { grid.setColumns(cols.concat(['No sabe'])); log.push('+ columna «No sabe» → exigencias de los compradores'); }
  agregar('trabajadores de la organización tiene contrato', ['La organización no tiene trabajadores']);

  agregar('energía que consume la organización', ['No tiene sede ni planta propia']);
  if (existe('proviene de fuentes renovables?')) {
    buscar('energía que consume la organización').asMultipleChoiceItem()
      .setTitle('¿Qué porcentaje de la energía que consume la organización (sede y planta) proviene de fuentes renovables propias o contratadas como tales (paneles solares, biogás, contrato de energía verde)?')
      .setHelpText('No cuente la electricidad de la red pública.');
    log.push('~ Energía renovable: se aclara que no cuenta la red pública');
  }

  agregar('residuos de plaguicidas en su producto', ['Los análisis los hace el comprador o exportador']);
  agregar('contenido de cadmio', ['Lo mide el comprador o exportador'], 'No aplica (no trabaja cacao)');
  agregar('autorización de uso de agua', ['No sabe']);
  agregar('tratamiento de aguas residuales', ['El beneficio lo hace cada socio en su finca', 'No sabe'], 'No aplica');
  agregar('residuos y subproductos del beneficio', ['No aplica: el beneficio lo hace cada socio en su finca']);
  agregar('costo estimado de adecuarse', ['No ha tenido costos de adecuación']);
  agregar('actores con los que la organización tiene contacto',
    ['SENASA', 'PROMPERÚ', 'Agroideas (MIDAGRI)', 'Sierra y Selva Exportadora'], 'Ninguno');
  agregar('registra el origen de los insumos', ['Los socios no usan insumos externos']);

  var n = form.getItems().filter(function (it) {
    var t = it.getType();
    return t !== FormApp.ItemType.PAGE_BREAK && t !== FormApp.ItemType.SECTION_HEADER;
  }).length;
  Logger.log(log.join('\n'));
  Logger.log('Cambios aplicados: ' + log.length + '. Preguntas ahora: ' + n + ' (esperadas: 93).');
  asegurarRutas();
}
