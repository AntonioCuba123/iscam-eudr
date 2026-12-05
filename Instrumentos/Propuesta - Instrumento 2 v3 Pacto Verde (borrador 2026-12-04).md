# Propuesta Instrumento 2, versión 3: Pacto Verde como eje, EUDR como pilar

**Estado:** borrador para discusión del equipo (2026-12-04)
**Parte de:** formulario vigente «03_Formulario Instrumento 2 ISCAM» (148 preguntas). Los números entre paréntesis (#n) remiten a ese formulario, en el orden de la revisión `Revision - Balance EUDR vs Pacto Verde - Instrumento 2 (2026-12-04).md`.
**Decisiones del equipo que recoge:**
1. Recalibrar el instrumento: el Pacto Verde Europeo es el eje y el EUDR uno de sus pilares, relevante pero sin acaparar.
2. Las 3 respuestas recibidas son piloto; se aprovecha lo que se pueda y el resto se completa recontactando a esas organizaciones.
3. Los datos los da la organización: no se reemplazan preguntas por fuentes secundarias.
4. Responden cooperativas y asociaciones que exportan directamente, que exportan a través de un tercero o que no exportan.

---

## 1. Resumen

| | v2 (vigente) | v3 (propuesta) |
|---|---|---|
| Preguntas en el formulario | 148 | **89** |
| Máximo que ve una organización | ~140 | **~86 preguntas (~100 respuestas contando filas de cuadrícula)** |
| Peso del EUDR (preguntas específicas) | ~50% | **~20%** (18 de 89: P1 más IV.2 y IV.3) |
| Otros pilares del Pacto Verde | ~13% | **~31%** (28 de 89) |
| Perfil, comercialización y desempeño | ~35% | ~35% (31 de 89) |
| Capacidades habilitantes y cierre | — | ~12% (11 de 89) |
| Duración estimada | 60+ min | 35 a 40 min |

El perfil y el desempeño comercial siguen pesando: son las variables de resultado del estudio y no se pueden sacar de fuentes secundarias (decisión 3). Lo que baja es el EUDR, que pasa de unas 75 preguntas a 18.

## 2. Estructura y rutas

```
Consentimiento
  └─ Bloque I. Perfil (todas)
       └─ Bloque II. ¿Cómo vende principalmente?  ── pregunta de ruta
            ├─ Ruta A: exporta directamente           → II-A (4 preguntas)
            ├─ Ruta B: vende a un tercero que exporta → II-B (2 preguntas)
            └─ Ruta C: no exporta (mercado nacional)  → II-C (1 pregunta)
       └─ Bloque III. Desempeño comercial (todas; las preguntas sobre exportación tienen «No exporta»)
       └─ Bloque IV. Conocimiento de las exigencias europeas (todas)
       └─ Pilares del Pacto Verde (todas)
            P1 Deforestación y trazabilidad (EUDR)
            P2 Debida diligencia y exigencias de los compradores (CSRD/CSDDD)
            P3 Clima
            P4 De la granja a la mesa
            P5 Biodiversidad y agua
            P6 Economía circular y envases
            P7 Financiamiento de la transición
       └─ Bloque V. Capacidades habilitantes (todas)
       └─ Cierre
```

**Criterios de redacción para que sirva a los tres tipos de organización:**
- **«Comprador», no «comprador europeo».** El Pacto Verde llega a quien no exporta a través de su comprador: el exportador nacional pide geolocalización y certificados porque su cliente europeo se los pide a él. Las preguntas sobre exigencias del comprador valen para las tres rutas.
- **«Organización» y «socios»** sirven tanto para cooperativas como para asociaciones. Se elimina la pregunta del Registro Nacional de Cooperativas Agrarias (#23), que solo aplica a cooperativas.
- **Las rutas se resuelven con secciones de Google Forms** (ir a una sección según la respuesta), no con opciones «No aplica» repetidas. Google Forms solo ramifica en preguntas de opción única o desplegable, y por eso la pregunta de ruta es de opción única.
- **El EUDR, por ley, obliga al importador europeo, no a la cooperativa peruana.** Por eso las preguntas sobre el «rol» de operador (#47 a #50) se sustituyen por una de conocimiento (IV.2): qué sabe la organización de lo que le van a pedir.

**Leyenda de la columna «Piloto»** (para las 3 respuestas ya recibidas):
- **R:** reutilizable tal cual.
- **Rc:** reutilizable recodificando (por ejemplo, tramos o fusión de dos preguntas).
- **C:** pregunta nueva o cambiada de fondo; hay que recontactar.

---

## 3. Cuestionario propuesto

### Consentimiento (1)

| ID | Pregunta | Tipo | Origen | Piloto |
|---|---|---|---|---|
| 0.1 | Igual que la vigente | Opción única | #1 | R |

### Bloque I. Perfil de la organización (12, todas)

| ID | Pregunta | Tipo | Origen | Piloto |
|---|---|---|---|---|
| I.1 | Cargos o áreas que participan en el llenado | Casillas | #2 | R |
| I.2 | Nombre o razón social | Texto | #3 | R |
| I.3 | RUC (11 dígitos) | Texto | #4 | R |
| I.4 | Tipo de organización: Cooperativa agraria / Cooperativa de servicios / Asociación de productores / Central o federación / Otra | Opción única | #19 | R |
| I.5 | Departamento de la sede | Desplegable | #20 | R |
| I.6 | Provincia de la sede | Texto | #21 | R |
| I.7 | ¿Qué productos acopia o comercializa? Café / Cacao / Otro | **Casillas** (hoy es de opción única por error) | #5 | Rc |
| I.8 | Del volumen acopiado en la última campaña, % de café, cacao y otros | Cuadrícula (3 filas) | #6 | R |
| I.9 | Número de socios productores | Texto (número) | #7 | R |
| I.10 | Hectáreas totales de los socios | Texto (número) | #8 | R |
| I.11 | % de mujeres en la directiva o consejo | Opción única (tramos) | #16 | R |
| I.12 | Certificaciones vigentes (misma lista; «Ninguna» excluyente) | **Casillas** (hoy es de opción única por error) | #13 | Rc |

Se eliminan: #14 dispersión geográfica (la distancia, V.4, la reemplaza), #22 distritos de las parcelas (se obtiene de los polígonos en la entrevista o visita), #23 RNCA.

### Bloque II. Ruta al mercado (pregunta de ruta y secciones A, B y C)

| ID | Pregunta | Tipo | Origen | Piloto |
|---|---|---|---|---|
| II.1 | **¿Cómo vende la organización la mayor parte de su producción?** Exporta directamente (→ A) / Vende a una empresa exportadora nacional (→ B) / Vende a otra cooperativa o central que exporta (→ B) / Vende a un intermediario o acopiador (→ B) / Vende solo en el mercado nacional, para consumo interno (→ C) | Opción única **con ruta** | #9 (reordenada) | R |

**Sección II-A. Exporta directamente (4)**

| ID | Pregunta | Tipo | Origen | Piloto |
|---|---|---|---|---|
| A.1 | Del total exportado, ¿qué % se destina a la Unión Europea? | Opción única (tramos) | #10 | R |
| A.2 | ¿Cuáles son sus tres principales países de destino? Alemania / Bélgica / Países Bajos / Francia / Italia / España / Otro país de la UE / Estados Unidos / Japón / China u otro país de Asia / Otro | Casillas (máx. 3) | #12 (la cuadrícula de 12 filas pasa a una pregunta) | Rc (los 3 primeros lugares) |
| A.3 | Años consecutivos exportando a la UE: No exporta a la UE / 1 / 2 / 3 / 4 o más | **Opción única** (hoy casillas y falta el 3) | #45 | Rc |
| A.4 | N.º de compradores europeos activos: Ninguno / 1 / 2 / 3 o más | **Opción única** | #31 | Rc |

**Sección II-B. Exporta a través de un tercero (2)**

| ID | Pregunta | Tipo | Origen | Piloto |
|---|---|---|---|---|
| B.1 | ¿Sabe si su comprador destina el producto a la Unión Europea? Sí, todo o la mayor parte / Sí, una parte / No / No sabe | Opción única | #11 | R |
| B.2 | ¿Quién es su comprador principal? (nombre de la empresa o cooperativa; opcional) | Texto | Versión anterior del formulario | C |

**Sección II-C. No exporta (1)**

| ID | Pregunta | Tipo | Origen | Piloto |
|---|---|---|---|---|
| C.1 | ¿La organización ha exportado antes o planea hacerlo? Nunca ha exportado ni lo planea / Planea exportar en los próximos 3 años / Exportaba y dejó de hacerlo por requisitos o costos de cumplimiento / Exportaba y dejó de hacerlo por otros motivos | Opción única | Nueva | C |

*C.1 permite ver si los requisitos europeos están dejando fuera del mercado a organizaciones pequeñas, uno de los efectos que más interesan del Pacto Verde.*

### Bloque III. Desempeño comercial (11, todas)

Texto introductorio de la sección: «En este bloque, "último año" es la última campaña cerrada. Use kilogramos y soles; si su registro está en quintales, multiplique por 46.»

| ID | Pregunta | Tipo | Origen | Piloto |
|---|---|---|---|---|
| III.1 | Producto principal que reportará en este bloque: Café verde / Cacao en grano / Otro | Opción única | #25 | R |
| III.2 | Volumen **total vendido** en el último año (kg) | Texto (número) | #27 (antes, solo lo exportado) | Rc para A; C para B y C |
| III.3 | Volumen total vendido hace tres años (kg) | Texto (número) | #28 | Rc para A; C para B y C |
| III.4 | Del volumen vendido en el último año, ¿qué % se exportó (directamente o a través de un tercero)? 0 % / 1 a 24 % / … / 75 a 100 % / No sabe | Opción única | Nueva (antes iba dentro de #27) | Rc |
| III.5 | Precio promedio pagado al socio en el último año (S/ por kg) | Texto (número) | #33 + #34 (se fija la unidad y la moneda) | Rc |
| III.6 | Precio promedio pagado al socio hace tres años (S/ por kg) | Texto (número) | #37 + #38 | Rc |
| III.7 | Ingresos totales por ventas en el último año: menos de S/ 500 mil / S/ 0,5 a 2 millones / S/ 2 a 10 millones / S/ 10 a 50 millones / más de S/ 50 millones / No sabe | Opción única | #29 + #30 (antes, solo exportación a la UE) | C |
| III.8 | En el último año, ¿algún comprador pagó una prima o precio adicional por trazabilidad, certificación u otro requisito ambiental o social? No / Sí, por trazabilidad o EUDR / Sí, por certificación (orgánico, comercio justo u otra) / Sí, por otro requisito / No sabe | Casillas | #35 (ampliada) | Rc |
| III.9 | En los últimos dos años, ¿algún lote fue rechazado u observado por un comprador por alguno de estos motivos? Trazabilidad o geolocalización / Deforestación / Residuos de plaguicidas / Cadmio u otros contaminantes / Certificación / Ninguno / No sabe | Casillas | #39 + #130 | Rc |
| III.10 | En los últimos dos años, ¿ha perdido algún comprador o contrato por no cumplir requisitos ambientales o de sostenibilidad? Sí / No / No sabe | Opción única | #41 (se quita «europeo») | R |
| III.11 | En los últimos dos años, ¿los requisitos europeos han cambiado el destino de sus ventas? No / Sí, vendemos más fuera de la UE / Sí, vendemos más en el mercado nacional / Sí, vendemos más a la UE / No sabe | Opción única | #42 + #43 | Rc |

### Bloque IV. Conocimiento de las exigencias europeas (3, todas)

| ID | Pregunta | Tipo | Pilar | Origen | Piloto |
|---|---|---|---|---|---|
| IV.1 | ¿Qué exigencias europeas sabe la organización que la afectan o afectarán en los próximos años? Reglamento de productos libres de deforestación (EUDR) / Límites de residuos de plaguicidas y contaminantes (cadmio) / Reporte de sostenibilidad o debida diligencia de los compradores (CSRD, CSDDD) / Huella de carbono o declaraciones ambientales / Envases y embalajes / Reglamento de producción orgánica / Ninguna | Casillas | Transversal | Nueva | C |
| IV.2 | Sobre el EUDR: No ha oído hablar de él / Ha oído, pero no conoce los requisitos / Conoce los requisitos en general / Sabe en detalle qué información debe entregar a su comprador | Opción única | P1 | #49 + #50 (reformulada) | Rc |
| IV.3 | ¿Cree que su certificación vigente ya cubre lo que exige el EUDR? Sí, totalmente / Sí, en parte / No, son cosas distintas / No tiene certificación / No sabe | Opción única | P1 | #114 (corregida: decía «Pacto Verde») | Rc |

---

### Pilar 1. Deforestación y trazabilidad, EUDR (16)

| ID | Pregunta | Tipo | Origen | Piloto |
|---|---|---|---|---|
| P1.1 | ¿Conoce la categoría de riesgo que la UE asigna al Perú? | Opción única | #78 | R |
| P1.2 | % de socios con parcela geolocalizada | **Opción única** (tramos) | #52 | Rc |
| P1.3 | De las parcelas de más de 4 ha, % con polígono | Opción única | #53 | R |
| P1.4 | **Grado de implementación** (0 a 4): (a) procedimiento escrito de debida diligencia; (b) vínculo entre el lote vendido y las parcelas de origen; (c) política de no deforestación con metas y plazos | Cuadrícula (3 filas) | #80 (2 filas) + #51 (fila 2) | R |
| P1.5 | ¿Se mezclan lotes de distinto origen sin registro de parcelas? | Opción única | #56 | R |
| P1.6 | % del volumen que viene de proveedores externos (no socios); cambiar «No exporta» por «No compra a terceros» | Opción única | #58 | R |
| P1.7 | Si compra a proveedores externos: ¿registra nombre, cantidad y origen? | Opción única (condicional) | #59 | R |
| P1.8 | ¿Se verificó pérdida de bosque después del 31-12-2020 en las parcelas? | Opción única | #73 | R |
| P1.9 | Fuente o herramienta de la verificación | Casillas (condicional) | #74 | R |
| P1.10 | ¿Se han detectado alertas de deforestación en parcelas de socios? | Opción única | #79 | R |
| P1.11 | Desde 2021, ¿sobre qué terreno renovaron o ampliaron cultivos? | Casillas | #76 | R |
| P1.12 | % de socios con título de propiedad o posesión reconocida | **Opción única** | #60 | Rc |
| P1.13 | ¿Hay parcelas superpuestas a áreas protegidas, reservas o territorios indígenas sin sanear? | Opción única | #61 | R |
| P1.14 | Consentimiento libre, previo e informado (CLPI), cuando corresponde | Opción única | #70 | R |
| P1.15 | ¿Ha entregado a su comprador la información para la declaración de diligencia debida? | Opción única | #82 | R |
| P1.16 | ¿Hay un responsable del cumplimiento EUDR, de los datos y de la trazabilidad? No / Como función adicional / Dedicado | Opción única | #84 + #97 | Rc |

Se eliminan del EUDR (pasan a la entrevista o salen): #17 (pérdida de bosque en el perfil, que repite la P1.8), #47 y #48, #51 fila 1 (repite la P1.2), #54 quién levantó los datos (va a la entrevista), #55 frecuencia de actualización, #63 desarrollo alternativo, #67 derechos de terceros, #68 obligaciones tributarias, #72 OEFA, #77 monitoreo satelital (repite P1.8 a P1.10), #81 priorización de riesgos, #83 plan de riesgos, #86 revisión del plan, #87 reporte de debida diligencia (pasa a P2.4), #88 presupuesto EUDR (pasa a P7.1), #115 «certificación EUDR» ofrecida, #116 asesoría específica.

### Pilar 2. Debida diligencia y exigencias de los compradores, CSRD/CSDDD (5)

Es la vía principal por la que el Pacto Verde llega a la organización, también a la que no exporta.

| ID | Pregunta | Tipo | Origen | Piloto |
|---|---|---|---|---|
| P2.1 | **En los últimos dos años, ¿qué le han solicitado sus compradores?** Filas: (a) geolocalización o trazabilidad; (b) evaluación de riesgo de deforestación; (c) huella de carbono; (d) análisis de residuos de plaguicidas o cadmio; (e) información sobre condiciones laborales o derechos humanos; (f) cuestionario o reporte de sostenibilidad; (g) requisitos de envases; (h) certificación de terceros. Columnas: No / De manera informal / Por escrito (documento o cuestionario) / Como cláusula de contrato o condición de compra | Cuadrícula (8 filas) | #98 + #101 + #102 + #104 | Rc parcial (filas a, b, f, h); C para c, d, e, g |
| P2.2 | ¿Algún comprador ofrece financiamiento o asistencia técnica condicionada a cumplir estos requisitos? | Opción única | #99 (se quita «europeo») | R |
| P2.3 | Riesgo percibido de perder compradores si no cumple a tiempo | Opción única | #100 | R |
| P2.4 | **Grado de implementación** (0 a 4): (a) verificación de condiciones laborales en finca (no trabajo infantil, seguridad social); (b) evaluación de riesgos de derechos humanos en la cadena; (c) mecanismo de quejas para socios y trabajadores; (d) política anticorrupción; (e) reporte de sostenibilidad con indicadores ambientales y sociales | Cuadrícula (5 filas) | #62, nueva, #141, #69, #125 + #126 + #87 | Rc para a, d, e; C para b, c |
| P2.5 | % de trabajadores de la organización con contrato, planilla o seguridad social | **Opción única** | #134 | Rc |

### Pilar 3. Clima (4)

| ID | Pregunta | Tipo | Origen | Piloto |
|---|---|---|---|---|
| P3.1 | Cálculo de la huella de carbono (alcances 1 y 2), 0 a 4 | Escala | #122 | Rc |
| P3.2 | Herramienta utilizada | Opción única (condicional) | #123 | R |
| P3.3 | % de la energía consumida que viene de fuentes renovables | **Opción única** | #142 | Rc |
| P3.4 | % de la superficie de café o cacao bajo sistemas agroforestales o con sombra | Opción única | #75 | R |

Se elimina #124 (alcance 3): casi ninguna organización lo calcula y no aporta variación.

### Pilar 4. De la granja a la mesa (5)

| ID | Pregunta | Tipo | Origen | Piloto |
|---|---|---|---|---|
| P4.1 | ¿Promueve entre sus socios la reducción o sustitución de plaguicidas y fertilizantes sintéticos (bioinsumos, manejo integrado de plagas, abonos orgánicos)? 0 = No · 1 = Aislado · 2 = Programa con parte de los socios · 3 = Con la mayoría · 4 = Con metas y seguimiento documentado | Escala | Nueva | C |
| P4.2 | % de la superficie de los socios con producción orgánica certificada | Opción única (tramos) | Nueva | C |
| P4.3 | ¿Registra el origen de los insumos (fertilizantes, plaguicidas, empaques)? | Opción única | #57 | R |
| P4.4 | Monitoreo de residuos de plaguicidas frente a los límites de la UE | Opción única | #128 | R |
| P4.5 | ¿Mide el cadmio en los granos de cacao? (solo si trabaja cacao) | Opción única | #129 | R |

### Pilar 5. Biodiversidad y agua (5)

| ID | Pregunta | Tipo | Origen | Piloto |
|---|---|---|---|---|
| P5.1 | ¿Se conservan áreas de bosque o vegetación natural en las parcelas por acuerdo, regla interna o programa (franjas ribereñas, corredores, bosque remanente)? No / Voluntario sin registro / Con acuerdo o regla documentada / Con acuerdo y monitoreo / No sabe | Opción única | Nueva | C |
| P5.2 | ¿Hay parcelas dentro de la faja marginal de ríos, quebradas o lagunas? | Opción única | #66 | R |
| P5.3 | ¿Los socios tienen autorización de uso de agua, cuando corresponde? | Opción única | #64 | R |
| P5.4 | ¿El tratamiento de aguas residuales del beneficio cumple lo exigido por la autoridad? | Opción única | #65 | R |
| P5.5 | ¿Tiene autorizaciones ambientales vigentes para su planta y actividad? | Opción única | #71 | R |

### Pilar 6. Economía circular y envases (2)

| ID | Pregunta | Tipo | Origen | Piloto |
|---|---|---|---|---|
| P6.1 | Gestión de residuos y subproductos del beneficio (compostaje, pulpa, cáscara, reutilización de agua), 0 a 4 | Escala | #127 + #143 | Rc |
| P6.2 | Tipo de saco de exportación o de venta que usa principalmente | Opción única | #131 | R |

Se elimina #132 (FSC en sacos): baja pertinencia. Este pilar es pequeño a propósito, porque la exigencia europea sobre envases recae sobre todo en el importador.

### Pilar 7. Financiamiento de la transición (6)

| ID | Pregunta | Tipo | Origen | Piloto |
|---|---|---|---|---|
| P7.1 | Costo estimado de adecuarse a las exigencias europeas (EUDR, certificaciones y otras) frente al presupuesto anual | Opción única | #109 (ampliada) | Rc |
| P7.2 | Inversión en adecuación en el último año: Nada / menos de S/ 20 mil / S/ 20 a 100 mil / S/ 100 a 500 mil / más de S/ 500 mil / No sabe | Opción única | #139 + #140 | Rc |
| P7.3 | ¿Quién asumió el costo de la georreferenciación, los sistemas y las certificaciones? | Casillas | #111 | R |
| P7.4 | ¿Qué fuentes ha usado o gestionado para financiar la adecuación? Recursos propios / Crédito convencional / Financiamiento verde o de impacto recibido / Financiamiento verde solicitado y no obtenido / Cooperación o ONG / Programa público / Comprador / Ninguna todavía | Casillas | #46 + #112 | Rc |
| P7.5 | ¿Existe riesgo de que el costo se traslade a un menor precio pagado al socio? | Opción única | #113 | R |
| P7.6 | Actores con los que tiene contacto o apoyo activo | Casillas | #117 | R |

Se eliminan: #110 (costo en texto libre), #118, #119 y #121 (repiten la P7.6), #120 (por qué no contactó a ciertos actores: va a la entrevista), #133 acceso a crédito de los socios.

### Bloque V. Capacidades habilitantes (7, todas)

| ID | Pregunta | Tipo | Origen | Piloto |
|---|---|---|---|---|
| V.1 | Capacidad técnica de verificación en campo | Opción única | #18 | R |
| V.2 | Base de datos que vincula socio, parcela, lote y volumen | Opción única | #89 | R |
| V.3 | Conectividad a internet | Opción única | #92 | R |
| V.4 | Distancia entre las parcelas más alejadas y el centro de acopio | Opción única | #15 | R |
| V.5 | ¿Se han hecho asambleas o reuniones con los socios sobre las exigencias europeas (no solo con la directiva)? 0 a 4 | Escala | #105 (ampliada) | Rc |
| V.6 | Mecanismo para que los socios entreguen la información de su parcela | Opción única | #107 | R |
| V.7 | ¿El personal recibió capacitación formal sobre exigencias europeas (EUDR, trazabilidad, sostenibilidad)? No / Hace más de 12 meses / Sí, en los últimos 12 meses | Opción única | #85 (ampliada) | Rc |

Se eliminan: #90 (tipo de software), #91, #93, #94 a #96 (respaldo de datos), #106, #108 (rotación de la directiva), #135 a #138 (otros indicadores de la Parte 9).

### Cierre (4)

| ID | Pregunta | Tipo | Origen | Piloto |
|---|---|---|---|---|
| Z.1 | Disponibilidad para la entrevista posterior | Opción única con ruta | #144 | R |
| Z.2 | Nombre y cargo de contacto | Texto | #145 | R |
| Z.3 | Teléfono o WhatsApp | Texto | #146 | R |
| Z.4 | Correo electrónico | Texto | #147 | R |

Se elimina #148 (franja horaria): se coordina al contactar.

---

## 4. Conteo

| Bloque | Preguntas | Respuestas (con filas) |
|---|---|---|
| Consentimiento | 1 | 1 |
| I. Perfil | 12 | 14 |
| II. Ruta (pregunta + A, B o C) | 1 + 4 / 2 / 1 | 5 / 3 / 2 |
| III. Desempeño | 11 | 11 |
| IV. Conocimiento | 3 | 3 |
| P1 EUDR | 16 | 18 |
| P2 Debida diligencia y compradores | 5 | 16 |
| P3 Clima | 4 | 4 |
| P4 De la granja a la mesa | 5 | 5 |
| P5 Biodiversidad y agua | 5 | 5 |
| P6 Circular y envases | 2 | 2 |
| P7 Financiamiento | 6 | 6 |
| V. Capacidades | 7 | 7 |
| Cierre | 4 | 4 |
| **Total en el formulario** | **89** | |
| **Lo que ve una organización (ruta A, sin condicionales)** | **86** | **~101** |

## 5. Índice: propuesta de pesos (para discutir)

El índice deja de ser «70 % EUDR y 30 % Pacto Verde» y pasa a ser un índice del Pacto Verde con siete pilares:

| Pilar | Peso sugerido | Razón |
|---|---|---|
| P1 Deforestación y trazabilidad (EUDR) | 25 % | Única obligación directa; decide el acceso al mercado |
| P2 Debida diligencia y compradores | 20 % | Principal vía de llegada del resto del Pacto Verde |
| P3 Clima | 15 % | |
| P4 De la granja a la mesa | 15 % | Incluye residuos y cadmio, causas reales de rechazos |
| P5 Biodiversidad y agua | 10 % | |
| P6 Circular y envases | 5 % | Exigencia indirecta y pequeña |
| P7 Financiamiento | 10 % | Capacidad de sostener la transición |

- Las **capacidades habilitantes (V)** no entran al puntaje: se usan para explicar las diferencias entre organizaciones (por ejemplo, si la conectividad o la capacidad de campo explican el puntaje de P1).
- El **perfil y el desempeño (I a III)** son variables de contexto y de resultado, no de puntaje.
- El análisis de sensibilidad de la metodología vigente se mantiene, ahora sobre los pesos de los pilares.

### 5.1 Controles que hace el comprador: dos índices (decisión del equipo, 2026-12-04)

Varias prácticas las puede hacer la organización o su comprador o exportador: la verificación de pérdida de bosque, los análisis de residuos de plaguicidas y los de cadmio. Se calculan **dos índices con los mismos ítems**, que difieren solo en cómo se puntúa «lo hace el comprador»:

| Situación | Índice de preparación (capacidad propia) | Índice de cumplimiento (cadena) |
|---|---|---|
| Lo hace la organización | Puntaje completo | Puntaje completo |
| Lo hace el comprador y la organización **recibe y archiva** los resultados | Parcial (2 de 4) | Completo |
| Lo hace el comprador y la organización los recibe a veces | Parcial (1 de 4) | Completo |
| Lo hace el comprador y la organización **no recibe** los resultados | 0 | Completo |
| Nadie lo hace / No sabe | 0 | 0 |

- La recepción de resultados sale de la pregunta de la Parte 6 «¿la organización recibe los resultados?», agregada con las correcciones del grupo 2.
- Además se reporta la variable **dependencia del comprador**: el número de controles que hace el comprador y no la organización. Es un hallazgo en sí mismo para la política pública.
- El análisis de sensibilidad prueba el puntaje parcial en 0 y en 4.

### 5.2 Canal de venta mixto

La ruta (2A, 2B, 2C) sigue el canal de **mayor volumen** (2.1, opción única). Después, una cuadrícula (2.2) ordena los **demás** canales: segundo y tercero en volumen, uso menor o no lo usa. La cuadrícula no puede decidir la ruta, porque Google Forms solo toma rutas de preguntas de opción única. En 2A se pregunta si los otros compradores nacionales llevan el producto a la UE, y la 2C.1 admite «Exporta una parte menor». Para el análisis, una organización es «mixta» si en la 2.2 marca algún canal distinto de «No lo usa».

### 5.3 Verificación de pérdida de bosque

La 5.15 mide **cuánto** se verificó (0 = no se ha verificado o no sabe, 1 = una parte de las parcelas, 3 = todas sin documentar, 4 = todas y documentado; «la verificó el comprador» se puntúa como en §5.1). Lo **encontrado** (sin casos, casos resueltos, casos sin resolver) va en una pregunta aparte, en la sección «Fuente de la verificación», y se reporta como alerta de riesgo, no como parte del puntaje de preparación.

## 6. Las 3 respuestas piloto

- **Reutilizables tal cual (R) o recodificando (Rc):** unas 65 de las 89 preguntas.
- **A recontactar (C), unas 15 preguntas:** IV.1, P2.1 filas c, d, e y g, P2.4 filas b y c, P4.1, P4.2, P5.1, III.2, III.3 y III.7 (en las rutas B y C) y, según la ruta, B.2 o C.1.
- **Casillas mal configuradas:** si una respuesta piloto marcó varios tramos en una pregunta que pasa a opción única (por ejemplo #52, #60 o #134), se confirma con la organización en el mismo contacto.
- Se puede preparar un mini formulario de recontacto con solo esas preguntas, con la lista exacta por organización según la ruta que siguió cada una.

## 7. Pasos siguientes

1. El equipo valida la estructura de pilares, las rutas y el peso de cada pilar.
2. Revisión de redacción pregunta por pregunta (sobre todo las nuevas).
3. Actualizar `CODIFICACION`, `FORM_A_CAPTURA` y `PUNTAJES` en la Google Sheet para la v3.
4. Construir la v3 como **formulario nuevo** (no editar la v2, para conservar las respuestas piloto con su estructura original).
5. Mini formulario de recontacto para las 3 organizaciones piloto.
6. Actualizar la metodología, la ficha técnica y el script `.gs` del repo.
