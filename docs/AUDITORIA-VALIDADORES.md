# Auditoría estática de validadores — NEUROBOT

**Base:** feat/fase-1-motor-seguro, commit `893784a85459d299c595ddc8123521053d939fd6`.  
**Alcance:** revisión de las 300 expresiones `validar` de los 30 temas. No modifica validadores ni declara soluciones funcionalmente correctas.

## Hallazgos confirmados

### 1. Cuatro validadores dependen de una cadena de comentario en el código generado

| Reto | Comprobación |
|---|---|
| T1-N7 — Agrega una nota a tu programa | `code.includes("// Nota:")` |
| T25-N1 — Misión 1: Arranque seguro | `code.includes("// Nota:")` |
| T25-N10 — GRAN FINAL: Misión completada | `code.includes("// Nota:")` |
| T30-N10 — LEYENDA: 300 de 300 | `code.includes("// Nota:")` |

**Riesgo:** la búsqueda es textual y no acredita que exista un bloque `nb_comentario` en el workspace. El texto `// Nota:` podría aparecer dentro de un literal de texto generado por otro bloque y satisfacer la condición. La verificación de una nota debe basarse en evidencia estructural del workspace (tipo de bloque), no en una subcadena del JavaScript.

### 2. Tres validadores aceptan una coincidencia parcial del separador

| Reto | Comprobación | Riesgo |
|---|---|---|
| T1-N4 — Separador visual | `String(s[1]).includes("─")` | Acepta cualquier salida que contenga el carácter, aunque tenga contenido adicional. |
| T1-N10 — Desafío: Secuencia de despegue | `String(s[4]).includes("─")` | Mismo criterio parcial para el separador final. |
| T11-N5 — Línea punteada con separadores | `s.every(x => String(x).includes("─"))` | Acepta tres cadenas arbitrarias que contengan el carácter, no necesariamente el separador exacto esperado. |

Los cuatro validadores de la sección anterior también usan `includes` para comprobar el separador en algunos casos, por lo que ambos grupos se solapan. No deben sumarse como hallazgos independientes.

## Recomendación de corrección

1. Pasar al validador metadatos de bloques reales del workspace, por ejemplo un conjunto de tipos de bloque presentes, calculado por la página anfitriona y no por el programa del estudiante.
2. Para los separadores, definir una salida canónica y comparar con igualdad exacta después de una normalización explícita y documentada.
3. Mantener separada la evaluación de resultados de la comprobación de requisitos estructurales: una salida correcta no demuestra por sí sola que se utilizó el bloque pedagógico requerido.
4. Añadir pruebas negativas que intenten satisfacer el requisito con texto literal `"// Nota:"`, texto que solo contenga `─` y salidas con prefijos/sufijos no permitidos.
5. No modificar todavía los 300 validadores en lote: cada cambio debe acompañarse de una prueba positiva y varias negativas específicas del reto.

## Limitaciones

Esta es una revisión estática de las expresiones y de sus patrones de comparación. No demuestra que todos los validadores restantes sean correctos ni que cada reto tenga una solución Blockly válida. Los validadores que comparan salidas con `Number(...)` o `String(...)` pueden ser deliberadamente tolerantes a tipos; cualquier endurecimiento debe preservar las soluciones válidas existentes y probarse con fixtures de referencia.


## Corrección aplicada en la rama de trabajo

Se endurecieron los seis validadores con coincidencia parcial de separadores y los cuatro requisitos de nota identificados. Los cuatro retos que exigen una nota reciben desde el curso anfitrión los tipos reales de bloque presentes en el workspace y exigen nb_comentario; una cadena literal // Nota: ya no satisface el requisito. Los seis validadores de separador comparan con la salida canónica exacta ──────────. La evidencia de tipos se pasa como quinto argumento; los demás validadores conservan sus argumentos anteriores. Se añadieron 17 pruebas dirigidas positivas y negativas a la regresión Chromium. No se establecen allowlists generales ni se modifica el Worker.
