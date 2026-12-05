/**
 * Apertura de «Encuesta ISCAM V2» (2026-12-04).
 *
 * La hoja de respuestas vinculada guardaba columnas de versiones anteriores del formulario (Google
 * Forms solo las actualiza al llegar una respuesta, y no quita las de preguntas eliminadas). Como aún
 * no hay respuestas, se desvincula esa hoja (se conserva, renombrada), se vincula una hoja nueva con
 * las columnas en el orden actual y se abre el formulario a respuestas.
 *
 * Ejecutar abrirEncuestaV2() una sola vez. Se detiene sin cambiar nada si el formulario ya tiene
 * respuestas. Las rutas se aseguran antes de abrir.
 */
function abrirEncuestaV2() {
  var form = FormApp.openById(FORM_ID_V2);
  var n = form.getResponses().length;
  if (n > 0) throw new Error('El formulario ya tiene ' + n + ' respuesta(s): no se cambia la hoja vinculada.');

  repararRutas();

  var anterior = null;
  try { anterior = form.getDestinationId(); } catch (e) { anterior = null; }
  if (anterior) {
    form.removeDestination();
    SpreadsheetApp.openById(anterior).rename('Encuesta ISCAM V2 (respuestas, desvinculada 2026-12-04)');
    Logger.log('Hoja anterior desvinculada y renombrada: ' + anterior);
  }

  var hoja = SpreadsheetApp.create('Encuesta ISCAM V2 (respuestas)');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, hoja.getId());
  form.setAcceptingResponses(true);

  Logger.log('Hoja nueva vinculada: ' + hoja.getId() + ' · ' + hoja.getUrl());
  Logger.log('Formulario abierto a respuestas: ' + form.getPublishedUrl());
}
