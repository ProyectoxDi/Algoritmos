# Matriz de clasificación de bloques por reto

## Criterio de clasificación

- **recommended**: la pista o los pasos nombran explícitamente la operación/bloque asociado. Es una recomendación pedagógica, no una restricción del motor.
- **alternative**: el objetivo se enseña mediante otra estrategia y el bloque candidato puede ser una forma alternativa de resolverlo.
- **mandatory**: reservado para cuando un workspace Blockly de referencia y una prueba negativa demuestren que el bloque concreto forma parte del requisito curricular.
- **unresolved**: evidencia insuficiente o ambigua.

La clasificación se contrastó con los objetivos, categorías, bloques y pasos de las pistas en `temario_6.js` a `temario_10.js`, y con la matriz de compatibilidad existente. Ninguna pista por sí sola demuestra que no exista una solución alternativa.

## Resultado

| Clasificación | Retos | Significado |
|---|---:|---|
| recommended | 31 | Operación explícita en la pista/pasos; sugerir, no bloquear |
| alternative | 1 | Estrategia enseñada no necesita el bloque candidato |
| mandatory | 0 | No hay pruebas negativas curriculares |
| unresolved | 0 | La evidencia textual disponible permite una recomendación provisional |

**Enforcement: desactivado.** Esta matriz no debe convertirse directamente en allowlists de ejecución.

## Registro por reto

| Reto | Tipo candidato | Clasificación | Evidencia / criterio |
|---|---|---|---|
| T16-N4 | `lists_repeat` | recommended | La pista enseña crear una lista con un elemento repetido N veces. |
| T16-N8 | `lists_reverse` | recommended | La pista pide invertir la lista. |
| T18-N4 | `lists_reverse` | alternative | La pista enseña recorrer la lista hacia atrás con contador y bucle; invertir directamente es otra estrategia. |
| T18-N5 | `math_on_list` | recommended | La pista nombra suma de la lista. |
| T18-N6 | `math_on_list` | recommended | La pista nombra promedio de la lista. |
| T18-N7 | `math_on_list` | recommended | La pista nombra máximo de la lista. |
| T18-N8 | `math_on_list` | recommended | La pista nombra mínimo de la lista. |
| T20-N9 | `lists_reverse` | recommended | La pista pide invertir la lista ordenada. |
| T21-N1 | `lists_split` | recommended | La pista pide separar el texto por delimitador y convertirlo en lista. |
| T22-N1 | `lists_getSublist` | recommended | La pista pide extraer los dos primeros elementos. |
| T22-N5 | `lists_getSublist` | recommended | La pista pide guardar una sublista y consultar su longitud. |
| T22-N6 | `lists_getSublist` | recommended | La pista pide extraer una parte antes de sumar. |
| T22-N7 | `lists_getSublist` | recommended | La pista pide extraer posiciones de una lista de textos. |
| T22-N8 | `lists_getSublist`, `lists_reverse` | recommended | La pista pide extraer una sublista e invertirla. |
| T22-N9 | `lists_getSublist` | recommended | La pista pide extraer una parte y unirla como texto. |
| T22-N10 | `lists_getSublist` | recommended | La pista pide extraer los dos primeros elementos tras ordenar. |
| T23-N1 | `text_charAt` | recommended | Obtener la primera letra. |
| T23-N2 | `text_charAt` | recommended | Obtener la última letra. |
| T23-N3 | `text_charAt` | recommended | Obtener una letra por posición. |
| T23-N4 | `text_getSubstring` | recommended | Extraer una subcadena por rango. |
| T23-N5 | `text_getSubstring` | recommended | Extraer desde una posición hasta el final. |
| T23-N6 | `text_indexOf` | recommended | Buscar la posición de una subcadena existente. |
| T23-N7 | `text_indexOf` | recommended | Buscar una subcadena inexistente. |
| T23-N8 | `text_indexOf` | recommended | Comprobar si una subcadena aparece mediante su posición. |
| T23-N9 | `text_charAt` | recommended | Obtener la primera letra antes de convertirla a mayúsculas. |
| T23-N10 | `text_charAt` | recommended | Obtener dos iniciales por posición. |
| T26-N5 | `text_getSubstring` | recommended | Extraer los últimos caracteres de un código. |
| T26-N6 | `text_charAt` | recommended | Comparar primera y última letra. |
| T26-N10 | `text_charAt` | recommended | Obtener iniciales antes de unirlas y convertirlas. |
| T28-N1 | `math_on_list` | recommended | Calcular la media de una lista. |
| T28-N2 | `math_on_list` | recommended | Calcular la mediana de una lista. |
| T30-N8 | `lists_getSublist`, `math_on_list` | recommended | Extraer una sublista y calcular su promedio. |

## Condiciones antes de aplicar restricciones

Para cada reto se requiere todavía:
1. Workspace XML real y revisado, no reconstruido por inferencia.
2. JavaScript generado por Blockly 13.5.1.
3. Ejecución contra el Worker y el validador del reto.
4. Prueba negativa que retire o sustituya el tipo candidato.
5. Decisión curricular explícita sobre obligatoriedad o alternativas.

Hasta entonces, el motor debe seguir sin imponer estas clasificaciones.


## Registro ejecutable

La misma clasificación se refleja en `js/challenge-block-policy.js` para que el curso y las pruebas consulten una fuente estructurada. El registro no amplía la autorización: conserva 31 recomendaciones, 1 alternativa y cero tipos obligatorios. Toda promoción futura a `mandatory` requiere aprobación humana y evidencias positivas/negativas; el helper `NeurobotWorkspacePolicy.validateChallengeWorkspace` rechaza una política obligatoria incompleta.
