window.TEMARIO_COMPLETO = window.TEMARIO_COMPLETO || [];

window.TEMARIO_COMPLETO.push(
  // =========================================================================
  // TEMA 19: FILTROS Y BÚSQUEDA (10 retos)
  // =========================================================================
  {
    id: 19,
    nombre: "Filtros y búsqueda",
    niveles: [
      {
        numero: 1,
        title: "Filtrar mayores que 10",
        desc: "Cuando recorres una lista y agregas un bloque 'si', solo dejas pasar los elementos que cumplen la condición. ¡A eso le llamamos filtrar!",
        goal: "🎯 Reto: Guarda [5, 15, 25] en 'a'. Recórrela y envía solo los mayores que 10 (15, 25).",
        pista: {
          categorias: ["Memoria", "Listas", "Bucles", "Lógica", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [5, 15, 25] y [contador] = 0",
            "Bucles → repetir [3] veces hacer",
            "Listas → en la lista leer [a] obtener # leer [contador]",
            "Lógica → si (elemento actual > 10) hacer",
            "Salida → enviar a salida (elemento actual)"
          ],
          pasos: [
            "Guarda [5, 15, 25] en 'a' y 0 en 'contador'.",
            "En 'repetir [3] veces': suma 1 a 'contador'.",
            "Obtén el elemento de la lista 'a' usando la posición de 'contador'.",
            "Pon 'si (elemento actual > 10) hacer'.",
            "Dentro del 'si', envía el elemento actual a salida y pulsa ▶."
          ],
          tip: "El 5 se ignora; solo salen 15 y 25."
        },
        validar: (s) => s.length === 2 && Number(s[0]) === 15 && Number(s[1]) === 25
      },
      {
        numero: 2,
        title: "Filtrar solo números pares",
        desc: "Combina el recorrido de listas con el residuo entre 2 para dejar pasar únicamente los números pares.",
        goal: "🎯 Reto: Guarda [1, 4, 7, 8] en 'a'. Envía solo los pares: 4, 8.",
        pista: {
          categorias: ["Memoria", "Listas", "Bucles", "Lógica", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [1, 4, 7, 8] y [contador] = 0",
            "Bucles → repetir [4] veces hacer",
            "Listas → obtener elemento de leer [a] en la posición de leer [contador]",
            "Memoria → guardar el elemento actual en [b]",
            "Lógica → si (residuo de leer [b] ÷ 2 = 0) hacer",
            "Salida → enviar a salida (leer [b])"
          ],
          pasos: [
            "Guarda [1, 4, 7, 8] en 'a' y 0 en 'contador'.",
            "En 'repetir [4] veces': suma 1 a 'contador'.",
            "Obtén el elemento de la lista 'a' en la posición de 'contador' y guárdalo en 'b'.",
            "Si el residuo de leer [b] ÷ 2 es igual a 0, envía leer [b] a salida.",
            "Pulsa ▶ y verás 4 y 8."
          ],
          tip: "Guardar el elemento actual en 'b' hace que tus bloques queden más cortos."
        },
        validar: (s) => s.length === 2 && Number(s[0]) === 4 && Number(s[1]) === 8
      },
      {
        numero: 3,
        title: "Contar cuántos cumplen",
        desc: "En vez de imprimir los que cumplen la condición, podemos contar cuántos son usando una variable 'resultado'.",
        goal: "🎯 Reto: Guarda [10, 25, 30] en 'a'. Cuenta cuántos son ≥ 20 en 'resultado' y envíalo (2).",
        pista: {
          categorias: ["Memoria", "Listas", "Bucles", "Lógica", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [10, 25, 30], [resultado] = 0 y [contador] = 0",
            "Bucles → repetir [3] veces hacer",
            "Listas → obtener elemento de leer [a] en la posición de leer [contador]",
            "Lógica → si (elemento actual ≥ 20) hacer",
            "Memoria → cambiar [resultado] por [resultado + 1]",
            "Salida → enviar a salida (leer [resultado])"
          ],
          pasos: [
            "Inicia 'a' = [10, 25, 30], 'resultado' = 0 y 'contador' = 0.",
            "En 'repetir [3] veces': suma 1 a 'contador'.",
            "Obtén el elemento de la lista 'a' en la posición de 'contador'.",
            "Si el elemento actual ≥ 20, suma 1 a 'resultado'.",
            "Fuera del bucle envía leer [resultado] a salida y pulsa ▶."
          ],
          tip: "25 y 30 cumplen la condición, así que el resultado es 2."
        },
        validar: (s, _c, mem) => mem.resultado === 2 && s.length === 1 && Number(s[0]) === 2
      },
      {
        numero: 4,
        title: "Buscar un número exacto",
        desc: "Cuando el elemento actual coincide con el que buscas, envías un mensaje avisando que lo encontraste.",
        goal: "🎯 Reto: Guarda [3, 7, 9] en 'a'. Recórrela; si encuentras el 7 envía 'ENCONTRADO'.",
        pista: {
          categorias: ["Memoria", "Listas", "Bucles", "Lógica", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [3, 7, 9] y [contador] = 0",
            "Bucles → repetir [3] veces hacer",
            "Listas → obtener elemento de leer [a] en la posición de leer [contador]",
            "Lógica → si (elemento actual = 7) hacer",
            "Salida → enviar a salida ('ENCONTRADO')"
          ],
          pasos: [
            "Guarda [3, 7, 9] en 'a' y 0 en 'contador'.",
            "En 'repetir [3] veces': suma 1 a 'contador'.",
            "Obtén el elemento de la lista 'a' en la posición de 'contador'.",
            "Si el elemento actual = 7, envía el texto 'ENCONTRADO'.",
            "Pulsa ▶ y comprueba que salga ENCONTRADO."
          ],
          tip: "Escribe ENCONTRADO todo en mayúsculas."
        },
        validar: (s) => s.length === 1 && String(s[0]).trim() === "ENCONTRADO"
      },
      {
        numero: 5,
        title: "Posición con bloque de búsqueda",
        desc: "El bloque 'encontrar la primera aparición de' te dice directamente en qué posición aparece un dato dentro de la lista.",
        goal: "🎯 Reto: Guarda [5, 10, 15] en 'a'. Envía la posición de 15 (esperado: 3).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [5, 10, 15]",
            "Listas → en la lista leer [a] encontrar la primera aparición de [15]",
            "Salida → enviar a salida (resultado de la búsqueda)"
          ],
          pasos: [
            "Guarda [5, 10, 15] en 'a'.",
            "Usa el bloque 'encontrar la primera aparición de' con el número 15 en leer [a].",
            "Envía el resultado de la búsqueda a salida.",
            "Pulsa ▶ y verás 3."
          ],
          tip: "Si el número no existiera en la lista, devolvería 0."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 3
      },
      {
        numero: 6,
        title: "Buscar un valor que no existe",
        desc: "Cuando buscas algo que no está en la lista, Blockly devuelve 0 para avisarte que no lo encontró.",
        goal: "🎯 Reto: Guarda [5, 10, 15] en 'a'. Busca la posición de 99 y envíala (0).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [5, 10, 15]",
            "Listas → en la lista leer [a] encontrar la primera aparición de [99]",
            "Salida → enviar a salida (resultado de la búsqueda)"
          ],
          pasos: [
            "Guarda [5, 10, 15] en 'a'.",
            "Busca 99 en leer [a] usando el bloque 'encontrar la primera aparición de'.",
            "Envía el resultado de la búsqueda a salida.",
            "Pulsa ▶ y verás 0."
          ],
          tip: "0 significa 'no encontrado'."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 0
      },
      {
        numero: 7,
        title: "Filtrar negativos",
        desc: "Para quedarte solo con los números negativos, filtra aquellos que sean menores que 0.",
        goal: "🎯 Reto: Guarda [-4, 5, -9] en 'a'. Envía solo los menores que 0: -4, -9.",
        pista: {
          categorias: ["Memoria", "Listas", "Bucles", "Lógica", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [-4, 5, -9] y [contador] = 0",
            "Bucles → repetir [3] veces hacer",
            "Listas → obtener elemento de leer [a] en la posición de leer [contador]",
            "Lógica → si (elemento actual < 0) hacer",
            "Salida → enviar a salida (elemento actual)"
          ],
          pasos: [
            "Guarda [-4, 5, -9] en 'a' y 0 en 'contador'.",
            "En 'repetir [3] veces': suma 1 a 'contador'.",
            "Obtén el elemento de la lista 'a' en la posición de 'contador'.",
            "Si el elemento actual < 0, envíalo a salida.",
            "Pulsa ▶ y verás -4 y -9."
          ],
          tip: "Solo -4 y -9 son menores que 0."
        },
        validar: (s) => s.length === 2 && Number(s[0]) === -4 && Number(s[1]) === -9
      },
      {
        numero: 8,
        title: "Sumar solo los positivos",
        desc: "Aquí combinamos un filtro ('si > 0') con un acumulador ('suma += elemento').",
        goal: "🎯 Reto: Guarda [-5, 10, 20] en 'a'. Suma solo los mayores que 0 en 'suma' y envíala (30).",
        pista: {
          categorias: ["Memoria", "Listas", "Bucles", "Lógica", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [-5, 10, 20], [suma] = 0 y [contador] = 0",
            "Bucles → repetir [3] veces hacer",
            "Listas → obtener elemento de leer [a] en la posición de leer [contador]",
            "Lógica → si (elemento actual > 0) hacer",
            "Memoria → cambiar [suma] por [suma + elemento actual]",
            "Salida → enviar a salida (leer [suma])"
          ],
          pasos: [
            "Inicia 'a' = [-5, 10, 20], 'suma' = 0 y 'contador' = 0.",
            "En 'repetir [3] veces': suma 1 a 'contador'.",
            "Obtén el elemento de la lista 'a' en la posición de 'contador'.",
            "Si el elemento actual > 0, súmalo a 'suma'.",
            "Fuera del bucle envía leer [suma] a salida y pulsa ▶."
          ],
          tip: "El -5 no se suma; 10 + 20 = 30."
        },
        validar: (s, _c, mem) => mem.suma === 30 && s.length === 1 && Number(s[0]) === 30
      },
      {
        numero: 9,
        title: "Encontrar el máximo manualmente",
        desc: "Puedes encontrar el número más grande recorriendo una lista y comparando cada elemento con una variable llamada 'resultado'.",
        goal: "🎯 Reto: Guarda [4, 18, 9] en 'a'. Inicia 'resultado' = 0. Recorre 'a': si elemento > resultado, guarda elemento en 'resultado'. Envía 'resultado' (18).",
        pista: {
          categorias: ["Memoria", "Listas", "Bucles", "Lógica", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [4, 18, 9], [resultado] = 0 y [contador] = 0",
            "Bucles → repetir [3] veces hacer",
            "Listas → obtener elemento de leer [a] en la posición de leer [contador]",
            "Lógica → si (elemento actual > leer [resultado]) hacer",
            "Memoria → cambiar [resultado] por [elemento actual]",
            "Salida → enviar a salida (leer [resultado])"
          ],
          pasos: [
            "Inicia 'a' = [4, 18, 9], 'resultado' = 0 y 'contador' = 0.",
            "En 'repetir [3] veces': suma 1 a 'contador'.",
            "Obtén el elemento de la lista 'a' en la posición de 'contador'.",
            "Si el elemento actual > leer [resultado], guarda ese elemento en 'resultado'.",
            "Fuera del bucle envía leer [resultado] a salida y pulsa ▶."
          ],
          tip: "0 → 4 → 18 (y como 9 no es mayor que 18, se queda en 18)."
        },
        validar: (s, _c, mem) => mem.resultado === 18 && s.length === 1 && Number(s[0]) === 18
      },
      {
        numero: 10,
        title: "Desafío: Etiqueta de búsqueda",
        desc: "Combina una búsqueda con 'si / si no' para decirle al usuario si el dato existe o no.",
        goal: "🎯 Reto: Guarda [2, 4, 6] en 'a'. Si (primera aparición de 4 > 0) envía 'SI', si no 'NO'.",
        pista: {
          categorias: ["Memoria", "Listas", "Lógica", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [2, 4, 6]",
            "Listas → en la lista leer [a] encontrar la primera aparición de [4]",
            "Lógica → si (resultado de búsqueda > 0) hacer / si no",
            "Salida → enviar a salida ('SI' o 'NO')"
          ],
          pasos: [
            "Guarda [2, 4, 6] en 'a'.",
            "En el 'si', pregunta: (encontrar primera aparición de 4 en leer [a]) > 0.",
            "En 'hacer' envía 'SI' y en 'si no' envía 'NO'.",
            "Pulsa ▶ y verás SI."
          ],
          tip: "Como el 4 está en la posición 2 (> 0), imprime SI."
        },
        validar: (s) => s.length === 1 && String(s[0]).trim() === "SI"
      }
    ]
  },

  // =========================================================================
  // TEMA 20: ORDENAMIENTO DE LISTAS (10 retos)
  // =========================================================================
  {
    id: 20,
    nombre: "Ordenamiento de listas",
    niveles: [
      {
        numero: 1,
        title: "Ordenar de menor a mayor",
        desc: "El bloque 'ordenar numérico ascendente' acomoda todos los números de una lista desde el más pequeño hasta el más grande.",
        goal: "🎯 Reto: Guarda [30, 10, 20] en 'a' y envía la lista ordenada ascendente ([10, 20, 30]).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [30, 10, 20]",
            "Listas → ordenar [numérico] [ascendente] leer [a]",
            "Salida → enviar a salida (lista ordenada)"
          ],
          pasos: [
            "Guarda [30, 10, 20] en 'a'.",
            "En 'enviar a salida', encaja el bloque 'ordenar' de Listas.",
            "Asegúrate de que diga 'numérico' y 'ascendente' con leer [a].",
            "Pulsa ▶ y verás [10, 20, 30]."
          ],
          tip: "Ascendente significa que los números van subiendo."
        },
        validar: (s) => s.length === 1 && Array.isArray(s[0]) && s[0].length === 3 && s[0][0] === 10 && s[0][1] === 20 && s[0][2] === 30
      },
      {
        numero: 2,
        title: "Ordenar de mayor a menor",
        desc: "Si cambias 'ascendente' por 'descendente', los números se ordenarán del más grande al más pequeño.",
        goal: "🎯 Reto: Guarda [10, 30, 20] en 'a' y envía la lista ordenada descendente ([30, 20, 10]).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [10, 30, 20]",
            "Listas → ordenar [numérico] [descendente] leer [a]",
            "Salida → enviar a salida (lista ordenada)"
          ],
          pasos: [
            "Guarda [10, 30, 20] en 'a'.",
            "Usa 'ordenar numérico descendente' con leer [a] y envíalo a salida.",
            "Pulsa ▶ y verás [30, 20, 10]."
          ],
          tip: "Descendente significa que van bajando."
        },
        validar: (s) => s.length === 1 && Array.isArray(s[0]) && s[0].length === 3 && s[0][0] === 30 && s[0][1] === 20 && s[0][2] === 10
      },
      {
        numero: 3,
        title: "Ordenar alfabéticamente",
        desc: "Con el desplegable en 'alfabético', Neurobot acomoda palabras de la A a la Z como en un diccionario.",
        goal: "🎯 Reto: Guarda ['C', 'A', 'B'] en 'a' y envíala ordenada alfabéticamente ascendente (['A', 'B', 'C']).",
        pista: {
          categorias: ["Memoria", "Listas", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = ['C', 'A', 'B']",
            "Listas → ordenar [alfabético] [ascendente] leer [a]",
            "Salida → enviar a salida (lista ordenada)"
          ],
          pasos: [
            "Guarda ['C', 'A', 'B'] en 'a'.",
            "Toma 'ordenar' de Listas y elige 'alfabético' y 'ascendente'.",
            "Encaja leer [a] dentro del bloque 'ordenar' y envía el resultado a salida.",
            "Pulsa ▶ y comprueba el resultado."
          ],
          tip: "Alfabético ascendente ordena de la A a la Z."
        },
        validar: (s) => s.length === 1 && Array.isArray(s[0]) && s[0].length === 3 && s[0][0] === "A" && s[0][1] === "B" && s[0][2] === "C"
      },
      {
        numero: 4,
        title: "Orden alfabético inverso",
        desc: "También puedes ordenar palabras de la Z a la A eligiendo 'alfabético' y 'descendente'.",
        goal: "🎯 Reto: Guarda ['A', 'C', 'B'] en 'a' y ordénala alfabético descendente (['C', 'B', 'A']).",
        pista: {
          categorias: ["Memoria", "Listas", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = ['A', 'C', 'B']",
            "Listas → ordenar [alfabético] [descendente] leer [a]",
            "Salida → enviar a salida (lista ordenada)"
          ],
          pasos: [
            "Guarda ['A', 'C', 'B'] en 'a'.",
            "Usa 'ordenar alfabético descendente' con leer [a] y envíalo a salida.",
            "Pulsa ▶ y verás ['C', 'B', 'A']."
          ],
          tip: "De la Z hacia la A."
        },
        validar: (s) => s.length === 1 && Array.isArray(s[0]) && s[0].length === 3 && s[0][0] === "C" && s[0][1] === "B" && s[0][2] === "A"
      },
      {
        numero: 5,
        title: "Guardar lista ordenada y ver el mínimo",
        desc: "Si guardas una lista ya ordenada de menor a mayor, el primer elemento siempre será el más pequeño.",
        goal: "🎯 Reto: Guarda [50, 10, 40] en 'a'. Guarda la lista ordenada ascendente en 'b' y envía el primero de 'b' (10).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [50, 10, 40]",
            "Memoria → guardar [b] = ordenar numérico ascendente leer [a]",
            "Listas → en la lista leer [b] obtener primero",
            "Salida → enviar a salida (primer elemento)"
          ],
          pasos: [
            "Guarda [50, 10, 40] en 'a'.",
            "Guarda 'ordenar numérico ascendente leer [a]' en 'b'.",
            "Envía 'obtener primero' de leer [b] a salida y pulsa ▶."
          ],
          tip: "Al ordenar ascendente, el mínimo siempre queda primero."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 10
      },
      {
        numero: 6,
        title: "Guardar lista ordenada y ver el máximo",
        desc: "En una lista ordenada ascendente, el número más grande siempre queda al final ('último').",
        goal: "🎯 Reto: Guarda [50, 10, 40] en 'a'. Ordénala ascendente en 'b' y envía el último de 'b' (50).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [50, 10, 40]",
            "Memoria → guardar [b] = ordenar numérico ascendente leer [a]",
            "Listas → en la lista leer [b] obtener último",
            "Salida → enviar a salida (último elemento)"
          ],
          pasos: [
            "Guarda [50, 10, 40] en 'a'.",
            "Guarda 'ordenar numérico ascendente leer [a]' en 'b'.",
            "Envía 'obtener último' de leer [b] a salida y pulsa ▶."
          ],
          tip: "Al ordenar de menor a mayor, el máximo queda al último."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 50
      },
      {
        numero: 7,
        title: "La mediana (elemento del medio)",
        desc: "La mediana es el valor que queda justo en el centro cuando ordenas una lista de números.",
        goal: "🎯 Reto: Guarda [90, 20, 50] en 'a'. Ordénala ascendente en 'b' y envía el #2 (50).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [90, 20, 50]",
            "Memoria → guardar [b] = ordenar numérico ascendente leer [a]",
            "Listas → en la lista leer [b] obtener # [2]",
            "Salida → enviar a salida (elemento del medio)"
          ],
          pasos: [
            "Guarda [90, 20, 50] en 'a'.",
            "Ordénala ascendente y guárdala en 'b' → [20, 50, 90].",
            "Envía el elemento #2 de leer [b] a salida y pulsa ▶."
          ],
          tip: "También existe 'mediana de la lista' en Cálculos, ¡pero aquí la hallamos ordenando!"
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 50
      },
      {
        numero: 8,
        title: "Ordenar negativos",
        desc: "Recuerda que entre números negativos, el -10 es más pequeño que el -1.",
        goal: "🎯 Reto: Guarda [-1, -10, -5] en 'a' y envíala ordenada ascendente ([-10, -5, -1]).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [-1, -10, -5]",
            "Listas → ordenar [numérico] [ascendente] leer [a]",
            "Salida → enviar a salida (lista ordenada)"
          ],
          pasos: [
            "Guarda [-1, -10, -5] en 'a'.",
            "Envía 'ordenar numérico ascendente leer [a]' a salida y pulsa ▶."
          ],
          tip: "El orden numérico real es -10, luego -5, luego -1."
        },
        validar: (s) => s.length === 1 && Array.isArray(s[0]) && s[0].length === 3 && s[0][0] === -10 && s[0][1] === -5 && s[0][2] === -1
      },
      {
        numero: 9,
        title: "Invertir una lista ya ordenada",
        desc: "Si ordenas ascendente y luego aplicas 'invertir', obtienes el mismo resultado que ordenar descendente.",
        goal: "🎯 Reto: Guarda [3, 1, 2] en 'a'. Ordénala ascendente en 'b' y envía 'invertir leer [b]' ([3, 2, 1]).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [3, 1, 2]",
            "Memoria → guardar [b] = ordenar numérico ascendente leer [a]",
            "Listas → invertir leer [b]",
            "Salida → enviar a salida (lista invertida)"
          ],
          pasos: [
            "Guarda [3, 1, 2] en 'a'.",
            "Guarda 'ordenar numérico ascendente leer [a]' en 'b'.",
            "Envía 'invertir leer [b]' a salida y pulsa ▶."
          ],
          tip: "[1, 2, 3] invertida queda [3, 2, 1]."
        },
        validar: (s) => s.length === 1 && Array.isArray(s[0]) && s[0].length === 3 && s[0][0] === 3 && s[0][1] === 2 && s[0][2] === 1
      },
      {
        numero: 10,
        title: "Desafío: Podio de ganadores",
        desc: "Ordena los puntajes de mayor a menor y muestra únicamente al ganador (el primer lugar).",
        goal: "🎯 Reto: Guarda [120, 350, 210] en 'a'. Ordénala descendente en 'b' y envía el primero de 'b' (350).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [120, 350, 210]",
            "Memoria → guardar [b] = ordenar numérico descendente leer [a]",
            "Listas → en la lista leer [b] obtener primero",
            "Salida → enviar a salida (primer elemento)"
          ],
          pasos: [
            "Guarda [120, 350, 210] en 'a'.",
            "Ordénala descendente en 'b' → [350, 210, 120].",
            "Envía 'obtener primero' de leer [b] a salida y pulsa ▶."
          ],
          tip: "El puntaje más alto es 350."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 350
      }
    ]
  },

  // =========================================================================
  // TEMA 21: LISTAS Y TEXTO (10 retos)
  // =========================================================================
  {
    id: 21,
    nombre: "Listas y texto",
    niveles: [
      {
        numero: 1,
        title: "Separar texto en lista",
        desc: "Con el bloque 'crear lista a partir del texto ... con el delimitador' puedes partir una frase en pedazos separados por comas o espacios.",
        goal: "🎯 Reto: Convierte 'A,B,C' en lista usando ',' como separador, guárdala en 'a' y envíala.",
        pista: {
          categorias: ["Memoria", "Listas", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] =",
            "Listas → crear lista a partir del texto [ ] con el delimitador [ ]",
            "Texto → 'A,B,C' y ','",
            "Salida → enviar a salida (leer [a])"
          ],
          pasos: [
            "Pon 'guardar en memoria [a] =' con 'crear lista a partir del texto ... con el delimitador ...' de Listas.",
            "En texto pon 'A,B,C' y en delimitador pon ',' (una coma).",
            "Envía leer [a] a salida y pulsa ▶."
          ],
          tip: "Verás ['A', 'B', 'C'] en la Consola."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 3 && mem.a[0] === "A" && mem.a[1] === "B" && mem.a[2] === "C" && s.length === 1
      },
      {
        numero: 2,
        title: "Unir lista en texto",
        desc: "Hacer lo contrario es muy fácil: cambias el desplegable a 'crear texto a partir de la lista' para juntar las piezas en una sola frase.",
        goal: "🎯 Reto: Guarda ['Hola', 'Neurobot'] en 'a' y únela con ' ' (un espacio): Hola Neurobot",
        pista: {
          categorias: ["Memoria", "Listas", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = ['Hola', 'Neurobot']",
            "Listas → crear texto a partir de la lista [leer [a]] con el delimitador [' ']",
            "Salida → enviar a salida (texto resultante)"
          ],
          pasos: [
            "Guarda ['Hola', 'Neurobot'] en 'a'.",
            "Toma el bloque 'crear lista a partir del texto' y cámbialo a 'crear texto a partir de la lista'.",
            "Pon leer [a] y como delimitador un espacio ' '.",
            "Envía el texto resultante a salida, pulsa ▶ y verás 'Hola Neurobot'."
          ],
          tip: "No olvides poner un espacio dentro de las comillas del delimitador."
        },
        validar: (s) => s.length === 1 && String(s[0]) === "Hola Neurobot"
      },
      {
        numero: 3,
        title: "Unir con guiones",
        desc: "Puedes elegir cualquier símbolo como pegamento entre las palabras, por ejemplo un guion '-'.",
        goal: "🎯 Reto: Guarda ['10', '20', '30'] en 'a' y únela con '-' → 10-20-30",
        pista: {
          categorias: ["Memoria", "Listas", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = ['10', '20', '30']",
            "Listas → crear texto a partir de la lista [leer [a]] con el delimitador ['-']",
            "Salida → enviar a salida (texto resultante)"
          ],
          pasos: [
            "Guarda ['10', '20', '30'] en 'a'.",
            "Usa 'crear texto a partir de la lista leer [a] con el delimitador -'.",
            "Envía el texto resultante a salida.",
            "Pulsa ▶ y verás 10-20-30."
          ],
          tip: "Los textos unidos con guion son ideales para códigos o fechas."
        },
        validar: (s) => s.length === 1 && String(s[0]) === "10-20-30"
      },
      {
        numero: 4,
        title: "Contar palabras en una frase",
        desc: "Si partes una frase usando el espacio ' ' como delimitador, la longitud de esa lista será el número de palabras.",
        goal: "🎯 Reto: Parte 'uno dos tres' por espacio en 'a' y envía su longitud (3).",
        pista: {
          categorias: ["Memoria", "Listas", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = crear lista a partir del texto ['uno dos tres'] con delimitador [' ']",
            "Listas → longitud de leer [a]",
            "Salida → enviar a salida (longitud de la lista)"
          ],
          pasos: [
            "Guarda en 'a' la lista obtenida al separar 'uno dos tres' con un espacio ' '.",
            "Envía 'longitud de leer [a]' a salida y pulsa ▶."
          ],
          tip: "La lista queda ['uno', 'dos', 'tres'], que tiene longitud 3."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 3 && s.length === 1 && Number(s[0]) === 3
      },
      {
        numero: 5,
        title: "Obtener la primera palabra",
        desc: "Una vez convertida una frase en lista, puedes sacar cualquier palabra con 'obtener'.",
        goal: "🎯 Reto: Parte 'Sol Luna Mar' por espacio en 'a' y envía la primera palabra (Sol).",
        pista: {
          categorias: ["Memoria", "Listas", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = crear lista a partir del texto ['Sol Luna Mar'] con delimitador [' ']",
            "Listas → en la lista leer [a] obtener primero",
            "Salida → enviar a salida (primera palabra)"
          ],
          pasos: [
            "Usa el bloque 'crear lista a partir del texto' para separar 'Sol Luna Mar' por espacio.",
            "Guarda la lista obtenida en 'a'.",
            "Envía 'obtener primero' de leer [a] a salida y pulsa ▶."
          ],
          tip: "La primera palabra es Sol."
        },
        validar: (s) => s.length === 1 && String(s[0]).trim() === "Sol"
      },
      {
        numero: 6,
        title: "Obtener la última palabra",
        desc: "Usa la misma técnica, pero ahora pide el último elemento.",
        goal: "🎯 Reto: Parte 'Sol Luna Mar' por espacio en 'a' y envía la última palabra (Mar).",
        pista: {
          categorias: ["Memoria", "Listas", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = crear lista a partir del texto ['Sol Luna Mar'] con delimitador [' ']",
            "Listas → en la lista leer [a] obtener último",
            "Salida → enviar a salida (última palabra)"
          ],
          pasos: [
            "Usa el bloque 'crear lista a partir del texto' para separar 'Sol Luna Mar' por espacio.",
            "Guarda la lista obtenida en 'a'.",
            "Envía 'obtener último' de leer [a] a salida y pulsa ▶."
          ],
          tip: "La última palabra es Mar."
        },
        validar: (s) => s.length === 1 && String(s[0]).trim() === "Mar"
      },
      {
        numero: 7,
        title: "Cambiar comas por guiones",
        desc: "Truco pro: separa un texto por ',' y luego únelo con '-'. ¡Así cambias el separador en dos pasos!",
        goal: "🎯 Reto: Convierte 'a,b,c' en lista en 'a' (delimitador ',') y únela con '-' → a-b-c",
        pista: {
          categorias: ["Memoria", "Listas", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = crear lista a partir del texto ['a,b,c'] con delimitador [',']",
            "Listas → crear texto a partir de la lista [leer [a]] con delimitador ['-']",
            "Salida → enviar a salida (texto resultante)"
          ],
          pasos: [
            "Separa 'a,b,c' usando ',' y guárdalo en 'a'.",
            "Envía 'crear texto a partir de la lista leer [a] con el delimitador -'.",
            "Pulsa ▶ y verás a-b-c."
          ],
          tip: "Separar y volver a unir sirve mucho para limpiar datos."
        },
        validar: (s) => s.length === 1 && String(s[0]) === "a-b-c"
      },
      {
        numero: 8,
        title: "Invertir el orden de las palabras",
        desc: "Separa una frase en palabras, dale la vuelta con 'invertir' y vuélvela a unir con espacios.",
        goal: "🎯 Reto: Guarda ['Uno', 'Dos'] en 'a', inviértela en 'b' y únela con ' ' → Dos Uno",
        pista: {
          categorias: ["Memoria", "Listas", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = ['Uno', 'Dos']",
            "Memoria → guardar [b] = invertir leer [a]",
            "Listas → crear texto a partir de la lista [leer [b]] con delimitador [' ']",
            "Salida → enviar a salida (texto resultante)"
          ],
          pasos: [
            "Guarda ['Uno', 'Dos'] en 'a'.",
            "Guarda 'invertir leer [a]' en 'b'.",
            "Envía 'crear texto a partir de la lista leer [b] con el delimitador ' ' a salida.",
            "Pulsa ▶ y verás Dos Uno."
          ],
          tip: "No olvides el espacio en el delimitador."
        },
        validar: (s) => s.length === 1 && String(s[0]) === "Dos Uno"
      },
      {
        numero: 9,
        title: "Unir números de una lista",
        desc: "También puedes unir una lista de números para mostrarlos todos en una sola línea separados por comas.",
        goal: "🎯 Reto: Guarda [1, 2, 3] en 'a' y únela con ',' → 1,2,3",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [1, 2, 3]",
            "Listas → crear texto a partir de la lista [leer [a]] con delimitador [',']",
            "Salida → enviar a salida (texto resultante)"
          ],
          pasos: [
            "Guarda [1, 2, 3] en 'a'.",
            "Envía 'crear texto a partir de la lista leer [a] con el delimitador ,' a salida.",
            "Pulsa ▶ y comprueba que aparezca exactamente 1,2,3."
          ],
          tip: "Sin espacios: exactamente 1,2,3."
        },
        validar: (s) => s.length === 1 && String(s[0]) === "1,2,3"
      },
      {
        numero: 10,
        title: "Desafío: Lista ordenada y unida",
        desc: "Junta lo que aprendiste en los Temas 20 y 21: ordena las letras y luego únelas en una sola palabra separada por guiones.",
        goal: "🎯 Reto: Guarda ['C', 'A', 'B'] en 'a', ordénala alfabético ascendente en 'b' y únela con '-' → A-B-C",
        pista: {
          categorias: ["Memoria", "Listas", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = ['C', 'A', 'B']",
            "Memoria → guardar [b] = ordenar alfabético ascendente leer [a]",
            "Listas → crear texto a partir de la lista [leer [b]] con delimitador ['-']",
            "Salida → enviar a salida (texto resultante)"
          ],
          pasos: [
            "Guarda ['C', 'A', 'B'] en 'a'.",
            "Ordénala alfabético ascendente en 'b'.",
            "Usa 'crear texto a partir de la lista leer [b] con el delimitador -'.",
            "Envía el texto resultante a salida y pulsa ▶."
          ],
          tip: "Debe aparecer exactamente A-B-C."
        },
        validar: (s) => s.length === 1 && String(s[0]) === "A-B-C"
      }
    ]
  }
);