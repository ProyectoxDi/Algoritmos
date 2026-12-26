# Cruce de bloques candidatos y validadores — NEUROBOT

**Base:** rama `feat/fase-1-motor-seguro`; revisión de los diez archivos `temario_*.js` y la matriz curricular.  
**Objetivo:** determinar si los validadores de los retos candidatos exigen el uso del bloque ausente o solo comprueban el resultado.

## Resultado principal

Los validadores de los **32 retos candidatos** comprueban resultados y, en algunos casos, valores de memoria. **Ninguno comprueba qué tipo de bloque Blockly se utilizó.** Por tanto, no se puede usar el validador actual como prueba de que un bloque ausente sea obligatorio.

Esto no significa que el bloque sea innecesario pedagógicamente: varios objetivos y pasos sí enseñan explícitamente una operación de lista o texto. Significa que la evaluación actual acepta cualquier programa que produzca el resultado esperado, aunque utilice un algoritmo alternativo.

## Matriz reto → bloque candidato → validador

| Reto | Objetivo | Bloque(s) candidato(s) | Qué verifica el validador |
|---|---|---|---|
| T16-N4 | Lista repetida | `lists_repeat` | comprueba memoria.a; comprueba tipo array; exige 1 salida(s); usa every() para comprobar colección |
| T16-N8 | Invertir una lista | `lists_reverse` | comprueba memoria.a; comprueba tipo array; exige 1 salida(s); compara elementos concretos de la salida |
| T18-N4 | Imprimir al revés | `lists_reverse` | comprueba memoria.a; comprueba tipo array; exige 3 salida(s); compara el valor numérico de la primera salida |
| T18-N5 | Suma rápida con bloque | `math_on_list` | comprueba memoria.a; comprueba tipo array; exige 1 salida(s); compara el valor numérico de la primera salida |
| T18-N6 | Promedio de una lista | `math_on_list` | comprueba memoria.a; comprueba tipo array; exige 1 salida(s); compara el valor numérico de la primera salida |
| T18-N7 | Valor máximo | `math_on_list` | comprueba memoria.a; comprueba tipo array; exige 1 salida(s); compara el valor numérico de la primera salida |
| T18-N8 | Valor mínimo | `math_on_list` | comprueba memoria.a; comprueba tipo array; exige 1 salida(s); compara el valor numérico de la primera salida |
| T20-N9 | Invertir una lista ya ordenada | `lists_reverse` | comprueba tipo array; exige 1 salida(s); compara elementos concretos de la salida |
| T21-N1 | Separar texto en lista | `lists_split` | comprueba memoria.a; comprueba tipo array; exige 1 salida(s) |
| T22-N1 | Los dos primeros elementos | `lists_getSublist` | comprueba tipo array; exige 1 salida(s); compara elementos concretos de la salida |
| T22-N5 | Longitud de una sublista | `lists_getSublist` | exige 1 salida(s); compara el valor numérico de la primera salida |
| T22-N6 | Sumar solo una parte | `lists_getSublist` | exige 1 salida(s); compara el valor numérico de la primera salida |
| T22-N7 | Sublista de textos | `lists_getSublist` | comprueba tipo array; exige 1 salida(s); compara elementos concretos de la salida |
| T22-N8 | Sublista invertida | `lists_reverse`, `lists_getSublist` | comprueba tipo array; exige 1 salida(s); compara elementos concretos de la salida |
| T22-N9 | Unir una sublista en texto | `lists_getSublist` | exige 1 salida(s); compara el texto de la primera salida |
| T22-N10 | Desafío: Top 2 de puntajes | `lists_getSublist` | comprueba tipo array; exige 1 salida(s); compara elementos concretos de la salida |
| T23-N1 | Primera letra | `text_charAt` | exige 1 salida(s); compara el texto de la primera salida |
| T23-N2 | Última letra | `text_charAt` | exige 1 salida(s); compara el texto de la primera salida |
| T23-N3 | Letra en posición #3 | `text_charAt` | exige 1 salida(s); compara el texto de la primera salida |
| T23-N4 | Cortar una subcadena | `text_getSubstring` | exige 1 salida(s); compara el texto de la primera salida |
| T23-N5 | Segunda mitad de una palabra | `text_getSubstring` | exige 1 salida(s); compara el texto de la primera salida |
| T23-N6 | Buscar una palabra dentro de otra | `text_indexOf` | exige 1 salida(s); compara el valor numérico de la primera salida |
| T23-N7 | Buscar texto que no está | `text_indexOf` | exige 1 salida(s); compara el valor numérico de la primera salida |
| T23-N8 | Detectar si contiene una palabra | `text_indexOf` | exige 1 salida(s); compara el texto de la primera salida |
| T23-N9 | Primera letra en mayúscula | `text_charAt` | exige 1 salida(s); compara el texto de la primera salida |
| T23-N10 | Desafío: Iniciales de un nombre | `text_charAt` | exige 1 salida(s); compara el texto de la primera salida |
| T26-N5 | Ocultar parte de un código | `text_getSubstring` | exige 1 salida(s); compara el texto de la primera salida |
| T26-N6 | Detectar palíndromo de 3 letras | `text_charAt` | exige 1 salida(s); compara el texto de la primera salida |
| T26-N10 | Desafío: Etiqueta de iniciales en mayúscula | `text_charAt` | exige 1 salida(s); compara el texto de la primera salida |
| T28-N1 | Media aritmética | `math_on_list` | exige 1 salida(s); compara el valor numérico de la primera salida |
| T28-N2 | Mediana con bloque directo | `math_on_list` | exige 1 salida(s); compara el valor numérico de la primera salida |
| T30-N8 | Sublista y promedio | `lists_getSublist`, `math_on_list` | exige 1 salida(s); compara el valor numérico de la primera salida |

## Ajustes de precisión aplicados a la matriz anterior

Se corrigieron cuatro inferencias para no sobreestimar dependencias:

- **T2-N3 — Todo en mayúsculas:** eliminado `text_charAt`; convertir una cadena completa a mayúsculas no requiere extraer caracteres.
- **T23-N5 — Segunda mitad de una palabra:** se conserva `text_getSubstring`; se elimina `text_charAt` porque el objetivo es extraer una subcadena.
- **T26-N5 — Ocultar parte de un código:** se conserva `text_getSubstring`; se elimina `text_charAt` por la misma razón.
- **T30-N8 — Sublista y promedio:** se añade `math_on_list`; el objetivo requiere calcular el promedio de la sublista.

## Recuento revisado de retos candidatos

| Tipo ausente | Retos candidatos revisados |
|---|---:|
| `lists_repeat` | 1 |
| `lists_reverse` | 4 |
| `lists_split` | 1 |
| `lists_getSublist` | 8 |
| `math_on_list` | 7 |
| `text_charAt` | 7 |
| `text_getSubstring` | 3 |
| `text_indexOf` | 3 |

Los recuentos reflejan las operaciones descritas en los objetivos/pistas, no una imposición de los validadores. Una operación puede resolverse con otros bloques (por ejemplo, invertir mediante un bucle o calcular un promedio mediante suma y división).

## Decisión técnica y pedagógica

1. **No habilitar automáticamente todos los tipos ausentes.** Primero comprobar que el tipo exista y que su generador JavaScript sea compatible con la versión fijada de Blockly.
2. Para retos que enseñan un bloque/operación específica, evaluar por separado:
   - resultado correcto;
   - evidencia de uso del tipo de bloque requerido, obtenida del workspace real;
   - ausencia de tipos no permitidos para ese reto.
3. No confiar en el JavaScript generado para certificar el tipo de bloque: la evidencia debe extraerse del workspace anfitrión y entregarse al evaluador como metadato no manipulable por el código interpretado.
4. Mantener soluciones alternativas válidas cuando el objetivo sea algorítmico y no enseñar un bloque concreto. En esos casos, no exigir un tipo específico.

## Limitación

Este cruce es una auditoría estática de objetivos, pistas y expresiones validadoras. No reemplaza fixtures Blockly de referencia. Antes de cambiar cada validador o activar una categoría, se requiere al menos una solución de referencia positiva y pruebas negativas que intenten satisfacer el requisito sin el bloque esperado.
