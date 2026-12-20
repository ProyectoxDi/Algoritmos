window.TEMARIO_COMPLETO = window.TEMARIO_COMPLETO || [];

window.TEMARIO_COMPLETO.push(
  // =========================================================================
  // TEMA 22: SUBLISTAS Y REBANADAS (10 retos)
  // =========================================================================
  {
    id: 22,
    nombre: "Sublistas y rebanadas",
    niveles: [
      {
        numero: 1,
        title: "Los dos primeros elementos",
        desc: "Una sublista es como cortar una rebanada de un pastel. Con 'obtener sublista desde # ... hasta #' puedes sacar una parte de la lista.",
        goal: "🎯 Reto: Guarda [10, 20, 30, 40] en 'a' y obtén la sublista desde #1 hasta #2 ([10, 20]).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [10, 20, 30, 40]",
            "Salida → enviar a salida",
            "Listas → en la lista leer [a] obtener sublista desde [#] [1] hasta [#] [2]"
          ],
          pasos: [
            "Guarda [10, 20, 30, 40] en 'a'.",
            "En 'enviar a salida', pon 'obtener sublista' de Listas.",
            "Elige desde '#' 1 hasta '#' 2.",
            "Pulsa ▶ y verás [10, 20]."
          ],
          tip: "Las posiciones #1 y #2 son los dos primeros elementos."
        },
        validar: (s) =>
          s.length === 1 &&
          Array.isArray(s[0]) &&
          s[0].length === 2 &&
          s[0][0] === 10 &&
          s[0][1] === 20
      },
      {
        numero: 2,
        title: "Los dos últimos elementos",
        desc: "También puedes cortar el final de la lista indicando desde #3 hasta #4 (o hasta 'último').",
        goal: "🎯 Reto: Guarda [10, 20, 30, 40] en 'a' y obtén desde #3 hasta 'último' ([30, 40]).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [10, 20, 30, 40]",
            "Salida → enviar a salida",
            "Listas → en la lista leer [a] obtener sublista desde [#] [3] hasta [último]"
          ],
          pasos: [
            "Guarda [10, 20, 30, 40] en 'a'.",
            "Usa 'obtener sublista desde #3 hasta último' y envíala a salida.",
            "Pulsa ▶ y verás [30, 40]."
          ],
          tip: "También funciona usando hasta '#' 4."
        },
        validar: (s) =>
          s.length === 1 &&
          Array.isArray(s[0]) &&
          s[0].length === 2 &&
          s[0][0] === 30 &&
          s[0][1] === 40
      },
      {
        numero: 3,
        title: "La parte del medio",
        desc: "Cortar desde #2 hasta #3 te deja exactamente los elementos que estaban en el centro.",
        goal: "🎯 Reto: Guarda [10, 20, 30, 40] en 'a' y obtén desde #2 hasta #3 ([20, 30]).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [10, 20, 30, 40]",
            "Salida → enviar a salida",
            "Listas → en la lista leer [a] obtener sublista desde [#] [2] hasta [#] [3]"
          ],
          pasos: [
            "Guarda [10, 20, 30, 40] en 'a'.",
            "Obtén la sublista desde #2 hasta #3 y envíala a salida.",
            "Pulsa ▶ y verás [20, 30]."
          ],
          tip: "El primero (#1) y el último (#4) quedan afuera."
        },
        validar: (s) =>
          s.length === 1 &&
          Array.isArray(s[0]) &&
          s[0].length === 2 &&
          s[0][0] === 20 &&
          s[0][1] === 30
      },
      {
        numero: 4,
        title: "Desde el primero hasta el #3",
        desc: "Usar 'primero' como inicio hace tu código aún más fácil de leer.",
        goal: "🎯 Reto: Guarda [1, 2, 3, 4, 5] en 'a' y obtén desde 'primero' hasta #3 ([1, 2, 3]).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [1, 2, 3, 4, 5]",
            "Salida → enviar a salida",
            "Listas → en la lista leer [a] obtener sublista desde [primero] hasta [#] [3]"
          ],
          pasos: [
            "Guarda [1, 2, 3, 4, 5] en 'a'.",
            "En 'obtener sublista', deja 'primero' al inicio y pon '#' 3 al final.",
            "Pulsa ▶ y verás [1, 2, 3]."
          ],
          tip: "Tu rebanada tendrá 3 elementos."
        },
        validar: (s) =>
          s.length === 1 &&
          Array.isArray(s[0]) &&
          s[0].length === 3 &&
          s[0][0] === 1 &&
          s[0][1] === 2 &&
          s[0][2] === 3
      },
      {
        numero: 5,
        title: "Longitud de una sublista",
        desc: "Si guardas la rebanada en otra variable 'b', puedes preguntarle cuántos elementos tiene.",
        goal: "🎯 Reto: Guarda [1, 2, 3, 4, 5] en 'a'. Guarda sublista (#2 a #4) en 'b' y envía la longitud de 'b' (3).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [1, 2, 3, 4, 5]",
            "Memoria → guardar [b] = en la lista leer [a] obtener sublista desde [#] [2] hasta [#] [4]",
            "Salida → enviar a salida (longitud de leer [b])"
          ],
          pasos: [
            "Guarda [1, 2, 3, 4, 5] en 'a'.",
            "Guarda la sublista desde #2 hasta #4 en 'b' ([2, 3, 4]).",
            "Envía 'longitud de leer [b]' a salida y pulsa ▶."
          ],
          tip: "Del 2 al 4 hay 3 números."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 3
      },
      {
        numero: 6,
        title: "Sumar solo una parte",
        desc: "Combinando sublista + suma de la lista, puedes sumar solo un pedazo de los datos.",
        goal: "🎯 Reto: Guarda [10, 20, 30, 40] en 'a'. Guarda sublista (#1 a #2) en 'b' y envía la suma de 'b' (30).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [10, 20, 30, 40]",
            "Memoria → guardar [b] = en la lista leer [a] obtener sublista desde [#] [1] hasta [#] [2]",
            "Salida → enviar a salida (suma de la lista leer [b])"
          ],
          pasos: [
            "Guarda [10, 20, 30, 40] en 'a'.",
            "Guarda la sublista #1 a #2 en 'b' ([10, 20]).",
            "Envía 'suma de la lista leer [b]' a salida y pulsa ▶."
          ],
          tip: "10 + 20 = 30."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 30
      },
      {
        numero: 7,
        title: "Sublista de textos",
        desc: "Cortar sublista funciona exactamente igual con palabras o nombres.",
        goal: "🎯 Reto: Guarda ['L', 'M', 'X', 'J'] en 'a'. Obtén desde #2 hasta #3 (['M', 'X']).",
        pista: {
          categorias: ["Memoria", "Listas", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = ['L', 'M', 'X', 'J']",
            "Salida → enviar a salida",
            "Listas → en la lista leer [a] obtener sublista desde [#] [2] hasta [#] [3]"
          ],
          pasos: [
            "Guarda ['L', 'M', 'X', 'J'] en 'a'.",
            "Envía la sublista desde #2 hasta #3 y pulsa ▶."
          ],
          tip: "Saldrá ['M', 'X']."
        },
        validar: (s) =>
          s.length === 1 &&
          Array.isArray(s[0]) &&
          s[0].length === 2 &&
          s[0][0] === "M" &&
          s[0][1] === "X"
      },
      {
        numero: 8,
        title: "Sublista invertida",
        desc: "Puedes encadenar 'invertir' por fuera de 'obtener sublista' para darle la vuelta solo a la rebanada.",
        goal: "🎯 Reto: Guarda [1, 2, 3, 4] en 'a'. Guarda sublista (#1 a #3) en 'b' y envía 'invertir leer [b]' ([3, 2, 1]).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [1, 2, 3, 4]",
            "Memoria → guardar [b] = en la lista leer [a] obtener sublista desde [#] [1] hasta [#] [3]",
            "Salida → enviar a salida (invertir leer [b])"
          ],
          pasos: [
            "Guarda [1, 2, 3, 4] en 'a'.",
            "Guarda la sublista desde #1 hasta #3 en 'b'.",
            "Envía 'invertir leer [b]' a salida y pulsa ▶."
          ],
          tip: "[1, 2, 3] invertida queda [3, 2, 1]."
        },
        validar: (s) =>
          s.length === 1 &&
          Array.isArray(s[0]) &&
          s[0].length === 3 &&
          s[0][0] === 3 &&
          s[0][1] === 2 &&
          s[0][2] === 1
      },
      {
        numero: 9,
        title: "Unir una sublista en texto",
        desc: "Después de sacar un pedazo de una lista de letras, puedes unirlo en una sola palabra.",
        goal: "🎯 Reto: Guarda ['A', 'B', 'C', 'D'] en 'a'. Guarda sublista (#1 a #2) en 'b' y únela con '' (texto vacío) → AB",
        pista: {
          categorias: ["Memoria", "Listas", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = ['A', 'B', 'C', 'D']",
            "Memoria → guardar [b] = en la lista leer [a] obtener sublista desde [#] [1] hasta [#] [2]",
            "Salida → enviar a salida (crear texto de leer [b] con '')"
          ],
          pasos: [
            "Guarda ['A', 'B', 'C', 'D'] en 'a'.",
            "Guarda la sublista desde #1 hasta #2 en 'b'.",
            "Usa 'crear texto a partir de la lista leer [b]' con delimitador vacío '' y pulsa ▶."
          ],
          tip: "El delimitador vacío junta las letras sin espacio: AB."
        },
        validar: (s) => s.length === 1 && String(s[0]) === "AB"
      },
      {
        numero: 10,
        title: "Desafío: Top 2 de puntajes",
        desc: "Un clásico de los videojuegos: ordenas todos los puntajes de mayor a menor y recortas solo los 2 primeros lugares.",
        goal: "🎯 Reto: Guarda [50, 90, 20, 80] en 'a'. Ordénala descendente en 'b' y envía sublista (#1 a #2) ([90, 80]).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [50, 90, 20, 80]",
            "Memoria → guardar [b] = ordenar numérico descendente leer [a]",
            "Salida → enviar a salida (en la lista leer [b] obtener sublista desde [#] [1] hasta [#] [2])"
          ],
          pasos: [
            "Guarda [50, 90, 20, 80] en 'a'.",
            "Ordénala descendente en 'b' → [90, 80, 50, 20].",
            "Envía la sublista desde #1 hasta #2 de leer [b] y pulsa ▶."
          ],
          tip: "Los dos mejores puntajes son 90 y 80."
        },
        validar: (s) =>
          s.length === 1 &&
          Array.isArray(s[0]) &&
          s[0].length === 2 &&
          s[0][0] === 90 &&
          s[0][1] === 80
      }
    ]
  },

  // =========================================================================
  // TEMA 23: TEXTOS Y SUBCADENAS (10 retos)
  // =========================================================================
  {
    id: 23,
    nombre: "Textos y subcadenas",
    niveles: [
      {
        numero: 1,
        title: "Primera letra",
        desc: "Igual que con las listas, puedes sacar una sola letra de una palabra usando 'en el texto ... obtener la letra'.",
        goal: "🎯 Reto: De la palabra 'Neurobot', obtén la primera letra y envíala (N).",
        pista: {
          categorias: ["Salida", "Texto"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → en el texto ['Neurobot'] obtener la letra [primera]"
          ],
          pasos: [
            "Pon 'enviar a salida' y encaja 'en el texto ... obtener la letra' de Texto.",
            "Escribe 'Neurobot' y asegúrate que diga 'la primera letra'.",
            "Pulsa ▶ y verás N."
          ],
          tip: "Fíjate en la N mayúscula."
        },
        validar: (s) => s.length === 1 && String(s[0]) === "N"
      },
      {
        numero: 2,
        title: "Última letra",
        desc: "Cambia el desplegable a 'la última letra' para obtener siempre el final de cualquier palabra.",
        goal: "🎯 Reto: De la palabra 'Neurobot', obtén la última letra y envíala (t).",
        pista: {
          categorias: ["Salida", "Texto"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → en el texto ['Neurobot'] obtener [la última letra]"
          ],
          pasos: [
            "Usa 'en el texto Neurobot obtener la última letra' dentro de 'enviar a salida'.",
            "Pulsa ▶ y verás t."
          ],
          tip: "La última letra de Neurobot es t (minúscula)."
        },
        validar: (s) => s.length === 1 && String(s[0]) === "t"
      },
      {
        numero: 3,
        title: "Letra en posición #3",
        desc: "Elige '#' para sacar la letra que está exactamente en el lugar que tú quieras.",
        goal: "🎯 Reto: De la palabra 'Robot', obtén la letra #3 y envíala (b).",
        pista: {
          categorias: ["Salida", "Texto", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → en el texto ['Robot'] obtener la letra [#] [3]"
          ],
          pasos: [
            "Pon 'en el texto Robot obtener la letra # 3' dentro de 'enviar a salida'.",
            "Pulsa ▶ y verás b."
          ],
          tip: "#1 es R, #2 es o, #3 es b."
        },
        validar: (s) => s.length === 1 && String(s[0]) === "b"
      },
      {
        numero: 4,
        title: "Cortar una subcadena",
        desc: "Con 'obtener subcadena desde ... hasta ...' puedes recortar un trozo completo de una palabra.",
        goal: "🎯 Reto: De 'Programacion', obtén la subcadena desde #1 hasta #4 (Prog).",
        pista: {
          categorias: ["Salida", "Texto", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → en el texto ['Programacion'] obtener subcadena desde # [1] hasta # [4]"
          ],
          pasos: [
            "Arrastra 'obtener subcadena' de Texto dentro de 'enviar a salida'.",
            "Pon 'Programacion', desde '#' 1 hasta '#' 4.",
            "Pulsa ▶ y verás Prog."
          ],
          tip: "P(1), r(2), o(3), g(4)."
        },
        validar: (s) => s.length === 1 && String(s[0]) === "Prog"
      },
      {
        numero: 5,
        title: "Segunda mitad de una palabra",
        desc: "Recorta la palabra 'Neurobot' desde la letra #6 hasta la última para descubrir 'bot'.",
        goal: "🎯 Reto: De 'Neurobot', obtén la subcadena desde #6 hasta 'la última letra' (bot).",
        pista: {
          categorias: ["Salida", "Texto", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → en el texto ['Neurobot'] obtener subcadena desde # [6] hasta [la última letra]"
          ],
          pasos: [
            "Pon 'Neurobot', desde '#' 6 hasta 'la última letra'.",
            "Pulsa ▶ y verás bot."
          ],
          tip: "N(1) e(2) u(3) r(4) o(5) b(6) o(7) t(8)."
        },
        validar: (s) => s.length === 1 && String(s[0]) === "bot"
      },
      {
        numero: 6,
        title: "Buscar una palabra dentro de otra",
        desc: "El bloque 'encontrar la primera aparición del texto ... en el texto ...' busca dónde empieza un pedazo dentro de una frase.",
        goal: "🎯 Reto: Busca la posición de 'bot' dentro de 'Neurobot' y envíala (esperado: 6).",
        pista: {
          categorias: ["Salida", "Texto"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → en el texto ['Neurobot'] encontrar la [primera] aparición del texto ['bot']"
          ],
          pasos: [
            "Pon 'encontrar la primera aparición' de Texto dentro de 'enviar a salida'.",
            "En el texto largo pon 'Neurobot' y en el texto buscado pon 'bot'.",
            "Pulsa ▶ y verás 6."
          ],
          tip: "'bot' empieza justo en la posición 6."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 6
      },
      {
        numero: 7,
        title: "Buscar texto que no está",
        desc: "Si la palabra buscada no aparece, el bloque devuelve 0.",
        goal: "🎯 Reto: Busca la posición de 'xyz' dentro de 'Neurobot' y envíala (0).",
        pista: {
          categorias: ["Salida", "Texto"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → en el texto ['Neurobot'] encontrar la primera aparición de ['xyz']"
          ],
          pasos: [
            "Busca 'xyz' dentro de 'Neurobot' y envíalo a salida.",
            "Pulsa ▶ y verás 0."
          ],
          tip: "0 significa que no existe esa subcadena."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 0
      },
      {
        numero: 8,
        title: "Detectar si contiene una palabra",
        desc: "Con 'si (primera aparición > 0)' puedes hacer que Neurobot reaccione solo cuando un mensaje contiene una palabra clave.",
        goal: "🎯 Reto: Si 'Hola Neurobot' contiene 'Neuro' (aparición > 0), envía 'SI'.",
        pista: {
          categorias: ["Lógica", "Texto", "Cálculos", "Salida"],
          bloques: [
            "Lógica → si (encontrar 'Neuro' en 'Hola Neurobot') > 0 hacer",
            "Salida → enviar a salida y Texto 'SI'"
          ],
          pasos: [
            "Pon 'si ... hacer' con la comparación '>' 0.",
            "A la izquierda pon 'en el texto Hola Neurobot encontrar la primera aparición de Neuro'.",
            "Dentro del 'hacer' envía 'SI' y pulsa ▶."
          ],
          tip: "Como 'Neuro' sí está dentro del saludo, imprime SI."
        },
        validar: (s) => s.length === 1 && String(s[0]).trim() === "SI"
      },
      {
        numero: 9,
        title: "Primera letra en mayúscula",
        desc: "Aquí combinamos 'obtener la primera letra' con 'a MAYÚSCULAS' para resaltar una inicial.",
        goal: "🎯 Reto: Toma la primera letra de 'robot' y conviértela a mayúsculas: R",
        pista: {
          categorias: ["Salida", "Texto"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → a MAYÚSCULAS",
            "Texto → en el texto ['robot'] obtener la primera letra"
          ],
          pasos: [
            "Pon 'a MAYÚSCULAS' dentro de 'enviar a salida'.",
            "Dentro pon 'en el texto robot obtener la primera letra'.",
            "Pulsa ▶ y verás R."
          ],
          tip: "De adentro hacia afuera: primero saca 'r' y luego la vuelve 'R'."
        },
        validar: (s) => s.length === 1 && String(s[0]) === "R"
      },
      {
        numero: 10,
        title: "Desafío: Iniciales de un nombre",
        desc: "Junta la primera letra de 'Hola' y la primera letra de 'Neurobot' con 'crear texto con'.",
        goal: "🎯 Reto: Une la primera letra de 'Hola' y la primera letra de 'Neurobot' → HN",
        pista: {
          categorias: ["Salida", "Texto"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → crear texto con",
            "Texto → en el texto ... obtener la primera letra (×2)"
          ],
          pasos: [
            "Pon 'enviar a salida' con 'crear texto con'.",
            "En la izquierda saca la primera letra de 'Hola'.",
            "En la derecha saca la primera letra de 'Neurobot'.",
            "Pulsa ▶ y verás HN."
          ],
          tip: "Sin espacios en medio: exactamente HN."
        },
        validar: (s) => s.length === 1 && String(s[0]) === "HN"
      }
    ]
  },

  // =========================================================================
  // TEMA 24: LÓGICA INTEGRADA (10 retos)
  // =========================================================================
  {
    id: 24,
    nombre: "Lógica integrada",
    niveles: [
      {
        numero: 1,
        title: "Validar y sumar",
        desc: "En proyectos reales combinamos variables, decisiones y matemáticas en un mismo programa.",
        goal: "🎯 Reto: Guarda a = 15 y b = 25. Si (a + b ≥ 40) envía 'OK', si no 'BAJO'.",
        pista: {
          categorias: ["Memoria", "Cálculos", "Lógica", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = 15 y [b] = 25",
            "Lógica → si (leer [a] + leer [b] ≥ 40) ... si no",
            "Salida → enviar a salida ('OK' o 'BAJO')"
          ],
          pasos: [
            "Guarda 15 en 'a' y 25 en 'b'.",
            "En el 'si', compara (leer [a] + leer [b]) ≥ 40.",
            "En 'hacer' envía 'OK' y en 'si no' envía 'BAJO'.",
            "Pulsa ▶ y verás OK."
          ],
          tip: "15 + 25 = 40, así que cumple ≥ 40."
        },
        validar: (s) => s.length === 1 && String(s[0]).trim() === "OK"
      },
      {
        numero: 2,
        title: "Promedio con veredicto",
        desc: "Calcula el promedio de una lista y decide automáticamente si el grupo aprobó.",
        goal: "🎯 Reto: Guarda [14, 16, 18] en 'a'. Guarda su promedio en 'resultado'. Si (resultado ≥ 11) envía 'APROBADO'.",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Lógica", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [14, 16, 18]",
            "Memoria → guardar [resultado] = promedio de la lista leer [a]",
            "Lógica → si leer [resultado] ≥ 11 → enviar 'APROBADO'"
          ],
          pasos: [
            "Guarda [14, 16, 18] en 'a'.",
            "Guarda 'promedio de la lista leer [a]' en 'resultado' (vale 16).",
            "Si leer [resultado] ≥ 11 → envía 'APROBADO' y pulsa ▶."
          ],
          tip: "El promedio es 16."
        },
        validar: (s, _c, mem) =>
          mem.resultado === 16 &&
          s.length === 1 &&
          String(s[0]).trim() === "APROBADO"
      },
      {
        numero: 3,
        title: "Contar elementos altos",
        desc: "Recorre una lista y usa una condición para contar cuántos números superan un límite.",
        goal: "🎯 Reto: Guarda [10, 50, 80, 20] en 'a'. Cuenta en 'resultado' cuántos son ≥ 50 y envíalo (2).",
        pista: {
          categorias: ["Memoria", "Listas", "Bucles", "Lógica", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [10, 50, 80, 20], [resultado] = 0, [contador] = 0",
            "Bucles → repetir [4] veces hacer",
            "Memoria → cambiar [contador] por [1] (al inicio de cada repetición)",
            "Listas → en la lista leer [a] obtener # leer [contador]",
            "Lógica → si elemento ≥ 50 → [resultado] += 1",
            "Salida → enviar a salida y leer [resultado]"
          ],
          pasos: [
            "Inicia 'a' con [10, 50, 80, 20], 'resultado' = 0 y 'contador' = 0.",
            "Dentro de 'repetir [4] veces', aumenta 'contador' en 1.",
            "Obtén el elemento de 'a' que está en la posición indicada por 'contador'.",
            "Si ese elemento es ≥ 50, aumenta 'resultado' en 1.",
            "Fuera del bucle envía leer [resultado] a salida y pulsa ▶."
          ],
          tip: "50 y 80 cumplen la condición (total: 2)."
        },
        validar: (s, _c, mem) =>
          mem.resultado === 2 &&
          s.length === 1 &&
          Number(s[0]) === 2
      },
      {
        numero: 4,
        title: "Suma de los dos mayores",
        desc: "Ordena una lista de mayor a menor y suma sus dos primeros lugares.",
        goal: "🎯 Reto: Guarda [10, 40, 20, 30] en 'a'. Ordénala descendente en 'b' y envía (#1 + #2) = 70.",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [10, 40, 20, 30]",
            "Memoria → guardar [b] = ordenar numérico descendente leer [a]",
            "Salida → enviar a salida (en la lista leer [b] obtener #1 + en la lista leer [b] obtener #2)"
          ],
          pasos: [
            "Guarda [10, 40, 20, 30] en 'a'.",
            "Ordénala descendente en 'b' → [40, 30, 20, 10].",
            "Obtén el elemento #1 de leer [b] y súmalo al elemento #2 de leer [b].",
            "Envía el resultado a salida y pulsa ▶."
          ],
          tip: "40 + 30 = 70."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 70
      },
      {
        numero: 5,
        title: "Diferencia entre máximo y mínimo",
        desc: "A la diferencia entre el valor más grande y el más pequeño de una lista se le llama 'rango'.",
        goal: "🎯 Reto: Guarda [15, 45, 25] en 'a'. Calcula (máximo - mínimo) y envíalo (30).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [15, 45, 25]",
            "Salida → enviar a salida",
            "Cálculos → (máximo de leer [a]) - (mínimo de leer [a])"
          ],
          pasos: [
            "Guarda [15, 45, 25] en 'a'.",
            "En 'enviar a salida', pon una resta (-).",
            "A la izquierda pon 'máximo de la lista leer [a]' y a la derecha 'mínimo de la lista leer [a]'.",
            "Pulsa ▶ y verás 30."
          ],
          tip: "45 - 15 = 30."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 30
      },
      {
        numero: 6,
        title: "Texto limpio y contado",
        desc: "Limpia los espacios sobrantes de una palabra y luego cuenta cuántas letras reales tiene.",
        goal: "🎯 Reto: Recorta espacios de '  Hola  ' en 'a' y envía su longitud (4).",
        pista: {
          categorias: ["Memoria", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = recortar espacios de ambos lados '  Hola  '",
            "Salida → enviar a salida (longitud de leer [a])"
          ],
          pasos: [
            "Guarda 'recortar espacios de ambos lados' de '  Hola  ' en 'a'.",
            "Envía 'longitud de leer [a]' a salida y pulsa ▶."
          ],
          tip: "Sin espacios, 'Hola' tiene exactamente 4 letras."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 4
      },
      {
        numero: 7,
        title: "Bucle con condición de sensor",
        desc: "Haz que Neurobot dé 3 pasos y luego decida girar porque el sensor detecta un obstáculo cerca.",
        goal: "🎯 Reto: Repite 3 veces 'AVANZAR'. Luego, si (distancia < 50), ejecuta 'GIRAR'.",
        pista: {
          categorias: ["Bucles", "Cálculos", "Lógica", "Salida"],
          bloques: [
            "Bucles → repetir [3] veces hacer → acción [AVANZAR]",
            "Lógica → si sensor [distancia] < 50 hacer → acción [GIRAR]"
          ],
          pasos: [
            "Pon 'repetir [3] veces hacer' con 'AVANZAR'.",
            "Debajo (fuera del bucle) pon 'si sensor [distancia] < 50 hacer' con 'GIRAR'.",
            "Pulsa ▶ y verás 3 avances y 1 giro."
          ],
          tip: "La distancia actual es 40 cm (< 50)."
        },
        validar: (s) =>
          s.length === 4 &&
          s[0] === "AVANZAR" &&
          s[1] === "AVANZAR" &&
          s[2] === "AVANZAR" &&
          s[3] === "GIRAR"
      },
      {
        numero: 8,
        title: "Reemplazar valor negativo por 0",
        desc: "Si un sensor da una lectura negativa imposible, la lógica la corrige dejándola en 0.",
        goal: "🎯 Reto: Guarda -15 en 'energia'. Si (energia < 0), guarda 0 en 'energia'. Envía 'energia' (0).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Lógica", "Salida"],
          bloques: [
            "Memoria → guardar [energia] = -15",
            "Lógica → si leer [energia] < 0 → guardar [energia] = 0",
            "Salida → enviar a salida y leer [energia]"
          ],
          pasos: [
            "Guarda -15 en 'energia'.",
            "Si leer [energia] < 0 → guarda 0 en 'energia'.",
            "Fuera del 'si' envía leer [energia] a salida y pulsa ▶."
          ],
          tip: "Al final la batería no será negativa: será 0."
        },
        validar: (s, _c, mem) =>
          mem.energia === 0 &&
          s.length === 1 &&
          Number(s[0]) === 0
      },
      {
        numero: 9,
        title: "Etiqueta de estado de lista",
        desc: "Pregunta si una lista está vacía antes de usarla y responde con un mensaje claro.",
        goal: "🎯 Reto: Guarda [] (vacía) en 'a'. Si (a está vacía) envía 'VACIA', si no 'CON DATOS'.",
        pista: {
          categorias: ["Memoria", "Listas", "Lógica", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = crear lista vacía",
            "Lógica → si (leer [a] está vacía) ... si no",
            "Salida → enviar a salida ('VACIA' o 'CON DATOS')"
          ],
          pasos: [
            "Guarda 'crear lista vacía' en 'a'.",
            "Si leer [a] está vacía → envía 'VACIA', si no → envía 'CON DATOS'.",
            "Pulsa ▶ y verás VACIA."
          ],
          tip: "Escribe VACIA sin tilde."
        },
        validar: (s) => s.length === 1 && String(s[0]).trim() === "VACIA"
      },
      {
        numero: 10,
        title: "Desafío: Resumen completo",
        desc: "Combina lista, suma, promedio y salida múltiple en un solo algoritmo.",
        goal: "🎯 Reto: Guarda [10, 20, 30] en 'a'. Envía la suma (60) y debajo el promedio (20).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [10, 20, 30]",
            "Salida → enviar a salida (suma de la lista leer [a])",
            "Salida → enviar a salida (promedio de la lista leer [a])"
          ],
          pasos: [
            "Guarda [10, 20, 30] en 'a'.",
            "Envía 'suma de la lista leer [a]'.",
            "Debajo envía 'promedio de la lista leer [a]' y pulsa ▶."
          ],
          tip: "Debes ver 60 en la línea [1] y 20 en la línea [2]."
        },
        validar: (s) =>
          s.length === 2 &&
          Number(s[0]) === 60 &&
          Number(s[1]) === 20
      }
    ]
  }
);