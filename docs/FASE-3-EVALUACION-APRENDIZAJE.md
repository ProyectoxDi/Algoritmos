# Fase 3 — Evaluación del aprendizaje y evidencia de progreso

## Propósito

Ofrecer evidencia formativa útil sin convertir la actividad del estudiante en una calificación automática ni confundir un resultado correcto con dominio conceptual.

## Bloques implementados

1. **Registro local de intentos por reto**
   - Esquema de progreso v2 y migración de la lista de retos completados del esquema v1.
   - Registra intentos aprobados, resultados que requieren revisión y errores de ejecución.
   - Conserva el avance independiente por tema.
   - No inventa intentos históricos durante la migración.

2. **Retroalimentación contextual**
   - Distingue un programa que terminó pero no alcanzó el objetivo de un error técnico de ejecución.
   - Reutiliza objetivo, pasos y consejo de cada reto.
   - Se limpia al navegar entre retos para no mostrar contexto obsoleto.
   - No prescribe una única estructura de bloques ni revela una solución única.

3. **Comprobación de alternativas Blockly de extremo a extremo**
   - La regresión del navegador construye y ejecuta programas reales en el Worker seguro.
   - T16-N4: verifica una solución explícita con cuatro elementos que no utiliza `lists_repeat`.
   - T16-N8: verifica una solución que conserva la lista original y emite una lista invertida nueva sin utilizar `lists_reverse`.
   - Ambos casos deben superar el validador curricular del reto; no basta con comparar XML ni JavaScript generado.

4. **Privacidad y límites**
   - El progreso se guarda localmente y solo contiene claves de retos, contadores y último resultado.
   - No se guardan XML, código, salidas ni identificadores personales.
   - Los contadores describen actividad, no rendimiento individual ni dominio.
   - El almacenamiento local puede borrarse o alterarse y no constituye evidencia institucional.

## Criterios de evaluación

- Un intento se registra únicamente después de una ejecución que llega a la evaluación curricular, o cuando el Worker devuelve un error de ejecución.
- Las validaciones previas de política del workspace no se contabilizan como intentos.
- Un resultado aprobado marca el reto como completado, pero no certifica comprensión ni transferencia.
- Las alternativas se aceptan si satisfacen el validador existente. No se introducen restricciones por forma, tipo de bloque o igualdad de XML.
- No se asignan niveles de dominio, notas, insignias de maestría ni recomendaciones adaptativas sin criterios pedagógicos definidos y revisados por personas autorizadas.

## Verificación automatizada

El workflow `Seguridad del motor` ejecuta:

- `tests/learning-progress.cjs`
- `tests/learning-feedback.cjs`
- `tests/blockly-workspace-regression.cjs`
- `tests/browser-smoke.cjs`
- Pruebas de accesibilidad y compatibilidad Chromium, Firefox y WebKit.

La regresión Blockly incluye tres programas funcionales existentes y dos alternativas curriculares construidas en Blockly, ejecutadas en el Worker aislado y contrastadas con los validadores T16-N4 y T16-N8.

## Pendientes que requieren evidencia o decisión humana

- Revisar los mensajes y criterios de retroalimentación con docentes y estudiantes.
- Definir, con aprobación pedagógica, qué evidencia adicional sería válida para hablar de dominio o transferencia.
- Realizar pruebas de usabilidad y aprendizaje con estudiantes bajo el protocolo institucional correspondiente.
- Definir retención, consentimiento y gobierno de datos antes de cualquier analítica centralizada.
- Revisar XML auténticos y alternativas docentes para ampliar la cobertura curricular. Las propuestas generadas no sustituyen esos originales.

## Estado

La instrumentación técnica de intentos, retroalimentación básica y comprobación de dos alternativas curriculares está implementada. La evaluación pedagógica con usuarios, la definición de dominio y la aprobación curricular humana siguen pendientes. Por tanto, esta fase puede considerarse técnicamente implementada en su alcance actual, pero no validada pedagógicamente ni cerrada en términos de impacto de aprendizaje.
