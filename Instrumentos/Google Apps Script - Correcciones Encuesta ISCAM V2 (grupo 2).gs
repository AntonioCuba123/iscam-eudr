/**
 * Correcciones del grupo 2 a «Encuesta ISCAM V2» (formulario nuevo; NO toca el formulario 03 vigente).
 * Decisiones del equipo (2026-12-04):
 * 1. Canal mixto: pregunta de casillas con todos los canales antes de la ruta, y en 2A una pregunta
 *    sobre si los otros compradores nacionales llevan el producto a la UE.
 * 2. Controles del comprador: se medirán preparación propia y cumplimiento de la cadena; se agrega
 *    si la organización recibe los resultados de los controles que hace el comprador.
 * 3. Consentimiento: se adopta el texto de la v2 (Ley 29733, responsable y contacto).
 *
 * Requiere FORM_ID_V2, definido en el script del grupo 1 (mismo proyecto).
 * Se puede ejecutar más de una vez. Se detiene si el formulario ya tiene respuestas.
 */
function aplicarCorreccionesGrupo2() {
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
  function pagina(frag) { return buscar(frag, FormApp.ItemType.PAGE_BREAK); }
  // Mueve el elemento «frag» para que quede justo antes del elemento en el índice «antes» (calculado al llamar).
  function ubicarAntes(frag, fnIndice) {
    var desde = buscar(frag).getIndex();
    var hasta = fnIndice();
    if (desde === hasta - 1) return;
    form.moveItem(desde, desde > hasta ? hasta : hasta - 1);
  }

  // ===== 1. Canal mixto =====
  var T_CANALES = '¿Por qué canales vende la organización su producción?';
  if (!existe(T_CANALES)) {
    form.addCheckboxItem()
      .setTitle(T_CANALES + ' Marque todos los que correspondan.')
      .setChoiceValues(['Exporta directamente', 'Vende a una empresa exportadora nacional',
        'Vende a otra cooperativa o central que exporta', 'Vende a un intermediario o acopiador',
        'Vende a la industria nacional (tostadora, chocolatera u otra procesadora)',
        'Vende en el mercado nacional, para consumo interno'])
      .showOtherOption(true).setRequired(true);
    log.push('+ Pregunta nueva: todos los canales de venta (casillas)');
  }
  ubicarAntes(T_CANALES, function () {
    return buscar('¿Cómo vende la organización la mayor parte de su producción?').getIndex();
  });
  // Enunciados en dos pasos (todos los canales → el principal). Se conserva la numeración y el texto
  // que usan los demás scripts para encontrar cada pregunta.
  function retitular(it, titulo) {
    var m = it.getTitle().match(/^\d+[A-C]?\.\d+\.\s+/);
    var nuevo = (m ? m[0] : '') + titulo;
    if (it.getTitle() !== nuevo) { it.setTitle(nuevo); log.push('~ Enunciado: ' + titulo.slice(0, 60)); }
  }
  var qCanales = buscar(T_CANALES);
  retitular(qCanales, T_CANALES + ' Marque todos los que usa, aunque sea para una parte pequeña de la producción.');
  qCanales.setHelpText('En la pregunta siguiente se le pedirá cuál de ellos es el principal.');
  var qPrincipal = buscar('¿Cómo vende la organización la mayor parte de su producción?');
  retitular(qPrincipal, 'Y de esos canales, ¿cuál es el principal? ¿Cómo vende la organización la mayor parte de su producción?');
  qPrincipal.setHelpText('Marque uno solo: el canal por el que vende el mayor volumen. Según su respuesta, la encuesta le mostrará las preguntas que le corresponden.');

  var T_OTROS = 'también vende a exportadoras, cooperativas o intermediarios nacionales';
  if (!existe(T_OTROS)) {
    form.addMultipleChoiceItem()
      .setTitle('Si la organización ' + T_OTROS + ', ¿sabe si ellos llevan ese producto a la Unión Europea?')
      .setChoiceValues(['Sí, al menos uno lo lleva a la UE', 'No lo llevan a la UE', 'No sabe',
        'No vende a otros compradores nacionales'])
      .setRequired(true);
    log.push('+ Pregunta nueva (2A): destino UE de lo vendido a compradores nacionales');
  }
  ubicarAntes(T_OTROS, function () { return pagina('Parte 2B').getIndex(); });

  // ===== 2. Controles que hace el comprador =====
  var T_RES = 'la organización recibe los resultados?';
  if (!existe(T_RES)) {
    form.addMultipleChoiceItem()
      .setTitle('Cuando el comprador o exportador hace controles por su cuenta (verificación de pérdida de bosque, análisis de residuos de plaguicidas o de cadmio), ¿' + T_RES)
      .setChoiceValues(['Sí, los recibe y los archiva', 'Los recibe a veces o solo cuando hay un problema',
        'No los recibe', 'El comprador no hace controles por su cuenta', 'No sabe'])
      .setRequired(true);
    log.push('+ Pregunta nueva (Parte 6): recepción de resultados de los controles del comprador');
  }
  ubicarAntes(T_RES, function () {
    return buscar('qué le han solicitado sus compradores').getIndex() + 1;
  });

  // ===== 3. Consentimiento =====
  form.setDescription([
    'Esta encuesta forma parte de un estudio del Grupo de investigación en innovación y sostenibilidad en las cadenas de valor productivas: MIPYME y comunidades andinas (ISCAM) del Centro de Investigación de la Universidad del Pacífico (CIUP) sobre cómo se preparan las cooperativas y asociaciones de café y cacao del Perú frente al Pacto Verde Europeo, incluido el Reglamento europeo de productos libres de deforestación (EUDR).',
    'La responde la organización, no una persona. Pueden participar organizaciones que exportan directamente, que venden a un exportador o que venden solo en el mercado nacional.',
    'No es una auditoría ni una asesoría legal: responder «No» o «No sabe» es información válida, no un mal resultado.',
    'Confidencialidad y datos personales: todas las respuestas son confidenciales y se usarán solo con fines de investigación; los resultados se publicarán de forma agregada, sin identificar a la organización. Los datos se tratan conforme a la Ley N.º 29733, Ley de Protección de Datos Personales, y su reglamento. La Universidad del Pacífico es la responsable del tratamiento. Para ejercer sus derechos de acceso, rectificación, cancelación y oposición, o para cualquier consulta sobre la encuesta, escriba a ra.cubaa@up.edu.pe.',
    'Período de referencia: salvo que se indique otro período, «último año» se refiere a la última campaña cerrada.',
    'Duración aproximada: 35 a 40 minutos. Recomendamos tener a la mano: número de socios y hectáreas, volúmenes vendidos y precios pagados al socio (último año y hace tres años), y las certificaciones vigentes.'
  ].join('\n\n'));
  buscar('¿Acepta, en nombre de la organización, participar en esta encuesta')
    .setHelpText('Las condiciones de confidencialidad y de tratamiento de datos se describen arriba. Si no acepta, el formulario se enviará sin más preguntas.');
  ajustarAccesoYAviso();   // vuelve a poner el párrafo «Cómo responder» (script del grupo 3)
  log.push('~ Consentimiento: texto de la v2 (Ley 29733, responsable, contacto y derechos ARCO)');

  var n = form.getItems().filter(function (it) {
    var t = it.getType();
    return t !== FormApp.ItemType.PAGE_BREAK && t !== FormApp.ItemType.SECTION_HEADER;
  }).length;
  Logger.log(log.join('\n'));
  Logger.log('Cambios aplicados: ' + log.length + '. Preguntas ahora: ' + n + ' (esperadas: 96).');
  asegurarRutas();
}
