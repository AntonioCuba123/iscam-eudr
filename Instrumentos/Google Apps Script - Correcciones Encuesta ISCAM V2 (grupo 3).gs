/**
 * Correcciones del grupo 3 a «Encuesta ISCAM V2» (formulario nuevo; NO toca el formulario 03 vigente).
 * Decisiones del equipo (2026-12-04):
 * 1. Para quien no conoce el Pacto Verde ni el EUDR: definición breve de cada término técnico en la
 *    ayuda de la pregunta y opción «No sabe» donde faltaba.
 * 2. Acceso abierto: se acepta cualquier correo (Gmail, Outlook u otro) y no se exige cuenta de Google;
 *    la descripción explica cuándo se guarda el borrador.
 * 3. No hay plazo definido de conservación de los datos: no se menciona.
 *
 * Requiere FORM_ID_V2, definido en el script del grupo 1 (mismo proyecto).
 * Se puede ejecutar más de una vez. Se detiene si el formulario ya tiene respuestas.
 */
function aplicarCorreccionesGrupo3() {
  var form = FormApp.openById(FORM_ID_V2);
  if (form.getResponses().length > 0) {
    throw new Error('El formulario ya tiene respuestas: revisar antes de modificar.');
  }
  var log = [];
  function buscarTodos(frag) {
    return form.getItems().filter(function (it) { return it.getTitle().indexOf(frag) !== -1; });
  }
  function buscar(frag) {
    var hits = buscarTodos(frag);
    if (hits.length !== 1) throw new Error('Se esperaba 1 elemento con «' + frag + '» y hay ' + hits.length + '.');
    return hits[0];
  }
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
  // Añade una definición a la ayuda del elemento, sin borrar la ayuda que ya tenía y sin duplicar.
  function definir(item, texto) {
    var actual = item.getHelpText() || '';
    if (actual.indexOf(texto) !== -1) return;
    item.setHelpText(actual ? actual + '\n' + texto : texto);
    log.push('? ' + item.getTitle().slice(0, 70));
  }

  // ===== 1a. Opción «No sabe» donde faltaba =====
  agregar('¿Se registra el nombre, la cantidad y el origen (parcela o zona) de cada proveedor externo?', ['No sabe']);
  agregar('¿Hay una persona responsable del cumplimiento del EUDR', ['No sabe']);
  agregar('¿Se han detectado alertas de deforestación en parcelas de socios', ['No sabe']);
  agregar('¿La organización promueve entre sus socios la reducción o sustitución de plaguicidas', ['No sabe']);
  agregar('registra el origen de los insumos', ['No sabe']);
  agregar('residuos de plaguicidas en su producto', ['No sabe']);
  agregar('contenido de cadmio', ['No sabe'], 'No aplica (no trabaja cacao)');
  agregar('cuenta con autorizaciones ambientales vigentes', ['No sabe']);
  agregar('¿Quién asumió el costo de la georreferenciación', ['No sabe']);
  agregar('¿Qué fuentes ha usado o gestionado la organización para financiar la adecuación?', ['No sabe']);
  agregar('base de datos o sistema que vincule a cada socio', ['No sabe']);
  agregar('mecanismo (incentivo o condición) para que los socios entreguen', ['No sabe']);
  agregar('ha recibido capacitación formal sobre exigencias europeas', ['No sabe']);

  // ===== 1b. Definiciones breves de los términos técnicos =====
  definir(buscar('¿Qué exigencias europeas sabe la organización'),
    'CSRD y CSDDD: normas europeas que obligan a las grandes empresas a reportar su impacto ambiental y social y a revisar los riesgos en su cadena de proveedores; por eso los compradores piden información a sus proveedores. «Green claims»: afirmaciones ambientales en la publicidad de un producto (por ejemplo, «carbono neutro»), que deben poder demostrarse.');
  definir(buscar('categoría de riesgo que la Unión Europea asigna al Perú'),
    'La Unión Europea clasifica a cada país como de riesgo bajo, estándar o alto de deforestación. De esa categoría depende cuántos controles hacen las autoridades europeas sobre lo que se importa desde el país.');
  definir(buscar('tiene su parcela geolocalizada'),
    'Geolocalizar es registrar la ubicación de la parcela con coordenadas: un punto GPS o un polígono (el contorno completo de la parcela, marcado con varios puntos).');
  definir(buscar('cuenta con polígono georreferenciado'),
    'Para parcelas de más de 4 hectáreas, el EUDR exige el polígono: el contorno completo de la parcela, marcado con varios puntos GPS. Un solo punto no basta.');
  var grids = buscarTodos('Indique el grado de implementación de cada práctica.');
  if (grids.length !== 2) throw new Error('Se esperaban 2 cuadrículas «Indique el grado…» y hay ' + grids.length + '.');
  definir(grids[0],
    'Debida diligencia: proceso para reunir información del origen, evaluar el riesgo de que el producto venga de tierras deforestadas o de producción ilegal, y reducir ese riesgo. Política de no deforestación: compromiso escrito de no comprar producto de parcelas deforestadas.');
  definir(grids[1],
    'Mecanismo de quejas: vía formal (buzón, teléfono, persona encargada) para que socios y trabajadores presenten reclamos y reciban respuesta. Reporte de sostenibilidad: documento periódico con indicadores ambientales y sociales de la organización.');
  definir(buscar('zona de amortiguamiento, reservas comunales'),
    'Zona de amortiguamiento: franja que rodea un área natural protegida, con restricciones de uso. «Sin sanear»: territorios cuyos límites o derechos todavía no están definidos legalmente.');
  definir(buscar('Consentimiento Libre, Previo e Informado (CLPI)'),
    'El CLPI es el derecho de los pueblos indígenas y comunidades a ser consultados y a dar o negar su acuerdo, sin presiones y con información completa, antes de una actividad que afecte su territorio.');
  definir(buscar('declaración de diligencia debida'),
    'La declaración de diligencia debida es el documento que el importador europeo presenta ante la Unión Europea para demostrar que el producto cumple el EUDR. Para hacerla necesita la información de las parcelas que le entrega la organización o su exportador.');
  definir(buscar('alertas de deforestación en parcelas de socios'),
    'Las alertas son avisos de pérdida de bosque detectada por satélite. GEOSERFOR (SERFOR) y GeoBosques (PNCB-MINAM) son plataformas públicas peruanas; Global Forest Watch es una plataforma internacional gratuita.');
  definir(buscar('ampliado sus plantaciones'),
    'Purma o barbecho: terreno que se dejó descansar y tiene vegetación secundaria joven, no bosque.');
  definir(buscar('huella de carbono de su actividad productiva'),
    'Huella de carbono: cantidad de gases de efecto invernadero que genera la actividad. Alcance 1: emisiones directas (combustibles, secadoras, vehículos propios). Alcance 2: emisiones por la electricidad comprada.');
  definir(buscar('sistemas agroforestales'),
    'Sistema agroforestal: cultivo combinado con árboles (de sombra, frutales o maderables) en la misma parcela.');
  definir(buscar('reducción o sustitución de plaguicidas'),
    'Bioinsumos: productos de origen biológico (por ejemplo, hongos o bacterias benéficas) que reemplazan a los químicos. Manejo integrado de plagas: combinación de prácticas para controlar plagas usando lo menos posible los plaguicidas.');
  definir(buscar('residuos de plaguicidas en su producto'),
    'La Unión Europea fija límites máximos de residuos (LMR) de cada plaguicida en el producto; un lote que los supera puede ser rechazado. Laboratorio acreditado: laboratorio con acreditación oficial (por ejemplo, de INACAL) para ese análisis.');
  definir(buscar('contenido de cadmio'),
    'El cadmio es un metal pesado que el cacao absorbe del suelo. La Unión Europea fija un límite máximo en el cacao y el chocolate.');
  definir(buscar('faja marginal'),
    'Faja marginal: franja de terreno junto a ríos, quebradas, lagos o lagunas que la Autoridad Nacional del Agua delimita y protege; en ella no se debe cultivar.');
  definir(buscar('autorización de uso de agua'),
    'La otorga la Autoridad Nacional del Agua (ANA) para usar agua de ríos, quebradas o pozos.');
  definir(buscar('cuenta con autorizaciones ambientales vigentes'),
    'Por ejemplo, un instrumento de gestión ambiental aprobado para la planta de beneficio o de procesamiento.');
  definir(buscar('¿Qué fuentes ha usado o gestionado la organización para financiar la adecuación?'),
    'Financiamiento verde o de impacto: créditos o fondos con mejores condiciones a cambio de metas ambientales o sociales.');

  // ===== 2. Acceso abierto y guardado de avances =====
  // Decisión del equipo: se acepta a cualquier persona, con cualquier correo (Gmail, Outlook u otro) o sin
  // cuenta. Por eso NO se exige iniciar sesión con Google; quien sí la tenga iniciada conserva el borrador.
  ajustarAccesoYAviso();
  log.push('~ Acceso abierto (sin exigir cuenta de Google) y aviso de guardado en la descripción');

  Logger.log(log.join('\n'));
  Logger.log('Cambios aplicados: ' + log.length + '. Una respuesta por usuario: ' + form.hasLimitOneResponsePerUser() + '.');
  numerarPreguntas();
  asegurarRutas();
}

/**
 * Acceso abierto (cualquier correo, sin exigir cuenta de Google) y párrafo «Cómo responder» al final de
 * la descripción. La llama también el script del grupo 2, que reescribe la descripción.
 */
function ajustarAccesoYAviso() {
  var form = FormApp.openById(FORM_ID_V2);
  form.setLimitOneResponsePerUser(false);
  var GUARDADO = 'Cómo responder: no necesita una cuenta de Google; puede responder con cualquier correo (Gmail, Outlook u otro). Si tiene iniciada una sesión de Google en su navegador, sus respuestas se guardan como borrador y puede continuar más tarde desde el mismo enlace y el mismo navegador. Si no, las respuestas se pierden al cerrar la página: le recomendamos reunir antes la información y completar la encuesta en una sola sesión.';
  var desc = form.getDescription() || '';
  var parrafos = desc.split('\n\n').filter(function (p) {
    return p.indexOf('Guardado de avances') !== 0 && p.indexOf('Cómo responder') !== 0;
  });
  parrafos.push(GUARDADO);
  form.setDescription(parrafos.join('\n\n'));
}

/**
 * Numera las preguntas según su Parte: 1.1, 1.2… 2A.1… 5.1… (la numeración sigue entre las
 * secciones de una misma Parte). El consentimiento, antes de la Parte 1, es la 0.1 y los datos de
 * contacto siguen la numeración de la Parte 13. Se puede ejecutar de nuevo después de agregar,
 * quitar o mover preguntas: reemplaza la numeración anterior.
 */
function numerarPreguntas() {
  var form = FormApp.openById(FORM_ID_V2);
  var PREFIJO = /^\d+[A-C]?\.\d+\.\s+/;
  var parte = '0';
  var contador = {};
  var total = 0;
  form.getItems().forEach(function (it) {
    var t = it.getType();
    var titulo = it.getTitle();
    if (t === FormApp.ItemType.PAGE_BREAK) {
      var m = titulo.match(/^Parte (\d+[A-C]?)\./);
      if (m) parte = m[1];
      return;
    }
    if (t === FormApp.ItemType.SECTION_HEADER || t === FormApp.ItemType.IMAGE || t === FormApp.ItemType.VIDEO) return;
    contador[parte] = (contador[parte] || 0) + 1;
    var nuevo = parte + '.' + contador[parte] + '. ' + titulo.replace(PREFIJO, '');
    if (nuevo !== titulo) it.setTitle(nuevo);
    total++;
  });
  Logger.log('Preguntas numeradas: ' + total + '.');
}
