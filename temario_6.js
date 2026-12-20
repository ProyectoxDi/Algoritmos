window.TEMARIO_COMPLETO = window.TEMARIO_COMPLETO || [];

window.TEMARIO_COMPLETO.push(
  // =========================================================================
  // TEMA 16: LISTAS Y ARREGLOS (10 retos)
  // =========================================================================
  {
    id: 16,
    nombre: "Listas y arreglos",
    niveles: [
      {
        numero: 1,
        title: "Crear una lista vacía",
        desc: "Una lista es como una fila de casilleros donde puedes guardar varios datos juntos. Hoy vas a crear tu primera lista vacía.",
        goal: "🎯 Reto: Crea una lista vacía, guárdala en 'a' y envíala a salida.",
        pista: {
          categorias: ["Memoria", "Listas", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [a] =",
            "Listas → crear lista vacía",
            "Salida → enviar a salida y leer memoria [a]"
          ],
          pasos: [
            "Pon 'guardar en memoria [a] =' y encaja 'crear lista vacía' de Listas.",
            "Debajo pon 'enviar a salida' con 'leer memoria [a]'.",
            "Pulsa ▶ y comprueba que la Consola muestre una lista vacía: [ ]."
          ],
          tip: "Una lista vacía se muestra como [ ] porque aún no tiene elementos."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 0 && s.length === 1
      },
      {
        numero: 2,
        title: "Lista con tres números",
        desc: "Con 'crear lista con' puedes guardar varios números de una sola vez, como si pusieras tres objetos en una caja.",
        goal: "🎯 Reto: Crea la lista [10, 20, 30], guárdala en 'a' y envíala a salida.",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [a] =",
            "Listas → crear lista con",
            "Cálculos → número (×3)",
            "Salida → enviar a salida y leer memoria [a]"
          ],
          pasos: [
            "Usa 'guardar en memoria [a] =' con 'crear lista con' de Listas.",
            "Encaja los números 10, 20 y 30 en los tres espacios.",
            "Envía leer memoria [a] a salida y pulsa ▶."
          ],
          tip: "Los elementos quedan en el orden exacto en que los colocas."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 3 && mem.a[0] === 10 && mem.a[1] === 20 && mem.a[2] === 30 && s.length === 1
      },
      {
        numero: 3,
        title: "Lista con textos",
        desc: "Las listas también pueden guardar palabras, nombres o colores.",
        goal: "🎯 Reto: Crea la lista ['Rojo', 'Verde', 'Azul'], guárdala en 'a' y envíala a salida.",
        pista: {
          categorias: ["Memoria", "Listas", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [a] =",
            "Listas → crear lista con",
            "Texto → bloque de texto (×3)",
            "Salida → enviar a salida y leer memoria [a]"
          ],
          pasos: [
            "Guarda en 'a' una lista creada con 'crear lista con'.",
            "Pon los textos 'Rojo', 'Verde' y 'Azul'.",
            "Envía leer memoria [a] a salida y pulsa ▶."
          ],
          tip: "Respeta la mayúscula inicial en cada color."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 3 && mem.a[0] === "Rojo" && mem.a[1] === "Verde" && mem.a[2] === "Azul" && s.length === 1
      },
      {
        numero: 4,
        title: "Lista repetida",
        desc: "Si necesitas una lista con el mismo valor repetido varias veces, usa 'crear lista con elemento ... repetido ... veces'.",
        goal: "🎯 Reto: Crea una lista con el número 5 repetido 4 veces ([5, 5, 5, 5]) en 'a' y envíala.",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [a] =",
            "Listas → crear lista con elemento [ ] repetido [ ] veces",
            "Cálculos → número (×2)",
            "Salida → enviar a salida y leer memoria [a]"
          ],
          pasos: [
            "Pon 'guardar en memoria [a] =' con 'crear lista con elemento ... repetido ... veces'.",
            "Pon 5 en el espacio del elemento y 4 en el espacio de las repeticiones.",
            "Envía leer memoria [a] a salida y pulsa ▶."
          ],
          tip: "Verás [5, 5, 5, 5] en la Consola."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 4 && mem.a.every(x => x === 5) && s.length === 1
      },
      {
        numero: 5,
        title: "¿La lista está vacía?",
        desc: "El bloque 'está vacía' de Listas responde 'true' si no tiene elementos o 'false' si ya tiene alguno.",
        goal: "🎯 Reto: Guarda una lista vacía en 'a' y envía si 'a' está vacía (true).",
        pista: {
          categorias: ["Memoria", "Listas", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [a] = crear lista vacía",
            "Salida → enviar a salida",
            "Listas → [ ] está vacía",
            "Memoria → leer memoria [a]"
          ],
          pasos: [
            "Guarda 'crear lista vacía' en 'a'.",
            "Envía a salida el bloque '[ ] está vacía' y conecta leer [a] en su entrada.",
            "Pulsa ▶ y comprueba que el resultado sea true."
          ],
          tip: "Este bloque permite comprobar si una lista todavía no tiene elementos."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 0 && s.length === 1 && s[0] === true
      },
      {
        numero: 6,
        title: "Lista no vacía",
        desc: "Ahora comprueba lo mismo, pero sobre una lista que sí tiene elementos.",
        goal: "🎯 Reto: Guarda [1, 2, 3] en 'a' y envía si 'a' está vacía (false).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [a] = [1, 2, 3]",
            "Salida → enviar a salida",
            "Listas → [ ] está vacía",
            "Memoria → leer memoria [a]"
          ],
          pasos: [
            "Crea la lista [1, 2, 3] y guárdala en 'a'.",
            "Envía a salida el bloque 'está vacía' conectado a leer [a].",
            "Pulsa ▶ y comprueba que el resultado sea false."
          ],
          tip: "Como tiene 3 elementos, la lista no está vacía."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 3 && s.length === 1 && s[0] === false
      },
      {
        numero: 7,
        title: "Longitud de una lista",
        desc: "El bloque 'longitud de' cuenta cuántos elementos hay dentro de una lista.",
        goal: "🎯 Reto: Guarda [10, 20, 30] en 'a' y envía la longitud de 'a' (3).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [a] = [10, 20, 30]",
            "Salida → enviar a salida",
            "Listas → longitud de [ ]",
            "Memoria → leer memoria [a]"
          ],
          pasos: [
            "Guarda [10, 20, 30] en 'a'.",
            "Envía a salida el bloque 'longitud de' conectado a leer [a].",
            "Pulsa ▶ y comprueba que el resultado sea 3."
          ],
          tip: "La longitud indica la cantidad de elementos, no el valor de esos elementos."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 3 && s.length === 1 && Number(s[0]) === 3
      },
      {
        numero: 8,
        title: "Invertir una lista",
        desc: "El bloque 'invertir' cambia el orden de los elementos: el primero pasa a ser el último y el último pasa a ser el primero.",
        goal: "🎯 Reto: Guarda [1, 2, 3] en 'a' y envía el resultado de invertir 'a' ([3, 2, 1]).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [a] = [1, 2, 3]",
            "Salida → enviar a salida",
            "Listas → invertir [ ]",
            "Memoria → leer memoria [a]"
          ],
          pasos: [
            "Guarda [1, 2, 3] en 'a'.",
            "Envía a salida el bloque 'invertir' con leer [a] conectado en su entrada.",
            "Pulsa ▶ y comprueba que aparezca [3, 2, 1]."
          ],
          tip: "El reto consiste en mostrar la lista invertida. No necesitas cambiar la lista original."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 3 && mem.a[0] === 1 && mem.a[1] === 2 && mem.a[2] === 3 && s.length === 1 && Array.isArray(s[0]) && s[0].length === 3 && s[0][0] === 3 && s[0][1] === 2 && s[0][2] === 1
      },
      {
        numero: 9,
        title: "Lista de un solo elemento",
        desc: "También puedes guardar un único dato dentro de una lista; su longitud será 1.",
        goal: "🎯 Reto: Guarda [42] en 'a' y envía su longitud (1).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [a] = [42]",
            "Salida → enviar a salida",
            "Listas → longitud de [ ]",
            "Memoria → leer memoria [a]"
          ],
          pasos: [
            "Crea una lista con el número 42 y guárdala en 'a'.",
            "Puedes usar 'crear lista con elemento 42 repetido 1 veces'.",
            "Envía a salida la longitud de leer [a] y pulsa ▶."
          ],
          tip: "Aunque tenga un solo elemento, sigue siendo una lista. Su longitud es 1."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 1 && mem.a[0] === 42 && s.length === 1 && Number(s[0]) === 1
      },
      {
        numero: 10,
        title: "Desafío: Etiqueta con cantidad",
        desc: "Combina texto con la longitud de una lista para informar cuántos elementos tiene.",
        goal: "🎯 Reto: Guarda [5, 10, 15] en 'a' y muestra exactamente: Elementos: 3",
        pista: {
          categorias: ["Memoria", "Listas", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [a] = [5, 10, 15]",
            "Salida → enviar a salida",
            "Texto → crear texto con ('Elementos: ' + longitud de leer [a])"
          ],
          pasos: [
            "Guarda [5, 10, 15] en 'a'.",
            "Usa 'enviar a salida' con 'crear texto con'.",
            "En la primera entrada escribe 'Elementos: ' (con espacio).",
            "En la segunda entrada conecta 'longitud de' con leer [a].",
            "Pulsa ▶ y comprueba que aparezca exactamente 'Elementos: 3'."
          ],
          tip: "No olvides el espacio después de los dos puntos."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 3 && s.length === 1 && String(s[0]).trim() === "Elementos: 3"
      }
    ]
  },

  // =========================================================================
  // TEMA 17: LONGITUD E ÍNDICES (10 retos)
  // =========================================================================
  {
    id: 17,
    nombre: "Longitud e índices",
    niveles: [
      {
        numero: 1,
        title: "Primer elemento",
        desc: "Con el bloque 'en la lista ... obtener' puedes consultar un elemento puntual sin borrar los demás. ¡Empecemos por el primero!",
        goal: "🎯 Reto: Guarda [10, 20, 30] en 'a' y obtén el primer elemento (10).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [a] = [10, 20, 30]",
            "Salida → enviar a salida",
            "Listas → en la lista [ ] obtener [primero]"
          ],
          pasos: [
            "Guarda [10, 20, 30] en 'a'.",
            "Arrastra 'en la lista ... obtener' de Listas dentro de 'enviar a salida'.",
            "Conecta leer [a] y en el desplegable selecciona 'primero'.",
            "Pulsa ▶ y comprueba que aparezca 10."
          ],
          tip: "No necesitas escribir el número de índice cuando eliges 'primero'."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 3 && s.length === 1 && Number(s[0]) === 10
      },
      {
        numero: 2,
        title: "Último elemento",
        desc: "Sin importar qué tan larga sea la lista, elegir 'último' siempre te devuelve el elemento del final.",
        goal: "🎯 Reto: Guarda [10, 20, 30] en 'a' y obtén el último elemento (30).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [a] = [10, 20, 30]",
            "Salida → enviar a salida",
            "Listas → en la lista [ ] obtener [último]"
          ],
          pasos: [
            "Guarda [10, 20, 30] en 'a'.",
            "Usa 'en la lista leer [a] obtener último' dentro de 'enviar a salida'.",
            "Pulsa ▶ y comprueba que aparezca 30."
          ],
          tip: "El desplegable permite elegir 'primero', 'último' o una posición exacta '#'."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 3 && s.length === 1 && Number(s[0]) === 30
      },
      {
        numero: 3,
        title: "Segundo elemento (#2)",
        desc: "Para obtener un elemento del medio usamos '#' seguido de su posición. En estos bloques, la primera posición es #1.",
        goal: "🎯 Reto: Guarda [10, 20, 30] en 'a' y obtén el elemento #2 (20).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [a] = [10, 20, 30]",
            "Salida → enviar a salida",
            "Listas → en la lista [ ] obtener [#] [2]"
          ],
          pasos: [
            "Guarda [10, 20, 30] en 'a'.",
            "En 'en la lista leer [a] obtener', cambia el desplegable a '#'.",
            "Encaja el número 2 en la posición y pulsa ▶.",
            "Comprueba que aparezca 20."
          ],
          tip: "Posición #1 es 10, #2 es 20 y #3 es 30."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 3 && s.length === 1 && Number(s[0]) === 20
      },
      {
        numero: 4,
        title: "Sumar primero + último",
        desc: "Puedes obtener dos elementos de la misma lista y hacer operaciones matemáticas con ellos.",
        goal: "🎯 Reto: Guarda [5, 15, 25] en 'a' y envía la suma del primero más el último (30).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [a] = [5, 15, 25]",
            "Salida → enviar a salida",
            "Cálculos → [ ] + [ ]",
            "Listas → obtener [primero] y obtener [último]"
          ],
          pasos: [
            "Guarda [5, 15, 25] en 'a'.",
            "En 'enviar a salida', conecta un bloque de suma (+).",
            "En la primera entrada obtiene 'primero' de leer [a].",
            "En la segunda entrada obtiene 'último' de leer [a].",
            "Pulsa ▶ y comprueba que aparezca 30."
          ],
          tip: "5 + 25 = 30."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 3 && s.length === 1 && Number(s[0]) === 30
      },
      {
        numero: 5,
        title: "Buscar posición de un valor",
        desc: "El bloque 'encontrar la primera aparición de' busca un valor dentro de la lista y devuelve la posición en la que aparece.",
        goal: "🎯 Reto: Guarda [10, 20, 30] en 'a' y envía la posición del número 20 (2).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [a] = [10, 20, 30]",
            "Salida → enviar a salida",
            "Listas → en la lista [ ] encontrar la [primera] aparición de [ ]"
          ],
          pasos: [
            "Guarda [10, 20, 30] en 'a'.",
            "En 'enviar a salida', conecta el bloque 'en la lista ... encontrar la primera aparición de ...'.",
            "Conecta leer [a] como lista y escribe 20 como valor que deseas buscar.",
            "Pulsa ▶ y comprueba que aparezca 2."
          ],
          tip: "El 20 está en el segundo lugar (#2)."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 3 && s.length === 1 && Number(s[0]) === 2
      },
      {
        numero: 6,
        title: "Posición de un texto",
        desc: "La búsqueda también funciona con palabras dentro de una lista de textos.",
        goal: "🎯 Reto: Guarda ['Sol', 'Luna', 'Mar'] en 'a' y busca la posición de 'Mar' (3).",
        pista: {
          categorias: ["Memoria", "Listas", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [a] = ['Sol', 'Luna', 'Mar']",
            "Salida → enviar a salida",
            "Listas → en la lista [ ] encontrar la primera aparición de [ ]"
          ],
          pasos: [
            "Guarda ['Sol', 'Luna', 'Mar'] en 'a'.",
            "Conecta leer [a] como lista en el bloque de búsqueda.",
            "Escribe 'Mar' en el espacio del valor que deseas encontrar.",
            "Envía el resultado a salida y pulsa ▶."
          ],
          tip: "'Mar' está en la tercera posición."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 3 && s.length === 1 && Number(s[0]) === 3
      },
      {
        numero: 7,
        title: "Reemplazar un elemento",
        desc: "Con 'en la lista ... establecer' puedes cambiar el valor que está en una posición específica sin modificar los demás elementos.",
        goal: "🎯 Reto: Guarda [10, 20, 30] en 'a', cambia el elemento #2 por 99 y envía la lista.",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [a] = [10, 20, 30]",
            "Listas → en la lista [ ] establecer [#] [2] como [99]",
            "Salida → enviar a salida y leer [a]"
          ],
          pasos: [
            "Guarda [10, 20, 30] en 'a'.",
            "Debajo conecta 'en la lista leer [a] establecer # 2 como 99'.",
            "Después envía leer [a] a salida.",
            "Pulsa ▶ y comprueba que la lista sea [10, 99, 30]."
          ],
          tip: "Solo cambia el segundo elemento. Los demás conservan su valor."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 3 && mem.a[0] === 10 && mem.a[1] === 99 && mem.a[2] === 30 && s.length === 1
      },
      {
        numero: 8,
        title: "Eliminar y obtener el primero",
        desc: "En el bloque de listas puedes elegir 'eliminar' para quitar un elemento. Después, la lista tendrá un elemento menos.",
        goal: "🎯 Reto: Guarda [10, 20, 30] en 'a'. Elimina el primero y envía la longitud nueva de 'a' (2).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [a] = [10, 20, 30]",
            "Listas → en la lista leer [a] [eliminar] [primero]",
            "Salida → enviar a salida y longitud de leer [a]"
          ],
          pasos: [
            "Guarda [10, 20, 30] en 'a'.",
            "Usa el bloque de listas conectado a leer [a] y selecciona la opción 'eliminar' y la posición 'primero'.",
            "Después envía a salida la longitud de leer [a].",
            "Pulsa ▶ y comprueba que aparezca 2."
          ],
          tip: "Si la lista tenía 3 elementos y eliminas 1, quedan 2."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 2 && s.length === 1 && Number(s[0]) === 2
      },
      {
        numero: 9,
        title: "Insertar al final",
        desc: "Con el bloque de listas puedes cambiar la opción 'establecer' por 'insertar en' y agregar un nuevo elemento al final.",
        goal: "🎯 Reto: Guarda [1, 2] en 'a', inserta 3 en la última posición y envía la longitud de 'a' (3).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [a] = [1, 2]",
            "Listas → en la lista leer [a] [insertar en] [último] como [3]",
            "Salida → enviar a salida y longitud de leer [a]"
          ],
          pasos: [
            "Guarda [1, 2] en 'a'.",
            "Toma el bloque de listas 'establecer' y cambia su opción a 'insertar en'.",
            "Selecciona 'último' y conecta el número 3 como nuevo elemento.",
            "Envía a salida la longitud de leer [a] y pulsa ▶."
          ],
          tip: "Ahora la lista tendrá 3 elementos: [1, 2, 3]."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 3 && mem.a[0] === 1 && mem.a[1] === 2 && mem.a[2] === 3 && s.length === 1 && Number(s[0]) === 3
      },
      {
        numero: 10,
        title: "Desafío: Primero y último",
        desc: "Muestra en dos resultados distintos el primer elemento y el último elemento de una lista.",
        goal: "🎯 Reto: Guarda [7, 14, 21, 28] en 'a'. Envía primero el primer elemento (7) y luego el último (28).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [a] = [7, 14, 21, 28]",
            "Salida → enviar a salida (×2)",
            "Listas → obtener [primero] y obtener [último]"
          ],
          pasos: [
            "Guarda [7, 14, 21, 28] en 'a'.",
            "Coloca un bloque 'enviar a salida' con 'obtener primero' de leer [a].",
            "Debajo coloca otro bloque 'enviar a salida' con 'obtener último' de leer [a].",
            "Pulsa ▶ y comprueba que aparezcan 7 y luego 28."
          ],
          tip: "Debes obtener dos resultados, en este orden: 7 y 28."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 4 && s.length === 2 && Number(s[0]) === 7 && Number(s[1]) === 28
      }
    ]
  },

  // =========================================================================
  // TEMA 18: RECORRIDO DE LISTAS (10 retos)
  // =========================================================================
  {
    id: 18,
    nombre: "Recorrido de listas",
    niveles: [
      {
        numero: 1,
        title: "Imprimir cada elemento",
        desc: "Con un bucle y un contador puedes recorrer una lista elemento por elemento y mostrar todos sus valores en orden.",
        goal: "🎯 Reto: Guarda [10, 20, 30] en 'a'. Recorre sus 3 elementos y envíalos en orden: 10, 20, 30.",
        pista: {
          categorias: ["Memoria", "Listas", "Bucles", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [10, 20, 30] y [contador] = 0",
            "Bucles → repetir [longitud de leer [a]] veces hacer",
            "Memoria → [contador] += 1",
            "Salida → enviar a salida (en la lista leer [a] obtener # leer [contador])"
          ],
          pasos: [
            "Guarda [10, 20, 30] en 'a' y 0 en 'contador'.",
            "Pon 'repetir' con 'longitud de leer [a]' como cantidad de repeticiones.",
            "Dentro del bucle, primero suma 1 a 'contador'.",
            "Después envía a salida el elemento de la posición #contador de la lista [a].",
            "Pulsa ▶ y comprueba que aparezcan 10, 20 y 30."
          ],
          tip: "Las posiciones empiezan en 1. Por eso el contador debe aumentar antes de obtener el elemento."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 3 && s.length === 3 && Number(s[0]) === 10 && Number(s[1]) === 20 && Number(s[2]) === 30
      },
      {
        numero: 2,
        title: "Sumar toda una lista",
        desc: "Una tarea muy útil es recorrer una lista y sumar todos los números que contiene usando un acumulador.",
        goal: "🎯 Reto: Guarda [10, 20, 30] en 'a'. Súmalos en 'suma' y envía el resultado (60).",
        pista: {
          categorias: ["Memoria", "Listas", "Bucles", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [10, 20, 30], [suma] = 0 y [contador] = 0",
            "Bucles → repetir [3] veces hacer",
            "Memoria → [contador] += 1 y [suma] += obtener # leer [contador] de [a]",
            "Salida → enviar a salida y leer [suma]"
          ],
          pasos: [
            "Inicia 'a' = [10, 20, 30], 'suma' = 0 y 'contador' = 0.",
            "En 'repetir [3] veces', primero suma 1 a 'contador'.",
            "Después obtén el elemento de la posición #contador de [a] y súmalo a 'suma'.",
            "Fuera del bucle envía leer [suma] a salida y pulsa ▶."
          ],
          tip: "10 + 20 + 30 = 60. El acumulador debe comenzar en 0."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 3 && mem.suma === 60 && s.length === 1 && Number(s[0]) === 60
      },
      {
        numero: 3,
        title: "Duplicar cada elemento al mostrar",
        desc: "Mientras recorres la lista, puedes hacer un cálculo con cada elemento antes de enviarlo a salida.",
        goal: "🎯 Reto: Guarda [1, 2, 3] en 'a'. Envía el doble de cada elemento: 2, 4, 6.",
        pista: {
          categorias: ["Memoria", "Listas", "Bucles", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [1, 2, 3] y [contador] = 0",
            "Bucles → repetir [3] veces hacer",
            "Memoria → [contador] += 1",
            "Salida → enviar a salida ((obtener # leer [contador] de [a]) × 2)"
          ],
          pasos: [
            "Guarda [1, 2, 3] en 'a' y 0 en 'contador'.",
            "En 'repetir [3] veces', suma 1 a 'contador'.",
            "Obtén el elemento de la posición #contador de [a].",
            "Multiplica ese elemento por 2 y envía el resultado a salida.",
            "Pulsa ▶ y comprueba que aparezcan 2, 4 y 6."
          ],
          tip: "1 × 2 = 2, 2 × 2 = 4 y 3 × 2 = 6."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 3 && s.length === 3 && Number(s[0]) === 2 && Number(s[1]) === 4 && Number(s[2]) === 6
      },
      {
        numero: 4,
        title: "Imprimir al revés",
        desc: "Si inicias el contador en la última posición de la lista y restas 1 en cada vuelta, recorres los elementos desde el final hasta el principio.",
        goal: "🎯 Reto: Guarda [10, 20, 30] en 'a' y envía sus elementos al revés: 30, 20, 10.",
        pista: {
          categorias: ["Memoria", "Listas", "Bucles", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [10, 20, 30] y [contador] = 3",
            "Bucles → repetir [3] veces hacer",
            "Salida → enviar a salida (obtener # leer [contador] de [a])",
            "Memoria → guardar [contador] = leer [contador] - 1"
          ],
          pasos: [
            "Guarda [10, 20, 30] en 'a' y 3 en 'contador'.",
            "En 'repetir [3] veces', primero envía a salida el elemento de la posición #contador.",
            "Después resta 1 a 'contador'.",
            "Pulsa ▶ y comprueba que aparezcan 30, 20 y 10."
          ],
          tip: "Primero consulta la posición actual y después resta 1 para la siguiente vuelta."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 3 && s.length === 3 && Number(s[0]) === 30 && Number(s[1]) === 20 && Number(s[2]) === 10
      },
      {
        numero: 5,
        title: "Suma rápida con bloque",
        desc: "En la categoría Cálculos hay un bloque llamado 'suma de la lista' que permite sumar todos los números de una lista directamente.",
        goal: "🎯 Reto: Guarda [5, 10, 15] en 'a' y usa 'suma de la lista' para enviar el resultado (30).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [5, 10, 15]",
            "Salida → enviar a salida",
            "Cálculos → [suma] de la lista [leer [a]]"
          ],
          pasos: [
            "Guarda [5, 10, 15] en 'a'.",
            "En 'enviar a salida', conecta el bloque 'suma de la lista' de Cálculos.",
            "Conecta leer [a] en la entrada de la lista.",
            "Pulsa ▶ y comprueba que aparezca 30."
          ],
          tip: "Este bloque permite realizar cálculos sobre todos los elementos de una lista."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 3 && s.length === 1 && Number(s[0]) === 30
      },
      {
        numero: 6,
        title: "Promedio de una lista",
        desc: "El promedio se obtiene al sumar todos los valores y dividir el resultado entre la cantidad de elementos. El bloque de lista puede calcularlo directamente.",
        goal: "🎯 Reto: Guarda [10, 20, 30] en 'a' y envía el promedio de 'a' (20).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [10, 20, 30]",
            "Salida → enviar a salida",
            "Cálculos → [promedio] de la lista [leer [a]]"
          ],
          pasos: [
            "Guarda [10, 20, 30] en 'a'.",
            "Toma el bloque 'suma de la lista' de Cálculos y cambia la opción 'suma' por 'promedio'.",
            "Conecta leer [a] en la entrada de la lista.",
            "Pulsa ▶ y comprueba que aparezca 20."
          ],
          tip: "(10 + 20 + 30) ÷ 3 = 20."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 3 && s.length === 1 && Number(s[0]) === 20
      },
      {
        numero: 7,
        title: "Valor máximo",
        desc: "Puedes encontrar el número más grande guardado en una lista usando la opción 'máximo'.",
        goal: "🎯 Reto: Guarda [12, 45, 8] en 'a' y envía el valor máximo (45).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [12, 45, 8]",
            "Salida → enviar a salida",
            "Cálculos → [máximo] de la lista [leer [a]]"
          ],
          pasos: [
            "Guarda [12, 45, 8] en 'a'.",
            "Toma el bloque de operaciones de lista y cambia la opción a 'máximo'.",
            "Conecta leer [a] en la entrada de la lista.",
            "Pulsa ▶ y comprueba que aparezca 45."
          ],
          tip: "El máximo es el número más grande de la lista."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 3 && s.length === 1 && Number(s[0]) === 45
      },
      {
        numero: 8,
        title: "Valor mínimo",
        desc: "Ahora puedes encontrar el número más pequeño de una lista usando la opción 'mínimo'.",
        goal: "🎯 Reto: Guarda [12, 45, 8] en 'a' y envía el valor mínimo (8).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [12, 45, 8]",
            "Salida → enviar a salida",
            "Cálculos → [mínimo] de la lista [leer [a]]"
          ],
          pasos: [
            "Guarda [12, 45, 8] en 'a'.",
            "Toma el bloque de operaciones de lista y cambia la opción a 'mínimo'.",
            "Conecta leer [a] en la entrada de la lista.",
            "Pulsa ▶ y comprueba que aparezca 8."
          ],
          tip: "El mínimo es el número más pequeño de la lista."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 3 && s.length === 1 && Number(s[0]) === 8
      },
      {
        numero: 9,
        title: "Recorrer una lista de textos",
        desc: "Con un bucle y un contador también puedes recorrer una lista de palabras y mostrarlas una por una en el mismo orden.",
        goal: "🎯 Reto: Guarda ['Uno', 'Dos', 'Tres'] en 'a' y envía sus elementos uno por uno.",
        pista: {
          categorias: ["Memoria", "Listas", "Bucles", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = ['Uno', 'Dos', 'Tres'] y [contador] = 0",
            "Bucles → repetir [3] veces hacer",
            "Memoria → [contador] += 1",
            "Salida → enviar a salida (obtener # leer [contador] de [a])"
          ],
          pasos: [
            "Guarda ['Uno', 'Dos', 'Tres'] en 'a' y 0 en 'contador'.",
            "En 'repetir [3] veces', suma 1 a 'contador'.",
            "Obtén el elemento de la posición #contador de [a] y envíalo a salida.",
            "Pulsa ▶ y comprueba que aparezcan Uno, Dos y Tres."
          ],
          tip: "Respeta la mayúscula inicial de cada palabra y conserva el orden."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 3 && s.length === 3 && String(s[0]).trim() === "Uno" && String(s[1]).trim() === "Dos" && String(s[2]).trim() === "Tres"
      },
      {
        numero: 10,
        title: "Desafío: Etiquetar suma total",
        desc: "Combina texto con el bloque 'suma de la lista' para presentar el resultado final con una etiqueta.",
        goal: "🎯 Reto: Guarda [4, 6, 10] en 'a' y muestra exactamente: Total: 20",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [4, 6, 10]",
            "Salida → enviar a salida",
            "Texto → crear texto con ('Total: ' + suma de la lista leer [a])"
          ],
          pasos: [
            "Guarda [4, 6, 10] en 'a'.",
            "Usa 'enviar a salida' con 'crear texto con'.",
            "En la primera entrada escribe 'Total: ' (con espacio).",
            "En la segunda entrada conecta el bloque 'suma de la lista' con leer [a].",
            "Pulsa ▶ y comprueba que aparezca exactamente 'Total: 20'."
          ],
          tip: "4 + 6 + 10 = 20. No olvides el espacio después de los dos puntos."
        },
        validar: (s, _c, mem) => Array.isArray(mem.a) && mem.a.length === 3 && s.length === 1 && String(s[0]).trim() === "Total: 20"
      }
    ]
  }
);