# Estado de avance — Fase 1 NEUROBOT

**Rama:** feat/fase-1-motor-seguro  
**Última verificación de seguridad:** CI de pull_request 52326172628 aprobado sobre la cabeza de PR f9983c38d3c72edfad3c9a2f6df1838d8d051ce0  
**Estado de integración:** PR #1 abierto como borrador; main no se ha modificado.

## Resumen cuantificado

- **8 de 12 líneas de aceptación completadas**
- **1 de 12 en curso**
- **3 de 12 pendientes**

El porcentaje de completitud de esta lista de trabajo es 66,7 %. No equivale a declarar toda la Fase 1 lista para producción: hay validaciones humanas y de dispositivos pendientes.

## Completadas

1. **Motor aislado en Worker:** ejecución con JS-Interpreter y exposición limitada de funciones/datos al programa.
2. **Pruebas base de seguridad en Chromium:** 11/11 casos aprobados, incluidos límites, errores, cancelación y aislamiento de APIs del navegador.
3. **Integridad curricular estructural:** 300/300 retos inspeccionados; 948 comprobaciones aprobadas. Esto comprueba estructura y contrato de validadores, no una solución funcional Blockly para cada reto.
4. **Patrones representativos del Worker:** 14/14 ejecuciones aprobadas.
5. **Compatibilidad Blockly:** 8/8 tipos candidatos detectados y sus generadores comprobados.
6. **Primitiva de política de workspace:** 20/20 pruebas aprobadas. La política permanece desconectada del flujo de producción.
7. **Tema día/noche:** 10/10 pruebas de preferencia y alternancia aprobadas, incluyendo el curso y Blockly.
8. **Endurecimiento de validadores:** 17/17 pruebas dirigidas aprobadas; cuatro validadores exigen el bloque real nb_comentario y seis comparan el separador canónico exacto.

## En curso

9. **Workspaces de referencia T16-N4 y T16-N8:** ambas propuestas ejecutan en el Worker y satisfacen sus validadores. El harness ahora admite importar XML real con límites y validación posterior; la aprobación pedagógica sigue pendiente y no se han promovido fixtures curriculares.

## Pendientes

10. **Calibración de límites:** medir tiempo y memoria en equipos de bajo rendimiento y ajustar los valores provisionales con evidencia.
11. **Compatibilidad y accesibilidad ampliadas:** revisar contraste, legibilidad y comportamiento en navegadores/dispositivos adicionales.
12. **Evidencia curricular de referencia:** revisar XML real, código generado y pruebas negativas para los retos candidatos (32 retos / 34 asociaciones) y ampliar gradualmente la cobertura funcional. No activar obligatoriedad por inferencia.

## Puerta de liberación

- No activar allowlists curriculares generales hasta contar con evidencia positiva, negativa y decisión pedagógica explícita por reto.
- No fusionar el PR ni modificar main sin autorización expresa.
- El éxito de CI no sustituye revisión pedagógica humana ni calibración de seguridad en equipos reales.


### Nueva cobertura del harness XML

La revisión de workspaces admite archivos XML Blockly de hasta 256 KiB y un máximo de 300 bloques. Un XML importado invalida cualquier aprobación anterior y exige nueva ejecución en el Worker y el validador del reto. XML malformados, vacíos, excesivos o sin bloques válidos se rechazan. La aprobación pedagógica continúa separada del resultado técnico.


### Evidencia del bloque de importación XML (CI Chromium)

- Importación de XML Blockly de referencia: aprobada.
- Al importar, se invalida la aprobación técnica anterior y se exige volver a ejecutar el Worker y el validador.
- XML malformado: rechazado; exportación permanece deshabilitada.
- Límites: 256 KiB por archivo y 300 bloques por workspace.
- Round-trip XML → workspace → Worker/validador: aprobado.
- Aprobación pedagógica: continúa pending-human-review; el harness no convierte la validación técnica en aprobación curricular.

El CI del commit anterior terminó correctamente tanto en push como en pull_request. Se mantuvieron las comprobaciones anteriores: 11/11 seguridad, 300/300 retos y 948 comprobaciones, 17/17 pruebas de endurecimiento, 14 patrones Worker, 30 pruebas de política y 10 pruebas de tema visual.


### Banco inicial de medición del Worker

Se añadió un banco reproducible en Chromium con tres cargas representativas (aritmética, listas y texto/memoria), siete repeticiones por carga y registro de tiempo informado por el Worker y pasos interpretados. El CI comprueba 21 ejecuciones y resultados deterministas. Estas métricas son una línea base de laboratorio: no miden el heap real, no calibran dispositivos de bajo rendimiento y no justifican cambiar los límites provisionales. La calibración permanece pendiente de mediciones en hardware objetivo.


## Bloques 1 y 2 — progresión y desbloqueo de herramientas

**Implementación incorporada en la rama de trabajo:**

- La secuencia de retos es progresiva dentro de cada tema: el primer reto está disponible y cada reto posterior se habilita al superar el anterior.
- El acceso a los temas es independiente. La secuencia de retos se aplica dentro de cada tema y no depende del avance en otros temas.
- Los retos ya superados permanecen accesibles para repaso.
- El progreso se conserva en el navegador mediante `localStorage`, con versión de esquema y normalización de la secuencia. Si el almacenamiento no está disponible, el curso sigue funcionando durante la sesión.
- Las categorías de bloques visibles se derivan de `pista.categorias` del reto actual. Si un reto no contiene esa metadata, se mantiene el catálogo completo para no bloquearlo por ausencia de datos.
- Antes de ejecutar, se comprueba que todos los tipos de bloque del workspace pertenezcan a las categorías disponibles en el reto. Esto también rechaza bloques de categorías no desbloqueadas que se hayan introducido en el workspace mediante XML.
- Se añadieron pruebas de navegador para el desbloqueo inicial, la aprobación del primer reto, persistencia tras recarga, bloqueo de retos posteriores dentro del tema y rechazo de un bloque no disponible introducido por XML.

**Alcance y límites deliberados:**

- El desbloqueo actual es por categoría, no por tipo de bloque individual. Las listas `pista.bloques` son texto pedagógico y no constituyen todavía una especificación inequívoca de tipos Blockly.
- No se convierte una recomendación de bloque en una obligación curricular. Para pasar a allowlists por tipo se requiere la matriz de autorización, XML real y pruebas positivas/negativas por reto, además de revisión pedagógica.
- La progresión guardada en el navegador es una función de experiencia de aprendizaje, no un control de seguridad: el estudiante puede modificar el almacenamiento local. El motor Worker mantiene su aislamiento y no debe confiar en este progreso.
- La validación del workspace se aplica en la interfaz del curso antes de ejecutar; no reemplaza las defensas del Worker ni debe presentarse como una política de seguridad independiente.

**Estado de verificación:** implementación y smoke test añadidos; resultado de CI pendiente de ejecución sobre este commit. No declarar el bloque cerrado hasta que el pipeline finalice sin errores.

- Excepción de integridad curricular: si el validador del reto exige `nb_comentario`, la categoría Notas se incluye aunque la pista histórica no la enumere. Así, el filtrado visual no hace imposible cumplir un requisito ya existente.
- La prueba de tema visual ahora verifica que `aria-label` coincida con el texto visible del botón, sin asumir que la etiqueta siempre menciona el mismo modo.

- Las categorías futuras permanecen visibles con indicador de candado y estado deshabilitado: el estudiante puede reconocer que hay herramientas por descubrir, pero no abrirlas ni ejecutar sus bloques en el reto actual.

### Corrección de smoke test del tema visual
- El CI falló porque el test buscaba el antiguo nombre accesible estático «Cambiar tema visual», mientras el botón expone correctamente su etiqueta visible dinámica (por ejemplo, «🌙 Modo oscuro»).
- Se actualizó el test para localizar el control estable `#themeToggle`; no se cambió el comportamiento del tema.
- El siguiente CI debe confirmar tanto esta corrección como los nuevos casos de progresión.


## Bloques siguientes — validación centralizada y gobernanza curricular

### Bloque 3: política común de workspace y entrada XML
- El curso usa `js/workspace-policy.js` para inspeccionar tipos de bloque y rechazar tipos fuera de las categorías habilitadas antes de generar/ejecutar el programa.
- Se añadió `importAndValidateXml`: valida argumentos, allowlist, raíz XML, tamaño máximo (256 KiB por defecto), número máximo de bloques (300 por defecto) y tipos efectivos tras importar.
- Si el XML no cumple la política o falla la importación, se restaura el workspace previo; no se deja un workspace parcialmente importado.
- La prueba de workspace cubre importación permitida, bloque prohibido con rollback, XML malformado, exceso de bytes y exceso de bloques.
- La pantalla del curso no ofrece actualmente un importador XML de estudiante; el helper establece el único camino reutilizable que deben invocar futuras entradas XML. El harness de referencia conserva su flujo propio de revisión y validación curricular.

### Bloque 4: autorización curricular explícita por reto
- Se añadió `js/challenge-block-policy.js` como registro ejecutable de los 32 candidatos de la matriz.
- Estado actual del registro: 31 `recommended`, 1 `alternative`, 0 `mandatory`, 0 `unresolved`.
- Las recomendaciones y alternativas son asesoramiento y no bloquean soluciones diferentes.
- Una futura entrada `mandatory` solo se acepta si contiene aprobación humana explícita, tipos requeridos y evidencias positivas y negativas. Sin esa documentación, se rechaza la política obligatoria de forma segura.
- El curso consulta esta política junto a la allowlist de categorías. No se ha convertido ningún candidato recomendado en requisito obligatorio.

### Correcciones de CI cerradas
- El test de progresión ahora limpia el progreso solo al inicio de la sesión de prueba, no en cada recarga.
- El smoke test del tema usa el ID estable del botón, sin depender de una etiqueta accesible dinámica.
- El harness de importación XML mantiene la supresión temporal de eventos de Blockly durante 250 ms para evitar que eventos diferidos invaliden la importación recién realizada.
- Estas correcciones quedaron verificadas por el run 52326172628, completado correctamente.

---

## Intervención de diseño de interfaz — diciembre de 2026

Se incorporó una primera dirección visual coherente con NEUROBOT, sin alterar navegación, retos, validadores ni motor:

1. **Portada y selección de temas** (style-index.css, index.html, js/theme.js): fondos neutros, superficies planas, jerarquía tipográfica moderada, numeración 01–03 para niveles, selector de tema sin emoji y adaptación responsive. Se conservaron el nombre NEUROBOT, el contenido curricular y la estructura de pantallas.
2. **Estación Blockly y resultados** (style.css, curso.html): superficies de trabajo neutras, controles textuales Ejecutar/Limpiar/Descargar PNG, jerarquía más discreta y retirada de brillos en el avatar. Los colores propios de las categorías Blockly y los estados semánticos de ejecución se mantienen porque comunican información del programa.

**Verificación técnica del commit f9983c38d3c72edfad3c9a2f6df1838d8d051ce0:**
- Workflow de PR #1, run 52326172628: completado correctamente.
- 11/11 pruebas de seguridad del Worker.
- 300/300 retos y 948 comprobaciones estructurales; 17/17 hardening.
- 30/30 pruebas de política de workspace/XML/gobernanza.
- 10/10 pruebas de tema visual.
- 21/21 ejecuciones del banco de rendimiento; límites sin cambios y calibración aún no realizada.
- Progresión y persistencia aprobadas.
- Accesibilidad estructural: 9 combinaciones de navegador/viewport, 0 infracciones axe detectadas en el alcance configurado y foco de teclado visible.

**Límites de esta verificación:** no equivale a una inspección visual manual de la web publicada. La prueba automatizada excluye el contraste de color y el SVG interno de Blockly; esos puntos siguen pendientes. No se ha validado en dispositivos físicos de bajo rendimiento ni se ha cambiado ningún criterio pedagógico.

La PR continúa en borrador. La rama main permanece intacta y no se ha fusionado.

La extracción final del contenedor de acciones Blockly a la clase `.code-actions` mantiene la misma disposición y no cambia la lógica. Se incorporó después del run 52326172628; el run de PR 52326619265 se está usando para volver a verificar la cabeza actual de la rama.


## Ajuste de navegación y progresión por tema — cierre de diseño

- Los 30 temas quedan disponibles de forma independiente. El avance de un tema ya no bloquea el acceso a otro.
- Al entrar a un tema desde el catálogo, mediante el selector o por URL directa, el editor comienza siempre en el Reto 1.
- La secuencia de retos se conserva dentro de cada tema: un reto posterior solo se habilita al completar el anterior. Los retos ya completados siguen disponibles para repaso.
- La persistencia normaliza el avance de manera independiente para cada tema; un progreso de un tema no elimina ni exige completar el de otro.
- El botón «← Temas» vuelve al catálogo de temas del nivel correspondiente y enfoca el tema desde el que se regresó.
- Se amplió el smoke test para cubrir acceso directo al Tema 6 con progreso de otro tema y progreso previo del propio Tema 6, inicio en Reto 1 y regreso al catálogo.
- Se reparó además la declaración de funciones del test de accesibilidad/cuadrícula, que estaba sintácticamente corrupta en la cabeza anterior de la rama.

**Alcance futuro:** el desbloqueo secuencial entre temas queda expresamente aplazado. Podrá reconsiderarse en una fase posterior, sin afectar la secuencia interna de retos.

**Estado:** cambios incorporados en la rama de trabajo; cierre sujeto al CI de la nueva cabeza. No se fusiona la PR ni se modifica main.


## Actualización — auditoría visual con estados reales

- Commit verificado: `44caf6bc4bcc9b023b4be557e14523d9c1210267`.
- CI de push `52648791270` y CI de pull_request `52648797023`: ambos `completed/success`.
- Artefacto `neurobot-visual-audit`: 42 capturas (12 portada/editor y 30 estados Blockly).
- Matriz Blockly: 5 estados × 2 temas × 3 viewports; aserciones de conexión de bloques, cuadrícula, salida correcta, error y código generado aprobadas.
- La inspección de capturas representativas confirma cuadrícula de puntos y colores semánticos preservados; el editor móvil reorganiza sus controles en vertical.
- Pendiente: cobertura de programas Blockly complejos (listas, bucles, condicionales y composición), además de decidir si el mensaje de error previo debe persistir al cambiar a Pistas. No se convierte esta última observación en defecto sin definir el comportamiento esperado.

**Estado de esta línea:** matriz visual mínima aprobada; cobertura visual/funcional de programas complejos continúa pendiente. PR #1 sigue abierta como borrador y no fusionada. `main` no se ha modificado.


## Siguiente bloque — programas Blockly compuestos

Se incorporó `tests/blockly-workspace-regression.cjs` y su ejecución en el workflow CI. La prueba construye workspaces reales del curso y valida el ciclo completo Blockly → JavaScript generado → Worker aislado en tres patrones: listas y reversa, bucle con acumulador de memoria, y condicional con sensor. Las salidas esperadas son exactas (`[3,2,1]`, `8` y `BAJA`).

**Estado:** implementación incorporada; pendiente CI sobre la nueva cabeza. La evidencia previa de 14 patrones JavaScript no sustituye esta nueva prueba de bloques conectados reales. No se promueve ninguna recomendación curricular a obligatoria.


### Resultado — regresión de programas Blockly compuestos

CI de push `52650981807` y pull_request `52650987798` completados con éxito sobre `da5814a557816624517317ae61c74a7fd228c058`. Resultado: 3/3 workspaces Blockly reales aprobados. Lista/reversa produjo `[3,2,1]`; bucle con acumulador produjo `8`; condicional con sensor produjo `BAJA`. El smoke integral previo también mantuvo 11/11 pruebas de seguridad, 300/300 retos y 948 comprobaciones estructurales, 17/17 hardening, 14/14 patrones Worker, 30/30 pruebas de política y 21/21 mediciones del banco (sin calibrar memoria ni cambiar límites).

La cobertura de programas compuestos queda implementada y aprobada técnicamente en CI. La revisión pedagógica de workspaces de referencia sigue pendiente; no se han convertido recomendaciones en obligatoriedad.


## Cierre de integración — 30 de diciembre de 2026

**PR #1 integrada en main:** [Fase 1: motor de ejecución aislado y controlado](https://github.com/ProyectoxDi/Algoritmos/pull/1). Se fusionó mediante Squash después de comprobar que la PR era mergeable, sin conflictos, y que los checks de build, deploy y chromium-smoke estaban completados correctamente en la cabeza `200d41fcc2a2fa2bf6ed6fc308af96621693f1ff`.

- Commit de integración en `main`: `e73e4983ed8dc9358dcf36aed61353af2a4d3322`.
- CI de push: [52651480305](https://github.com/ProyectoxDi/Algoritmos/actions/runs/52651480305) — success.
- CI de pull request: [52651483640](https://github.com/ProyectoxDi/Algoritmos/actions/runs/52651483640) — success.
- Regresión de workspaces Blockly compuestos: 3/3 aprobados (listas/reversa, bucle/acumulador y condicional/sensor).
- Auditoría visual automatizada: 42 capturas, con cuadrícula de puntos y colores semánticos conservados.

**Decisión curricular conservadora:** 31 recomendaciones, 1 alternativa, 0 tipos obligatorios. No se activa enforcement por tipo. Las propuestas T16-N4/T16-N8 y el resto de candidatos siguen pendientes de revisión humana y evidencia positiva/negativa.

**Pendientes para declarar el producto listo para producción:** calibración de tiempo y memoria real en hardware objetivo; revisión pedagógica de workspaces de referencia; auditoría del SVG interno de Blockly y pruebas con dispositivos físicos/estudiantes. La integración de esta fase técnica no equivale a una aprobación de producción.
