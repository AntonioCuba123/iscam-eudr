/**
 * Correcciones del grupo 6 a «Encuesta ISCAM V2»: reclamos resueltos (2026-12-04).
 *
 * La cuadrícula 6.5 mide si existe un mecanismo de quejas, pero no si funciona. Se recupera la
 * pregunta del formulario original (#141) sobre el porcentaje de reclamos resueltos, con «No hubo
 * reclamos» (fuera del cálculo, como «No aplica») y «No se registran los reclamos».
 *
 * Ejecutar aplicarCorreccionesGrupo6() después de los grupos 1 a 5. Es idempotente. Al final vuelve
 * a numerar y asegura las rutas.
 */
function aplicarCorreccionesGrupo6() {
  var form = FormApp.openById(FORM_ID_V2);
  var log = [];

  function buscar(frag) {
    var hits = form.getItems().filter(function (it) { return it.getTitle().indexOf(frag) !== -1; });
    if (hits.length !== 1) throw new Error('«' + frag + '»: ' + hits.length + ' coincidencias.');
    return hits[0];
  }
  function existe(frag) {
    return form.getItems().some(function (it) { return it.getTitle().indexOf(frag) !== -1; });
  }

  var T_RECLAMOS = '¿Qué porcentaje de los reclamos o quejas formales de socios y trabajadores de los últimos 2 años se resolvió?';
  if (!existe(T_RECLAMOS)) {
    form.addMultipleChoiceItem()
      .setTitle(T_RECLAMOS)
      .setHelpText('Reclamo resuelto: el que recibió una respuesta o solución de la organización.')
      .setChoiceValues(['0 %', '1 a 24 %', '25 a 49 %', '50 a 74 %', '75 a 100 %',
        'No hubo reclamos', 'No se registran los reclamos', 'No sabe'])
      .setRequired(true);
    log.push('+ Pregunta nueva (Parte 6): porcentaje de reclamos resueltos');
  }
  var q = buscar(T_RECLAMOS);
  var grid = buscar('Derechos laborales, derechos humanos y gobernanza. Indique el grado');
  var i = q.getIndex(), a = grid.getIndex();
  if (i !== a + 1) {
    form.moveItem(i, i < a ? a : a + 1);
    if (q.getIndex() !== grid.getIndex() + 1) throw new Error('No se pudo ubicar la pregunta de reclamos.');
    log.push('↕ Ubicada después de la cuadrícula 6.5');
  }

  Logger.log(log.join('\n'));
  Logger.log('Cambios aplicados: ' + log.length + '.');
  numerarPreguntas();
  asegurarRutas();
}
