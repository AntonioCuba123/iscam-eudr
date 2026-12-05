/**
 * Rutas de «Encuesta ISCAM V2»: definición única, reparación y prueba automática.
 *
 * Las rutas (a qué sección lleva cada opción) se definen UNA sola vez, en RUTAS_V2 y SALTOS_V2.
 * asegurarRutas() las vuelve a aplicar (repara lo que se haya roto, por un script o por una edición
 * manual en Google Forms) y después recorre el formulario con varios perfiles de organización para
 * comprobar que cada uno ve lo que debe. Si algo no cuadra, se detiene con un error que dice qué.
 *
 * Los scripts de correcciones llaman a asegurarRutas() al terminar: no hace falta ejecutarla aparte.
 * Ejecútela a mano solo después de editar el formulario directamente en Google Forms.
 *
 * Si se agrega una opción a una pregunta de ruta, hay que agregarla también aquí: si no, asegurarRutas()
 * avisa con un error en vez de dejar la opción sin destino.
 *
 * No envía respuestas. Requiere FORM_ID_V2, definido en el script del grupo 1 (mismo proyecto).
 */

// Destinos: el inicio del título de una sección, o 'SEGUIR' (siguiente sección) o 'ENVIAR' (fin).
var RUTAS_V2 = [
  { pregunta: '¿Acepta, en nombre de la organización', opciones: [['Sí', 'SEGUIR'], ['No', 'ENVIAR']] },
  { pregunta: '¿Cómo vende la organización la mayor parte de su producción?', opciones: [
    ['Exporta directamente', 'Parte 2A.'],
    ['Vende a una empresa exportadora nacional', 'Parte 2B.'],
    ['Vende a otra cooperativa o central que exporta', 'Parte 2B.'],
    ['Vende a un intermediario o acopiador', 'Parte 2B.'],
    ['Vende a la industria nacional', 'Parte 2B.'],
    ['Vende en el mercado nacional', 'Parte 2C.'],
    ['Vende solo en el mercado nacional', 'Parte 2C.']] },   // texto anterior al grupo 5
  { pregunta: 'proviene de proveedores externos', opciones: [
    ['0 %', 'Parte 5. Deforestación y trazabilidad (EUDR): legalidad'],
    ['Menos del 10 %', 'Parte 5. Proveedores externos'],
    ['Entre 10 % y 30 %', 'Parte 5. Proveedores externos'],
    ['Más del 30 %', 'Parte 5. Proveedores externos'],
    ['No sabe', 'Parte 5. Proveedores externos']] },
  { pregunta: 'Se verificó si hubo pérdida de bosque', opciones: [
    ['No se ha verificado', 'Parte 6.'],
    ['No sabe', 'Parte 6.'],
    ['Se verificó una parte', 'Parte 5. Fuente de la verificación'],
    ['Se verificaron todas las parcelas', 'Parte 5. Fuente de la verificación'],
    // Textos anteriores al grupo 5:
    ['No verificado', 'Parte 6.'],
    ['Verificación parcial', 'Parte 5. Fuente de la verificación'],
    ['Verificado sin hallazgos', 'Parte 5. Fuente de la verificación'],
    ['Casos detectados sin resolver', 'Parte 5. Fuente de la verificación'],
    ['Verificado sistemáticamente', 'Parte 5. Fuente de la verificación'],
    ['La verificó el comprador', 'Parte 5. Fuente de la verificación']] },
  { pregunta: 'huella de carbono de su actividad productiva', opciones: [
    ['0 ', 'Parte 8.'], ['1 ', 'Parte 7. Herramienta'], ['2 ', 'Parte 7. Herramienta'],
    ['3 ', 'Parte 7. Herramienta'], ['4 ', 'Parte 7. Herramienta']] },
  { pregunta: 'disponible para una entrevista', opciones: [['Sí', 'Datos de contacto'], ['No', 'ENVIAR']] }
];
// Saltos al terminar una sección: [sección que termina, sección a la que va]. Las demás siguen en orden.
var SALTOS_V2 = [
  ['Parte 2A.', 'Parte 3.'],
  ['Parte 2B.', 'Parte 3.']
];

function asegurarRutas() {
  repararRutas();
  probarRutas();
}

function repararRutas() {
  var form = FormApp.openById(FORM_ID_V2);
  var NAV = FormApp.PageNavigationType;
  var items = form.getItems();
  var saltos = items.filter(function (it) { return it.getType() === FormApp.ItemType.PAGE_BREAK; })
    .map(function (it) { return it.asPageBreakItem(); });
  var cambios = [];

  function seccion(inicio) {
    var hits = saltos.filter(function (pb) { return pb.getTitle().indexOf(inicio) === 0; });
    if (hits.length !== 1) throw new Error('Rutas: se esperaba 1 sección que empiece por «' + inicio + '» y hay ' + hits.length + '.');
    return hits[0];
  }
  function destinoDe(d) {
    if (d === 'SEGUIR') return NAV.CONTINUE;
    if (d === 'ENVIAR') return NAV.SUBMIT;
    return seccion(d);
  }
  function describe(c) {
    var g = c.getGotoPage();
    return g ? g.getId() : String(c.getPageNavigationType());
  }

  // 1. Opciones de las preguntas de ruta.
  RUTAS_V2.forEach(function (r) {
    var hits = items.filter(function (it) {
      return it.getType() === FormApp.ItemType.MULTIPLE_CHOICE && it.getTitle().indexOf(r.pregunta) !== -1;
    });
    if (hits.length !== 1) throw new Error('Rutas: se esperaba 1 pregunta con «' + r.pregunta + '» y hay ' + hits.length + '.');
    var q = hits[0].asMultipleChoiceItem();
    var antes = q.getChoices();
    var nuevas = antes.map(function (c) {
      var v = c.getValue();
      var regla = r.opciones.filter(function (o) { return v.indexOf(o[0]) === 0; });
      if (regla.length !== 1) {
        throw new Error('Rutas: la opción «' + v + '» de «' + r.pregunta + '» ' +
          (regla.length ? 'coincide con varias reglas' : 'no tiene destino definido en RUTAS_V2') + '.');
      }
      return q.createChoice(v, destinoDe(regla[0][1]));
    });
    var distinto = nuevas.some(function (c, i) { return describe(c) !== describe(antes[i]); });
    if (distinto) { q.setChoices(nuevas); cambios.push('opciones de «' + r.pregunta + '»'); }
  });

  // 2. Destino al terminar cada sección (lo guarda el salto de la sección SIGUIENTE).
  var paginaFinal = {};
  SALTOS_V2.forEach(function (s) { paginaFinal[seccion(s[0]).getId()] = seccion(s[1]); });
  for (var i = 0; i < saltos.length; i++) {
    var siguiente = saltos[i + 1];
    if (!siguiente) break;
    var quiere = paginaFinal[saltos[i].getId()] || null;
    var tiene = siguiente.getGoToPage();
    var navActual = siguiente.getPageNavigationType();
    if (quiere) {
      if (!tiene || tiene.getId() !== quiere.getId()) {
        siguiente.setGoToPage(quiere);
        cambios.push('fin de «' + saltos[i].getTitle().slice(0, 30) + '» → «' + quiere.getTitle().slice(0, 30) + '»');
      }
    } else if (tiene || (navActual && navActual !== NAV.CONTINUE)) {
      siguiente.setGoToPage(NAV.CONTINUE);
      cambios.push('fin de «' + saltos[i].getTitle().slice(0, 30) + '» → sigue en orden');
    }
  }
  Logger.log('Rutas: ' + (cambios.length ? 'reparado ' + cambios.join('; ') : 'ya estaban correctas') + '.');
}

/**
 * Recorre el formulario con varios perfiles siguiendo las reglas de salto y comprueba que cada uno
 * pase (o no pase) por las secciones esperadas. Se detiene con error si algo no cuadra.
 */
function probarRutas() {
  var form = FormApp.openById(FORM_ID_V2);
  var T = FormApp.ItemType;
  var NAV = FormApp.PageNavigationType;

  var paginas = [{ salto: null, items: [] }];
  form.getItems().forEach(function (it) {
    if (it.getType() === T.PAGE_BREAK) paginas.push({ salto: it.asPageBreakItem(), items: [] });
    else if (it.getType() !== T.SECTION_HEADER) paginas[paginas.length - 1].items.push(it);
  });
  function indicePagina(pb) {
    for (var i = 1; i < paginas.length; i++) if (paginas[i].salto.getId() === pb.getId()) return i;
    throw new Error('Sección no encontrada: ' + pb.getTitle());
  }
  function numero(it) { var m = it.getTitle().match(/^(\d+[A-C]?\.\d+)\./); return m ? m[1] : it.getTitle().slice(0, 25); }
  var preguntasRuta = RUTAS_V2.map(function (r) { return r.pregunta; });
  function claveRuta(it) {
    return preguntasRuta.filter(function (k) { return it.getTitle().indexOf(k) !== -1; })[0];
  }
  function siguientePorDefecto(i) {
    if (i + 1 >= paginas.length) return -1;
    var pb = paginas[i + 1].salto;
    if (pb.getGoToPage()) return indicePagina(pb.getGoToPage());
    var nav = pb.getPageNavigationType();
    if (nav === NAV.SUBMIT) return -1;
    if (nav === NAV.RESTART) throw new Error('Una sección reinicia el formulario.');
    return i + 1;
  }
  function recorrer(nombre, respuestas) {
    var vistas = [], secciones = [], i = 0, pasos = 0;
    while (i !== -1) {
      if (++pasos > 60) throw new Error(nombre + ': posible ciclo en las rutas.');
      if (i > 0) secciones.push(paginas[i].salto.getTitle());
      var destino = null;
      paginas[i].items.forEach(function (it) {
        vistas.push(numero(it));
        var k = it.getType() === T.MULTIPLE_CHOICE ? claveRuta(it) : null;
        if (!k) return;
        if (!(k in respuestas)) throw new Error(nombre + ': falta la respuesta para la pregunta de ruta ' + numero(it));
        var alts = [].concat(respuestas[k]);   // varias formas aceptadas (texto actual y anterior)
        var ch = it.asMultipleChoiceItem().getChoices().filter(function (c) {
          return alts.some(function (a) { return c.getValue().indexOf(a) === 0; });
        })[0];
        if (!ch) throw new Error(nombre + ': la opción «' + respuestas[k] + '» no existe en ' + numero(it));
        if (ch.getGotoPage()) destino = indicePagina(ch.getGotoPage());
        else if (ch.getPageNavigationType() === NAV.SUBMIT) destino = -1;
      });
      i = destino !== null ? destino : siguientePorDefecto(i);
    }
    return { vistas: vistas, secciones: secciones };
  }

  var C = preguntasRuta[0], R = preguntasRuta[1], X = preguntasRuta[2], V = preguntasRuta[3], H = preguntasRuta[4], E = preguntasRuta[5];
  function obj(pares) { var o = {}; pares.forEach(function (p) { o[p[0]] = p[1]; }); return o; }
  // [nombre, respuestas, secciones por las que DEBE pasar, secciones por las que NO debe pasar]
  var perfiles = [
    ['Exporta directamente', obj([[C, 'Sí'], [R, 'Exporta directamente'], [X, 'Más del 30'], [V, ['Se verificaron todas las parcelas', 'Verificado sin hallazgos']], [H, '3'], [E, 'Sí']]),
      ['Parte 2A.', 'Parte 3.', 'Parte 5. Proveedores', 'Parte 5. Fuente', 'Parte 7. Herramienta', 'Parte 13.', 'Datos de contacto'], ['Parte 2B.', 'Parte 2C.']],
    ['Vende a exportadora nacional', obj([[C, 'Sí'], [R, 'Vende a una empresa exportadora'], [X, '0 %'], [V, ['No se ha verificado', 'No verificado']], [H, '0'], [E, 'No']]),
      ['Parte 2B.', 'Parte 3.', 'Parte 6.', 'Parte 8.', 'Parte 13.'], ['Parte 2A.', 'Parte 2C.', 'Parte 5. Proveedores', 'Parte 5. Fuente', 'Parte 7. Herramienta', 'Datos de contacto']],
    ['Vende a otra cooperativa; verificó el comprador', obj([[C, 'Sí'], [R, 'Vende a otra cooperativa'], [X, 'Menos del 10'], [V, 'La verificó el comprador'], [H, '1'], [E, 'No']]),
      ['Parte 2B.', 'Parte 5. Proveedores', 'Parte 5. Fuente', 'Parte 7. Herramienta', 'Parte 13.'], ['Parte 2A.', 'Parte 2C.', 'Datos de contacto']],
    ['Vende a intermediario; no sabe si se verificó', obj([[C, 'Sí'], [R, 'Vende a un intermediario'], [X, 'No sabe'], [V, 'No sabe'], [H, '0'], [E, 'No']]),
      ['Parte 2B.', 'Parte 5. Proveedores', 'Parte 6.', 'Parte 13.'], ['Parte 2A.', 'Parte 2C.', 'Parte 5. Fuente']],
    ['Vende a la industria nacional', obj([[C, 'Sí'], [R, 'Vende a la industria nacional'], [X, '0 %'], [V, ['No se ha verificado', 'No verificado']], [H, '0'], [E, 'No']]),
      ['Parte 2B.', 'Parte 3.', 'Parte 13.'], ['Parte 2A.', 'Parte 2C.']],
    ['Solo mercado nacional', obj([[C, 'Sí'], [R, ['Vende en el mercado nacional', 'Vende solo en el mercado nacional']], [X, '0 %'], [V, ['No se ha verificado', 'No verificado']], [H, '0'], [E, 'Sí']]),
      ['Parte 2C.', 'Parte 3.', 'Parte 13.', 'Datos de contacto'], ['Parte 2A.', 'Parte 2B.']],
    ['No acepta participar', obj([[C, 'No']]), [], ['Parte 1.']]
  ];

  var vistasTotal = {}, errores = [], resumen = [];
  perfiles.forEach(function (p) {
    var r = recorrer(p[0], p[1]);
    r.vistas.forEach(function (n) { vistasTotal[n] = true; });
    function pasa(ini) { return r.secciones.some(function (s) { return s.indexOf(ini) === 0; }); }
    p[2].forEach(function (s) { if (!pasa(s)) errores.push(p[0] + ': no pasa por «' + s + '»'); });
    p[3].forEach(function (s) { if (pasa(s)) errores.push(p[0] + ': pasa por «' + s + '» y no debería'); });
    resumen.push(p[0] + ': ' + r.vistas.length + ' preguntas');
  });
  var nunca = [];
  paginas.forEach(function (pg) { pg.items.forEach(function (it) { if (!vistasTotal[numero(it)]) nunca.push(numero(it)); }); });
  if (nunca.length) errores.push('Preguntas que ningún perfil ve: ' + nunca.join(' '));

  Logger.log('Prueba de rutas: ' + resumen.join(' · '));
  if (errores.length) throw new Error('La prueba de rutas falló:\n' + errores.join('\n'));
  Logger.log('Prueba de rutas: todo correcto.');
}

/**
 * Control nocturno: ejecuta asegurarRutas() todos los días entre las 2 y las 3 a. m.
 * Si una ruta se rompió (por ejemplo, por una edición manual), la repara sola. Si algo no se puede
 * reparar, la ejecución falla y Google envía al dueño del proyecto su aviso de errores por correo.
 * Ejecutar una sola vez; para quitarlo, ejecutar desactivarControlNocturno().
 */
function activarControlNocturno() {
  desactivarControlNocturno();
  ScriptApp.newTrigger('asegurarRutas').timeBased().everyDays(1).atHour(2).create();
  Logger.log('Control nocturno activado: asegurarRutas() se ejecutará todos los días entre las 2 y las 3 a. m. (' +
    Session.getScriptTimeZone() + ').');
}

function desactivarControlNocturno() {
  var n = 0;
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'asegurarRutas') { ScriptApp.deleteTrigger(t); n++; }
  });
  Logger.log('Activadores de asegurarRutas eliminados: ' + n + '.');
}
