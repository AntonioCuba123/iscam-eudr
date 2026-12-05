/**
 * Crea un formulario NUEVO, «Encuesta ISCAM V2» (Instrumento 2 rediseñado: Pacto Verde como eje, EUDR como pilar).
 * NO modifica el formulario vigente «03_Formulario Instrumento 2 ISCAM» ni su hoja de respuestas:
 * crea un archivo de Forms nuevo y una hoja de respuestas nueva.
 *
 * Fuente: Instrumentos/Propuesta - Instrumento 2 v3 Pacto Verde (borrador 2026-12-04).md
 * 89 preguntas · rutas: A exporta directamente / B exporta a través de un tercero / C no exporta.
 *
 * CÓMO USARLO
 * 1. Ir a https://script.google.com -> Nuevo proyecto (proyecto de Apps Script: «Encuesta ISCAM V2»).
 * 2. Pegar este archivo completo en Code.gs (reemplazando lo que haya).
 * 3. Elegir la función crearInstrumento2v3 y pulsar Ejecutar (▶).
 * 4. La primera vez pide autorizar el acceso a Forms y Sheets de tu propia cuenta.
 * 5. En el «Registro de ejecución» quedan las URL del formulario nuevo y de su hoja de respuestas.
 *
 * El formulario se crea SIN publicar al público: revísalo antes de compartir el enlace.
 */

var ESCALA = [
  '0 — No existe / No sabe',
  '1 — Informal o parcial',
  '2 — En desarrollo',
  '3 — Implementado',
  '4 — Implementado y verificado por un tercero'
];
var COLS_ESCALA = ['0', '1', '2', '3', '4'];
var AYUDA_ESCALA = '0 = No existe / No sabe · 1 = Informal o parcial · 2 = En desarrollo · 3 = Implementado · 4 = Implementado y verificado por un tercero';
var TRAMOS = ['0 %', '1 a 24 %', '25 a 49 %', '50 a 74 %', '75 a 100 %'];

// ---------- Ayudantes ----------
function om_(form, titulo, opciones, opts) {
  opts = opts || {};
  var it = form.addMultipleChoiceItem().setTitle(titulo).setChoiceValues(opciones)
    .setRequired(opts.req !== false);
  if (opts.ayuda) it.setHelpText(opts.ayuda);
  if (opts.otro) it.showOtherOption(true);
  return it;
}
function cas_(form, titulo, opciones, opts) {
  opts = opts || {};
  var it = form.addCheckboxItem().setTitle(titulo).setChoiceValues(opciones)
    .setRequired(opts.req !== false);
  if (opts.ayuda) it.setHelpText(opts.ayuda);
  if (opts.otro) it.showOtherOption(true);
  if (opts.max) {
    it.setValidation(FormApp.createCheckboxValidation()
      .setHelpText('Marque como máximo ' + opts.max + '.').requireSelectAtMost(opts.max).build());
  }
  return it;
}
function txt_(form, titulo, opts) {
  opts = opts || {};
  var it = form.addTextItem().setTitle(titulo).setRequired(opts.req !== false);
  if (opts.ayuda) it.setHelpText(opts.ayuda);
  if (opts.numero) {
    it.setValidation(FormApp.createTextValidation()
      .setHelpText('Escriba solo la cifra, sin puntos de miles ni letras.').requireNumber().build());
  }
  if (opts.patron) {
    it.setValidation(FormApp.createTextValidation()
      .setHelpText(opts.patronAyuda || 'Formato no válido.').requireTextMatchesPattern(opts.patron).build());
  }
  return it;
}
function grid_(form, titulo, filas, columnas, opts) {
  opts = opts || {};
  var it = form.addGridItem().setTitle(titulo).setRows(filas).setColumns(columnas)
    .setRequired(opts.req !== false);
  if (opts.ayuda) it.setHelpText(opts.ayuda);
  return it;
}
function seccion_(form, titulo, ayuda) {
  var pb = form.addPageBreakItem().setTitle(titulo);
  if (ayuda) pb.setHelpText(ayuda);
  return pb;
}
// Asigna rutas: mapa = [[opción, sección o PageNavigationType], ...]
function rutas_(item, mapa) {
  item.setChoices(mapa.map(function (par) { return item.createChoice(par[0], par[1]); }));
}

// ---------- Formulario ----------
function crearInstrumento2v3() {
  var form = FormApp.create('Encuesta ISCAM V2');
  form.setTitle('Encuesta ISCAM: preparación de las organizaciones de café y cacao frente al Pacto Verde Europeo');
  form.setDescription(
    'Esta encuesta forma parte de un estudio del Grupo ISCAM del Centro de Investigación de la Universidad del Pacífico (CIUP) ' +
    'sobre cómo se preparan las cooperativas y asociaciones de café y cacao del Perú frente al Pacto Verde Europeo, ' +
    'incluido el Reglamento europeo de productos libres de deforestación (EUDR).\n\n' +
    'La responde la organización, no una persona. Pueden participar organizaciones que exportan directamente, ' +
    'que venden a un exportador o que venden solo en el mercado nacional.\n\n' +
    'No es una auditoría ni una asesoría legal: responder «No» o «No sabe» es información válida, no un mal resultado.\n\n' +
    'Duración aproximada: 35 a 40 minutos. Recomendamos tener a la mano: número de socios y hectáreas, ' +
    'volúmenes vendidos y precios pagados al socio (último año y hace tres años), y las certificaciones vigentes.'
  );
  form.setCollectEmail(false);
  form.setProgressBar(true);
  form.setAllowResponseEdits(false);
  form.setLimitOneResponsePerUser(false);

  // ===== Consentimiento =====
  var q0 = om_(form,
    '¿Acepta, en nombre de la organización, participar en esta encuesta y que sus respuestas se usen con fines de investigación en las condiciones descritas arriba?',
    ['Sí, acepto', 'No acepto'],
    { ayuda: 'Los datos se usan solo con fines de investigación académica, se reportan de forma agregada sin identificar a la organización y no se comparten con terceros fuera del equipo de investigación. Si no acepta, el formulario se enviará sin más preguntas.' });

  // ===== Bloque I. Perfil =====
  var pbI = seccion_(form, 'Parte 1. Perfil de la organización');
  cas_(form, '¿Qué cargos o áreas participan en el llenado de esta encuesta? Marque todas las que correspondan.',
    ['Gerencia general', 'Consejo de administración o presidencia', 'Área comercial y de exportaciones',
     'Producción, acopio o asistencia técnica', 'Calidad, certificaciones y trazabilidad', 'Administración y finanzas',
     'Equipo encuestador (aplicación de campo)'], { otro: true });
  txt_(form, 'Nombre o razón social de la organización');
  txt_(form, 'Número de RUC de la organización (11 dígitos)',
    { patron: '^\\d{11}$', patronAyuda: 'El RUC debe tener 11 dígitos, sin espacios.' });
  om_(form, '¿Qué tipo de organización es?',
    ['Cooperativa agraria', 'Cooperativa de servicios', 'Asociación de productores', 'Central o federación'], { otro: true });
  form.addListItem().setTitle('¿En qué departamento está registrada la sede de la organización?')
    .setChoiceValues(['Amazonas', 'Áncash', 'Apurímac', 'Arequipa', 'Ayacucho', 'Cajamarca', 'Callao', 'Cusco',
      'Huancavelica', 'Huánuco', 'Ica', 'Junín', 'La Libertad', 'Lambayeque', 'Lima', 'Loreto', 'Madre de Dios',
      'Moquegua', 'Pasco', 'Piura', 'Puno', 'San Martín', 'Tacna', 'Tumbes', 'Ucayali']).setRequired(true);
  txt_(form, '¿En qué provincia está registrada la sede de la organización?');
  cas_(form, '¿Qué productos acopia o comercializa la organización? Marque todos los que correspondan.',
    ['Café', 'Cacao'], { otro: true });
  grid_(form, 'Del volumen total acopiado en la última campaña, ¿qué porcentaje aproximado corresponde a cada producto?',
    ['Café', 'Cacao', 'Otros productos'], TRAMOS);
  txt_(form, '¿Cuántos socios productores tiene la organización?', { numero: true });
  txt_(form, '¿Cuántas hectáreas suman en total las parcelas de los socios?', { numero: true });
  om_(form, '¿Qué porcentaje de la directiva o consejo está integrado por mujeres?', TRAMOS.concat(['No sabe']));
  cas_(form, '¿Qué certificaciones voluntarias tiene vigentes la organización? Marque todas las que correspondan.',
    ['Orgánico', 'Fairtrade', 'Fair Trade USA', 'Rainforest Alliance / UTZ', '4C', 'Fair for Life',
     'Buenas Prácticas de Comercio Justo (BPCJ)', 'GLOBALG.A.P.', 'SA8000',
     'Huella de carbono (NTP ISO 14064-1)', 'Certificado Azul de la ANA (huella hídrica)',
     'Inocuidad (HACCP, FSSC 22000, BRCGS, IFS)', 'Ninguna'],
    { otro: true, ayuda: 'Si marca «Ninguna», no marque otras opciones.' });

  // ===== Bloque II. Ruta al mercado =====
  var pbII = seccion_(form, 'Parte 2. ¿Cómo vende su producción?');
  var qRuta = om_(form, '¿Cómo vende la organización la mayor parte de su producción?', ['(temporal)'],
    { ayuda: 'Si vende por varias vías, marque la que concentra el mayor volumen.' });

  var pbA = seccion_(form, 'Parte 2A. Exportación directa');
  om_(form, 'Del total que exporta la organización, ¿qué porcentaje aproximado se destina a la Unión Europea?',
    ['0 %, no exporta a la UE', '1 a 24 %', '25 a 49 %', '50 a 74 %', '75 a 100 %', 'No sabe']);
  cas_(form, '¿Cuáles son sus tres principales países de destino?',
    ['Alemania', 'Bélgica', 'Países Bajos', 'Francia', 'Italia', 'España', 'Otro país de la Unión Europea',
     'Estados Unidos', 'Canadá', 'Japón', 'Corea del Sur', 'China u otro país de Asia', 'Otro'], { max: 3 });
  om_(form, '¿Cuántos años consecutivos lleva exportando a la Unión Europea, contando el año actual?',
    ['No exporta a la UE', '1 año', '2 años', '3 años', '4 años o más']);
  om_(form, '¿Cuántos compradores europeos activos tiene actualmente?', ['Ninguno', '1', '2', '3 o más']);

  var pbB = seccion_(form, 'Parte 2B. Venta a un tercero que exporta');
  om_(form, '¿Sabe si su comprador destina el producto a la Unión Europea?',
    ['Sí, todo o la mayor parte', 'Sí, una parte', 'No', 'No sabe']);
  txt_(form, '¿Quién es su comprador principal? (nombre de la empresa o cooperativa)',
    { req: false, ayuda: 'Opcional. Nos ayuda a entender la cadena; no se publicará.' });

  var pbC = seccion_(form, 'Parte 2C. Venta en el mercado nacional');
  om_(form, '¿La organización ha exportado antes o planea hacerlo?',
    ['Nunca ha exportado ni lo planea', 'Planea exportar en los próximos 3 años',
     'Exportaba y dejó de hacerlo por requisitos o costos de cumplimiento', 'Exportaba y dejó de hacerlo por otros motivos']);

  // ===== Bloque III. Desempeño comercial =====
  var pbIII = seccion_(form, 'Parte 3. Desempeño comercial',
    'En esta parte, «último año» es la última campaña cerrada. Use kilogramos y soles. Si su registro está en quintales, multiplique por 46 para obtener kilogramos.');
  om_(form, '¿Sobre qué producto reportará los datos de esta parte? (el de mayor volumen)',
    ['Café verde', 'Cacao en grano'], { otro: true });
  txt_(form, '¿Cuál fue el volumen total vendido en el último año? (en kilogramos)', { numero: true });
  txt_(form, '¿Cuál fue el volumen total vendido hace tres años? (en kilogramos)',
    { numero: true, req: false, ayuda: 'Deje en blanco si no tiene el dato.' });
  om_(form, 'Del volumen vendido en el último año, ¿qué porcentaje se exportó, directamente o a través de un tercero?',
    ['0 % (no se exportó)', '1 a 24 %', '25 a 49 %', '50 a 74 %', '75 a 100 %', 'No sabe']);
  txt_(form, '¿Cuál fue el precio promedio pagado al socio en el último año? (soles por kilogramo)', { numero: true,
    ayuda: 'Ejemplo: 9.50. Use punto para los decimales.' });
  txt_(form, '¿Cuál fue el precio promedio pagado al socio hace tres años? (soles por kilogramo)',
    { numero: true, req: false, ayuda: 'Deje en blanco si no tiene el dato.' });
  om_(form, '¿A cuánto ascendieron los ingresos totales por ventas de la organización en el último año?',
    ['Menos de S/ 500 mil', 'De S/ 500 mil a S/ 2 millones', 'Más de S/ 2 millones y hasta S/ 10 millones',
     'Más de S/ 10 millones y hasta S/ 50 millones', 'Más de S/ 50 millones', 'No sabe']);
  cas_(form, 'En el último año, ¿algún comprador pagó una prima o un precio adicional por alguno de estos motivos?',
    ['Trazabilidad, geolocalización o cumplimiento del EUDR', 'Certificación (orgánica, comercio justo u otra)',
     'Otro requisito ambiental o social', 'Ningún comprador pagó prima', 'No sabe']);
  cas_(form, 'En los últimos dos años, ¿algún lote fue rechazado u observado por un comprador por alguno de estos motivos?',
    ['Trazabilidad o geolocalización', 'Deforestación', 'Residuos de plaguicidas', 'Cadmio u otros contaminantes',
     'Certificación', 'Ningún lote fue rechazado u observado', 'No sabe']);
  om_(form, 'En los últimos dos años, ¿ha perdido algún comprador o contrato por no cumplir requisitos ambientales o de sostenibilidad?',
    ['Sí', 'No', 'No sabe']);
  om_(form, 'En los últimos dos años, ¿los requisitos europeos han cambiado el destino de sus ventas?',
    ['No', 'Sí, ahora vendemos más fuera de la Unión Europea', 'Sí, ahora vendemos más en el mercado nacional',
     'Sí, ahora vendemos más a la Unión Europea', 'No aplica (no exporta)', 'No sabe']);

  // ===== Bloque IV. Conocimiento =====
  seccion_(form, 'Parte 4. Conocimiento de las exigencias europeas');
  cas_(form, '¿Qué exigencias europeas sabe la organización que la afectan o afectarán en los próximos años? Marque todas las que correspondan.',
    ['Reglamento de productos libres de deforestación (EUDR)',
     'Límites de residuos de plaguicidas y de contaminantes como el cadmio',
     'Reportes de sostenibilidad o debida diligencia que piden los compradores europeos (CSRD, CSDDD)',
     'Huella de carbono o declaraciones ambientales («green claims»)',
     'Requisitos sobre envases y embalajes',
     'Reglamento europeo de producción orgánica',
     'Ninguna / No conoce estas exigencias']);
  om_(form, '¿Qué conoce la organización sobre el Reglamento europeo de productos libres de deforestación (EUDR)?',
    ['No ha oído hablar de él', 'Ha oído de él, pero no conoce sus requisitos', 'Conoce los requisitos en general',
     'Sabe en detalle qué información debe entregar a su comprador']);
  om_(form, '¿Cree que su certificación vigente ya cubre lo que exige el EUDR?',
    ['Sí, totalmente', 'Sí, en parte', 'No, son cosas distintas', 'No tiene certificación', 'No sabe']);

  // ===== Pilar 1. Deforestación y trazabilidad (EUDR) =====
  seccion_(form, 'Parte 5. Deforestación y trazabilidad (EUDR): geolocalización y origen',
    'El Reglamento europeo de productos libres de deforestación (EUDR) exige demostrar que el café y el cacao no provienen de tierras deforestadas después del 31 de diciembre de 2020 y que se produjeron conforme a la ley.');
  om_(form, '¿Conoce la categoría de riesgo que la Unión Europea asigna al Perú en el marco del EUDR?',
    ['Bajo', 'Estándar', 'Alto', 'No sabe']);
  om_(form, '¿Qué porcentaje de los socios tiene su parcela geolocalizada (punto GPS o polígono)?',
    TRAMOS.concat(['No se ha cuantificado']));
  om_(form, 'De las parcelas de los socios con más de 4 hectáreas, ¿qué porcentaje aproximado cuenta con polígono georreferenciado (no solo un punto GPS)?',
    TRAMOS.concat(['No se ha cuantificado', 'No hay parcelas de más de 4 hectáreas']));
  grid_(form, 'Indique el grado de implementación de cada práctica.',
    ['Procedimiento escrito de debida diligencia',
     'Vínculo entre cada lote vendido y las parcelas de origen',
     'Política de no deforestación formal y escrita, con metas y plazos'],
    COLS_ESCALA, { ayuda: AYUDA_ESCALA });
  om_(form, '¿Existe algún punto del acopio o beneficio donde se mezclan lotes de distinto origen sin registro de qué parcelas los componen?',
    ['Sí, se mezclan sin control', 'Se mezclan, pero con registro de origen', 'No, se mantiene segregación física completa']);
  var qExternos = om_(form, '¿Qué porcentaje aproximado del volumen que vende la organización proviene de proveedores externos (productores que no son socios)?',
    ['(temporal)']);

  var pbP1aC = seccion_(form, 'Parte 5. Proveedores externos');
  om_(form, '¿Se registra el nombre, la cantidad y el origen (parcela o zona) de cada proveedor externo?',
    ['Sí, verificado con georreferencia', 'Sí, pero sin georreferencia', 'Solo nombre y cantidad', 'No se registra']);

  var pbP1b = seccion_(form, 'Parte 5. Deforestación y trazabilidad (EUDR): legalidad y verificación');
  om_(form, '¿Qué porcentaje de los socios tiene título de propiedad o posesión reconocida legalmente?',
    TRAMOS.concat(['No se ha cuantificado']));
  om_(form, '¿Hay parcelas de socios superpuestas a áreas naturales protegidas o su zona de amortiguamiento, reservas comunales o territorios indígenas sin sanear?',
    ['Sí, en área natural protegida o su zona de amortiguamiento', 'Sí, en reservas comunales o territorios indígenas',
     'No, ninguna', 'No verificado']);
  om_(form, 'Cuando corresponde (parcelas en territorio de comunidades indígenas, nativas o campesinas), ¿se ha realizado un proceso de Consentimiento Libre, Previo e Informado (CLPI)?',
    ['Sí, proceso documentado', 'Aplica, pero no se ha realizado', 'No aplica, no hay territorios de este tipo', 'No sabe']);
  om_(form, '¿La organización ha entregado a su comprador la información necesaria para la declaración de diligencia debida (geolocalización de parcelas, cantidades y fechas de producción)?',
    ['No sabe qué información se requiere', 'No se la han solicitado', 'Se la han solicitado y está en preparación',
     'Entregada para una parte de los lotes', 'Entregada para todos los lotes que la requieren']);
  om_(form, '¿Hay una persona responsable del cumplimiento del EUDR, de los datos y de la trazabilidad?',
    ['No', 'Sí, como función adicional a otro cargo', 'Sí, con dedicación exclusiva']);
  om_(form, '¿Se han detectado alertas de deforestación en parcelas de socios (GEOSERFOR, PNCB, Global Forest Watch u otra fuente)?',
    ['Sí, detectadas y sin resolver', 'Sí, detectadas y aclaradas o mitigadas', 'No se han detectado', 'No se monitorea']);
  cas_(form, 'Desde el 1 de enero de 2021, ¿los socios han renovado o ampliado sus plantaciones? Si lo hicieron, ¿sobre qué tipo de terreno? Marque todas las que correspondan.',
    ['Renovación dentro de la misma parcela', 'Ampliación sobre purma o barbecho', 'Ampliación sobre pastos u otros cultivos',
     'Ampliación sobre bosque', 'No hubo renovación ni ampliación', 'No sabe']);
  var qVerif = om_(form, '¿Se verificó si hubo pérdida de bosque o cambio de uso del suelo después del 31 de diciembre de 2020 en las parcelas de los socios, cruzando sus polígonos o puntos GPS con mapas de bosque?',
    ['(temporal)']);

  var pbP1bC = seccion_(form, 'Parte 5. Fuente de la verificación');
  cas_(form, '¿Qué fuente o herramienta se usó para la verificación? Marque todas las que correspondan.',
    ['GeoBosques (MINAM-PNCB)', 'Global Forest Watch', 'Mapa de bosques 2020 de la UE (JRC)', 'MapBiomas Perú',
     'Plataforma o herramienta del comprador', 'Consultor externo'], { otro: true });

  // ===== Pilar 2. Debida diligencia y compradores =====
  var pbP2 = seccion_(form, 'Parte 6. Exigencias de los compradores y debida diligencia en la cadena',
    'Los compradores europeos (y los exportadores que les venden) trasladan a sus proveedores exigencias de varias normas europeas. Responda pensando en todos sus compradores, nacionales o extranjeros.');
  grid_(form, 'En los últimos dos años, ¿qué le han solicitado sus compradores?',
    ['Geolocalización o trazabilidad hasta la parcela', 'Evaluación del riesgo de deforestación', 'Huella de carbono',
     'Análisis de residuos de plaguicidas o de cadmio', 'Información sobre condiciones laborales o derechos humanos',
     'Cuestionario o reporte de sostenibilidad', 'Requisitos sobre envases o embalajes', 'Certificación de terceros'],
    ['No', 'De manera informal', 'Por escrito (documento o cuestionario)', 'Como cláusula de contrato o condición de compra']);
  om_(form, '¿Algún comprador ofrece financiamiento o asistencia técnica condicionada a cumplir estas exigencias?',
    ['Sí', 'No', 'No sabe']);
  om_(form, '¿Qué tan alto es el riesgo de perder compradores si la organización no cumple estas exigencias a tiempo?',
    ['Bajo', 'Medio', 'Alto', 'No sabe']);
  grid_(form, 'Indique el grado de implementación de cada práctica.',
    ['Verificación de condiciones laborales en finca (no trabajo infantil, seguridad social)',
     'Evaluación de riesgos de derechos humanos en la cadena (trabajo infantil, trabajo forzoso, condiciones de jornaleros)',
     'Mecanismo de quejas para socios y trabajadores',
     'Política o mecanismo contra la corrupción (código de conducta, canal de denuncias)',
     'Reporte de sostenibilidad con indicadores ambientales y sociales'],
    COLS_ESCALA, { ayuda: AYUDA_ESCALA });
  om_(form, '¿Qué porcentaje de los trabajadores de la organización tiene contrato, está en planilla o aporta a la seguridad social?',
    TRAMOS.concat(['No se ha cuantificado']));

  // ===== Pilar 3. Clima =====
  seccion_(form, 'Parte 7. Clima');
  om_(form, '¿Qué porcentaje de la energía que consume la organización (sede y planta) proviene de fuentes renovables?',
    TRAMOS.concat(['No se ha estimado']));
  om_(form, '¿Qué porcentaje aproximado de la superficie de café o cacao de los socios está bajo sistemas agroforestales o con árboles de sombra?',
    TRAMOS.concat(['No sabe']));
  var qCarbono = om_(form, '¿En qué grado ha calculado la organización la huella de carbono de su actividad productiva y de procesamiento (alcances 1 y 2)?',
    ['(temporal)']);

  var pbP3C = seccion_(form, 'Parte 7. Herramienta de huella de carbono');
  om_(form, '¿Qué herramienta se usó para calcular la huella de carbono?',
    ['CalCafé', 'Herramienta del comprador', 'Consultoría externa', 'No sabe'], { otro: true });

  // ===== Pilar 4. De la granja a la mesa =====
  var pbP4 = seccion_(form, 'Parte 8. Producción e insumos (estrategia «De la granja a la mesa»)');
  om_(form, '¿La organización promueve entre sus socios la reducción o sustitución de plaguicidas y fertilizantes sintéticos (bioinsumos, manejo integrado de plagas, abonos orgánicos)?',
    ['0 — No', '1 — De forma aislada', '2 — Programa con una parte de los socios', '3 — Programa con la mayoría de los socios',
     '4 — Programa con metas y seguimiento documentado']);
  om_(form, '¿Qué porcentaje de la superficie de los socios cuenta con producción orgánica certificada?',
    TRAMOS.concat(['No sabe']));
  om_(form, '¿La organización registra el origen de los insumos que usa (fertilizantes, plaguicidas, empaques)?',
    ['No registra', 'Registro parcial', 'Registro completo y trazable']);
  om_(form, '¿La organización monitorea los residuos de plaguicidas en su producto para cumplir los límites de la Unión Europea?',
    ['No se monitorea', 'Monitoreo interno ocasional', 'Análisis por lote o campaña con laboratorio acreditado']);
  om_(form, '¿La organización mide el contenido de cadmio en los granos de cacao?',
    ['No mide', 'Ocasionalmente', 'Por lote o por campaña, con laboratorio acreditado', 'No aplica (no trabaja cacao)']);

  // ===== Pilar 5. Biodiversidad y agua =====
  seccion_(form, 'Parte 9. Biodiversidad y agua');
  om_(form, '¿Se conservan áreas de bosque o vegetación natural en las parcelas de los socios por acuerdo, regla interna o programa (franjas junto a ríos, corredores, bosque remanente)?',
    ['No', 'Sí, de forma voluntaria y sin registro', 'Sí, con acuerdo o regla interna documentada', 'Sí, con acuerdo y monitoreo', 'No sabe']);
  om_(form, '¿Alguna parcela de socios se encuentra dentro de la faja marginal de un río, quebrada, lago o laguna?',
    ['Sí', 'No', 'No sabe']);
  om_(form, '¿Los socios cuentan con autorización de uso de agua para su actividad productiva, cuando corresponde?',
    ['Sí, todas las fuentes verificadas', 'Parcialmente', 'No', 'No aplica']);
  om_(form, '¿El tratamiento de aguas residuales del beneficio o procesamiento cumple con lo exigido por la autoridad ambiental?',
    ['Siempre', 'A veces', 'No', 'No aplica']);
  om_(form, '¿La organización cuenta con autorizaciones ambientales vigentes para su planta y actividad, según corresponda?',
    ['Sí, vigentes y verificadas', 'Parcial: alguna falta o está vencida', 'No', 'No aplica (sin actividad que la requiera)']);

  // ===== Pilar 6. Economía circular y envases =====
  seccion_(form, 'Parte 10. Economía circular y envases');
  om_(form, '¿En qué grado gestiona la organización los residuos y subproductos del beneficio (compostaje, aprovechamiento de pulpa o cáscara, reutilización de agua)?',
    ESCALA);
  om_(form, '¿Qué tipo de saco utiliza principalmente para vender o exportar su producto?',
    ['Yute reutilizable', 'Yute nuevo de un solo uso', 'Big bag o saco plástico', 'Saco de papel'], { otro: true });

  // ===== Pilar 7. Financiamiento de la transición =====
  seccion_(form, 'Parte 11. Costos y financiamiento de la adecuación');
  om_(form, '¿Cuál es el costo estimado de adecuarse a las exigencias europeas (geolocalización, saneamiento, sistemas, certificaciones, capacitación) frente al presupuesto anual de la organización?',
    ['Mayor al 10 % del presupuesto anual', 'Entre 3 % y 10 %', 'Menor al 3 %', 'No se ha estimado']);
  om_(form, '¿Cuánto invirtió la organización en adecuarse a estas exigencias en el último año?',
    ['Nada', 'Menos de S/ 20 mil', 'De S/ 20 mil a S/ 100 mil', 'Más de S/ 100 mil y hasta S/ 500 mil', 'Más de S/ 500 mil', 'No sabe']);
  cas_(form, '¿Quién asumió el costo de la georreferenciación, los sistemas de trazabilidad y las certificaciones? Marque todas las que correspondan.',
    ['La organización', 'Los socios', 'El comprador', 'Proyecto de cooperación u ONG',
     'Programa público (MIDAGRI, Agromercado, gobierno regional)', 'Todavía no se ha incurrido en costos']);
  cas_(form, '¿Qué fuentes ha usado o gestionado la organización para financiar la adecuación? Marque todas las que correspondan.',
    ['Recursos propios', 'Crédito convencional', 'Financiamiento verde o de impacto (recibido)',
     'Financiamiento verde o de impacto (solicitado y no obtenido)', 'Cooperación internacional u ONG', 'Programa público',
     'Comprador', 'Ninguna todavía']);
  om_(form, '¿Existe riesgo de que el costo de adecuación se traslade a un menor precio pagado al socio productor?',
    ['Sí, ya ha ocurrido', 'Es un riesgo latente', 'No', 'No se ha evaluado']);
  cas_(form, 'Marque los actores con los que la organización tiene contacto o apoyo activo.',
    ['SERFOR', 'PNCB-MINAM (monitoreo de bosques)', 'Agromercado (MIDAGRI)', 'MIDAGRI u otro programa de café o cacao',
     'Gobierno regional', 'Cooperación internacional u ONG', 'Junta Nacional del Café, APPCACAO u otro gremio', 'DEVIDA', 'Ninguno']);

  // ===== Bloque V. Capacidades habilitantes =====
  seccion_(form, 'Parte 12. Capacidades de la organización');
  om_(form, '¿La organización tiene capacidad técnica para verificar en campo, de forma periódica, las prácticas de los socios en sus parcelas?',
    ['No tiene capacidad de verificación', 'Parcial: cubre menos de la mitad de los socios', 'Parcial: cubre más de la mitad',
     'Sí, puede visitar periódicamente a todos los socios']);
  om_(form, '¿La organización cuenta con una base de datos o sistema que vincule a cada socio con sus parcelas, los lotes que entregó y su volumen?',
    ['No existe', 'Existe en papel, sin orden', 'Existe en digital, pero sin vínculos entre socio, parcela y lote',
     'Existe en digital, con vínculos actualizados entre socio, parcela y lote']);
  om_(form, '¿Cómo es la conectividad a internet de la organización?', ['No hay', 'Limitada', 'Confiable']);
  om_(form, '¿Cuál es la distancia aproximada entre las parcelas más alejadas de los socios y el centro de acopio o planta?',
    ['Menos de 5 km', 'Entre 5 y 20 km', 'Más de 20 y hasta 50 km', 'Más de 50 km', 'No se ha medido']);
  om_(form, '¿En qué grado se han realizado asambleas o reuniones con los socios (no solo con la directiva) sobre las exigencias europeas?',
    ESCALA);
  om_(form, '¿Existe algún mecanismo (incentivo o condición) para que los socios entreguen la información de su parcela?',
    ['No existe', 'Se pide de manera informal', 'Es requisito formal para vender a la organización']);
  om_(form, '¿El personal de la organización ha recibido capacitación formal sobre exigencias europeas (EUDR, trazabilidad, sostenibilidad)?',
    ['No', 'Sí, hace más de 12 meses', 'Sí, en los últimos 12 meses']);

  // ===== Cierre =====
  var pbZ = seccion_(form, 'Parte 13. Cierre');
  var qEntrevista = om_(form,
    'La Universidad del Pacífico, a través del Grupo ISCAM del CIUP, desea conocer con mayor detalle la experiencia de su organización. ¿Estaría disponible para una entrevista virtual posterior de 45 a 60 minutos?',
    ['(temporal)']);
  var pbZC = seccion_(form, 'Datos de contacto para la entrevista');
  txt_(form, 'Nombre y cargo de la persona de contacto');
  txt_(form, 'Teléfono o WhatsApp');
  txt_(form, 'Correo electrónico', { req: false });

  // ===== Rutas =====
  var SUBMIT = FormApp.PageNavigationType.SUBMIT;
  var CONTINUE = FormApp.PageNavigationType.CONTINUE;
  rutas_(q0, [['Sí, acepto', CONTINUE], ['No acepto', SUBMIT]]);
  rutas_(qRuta, [
    ['Exporta directamente', pbA],
    ['Vende a una empresa exportadora nacional', pbB],
    ['Vende a otra cooperativa o central que exporta', pbB],
    ['Vende a un intermediario o acopiador', pbB],
    ['Vende solo en el mercado nacional, para consumo interno', pbC]
  ]);
  // Al terminar 2A y 2B se salta a la Parte 3 (2C continúa de forma lineal).
  pbB.setGoToPage(pbIII);   // fin de la sección 2A
  pbC.setGoToPage(pbIII);   // fin de la sección 2B
  rutas_(qExternos, [
    ['0 %: no compra a proveedores externos', pbP1b],
    ['Menos del 10 %', pbP1aC],
    ['Entre 10 % y 30 %', pbP1aC],
    ['Más del 30 %', pbP1aC],
    ['No sabe', pbP1aC]
  ]);
  rutas_(qVerif, [
    ['No verificado', pbP2],
    ['Verificación parcial', pbP1bC],
    ['Verificado sin hallazgos', pbP1bC],
    ['Casos detectados sin resolver', pbP1bC],
    ['Verificado sistemáticamente y documentado', pbP1bC]
  ]);
  rutas_(qCarbono, [
    [ESCALA[0], pbP4],
    [ESCALA[1], pbP3C],
    [ESCALA[2], pbP3C],
    [ESCALA[3], pbP3C],
    [ESCALA[4], pbP3C]
  ]);
  rutas_(qEntrevista, [['Sí, estoy disponible', pbZC], ['No por ahora', SUBMIT]]);

  // ===== Hoja de respuestas NUEVA =====
  var ss = SpreadsheetApp.create('Encuesta ISCAM V2 (respuestas)');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  // No aceptar respuestas hasta revisar el formulario.
  form.setAcceptingResponses(false);

  var n = form.getItems().filter(function (it) {
    var t = it.getType();
    return t !== FormApp.ItemType.PAGE_BREAK && t !== FormApp.ItemType.SECTION_HEADER;
  }).length;
  Logger.log('Formulario creado con ' + n + ' preguntas (esperadas: 89).');
  Logger.log('Editar: ' + form.getEditUrl());
  Logger.log('Vista de respuesta (compartir solo tras revisar): ' + form.getPublishedUrl());
  Logger.log('Hoja de respuestas: ' + ss.getUrl());
}
