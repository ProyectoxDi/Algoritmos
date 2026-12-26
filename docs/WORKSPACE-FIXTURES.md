# Fixtures y política de workspace Blockly — NEUROBOT

## Alcance de esta entrega

Se añade una primera capa técnica para inspeccionar el workspace real y contrastar sus tipos de bloque con una allowlist explícita:

- `js/workspace-policy.js`: extrae tipos, cantidad, bloques deshabilitados y evidencia mínima del workspace; rechaza workspace inválido o allowlist ausente/mal formada.
- `tests/workspace-policy.html`: pruebas positivas y negativas con bloques Blockly reales.
- `tests/fixtures/workspace-candidates.json`: inventario de los 32 retos candidatos y sus 34 asociaciones a tipos, sin declarar que el bloque sea obligatorio.

## Límite importante

Estas pruebas crean workspaces sintéticos con bloques aislados para verificar detección y política. **No son soluciones de referencia de los retos** y no certifican que un reto pueda resolverse. No se han inventado conexiones, valores ni algoritmos que no estén respaldados por una solución validada.

La política es una primitiva técnica y todavía **no se conecta a `ejecutarCodigo()`**. Las categorías visibles de la interfaz se infieren en parte de pistas y texto; no son una fuente suficientemente autoritativa para construir una allowlist obligatoria por reto. Conectar una lista incompleta podría bloquear soluciones legítimas o permitir bloques no previstos.

## Casos cubiertos por la prueba

- Cada uno de los ocho tipos candidatos pasa cuando está expresamente permitido.
- Cada uno se detecta como prohibido cuando se omite de la allowlist.
- Un workspace mixto detecta el tipo extra no permitido.
- Una allowlist ausente y un workspace inválido fallan de forma cerrada.
- El conteo de tipos repetidos coincide con los bloques reales del workspace.

## Verificación automatizada

La ejecución Chromium del commit `228cd31469c668ac0fafbbae01ade08fffaed7ee` aprobó **20/20 pruebas** de evidencia y allowlist. El job también mantuvo aprobadas las 11 pruebas de seguridad, las 931 comprobaciones estructurales de los 300 retos, los 14 patrones del Worker y los 8 generadores candidatos de Blockly.

Esta aprobación cubre la primitiva de inspección y la detección de tipos en workspaces sintéticos. No equivale a fixtures curriculares de referencia ni a una activación de la política en producción.

## Criterio para fixtures curriculares reales

Para convertir una entrada del inventario en fixture de referencia deben reunirse, por reto:

1. XML Blockly exportado desde un workspace real y revisado.
2. Solución esperada revisada por el contenido del reto, no inferida solo de su título.
3. JavaScript generado por la versión fijada de Blockly.
4. Resultado esperado (salidas y memoria) validado contra el validador actual.
5. Caso negativo: retirar o sustituir el bloque candidato y comprobar si el reto debe aceptar una solución alternativa o exigir la operación pedagógica.
6. Aprobación explícita de si el tipo es obligatorio, recomendado o solo una alternativa.

Hasta completar esa revisión, `requirement: "candidate"` en el manifiesto es deliberadamente no vinculante.
