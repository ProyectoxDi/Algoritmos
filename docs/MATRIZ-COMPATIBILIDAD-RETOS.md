# Matriz de compatibilidad curricular — NEUROBOT

**Rama de trabajo:** `feat/fase-1-motor-seguro`.  
**Alcance:** inventario estático de 300 retos, categorías y bloques descritos en las pistas, comparado con la toolbox y generadores definidos en `curso.html`. No es una prueba de solución funcional ni certifica que un reto pueda completarse.

## Resultado ejecutivo

- **300/300 retos** inventariados, distribuidos en 30 temas de 10 retos.
- Categorías declaradas en las pistas: Salida: 300; Texto: 95; Cálculos: 232; Notas: 4; Lógica: 89; Memoria: 172; Bucles: 83; Listas: 94 (un reto puede contar en varias).
- **99/300** pistas incluyen al menos un bloque concreto en `pista.bloques`; los restantes 201 tienen ese inventario vacío. La categoría pedagógica por sí sola no permite deducir qué bloque exacto debe estar disponible.
- La toolbox contiene 8 bloques personalizados con definición y generador: `nb_comentario`, `nb_separador`, `nb_enviar`, `nb_guardar_var`, `nb_sumar_var`, `nb_leer_var`, `nb_sensor`, `nb_accion`.
- Bloques estándar actualmente expuestos en la toolbox: `text`, `text_join`, `text_length`, `text_changeCase`, `text_isEmpty`, `text_trim`, `math_number`, `math_arithmetic`, `math_single`, `math_round`, `math_modulo`, `math_constrain`, `math_random_int`, `controls_if`, `logic_compare`, `logic_operation`, `logic_negate`, `logic_boolean`, `logic_ternary`, `controls_repeat_ext`, `controls_whileUntil`, `controls_for`, `controls_flow_statements`, `lists_create_with`, `lists_length`, `lists_isEmpty`, `lists_getIndex`, `lists_setIndex`, `lists_indexOf`, `lists_sort`.
- Se mantienen **8 tipos estándar candidatos** para revisión curricular: `lists_repeat`, `lists_reverse`, `lists_split`, `lists_getSublist`, `math_on_list`, `text_charAt`, `text_getSubstring`, `text_indexOf`. Son candidatos inferidos, no requisitos confirmados ni bloques habilitados automáticamente.
- Los candidatos corresponden a **34 asociaciones en 32 retos distintos**; algunos retos se asocian a más de un tipo. Se corrigieron inferencias previas de `text_charAt` en T2-N3, T23-N5 y T26-N5, y se incorporó `math_on_list` en T30-N8.
- `curso.html` fija las cuatro importaciones de Blockly en **13.5.1**. La suite Chromium del commit `7209433a5798634b06b78aee4eb3d2714a6632a0` confirmó **8/8 tipos disponibles y 8/8 generadores sin errores**: `lists_repeat`, `lists_reverse`, `lists_split`, `lists_getSublist`, `math_on_list`, `text_charAt`, `text_getSubstring` y `text_indexOf`. El test inicializa el generador JavaScript con el workspace antes de probar los bloques, incluyendo los que requieren base de nombres. Esta verificación acredita definición, inicialización y generación básica; no certifica soluciones curriculares ni justifica habilitar automáticamente los tipos en la toolbox.

## Bloques ausentes: señales de uso detectadas

Las cifras siguientes son coincidencias heurísticas con título, objetivo y pasos disponibles; sirven para priorizar revisión humana, no para declarar dependencia definitiva.

| Tipo ausente | Retos candidatos | Lectura |
|---|---:|---|
| `lists_repeat` | 1 | Listas repetidas; confirmar si se exige el bloque directo o puede resolverse con bucle. |
| `lists_reverse` | 4 | Retos de inversión; confirmar si se pide el bloque directo o un algoritmo manual. |
| `lists_split` | 1 | Separación de texto en lista. |
| `lists_getSublist` | 8 | Operaciones de sublista declaradas en los retos de listas. |
| `math_on_list` | 7 | Agregaciones estadísticas o matemáticas directas sobre listas. |
| `text_charAt` | 7 | Extracción de caracteres y posiciones. |
| `text_getSubstring` | 3 | Extracción de subcadenas. |
| `text_indexOf` | 3 | Búsqueda de texto y comprobación de pertenencia. |

## Criterios de lectura

1. **Categoría** = `pista.categorias`; indica el área pedagógica, no un ID de bloque concreto.
2. **Bloques declarados** = `pista.bloques`; se conserva el texto original, incluidos multiplicadores y descripciones didácticas.
3. **Candidato ausente** = heurística sobre título/objetivo/pasos. Debe validarse leyendo el reto y el validador antes de modificar la toolbox.
4. Un bloque puede ser requerido por el objetivo aunque no aparezca en `pista.bloques`; por eso no se interpreta el inventario de pistas como cobertura exhaustiva.
5. Los bloques estándar de Blockly dependen de los generadores incluidos en la versión externa fijada (13.5.1). Los ocho bloques `nb_*` sí están definidos y tienen generador local.
6. La prueba de compatibilidad no convierte la ausencia de un tipo en fallo: registra los tipos no disponibles por separado. Solo fallan errores de carga, inicialización o generación de tipos presentes. Ningún candidato se añade a la toolbox por esta auditoría.

## Matriz completa

| Reto | Título | Categorías de pista | Bloques declarados en pista | Tipos ausentes candidatos |
|---|---|---|---|---|
| T1-N1 | Primer encendido | Salida, Texto | Salida → enviar a salida; Texto → bloque de texto (el que tiene comillas) | — |
| T1-N2 | Dos pasos en orden | Salida, Texto | Salida → enviar a salida (×2); Texto → bloque de texto (×2) | — |
| T1-N3 | Cuenta regresiva corta | Salida, Cálculos | Salida → enviar a salida (×3); Cálculos → número (×3) | — |
| T1-N4 | Separador visual | Salida, Texto | Salida → enviar a salida (×2); Salida → ── imprimir separador ──; Texto → bloque de texto (×2) | — |
| T1-N5 | Secuencia de movimientos | Salida | — | — |
| T1-N6 | Estados de Neurobot | Salida | — | — |
| T1-N7 | Agrega una nota a tu programa | Notas, Salida, Texto | Notas → 📝 nota:; Salida → enviar a salida; Texto → bloque de texto | — |
| T1-N8 | Recorriendo dos lados | Salida | — | — |
| T1-N9 | Mensaje y dos pulsos | Salida, Texto | Salida → enviar a salida (×2); Texto → bloque de texto (×2) | — |
| T1-N10 | Desafío: Secuencia de despegue | Salida, Cálculos, Texto | Salida → enviar a salida (×4); Cálculos → número (×3); Texto → bloque de texto; Salida → ── imprimir separador ── | — |
| T2-N1 | Primer mensaje de texto | Salida, Texto | Salida → enviar a salida; Texto → bloque de texto | — |
| T2-N2 | Uniendo dos palabras | Salida, Texto | Salida → enviar a salida; Texto → crear texto con; Texto → bloque de texto (×2) | — |
| T2-N3 | Todo en mayúsculas | Salida, Texto | Salida → enviar a salida; Texto → a MAYÚSCULAS; Texto → bloque de texto | — |
| T2-N4 | Todo en minúsculas | Salida, Texto | Salida → enviar a salida; Texto → a minúsculas; Texto → bloque de texto | — |
| T2-N5 | Longitud de un texto | Salida, Texto | Salida → enviar a salida; Texto → longitud de; Texto → bloque de texto | — |
| T2-N6 | Limpiando espacios | Salida, Texto | Salida → enviar a salida; Texto → recortar espacios de ambos lados; Texto → bloque de texto | — |
| T2-N7 | ¿El texto está vacío? | Salida, Texto | Salida → enviar a salida; Texto → está vacío; Texto → bloque de texto (sin nada escrito) | — |
| T2-N8 | Saludo y cantidad de letras | Salida, Texto | Salida → enviar a salida; Texto → crear texto con; Texto → bloque de texto (×2); Texto → longitud de | — |
| T2-N9 | Etiqueta de estado | Salida, Texto | Salida → enviar a salida; Texto → crear texto con; Texto → bloque de texto (×2); Texto → a MAYÚSCULAS | — |
| T2-N10 | Desafío: Mensaje limpio y en mayúsculas | Salida, Texto | Salida → enviar a salida; Texto → a MAYÚSCULAS; Texto → recortar espacios de ambos lados; Texto → bloque de texto | — |
| T3-N1 | Suma de energía | Salida, Cálculos | Salida → enviar a salida | — |
| T3-N2 | Consumo de batería | Salida, Cálculos | Salida → enviar a salida | — |
| T3-N3 | Suma de tres sensores | Salida, Cálculos | Salida → enviar a salida | — |
| T3-N4 | Potencia al cuadrado | Salida, Cálculos | Salida → enviar a salida | — |
| T3-N5 | Raíz cuadrada | Salida, Cálculos | Salida → enviar a salida | — |
| T3-N6 | Redondeando decimales | Salida, Cálculos | Salida → enviar a salida | — |
| T3-N7 | Valor absoluto | Salida, Cálculos | Salida → enviar a salida | — |
| T3-N8 | Limitar un número | Salida, Cálculos | Salida → enviar a salida | — |
| T3-N9 | Balance de carga | Salida, Cálculos | Salida → enviar a salida | — |
| T3-N10 | Desafío: Etiqueta y cálculo | Salida, Texto, Cálculos | Salida → enviar a salida; Texto → crear texto con; Texto → bloque de texto | — |
| T4-N1 | Doble de velocidad | Salida, Cálculos | Salida → enviar a salida | — |
| T4-N2 | Área de un cuadrado | Salida, Cálculos | Salida → enviar a salida | — |
| T4-N3 | Área de un rectángulo | Salida, Cálculos | Salida → enviar a salida | — |
| T4-N4 | Perímetro rectangular | Salida, Cálculos | Salida → enviar a salida | — |
| T4-N5 | Volumen de un cubo | Salida, Cálculos | Salida → enviar a salida | — |
| T4-N6 | Conversión de minutos a segundos | Salida, Cálculos | Salida → enviar a salida | — |
| T4-N7 | Celdas solares en matriz | Salida, Cálculos | Salida → enviar a salida | — |
| T4-N8 | Área con mensaje | Salida, Texto, Cálculos | Salida → enviar a salida; Texto → crear texto con; Texto → bloque de texto | — |
| T4-N9 | Energía por paquetes | Salida, Cálculos | Salida → enviar a salida | — |
| T4-N10 | Desafío: Área del triángulo | Salida, Cálculos | Salida → enviar a salida | — |
| T5-N1 | Reparto equitativo | Salida, Cálculos | Salida → enviar a salida | — |
| T5-N2 | La mitad exacta | Salida, Cálculos | Salida → enviar a salida | — |
| T5-N3 | Velocidad media | Salida, Cálculos | Salida → enviar a salida | — |
| T5-N4 | Promedio de dos notas | Salida, Cálculos | Salida → enviar a salida | — |
| T5-N5 | Promedio de tres sensores | Salida, Cálculos | Salida → enviar a salida | — |
| T5-N6 | Segundos a minutos | Salida, Cálculos | Salida → enviar a salida | — |
| T5-N7 | División con redondeo hacia abajo | Salida, Cálculos | Salida → enviar a salida | — |
| T5-N8 | División con redondeo hacia arriba | Salida, Cálculos | Salida → enviar a salida | — |
| T5-N9 | Porcentaje simple | Salida, Cálculos | Salida → enviar a salida | — |
| T5-N10 | Desafío: Reporte de eficiencia | Salida, Texto, Cálculos | Salida → enviar a salida; Texto → crear texto con; Texto → bloque de texto | — |
| T6-N1 | El residuo de una división | Salida, Cálculos | Salida → enviar a salida | — |
| T6-N2 | División exacta | Salida, Cálculos | Salida → enviar a salida | — |
| T6-N3 | Último dígito de un número | Salida, Cálculos | Salida → enviar a salida | — |
| T6-N4 | Sobras de cajas | Salida, Cálculos | Salida → enviar a salida | — |
| T6-N5 | Detectar si es par | Salida, Cálculos, Lógica | Salida → enviar a salida | — |
| T6-N6 | Detectar si es impar | Salida, Cálculos, Lógica | Salida → enviar a salida | — |
| T6-N7 | Reloj de 12 horas | Salida, Cálculos | Salida → enviar a salida | — |
| T6-N8 | Minutos sobrantes | Salida, Cálculos | Salida → enviar a salida | — |
| T6-N9 | ¿Múltiplo de 7? | Salida, Cálculos, Lógica | Salida → enviar a salida | — |
| T6-N10 | Desafío: Mensaje de residuo | Salida, Texto, Cálculos | Salida → enviar a salida; Texto → crear texto con; Texto → bloque de texto | — |
| T7-N1 | Primera caja de memoria | Memoria, Cálculos, Salida | — | — |
| T7-N2 | Guardar y mostrar suma | Memoria, Cálculos, Salida | — | — |
| T7-N3 | Actualizar el contador | Memoria, Cálculos, Salida | — | — |
| T7-N4 | Reemplazar un valor | Memoria, Cálculos, Salida | — | — |
| T7-N5 | Usar 'resultado' | Memoria, Cálculos, Salida | — | — |
| T7-N6 | Acumular tres valores | Memoria, Cálculos, Salida | — | — |
| T7-N7 | Restar energía | Memoria, Cálculos, Salida | — | — |
| T7-N8 | Duplicar una variable | Memoria, Cálculos, Salida | — | — |
| T7-N9 | Texto en memoria | Memoria, Texto, Salida | — | — |
| T7-N10 | Desafío: Intercambio de valores | Memoria, Cálculos, Salida | Memoria → guardar en memoria (×5); Memoria → leer memoria (×5); Salida → enviar a salida (×2) | — |
| T8-N1 | ¿Es mayor? | Salida, Lógica, Cálculos | Salida → enviar a salida | — |
| T8-N2 | ¿Es menor? | Salida, Lógica, Cálculos | Salida → enviar a salida | — |
| T8-N3 | ¿Son iguales? | Salida, Lógica, Cálculos | Salida → enviar a salida | — |
| T8-N4 | ¿Son distintos? | Salida, Lógica, Cálculos | Salida → enviar a salida | — |
| T8-N5 | Mayor o igual | Salida, Lógica, Cálculos | Salida → enviar a salida | — |
| T8-N6 | Operador Y (AND) | Salida, Lógica | Salida → enviar a salida | — |
| T8-N7 | Operador O (OR) | Salida, Lógica | Salida → enviar a salida | — |
| T8-N8 | Negación (NO) | Salida, Lógica | Salida → enviar a salida | — |
| T8-N9 | Leer un sensor | Salida, Lógica, Cálculos | Salida → enviar a salida | — |
| T8-N10 | Desafío: Doble chequeo de sensores | Salida, Lógica, Cálculos | Salida → enviar a salida | — |
| T9-N1 | Tu primera decisión | Lógica, Cálculos, Salida | — | — |
| T9-N2 | Decisión falsa (no ejecuta) | Lógica, Cálculos, Salida, Texto | — | — |
| T9-N3 | Dos caminos: si / si no | Lógica, Cálculos, Salida, Texto | — | — |
| T9-N4 | Control de obstáculo | Lógica, Cálculos, Salida | — | — |
| T9-N5 | Ahorro de batería | Memoria, Cálculos, Lógica, Salida | — | — |
| T9-N6 | ¿Par o impar con if? | Memoria, Cálculos, Lógica, Salida, Texto | — | — |
| T9-N7 | Aprobado o no | Memoria, Cálculos, Lógica, Salida, Texto | — | — |
| T9-N8 | Condición con Y | Lógica, Cálculos, Salida | — | — |
| T9-N9 | Operador ternario (prueba) | Salida, Lógica, Cálculos, Texto | Salida → enviar a salida | — |
| T9-N10 | Desafío: Guardar el mayor | Memoria, Cálculos, Lógica, Salida | — | — |
| T10-N1 | Tres opciones de acción | Lógica, Cálculos, Salida, Texto | — | — |
| T10-N2 | Clasificar batería (Nivel 1) | Memoria, Cálculos, Lógica, Salida, Texto | — | — |
| T10-N3 | Clasificar batería (Nivel 2) | Memoria, Cálculos, Lógica, Salida, Texto | — | — |
| T10-N4 | Clasificar batería (Nivel 3) | Memoria, Cálculos, Lógica, Salida, Texto | — | — |
| T10-N5 | Signo de un número | Memoria, Cálculos, Lógica, Salida, Texto | — | — |
| T10-N6 | Número cero | Memoria, Cálculos, Lógica, Salida, Texto | — | — |
| T10-N7 | Rango de velocidad | Memoria, Cálculos, Lógica, Salida, Texto | — | — |
| T10-N8 | Alerta por extremo (O) | Memoria, Cálculos, Lógica, Salida | — | — |
| T10-N9 | Semáforo de distancia | Lógica, Cálculos, Salida | Lógica → si / si no (×2 anidados) | — |
| T10-N10 | Desafío: Reporte de tres sensores | Lógica, Cálculos, Salida | — | — |
| T11-N1 | Tres saludos automáticos | Bucles, Cálculos, Salida, Texto | — | — |
| T11-N2 | Cuatro pulsos | Bucles, Cálculos, Salida | — | — |
| T11-N3 | Caminar en línea recta | Bucles, Cálculos, Salida | — | — |
| T11-N4 | Lados de un cuadrado | Bucles, Cálculos, Salida | — | — |
| T11-N5 | Línea punteada con separadores | Bucles, Cálculos, Salida | — | — |
| T11-N6 | Contador con bucle | Memoria, Cálculos, Bucles, Salida | — | — |
| T11-N7 | Contar y mostrar cada paso | Memoria, Cálculos, Bucles, Salida | — | — |
| T11-N8 | Ahorro de energía repetitivo | Memoria, Cálculos, Bucles, Salida | — | — |
| T11-N9 | Duplicación exponencial | Memoria, Cálculos, Bucles, Salida | — | — |
| T11-N10 | Desafío: Inicio, bucle y fin | Salida, Texto, Bucles, Cálculos | Salida → enviar a salida (×2); Texto → 'INICIO' y 'FIN' | — |
| T12-N1 | Contar del 1 al 5 | Bucles, Cálculos, Salida | — | — |
| T12-N2 | Contar de 2 en 2 | Bucles, Cálculos, Salida | — | — |
| T12-N3 | Cuenta regresiva 5 al 1 | Bucles, Cálculos, Salida | — | — |
| T12-N4 | Números impares | Bucles, Cálculos, Salida | — | — |
| T12-N5 | Múltiplos de 5 | Bucles, Cálculos, Salida | — | — |
| T12-N6 | Tabla del 3 | Bucles, Cálculos, Salida | — | — |
| T12-N7 | Cuadrados perfectos | Bucles, Cálculos, Salida | — | — |
| T12-N8 | Saltos de 10 en 10 | Bucles, Cálculos, Salida | — | — |
| T12-N9 | Doble de cada posición | Bucles, Cálculos, Salida | — | — |
| T12-N10 | Desafío: Etiquetar pasos | Bucles, Cálculos, Salida, Texto | — | — |
| T13-N1 | Sumar 1+2+3+4+5 | Memoria, Cálculos, Bucles, Salida | — | — |
| T13-N2 | Sumar del 1 al 10 | Memoria, Cálculos, Bucles, Salida | — | — |
| T13-N3 | Suma de los 4 primeros pares | Memoria, Cálculos, Bucles, Salida | — | — |
| T13-N4 | Sumar 5 cargas de 10 | Memoria, Cálculos, Bucles, Salida | — | — |
| T13-N5 | Factorial de 4 (4!) | Memoria, Cálculos, Bucles, Salida | — | — |
| T13-N6 | Factorial de 5 (5!) | Memoria, Cálculos, Bucles, Salida | — | — |
| T13-N7 | Potencia 2^5 con bucle | Memoria, Cálculos, Bucles, Salida | — | — |
| T13-N8 | Sumar solo impares (1+3+5) | Memoria, Cálculos, Bucles, Salida | — | — |
| T13-N9 | Suma de cuadrados | Memoria, Cálculos, Bucles, Salida | — | — |
| T13-N10 | Desafío: Suma con etiqueta | Memoria, Cálculos, Bucles, Salida, Texto | — | — |
| T14-N1 | Contar mientras sea menor | Memoria, Cálculos, Bucles, Lógica, Salida | — | — |
| T14-N2 | Mostrar cada vuelta del while | Memoria, Cálculos, Bucles, Lógica, Salida | — | — |
| T14-N3 | Descarga de batería | Memoria, Cálculos, Bucles, Lógica, Salida | — | — |
| T14-N4 | Recargar hasta 100 | Memoria, Cálculos, Bucles, Lógica, Salida | — | — |
| T14-N5 | Duplicar hasta superar 10 | Memoria, Cálculos, Bucles, Lógica, Salida | — | — |
| T14-N6 | Cuenta regresiva con while | Memoria, Cálculos, Bucles, Lógica, Salida | — | — |
| T14-N7 | Avanzar 3 veces con while | Memoria, Cálculos, Bucles, Lógica, Salida | — | — |
| T14-N8 | Suma hasta llegar a 10 | Memoria, Cálculos, Bucles, Lógica, Salida | — | — |
| T14-N9 | Bucle hasta (until) | Memoria, Cálculos, Bucles, Lógica, Salida | — | — |
| T14-N10 | Desafío: Mensaje de batería llena | Memoria, Cálculos, Bucles, Lógica, Salida, Texto | — | — |
| T15-N1 | Detener el bucle con break | Memoria, Cálculos, Bucles, Lógica, Salida | — | — |
| T15-N2 | Frenar antes de imprimir | Memoria, Cálculos, Bucles, Lógica, Salida | — | — |
| T15-N3 | Saltar un número con continue | Memoria, Cálculos, Bucles, Lógica, Salida | — | — |
| T15-N4 | Imprimir solo impares (saltar pares) | Memoria, Cálculos, Bucles, Lógica, Salida | — | — |
| T15-N5 | Imprimir solo pares (saltar impares) | Memoria, Cálculos, Bucles, Lógica, Salida | — | — |
| T15-N6 | Detener al alcanzar energía mínima | Memoria, Cálculos, Bucles, Lógica, Salida | — | — |
| T15-N7 | Buscar primer múltiplo de 4 | Memoria, Cálculos, Bucles, Lógica, Salida | — | — |
| T15-N8 | Saltar múltiplos de 3 | Memoria, Cálculos, Bucles, Lógica, Salida | — | — |
| T15-N9 | Salir al superar una suma | Memoria, Cálculos, Bucles, Lógica, Salida | — | — |
| T15-N10 | Desafío: Aviso de parada | Memoria, Cálculos, Bucles, Lógica, Salida, Texto | — | — |
| T16-N1 | Crear una lista vacía | Memoria, Listas, Salida | — | — |
| T16-N2 | Lista con tres números | Memoria, Listas, Cálculos, Salida | — | — |
| T16-N3 | Lista con textos | Memoria, Listas, Texto, Salida | — | — |
| T16-N4 | Lista repetida | Memoria, Listas, Cálculos, Salida | — | lists_repeat |
| T16-N5 | ¿La lista está vacía? | Memoria, Listas, Salida | — | — |
| T16-N6 | Lista no vacía | Memoria, Listas, Cálculos, Salida | — | — |
| T16-N7 | Longitud de una lista | Memoria, Listas, Cálculos, Salida | — | — |
| T16-N8 | Invertir una lista | Memoria, Listas, Cálculos, Salida | — | lists_reverse |
| T16-N9 | Lista de un solo elemento | Memoria, Listas, Cálculos, Salida | — | — |
| T16-N10 | Desafío: Etiqueta con cantidad | Memoria, Listas, Texto, Salida | — | — |
| T17-N1 | Primer elemento | Memoria, Listas, Cálculos, Salida | — | — |
| T17-N2 | Último elemento | Memoria, Listas, Cálculos, Salida | — | — |
| T17-N3 | Segundo elemento (#2) | Memoria, Listas, Cálculos, Salida | — | — |
| T17-N4 | Sumar primero + último | Memoria, Listas, Cálculos, Salida | — | — |
| T17-N5 | Buscar posición de un valor | Memoria, Listas, Cálculos, Salida | — | — |
| T17-N6 | Posición de un texto | Memoria, Listas, Texto, Salida | — | — |
| T17-N7 | Reemplazar un elemento | Memoria, Listas, Cálculos, Salida | — | — |
| T17-N8 | Eliminar y obtener el primero | Memoria, Listas, Cálculos, Salida | — | — |
| T17-N9 | Insertar al final | Memoria, Listas, Cálculos, Salida | — | — |
| T17-N10 | Desafío: Primero y último | Memoria, Listas, Cálculos, Salida | — | — |
| T18-N1 | Imprimir cada elemento | Memoria, Listas, Bucles, Cálculos, Salida | — | — |
| T18-N2 | Sumar toda una lista | Memoria, Listas, Bucles, Cálculos, Salida | — | — |
| T18-N3 | Duplicar cada elemento al mostrar | Memoria, Listas, Bucles, Cálculos, Salida | — | — |
| T18-N4 | Imprimir al revés | Memoria, Listas, Bucles, Cálculos, Salida | — | lists_reverse |
| T18-N5 | Suma rápida con bloque | Memoria, Listas, Cálculos, Salida | — | math_on_list |
| T18-N6 | Promedio de una lista | Memoria, Listas, Cálculos, Salida | — | math_on_list |
| T18-N7 | Valor máximo | Memoria, Listas, Cálculos, Salida | — | math_on_list |
| T18-N8 | Valor mínimo | Memoria, Listas, Cálculos, Salida | — | math_on_list |
| T18-N9 | Recorrer una lista de textos | Memoria, Listas, Bucles, Texto, Salida | — | — |
| T18-N10 | Desafío: Etiquetar suma total | Memoria, Listas, Cálculos, Texto, Salida | — | — |
| T19-N1 | Filtrar mayores que 10 | Memoria, Listas, Bucles, Lógica, Cálculos, Salida | — | — |
| T19-N2 | Filtrar solo números pares | Memoria, Listas, Bucles, Lógica, Cálculos, Salida | — | — |
| T19-N3 | Contar cuántos cumplen | Memoria, Listas, Bucles, Lógica, Cálculos, Salida | — | — |
| T19-N4 | Buscar un número exacto | Memoria, Listas, Bucles, Lógica, Texto, Salida | — | — |
| T19-N5 | Posición con bloque de búsqueda | Memoria, Listas, Cálculos, Salida | — | — |
| T19-N6 | Buscar un valor que no existe | Memoria, Listas, Cálculos, Salida | — | — |
| T19-N7 | Filtrar negativos | Memoria, Listas, Bucles, Lógica, Cálculos, Salida | — | — |
| T19-N8 | Sumar solo los positivos | Memoria, Listas, Bucles, Lógica, Cálculos, Salida | — | — |
| T19-N9 | Encontrar el máximo manualmente | Memoria, Listas, Bucles, Lógica, Cálculos, Salida | — | — |
| T19-N10 | Desafío: Etiqueta de búsqueda | Memoria, Listas, Lógica, Texto, Salida | — | — |
| T20-N1 | Ordenar de menor a mayor | Memoria, Listas, Cálculos, Salida | — | — |
| T20-N2 | Ordenar de mayor a menor | Memoria, Listas, Cálculos, Salida | — | — |
| T20-N3 | Ordenar alfabéticamente | Memoria, Listas, Texto, Salida | — | — |
| T20-N4 | Orden alfabético inverso | Memoria, Listas, Texto, Salida | — | — |
| T20-N5 | Guardar lista ordenada y ver el mínimo | Memoria, Listas, Cálculos, Salida | — | — |
| T20-N6 | Guardar lista ordenada y ver el máximo | Memoria, Listas, Cálculos, Salida | — | — |
| T20-N7 | La mediana (elemento del medio) | Memoria, Listas, Cálculos, Salida | — | — |
| T20-N8 | Ordenar negativos | Memoria, Listas, Cálculos, Salida | — | — |
| T20-N9 | Invertir una lista ya ordenada | Memoria, Listas, Cálculos, Salida | — | lists_reverse |
| T20-N10 | Desafío: Podio de ganadores | Memoria, Listas, Cálculos, Salida | — | — |
| T21-N1 | Separar texto en lista | Memoria, Listas, Texto, Salida | — | lists_split |
| T21-N2 | Unir lista en texto | Memoria, Listas, Texto, Salida | — | — |
| T21-N3 | Unir con guiones | Memoria, Listas, Texto, Salida | — | — |
| T21-N4 | Contar palabras en una frase | Memoria, Listas, Texto, Salida | — | — |
| T21-N5 | Obtener la primera palabra | Memoria, Listas, Texto, Salida | — | — |
| T21-N6 | Obtener la última palabra | Memoria, Listas, Texto, Salida | — | — |
| T21-N7 | Cambiar comas por guiones | Memoria, Listas, Texto, Salida | — | — |
| T21-N8 | Invertir el orden de las palabras | Memoria, Listas, Texto, Salida | — | — |
| T21-N9 | Unir números de una lista | Memoria, Listas, Cálculos, Texto, Salida | — | — |
| T21-N10 | Desafío: Lista ordenada y unida | Memoria, Listas, Texto, Salida | — | — |
| T22-N1 | Los dos primeros elementos | Memoria, Listas, Cálculos, Salida | — | lists_getSublist |
| T22-N2 | Los dos últimos elementos | Memoria, Listas, Cálculos, Salida | — | — |
| T22-N3 | La parte del medio | Memoria, Listas, Cálculos, Salida | — | — |
| T22-N4 | Desde el primero hasta el #3 | Memoria, Listas, Cálculos, Salida | — | — |
| T22-N5 | Longitud de una sublista | Memoria, Listas, Cálculos, Salida | — | lists_getSublist |
| T22-N6 | Sumar solo una parte | Memoria, Listas, Cálculos, Salida | — | lists_getSublist |
| T22-N7 | Sublista de textos | Memoria, Listas, Texto, Salida | — | lists_getSublist |
| T22-N8 | Sublista invertida | Memoria, Listas, Cálculos, Salida | — | lists_reverse, lists_getSublist |
| T22-N9 | Unir una sublista en texto | Memoria, Listas, Texto, Salida | — | lists_getSublist |
| T22-N10 | Desafío: Top 2 de puntajes | Memoria, Listas, Cálculos, Salida | — | lists_getSublist |
| T23-N1 | Primera letra | Salida, Texto | Salida → enviar a salida | text_charAt |
| T23-N2 | Última letra | Salida, Texto | Salida → enviar a salida | text_charAt |
| T23-N3 | Letra en posición #3 | Salida, Texto, Cálculos | Salida → enviar a salida | text_charAt |
| T23-N4 | Cortar una subcadena | Salida, Texto, Cálculos | Salida → enviar a salida | text_getSubstring |
| T23-N5 | Segunda mitad de una palabra | Salida, Texto, Cálculos | Salida → enviar a salida | text_getSubstring |
| T23-N6 | Buscar una palabra dentro de otra | Salida, Texto | Salida → enviar a salida | text_indexOf |
| T23-N7 | Buscar texto que no está | Salida, Texto | Salida → enviar a salida | text_indexOf |
| T23-N8 | Detectar si contiene una palabra | Lógica, Texto, Cálculos, Salida | Lógica → si (encontrar 'Neuro' en 'Hola Neurobot') > 0 hacer; Salida → enviar a salida y Texto 'SI' | text_indexOf |
| T23-N9 | Primera letra en mayúscula | Salida, Texto | Salida → enviar a salida; Texto → a MAYÚSCULAS | text_charAt |
| T23-N10 | Desafío: Iniciales de un nombre | Salida, Texto | Salida → enviar a salida; Texto → crear texto con; Texto → en el texto ... obtener la primera letra (×2) | text_charAt |
| T24-N1 | Validar y sumar | Memoria, Cálculos, Lógica, Texto, Salida | — | — |
| T24-N2 | Promedio con veredicto | Memoria, Listas, Cálculos, Lógica, Texto, Salida | — | — |
| T24-N3 | Contar elementos altos | Memoria, Listas, Bucles, Lógica, Cálculos, Salida | — | — |
| T24-N4 | Suma de los dos mayores | Memoria, Listas, Cálculos, Salida | — | — |
| T24-N5 | Diferencia entre máximo y mínimo | Memoria, Listas, Cálculos, Salida | — | — |
| T24-N6 | Texto limpio y contado | Memoria, Texto, Salida | — | — |
| T24-N7 | Bucle con condición de sensor | Bucles, Cálculos, Lógica, Salida | — | — |
| T24-N8 | Reemplazar valor negativo por 0 | Memoria, Cálculos, Lógica, Salida | — | — |
| T24-N9 | Etiqueta de estado de lista | Memoria, Listas, Lógica, Texto, Salida | — | — |
| T24-N10 | Desafío: Resumen completo | Memoria, Listas, Cálculos, Salida | — | — |
| T25-N1 | Misión 1: Arranque seguro | Notas, Salida, Texto | Notas → 📝 nota:; Salida → enviar a salida y Texto 'NEUROBOT ONLINE'; Salida → ── imprimir separador ── | — |
| T25-N2 | Misión 2: Chequeo de batería | Lógica, Cálculos, Salida | — | — |
| T25-N3 | Misión 3: Patrulla cuadrada | Bucles, Cálculos, Salida | — | — |
| T25-N4 | Misión 4: Recarga de emergencia | Memoria, Cálculos, Bucles, Lógica, Salida | — | — |
| T25-N5 | Misión 5: Diagnóstico de temperatura | Memoria, Listas, Cálculos, Salida | — | — |
| T25-N6 | Misión 6: Alerta de pico máximo | Memoria, Listas, Cálculos, Texto, Salida | — | — |
| T25-N7 | Misión 7: Decodificar comando | Salida, Texto | Salida → enviar a salida; Texto → a MAYÚSCULAS; Texto → recortar espacios de ambos lados '  avanzar  ' | — |
| T25-N8 | Misión 8: Ordenar prioridades | Memoria, Listas, Cálculos, Salida | — | — |
| T25-N9 | Misión 9: Ruta cifrada | Memoria, Listas, Texto, Salida | — | — |
| T25-N10 | GRAN FINAL: Misión completada | Notas, Salida, Texto | Notas → 📝 nota: | — |
| T26-N1 | Palabra en espejo | Memoria, Listas, Texto, Salida | — | — |
| T26-N2 | Contar letras de una frase sin espacios | Memoria, Texto, Salida | — | — |
| T26-N3 | Verificar extensión .js | Memoria, Lógica, Texto, Cálculos, Salida | — | — |
| T26-N4 | Armar código de producto | Salida, Texto | Salida → enviar a salida; Texto → crear texto con (3 elementos); Texto → a MAYÚSCULAS 'rob', '-', '101' | — |
| T26-N5 | Ocultar parte de un código | Salida, Texto, Cálculos | Salida → enviar a salida | text_getSubstring |
| T26-N6 | Detectar palíndromo de 3 letras | Memoria, Lógica, Texto, Salida | — | text_charAt |
| T26-N7 | Separar y ordenar palabras | Memoria, Listas, Texto, Salida | — | — |
| T26-N8 | Validar contraseña mínima | Memoria, Lógica, Texto, Cálculos, Salida | — | — |
| T26-N9 | Comparar longitudes de dos palabras | Memoria, Lógica, Texto, Salida | — | — |
| T26-N10 | Desafío: Etiqueta de iniciales en mayúscula | Salida, Texto | Salida → enviar a salida; Texto → a MAYÚSCULAS; Texto → crear texto con (primera letra 'ana' + primera letra 'luis') | text_charAt |
| T27-N1 | Serie de 3 en 3 | Memoria, Bucles, Cálculos, Salida | — | — |
| T27-N2 | Serie descendente de 5 en 5 | Memoria, Bucles, Cálculos, Salida | — | — |
| T27-N3 | Potencias de 2 | Memoria, Bucles, Cálculos, Salida | — | — |
| T27-N4 | Potencias de 10 | Memoria, Bucles, Cálculos, Salida | — | — |
| T27-N5 | Números triangulares | Memoria, Bucles, Cálculos, Salida | — | — |
| T27-N6 | Inicio de Fibonacci (1, 1, 2, 3) | Memoria, Bucles, Cálculos, Salida | — | — |
| T27-N7 | Alternar 1 y 0 | Memoria, Bucles, Cálculos, Salida | — | — |
| T27-N8 | Cubos del 1 al 3 | Memoria, Bucles, Cálculos, Salida | — | — |
| T27-N9 | Mitades sucesivas | Memoria, Bucles, Cálculos, Salida | — | — |
| T27-N10 | Desafío: Etiquetar serie doble | Memoria, Bucles, Cálculos, Texto, Salida | — | — |
| T28-N1 | Media aritmética | Memoria, Listas, Cálculos, Salida | — | math_on_list |
| T28-N2 | Mediana con bloque directo | Memoria, Listas, Cálculos, Salida | — | math_on_list |
| T28-N3 | Rango estadístico | Memoria, Listas, Cálculos, Salida | — | — |
| T28-N4 | Contar notas aprobatorias | Memoria, Listas, Bucles, Lógica, Cálculos, Salida | — | — |
| T28-N5 | Contar ceros en un sensor | Memoria, Listas, Bucles, Lógica, Cálculos, Salida | — | — |
| T28-N6 | Desviación de un dato respecto a la media | Memoria, Listas, Cálculos, Salida | — | — |
| T28-N7 | Porcentaje de aciertos | Salida, Cálculos | Salida → enviar a salida; Cálculos → (3 ÷ 4) × 100 | — |
| T28-N8 | Promedio redondeado | Memoria, Listas, Cálculos, Salida | — | — |
| T28-N9 | Comparar dos promedios | Memoria, Listas, Cálculos, Lógica, Texto, Salida | — | — |
| T28-N10 | Desafío: Reporte mínimo y máximo | Memoria, Listas, Cálculos, Salida | — | — |
| T29-N1 | Lectura de distancia | Salida, Lógica | Salida → enviar a salida | — |
| T29-N2 | Lectura de temperatura | Salida, Lógica | Salida → enviar a salida | — |
| T29-N3 | Lectura de batería | Salida, Lógica | Salida → enviar a salida | — |
| T29-N4 | Evasión de obstáculo | Lógica, Cálculos, Salida | — | — |
| T29-N5 | Calcular batería faltante | Salida, Cálculos, Lógica | Salida → enviar a salida | — |
| T29-N6 | Convertir °C a °F (aproximado) | Salida, Cálculos, Lógica | Salida → enviar a salida | — |
| T29-N7 | Distancia en milímetros | Salida, Cálculos, Lógica | Salida → enviar a salida | — |
| T29-N8 | Patrulla en L | Bucles, Cálculos, Salida | — | — |
| T29-N9 | Estado térmico del robot | Lógica, Cálculos, Texto, Salida | Lógica → si / si no (×2 anidados) | — |
| T29-N10 | Desafío: Etiqueta de telemetría | Salida, Texto, Lógica | Salida → enviar a salida | — |
| T30-N1 | Suma de tres condiciones | Memoria, Listas, Bucles, Lógica, Cálculos, Salida | — | — |
| T30-N2 | Multiplicar y redondear | Salida, Cálculos | Salida → enviar a salida | — |
| T30-N3 | Encontrar el segundo mayor | Memoria, Listas, Cálculos, Salida | — | — |
| T30-N4 | Contar múltiplos de 5 del 1 al 20 | Memoria, Bucles, Lógica, Cálculos, Salida | — | — |
| T30-N5 | Limpiar y unir comando | Salida, Texto | Salida → enviar a salida; Texto → crear texto con ('CMD:', a MAYÚSCULAS (recortar espacios '  ok  ')) | — |
| T30-N6 | Doble bucle mental: suma de pares hasta 10 | Memoria, Bucles, Cálculos, Salida | — | — |
| T30-N7 | Intercambio de variables | Memoria, Cálculos, Salida | — | — |
| T30-N8 | Sublista y promedio | Memoria, Listas, Cálculos, Salida | — | lists_getSublist, math_on_list |
| T30-N9 | Freno de emergencia en patrulla | Memoria, Bucles, Lógica, Cálculos, Salida | — | — |
| T30-N10 | LEYENDA: 300 de 300 | Notas, Salida, Texto | Notas → 📝 nota: | — |

## Decisiones y siguientes controles

- No añadir todavía los ocho tipos a la toolbox. Primero fijar la versión de Blockly y comprobar en navegador que cada tipo se registra y que su generador produce JavaScript ES5 aceptado por JS-Interpreter.
- Después contrastar los candidatos con los validadores, y crear fixtures Blockly de referencia para los retos que realmente requieren cada tipo.
- Mantener separada la disponibilidad visual de bloques y la política de autorización del motor: ocultar un bloque no equivale a impedir que código manipulado lo invoque.
- No completar huecos inventando soluciones. Cuando no haya fixture revisado, el reto queda como **sin verificación funcional**.

