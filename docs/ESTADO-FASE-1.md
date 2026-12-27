# Estado de avance — Fase 1 NEUROBOT

**Rama:** feat/fase-1-motor-seguro  
**Última verificación:** commit c06afaf577a103ee86e367c42197fa0eef0efb3b; CI push y pull_request aprobados  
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

El CI del commit anterior terminó correctamente tanto en push como en pull_request. Se mantuvieron las comprobaciones anteriores: 11/11 seguridad, 300/300 retos y 948 comprobaciones, 17/17 pruebas de endurecimiento, 14 patrones Worker, 20 pruebas de política y 10 pruebas de tema visual.


### Banco inicial de medición del Worker

Se añadió un banco reproducible en Chromium con tres cargas representativas (aritmética, listas y texto/memoria), siete repeticiones por carga y registro de tiempo informado por el Worker y pasos interpretados. El CI comprueba 21 ejecuciones y resultados deterministas. Estas métricas son una línea base de laboratorio: no miden el heap real, no calibran dispositivos de bajo rendimiento y no justifican cambiar los límites provisionales. La calibración permanece pendiente de mediciones en hardware objetivo.


## Bloques 1 y 2 — progresión y desbloqueo de herramientas

**Implementación incorporada en la rama de trabajo:**

- La secuencia de retos es progresiva dentro de cada tema: el primer reto está disponible y cada reto posterior se habilita al superar el anterior.
- Los temas también avanzan en secuencia: un tema nuevo se habilita cuando se han superado todos los retos del tema anterior.
- Los retos ya superados permanecen accesibles para repaso.
- El progreso se conserva en el navegador mediante `localStorage`, con versión de esquema y normalización de la secuencia. Si el almacenamiento no está disponible, el curso sigue funcionando durante la sesión.
- Las categorías de bloques visibles se derivan de `pista.categorias` del reto actual. Si un reto no contiene esa metadata, se mantiene el catálogo completo para no bloquearlo por ausencia de datos.
- Antes de ejecutar, se comprueba que todos los tipos de bloque del workspace pertenezcan a las categorías disponibles en el reto. Esto también rechaza bloques de categorías no desbloqueadas que se hayan introducido en el workspace mediante XML.
- Se añadieron pruebas de navegador para el desbloqueo inicial, la aprobación del primer reto, persistencia tras recarga, bloqueo de retos/temas posteriores y rechazo de un bloque no disponible introducido por XML.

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

### Verificación pendiente
- El CI anterior alcanzó la sección de progresión y falló porque el propio test borraba el progreso en cada recarga mediante `addInitScript`; se corrigió para limpiar solo al inicio de la sesión de prueba.
- También se corrigió el selector del smoke test del tema visual para usar el ID estable del botón, después de que cambiara su etiqueta accesible dinámica.
- El pipeline del commit actual debe confirmar la regresión completa, las pruebas XML/política y los tests de progresión. No declarar estos bloques cerrados hasta que el run termine en verde.

- El CI detectó una liberación prematura de la supresión de eventos en el harness XML: se desactivaba dentro del bloque de importación antes del turno diferido. Se eliminó esa liberación; ahora el estado se mantiene protegido hasta el callback de limpieza del siguiente turno.
