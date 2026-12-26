# NEUROBOT — Motor de ejecución seguro (Fase 1)

## Estado
Implementación inicial en rama de trabajo. Límites provisionales, pendientes de calibración con los 300 retos y equipos de bajo rendimiento.

## Arquitectura
- curso.html genera JavaScript Blockly y conserva la evaluación en el hilo principal.
- js/runner.worker.js ejecuta con JS-Interpreter en un Worker dedicado.
- vendor/js-interpreter/acorn_interpreter.js contiene el bundle fijado a un commit upstream.
- El programa interpretado solo recibe enviar, memoria y sensores.
- No recibe referencias al window/document anfitrión, DOM, almacenamiento, red, Blockly ni validadores. El intérprete puede exponer aliases virtuales window/self que representan únicamente su propio objeto global; sus propiedades de navegador y Worker no están disponibles.
- Solo se evalúan ejecuciones completadas; errores, límites y cancelaciones no completan retos.

## Límites iniciales
| Recurso | Valor |
|---|---:|
| Pasos | 100.000 |
| Tiempo | 2.000 ms |
| Lote de pasos | 1.000 |
| Memoria aproximada | 8 MiB |
| Código generado | 100.000 caracteres |
| Salidas | 500 |
| Tamaño por salida | 4.096 caracteres |
| Profundidad de datos | 5 |
| Elementos por lista | 1.000 |
| Claves por objeto | 100 |

El estimador de memoria es aproximado y no mide el heap real. El Worker ejecuta por lotes para permitir cancelación y comprobaciones periódicas. La terminación externa del Worker es la barrera final.

## Compatibilidad
JS-Interpreter implementa JavaScript ES5. Los generadores personalizados que emitían el operador de coalescencia nula se adaptan a una expresión condicional ES5. La compatibilidad de bloques estándar debe comprobarse con la regresión curricular.

## Pruebas
Abrir tests/seguridad.html desde un servidor HTTP local. Incluye ejecución normal, memoria, ausencia de APIs del navegador, bucle infinito, límite de salidas, sintaxis y cancelación. Es un smoke test, no sustituye la regresión de 300 retos ni una auditoría independiente.

## Dependencia y licencia
JS-Interpreter: https://github.com/NeilFraser/JS-Interpreter
Commit upstream: 7577f0e9c6402f59cf0849b45a03e3df92039021
Bundle upstream blob SHA: 553f58e87e0bbf1e45006d3b65f0d328fa302878
Licencia del proyecto: Apache-2.0. El bundle contiene código Acorn con aviso SPDX MIT en su cabecera; revisar avisos y términos de ambos proyectos.

## Pendiente para cerrar Fase 1
- Ejecutar smoke tests en navegadores reales.
- Ejecutar los 300 retos y registrar compatibilidad, pasos, duración y resultados.
- Probar límite de memoria en equipos de bajo rendimiento.
- Probar cancelación durante bucles y al cambiar de reto.
- Revisar generadores de todos los bloques para sintaxis ES5.
- Ejecutar pruebas negativas contra falsos positivos del evaluador.


## Automatización en navegador
El workflow `.github/workflows/seguridad-motor.yml` instala Chromium y Playwright y ejecuta `tests/browser-smoke.cjs` contra `tests/seguridad.html` servido por HTTP local. El job debe completar los 11 casos del smoke test sin errores de página. La ejecución del workflow en GitHub Actions está pendiente de confirmación; la mera presencia del workflow no constituye evidencia de aprobación.

## Auditoría curricular automatizada (alcance actual)
- `tests/regresion-retos.html` carga los diez archivos de temario y comprueba que existan 30 temas y 300 retos, con estructura, pistas y funciones validadoras.
- Cada uno de los 300 validadores se invoca con una entrada neutral y debe terminar sin excepción y devolver un booleano.
- Esta comprobación es una auditoría estructural/de contrato: **no demuestra que una solución Blockly correcta de cada reto produzca el resultado esperado**.
- La regresión funcional completa requiere disponer de una solución de referencia reproducible (workspace XML o JavaScript generado) para cada reto. No se deben inventar esas soluciones ni convertir las pistas en oráculos sin revisión.
- El smoke test de seguridad (11 casos) y esta auditoría curricular se ejecutan en Chromium mediante `tests/browser-smoke.cjs`.

- `tests/regresion-bloques.html` ejecuta 14 patrones representativos (salida/texto, matemáticas, condicionales, bucles, listas, búsqueda/ordenación, texto, memoria y sensores) directamente en el Worker.
- Los 14 patrones no sustituyen fixtures de Blockly generados desde cada uno de los 300 retos; son cobertura representativa del intérprete.

## Auditorías curriculares complementarias
- [Matriz de compatibilidad de los 300 retos](MATRIZ-COMPATIBILIDAD-RETOS.md): categorías, bloques declarados y candidatos ausentes de la toolbox.
- [Auditoría estática de validadores](AUDITORIA-VALIDADORES.md): requisitos de comentarios y comparaciones parciales de separadores.
- Estas auditorías son análisis estáticos; no sustituyen fixtures Blockly de referencia ni regresión funcional individual de los 300 retos.

- [Cruce de bloques candidatos y validadores](CRUCE-BLOQUES-VALIDADORES.md): 32 retos candidatos contrastados con sus validadores; ninguno acredita el tipo de bloque utilizado.
- Blockly queda fijado en `13.5.1` mediante URLs versionadas; la suite Chromium verifica definición, inicialización y generador de los ocho tipos ausentes candidatos.


## Política de tipos de bloque en workspace (capa inicial)
- `js/workspace-policy.js` inspecciona el workspace anfitrión y compara los tipos de bloque con una allowlist explícita; falla de forma cerrada ante workspace o allowlist inválidos.
- `tests/workspace-policy.html` prueba detección positiva/negativa de los ocho tipos candidatos, workspaces mixtos, allowlist ausente y conteo exacto de tipos repetidos.
- `tests/fixtures/workspace-candidates.json` inventaría los 32 retos y 34 asociaciones candidatas sin convertirlas en requisitos obligatorios.
- Esta primitiva **todavía no está conectada al flujo de ejecución**. No usar categorías inferidas desde pistas como allowlist de seguridad: antes hay que definir y revisar los bloques permitidos por reto.
- [Criterios y límites de los fixtures de workspace](WORKSPACE-FIXTURES.md): exige XML real revisado, resultado funcional y casos negativos antes de marcar una referencia curricular como aprobada.


## Estado de verificación actualizado

En el commit 9d6ddb3422ecd24dacc142e5206fab3f96822b91, el workflow Chromium completó con éxito: 11/11 pruebas de seguridad, 300/300 retos y 948 comprobaciones estructurales/contractuales, 14 patrones del Worker, 8 tipos candidatos y generadores Blockly, 20 pruebas de política de workspace, 10 pruebas de tema visual y 17 pruebas dirigidas de endurecimiento de validadores. Las propuestas T16-N4 y T16-N8 también ejecutan y pasan sus validadores, pero permanecen pendientes de aprobación pedagógica humana. Estos resultados no equivalen a 300 soluciones funcionales Blockly ni a calibración de límites en hardware de bajo rendimiento. El estado detallado está en ESTADO-FASE-1.md.
