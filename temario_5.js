window.TEMARIO_COMPLETO = window.TEMARIO_COMPLETO || [];

window.TEMARIO_COMPLETO.push(
  // =========================================================================
  // TEMA 13: ACUMULADORES Y SUMATORIAS (10 retos)
  // =========================================================================
  {
    id: 13,
    nombre: "Acumuladores y sumatorias",
    niveles: [
      {
        numero: 1,
        title: "Sumar 1+2+3+4+5",
        desc: "Un acumulador es una variable que guarda un total y lo va aumentando poco a poco en cada vuelta del bucle, como una alcancía donde se guardan monedas.",
        goal: "🎯 Reto: Usa un bucle para calcular 1+2+3+4+5 y envía 'suma' (15).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [suma] = 0 y [contador] = 0",
            "Bucles → repetir [5] veces hacer",
            "Memoria → sumar a memoria [contador] += 1",
            "Memoria → sumar a memoria [suma] += leer [contador]",
            "Salida → enviar a salida y leer [suma]"
          ],
          pasos: [
            "Inicia 'suma' en 0 y 'contador' en 0.",
            "Dentro de 'repetir [5] veces', primero suma 1 a 'contador'.",
            "Después suma el valor de 'contador' a 'suma'.",
            "Fuera del bucle, envía leer [suma] a salida y pulsa ▶."
          ],
          tip: "El acumulador va guardando: 1, luego 3, después 6, luego 10 y finalmente 15."
        },
        validar: (s, _c, mem) => mem.suma === 15 && s.length === 1 && Number(s[0]) === 15
      },
      {
        numero: 2,
        title: "Sumar del 1 al 10",
        desc: "Usa un acumulador para sumar los números del 1 al 10. Puedes utilizar la misma estructura del reto anterior, cambiando la cantidad de repeticiones.",
        goal: "🎯 Reto: Calcula 1+2+...+10 en 'suma' y envíala (55).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Salida"],
          bloques: [
            "Memoria → guardar [suma] = 0 y [contador] = 0",
            "Bucles → repetir [10] veces hacer",
            "Memoria → sumar a memoria [contador] += 1",
            "Memoria → sumar a memoria [suma] += leer [contador]",
            "Salida → enviar a salida y leer [suma]"
          ],
          pasos: [
            "Inicia 'suma' = 0 y 'contador' = 0.",
            "Dentro de 'repetir [10] veces', suma 1 a 'contador'.",
            "Después suma leer [contador] a 'suma'.",
            "Fuera del bucle, envía leer [suma] a salida y pulsa ▶."
          ],
          tip: "La suma de los números del 1 al 10 es 55."
        },
        validar: (s, _c, mem) => mem.suma === 55 && s.length === 1 && Number(s[0]) === 55
      },
      {
        numero: 3,
        title: "Suma de los 4 primeros pares",
        desc: "Si el contador aumenta de 2 en 2, el acumulador sumará únicamente números pares: 2 + 4 + 6 + 8.",
        goal: "🎯 Reto: Suma 2+4+6+8 en 'suma' y envíala (20).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Salida"],
          bloques: [
            "Memoria → guardar [suma] = 0 y [contador] = 0",
            "Bucles → repetir [4] veces hacer",
            "Memoria → sumar a memoria [contador] += 2",
            "Memoria → sumar a memoria [suma] += leer [contador]",
            "Salida → enviar a salida y leer [suma]"
          ],
          pasos: [
            "Inicia 'suma' = 0 y 'contador' = 0.",
            "Dentro de 'repetir [4] veces', suma 2 a 'contador'.",
            "Después suma leer [contador] a 'suma'.",
            "Fuera del bucle, envía leer [suma] a salida y pulsa ▶."
          ],
          tip: "El contador tomará estos valores: 2, 4, 6 y 8. Su suma es 20."
        },
        validar: (s, _c, mem) => mem.suma === 20 && s.length === 1 && Number(s[0]) === 20
      },
      {
        numero: 4,
        title: "Sumar 5 cargas de 10",
        desc: "Cuando siempre sumas la misma cantidad, puedes utilizar un bucle y un acumulador sin necesitar un contador.",
        goal: "🎯 Reto: Inicia 'energia' en 0. Repite 5 veces: suma 10 a 'energia'. Envía 'energia' (50).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [energia] = 0",
            "Bucles → repetir [5] veces hacer",
            "Memoria → sumar a memoria [energia] += 10",
            "Salida → enviar a salida y leer [energia]"
          ],
          pasos: [
            "Guarda 0 en 'energia'.",
            "Dentro de 'repetir [5] veces', coloca 'sumar a memoria [energia] += 10'.",
            "Fuera del bucle, envía leer [energia] a salida y pulsa ▶."
          ],
          tip: "El acumulador aumentará 10 en cada vuelta: 10, 20, 30, 40 y 50."
        },
        validar: (s, _c, mem) => mem.energia === 50 && s.length === 1 && Number(s[0]) === 50
      },
      {
        numero: 5,
        title: "Factorial de 4 (4!)",
        desc: "El factorial multiplica todos los números enteros desde 1 hasta el número indicado. Para acumular multiplicaciones, la variable debe comenzar en 1 y no en 0.",
        goal: "🎯 Reto: Calcula 1×2×3×4 en 'resultado' y envíalo (24).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Salida"],
          bloques: [
            "Memoria → guardar [resultado] = 1 y [contador] = 0",
            "Bucles → repetir [4] veces hacer",
            "Memoria → sumar a memoria [contador] += 1",
            "Memoria → guardar [resultado] = leer [resultado] × leer [contador]",
            "Salida → enviar a salida y leer [resultado]"
          ],
          pasos: [
            "Inicia 'resultado' = 1 y 'contador' = 0.",
            "Dentro de 'repetir [4] veces', suma 1 a 'contador'.",
            "Después multiplica leer [resultado] por leer [contador] y guarda el resultado en 'resultado'.",
            "Fuera del bucle, envía leer [resultado] a salida y pulsa ▶."
          ],
          tip: "El cálculo será: 1 × 1 = 1, luego × 2, después × 3 y finalmente × 4 = 24."
        },
        validar: (s, _c, mem) => mem.resultado === 24 && s.length === 1 && Number(s[0]) === 24
      },
      {
        numero: 6,
        title: "Factorial de 5 (5!)",
        desc: "Aplica la misma técnica para calcular el factorial de 5: multiplica todos los números desde 1 hasta 5.",
        goal: "🎯 Reto: Calcula 1×2×3×4×5 en 'resultado' y envíalo (120).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Salida"],
          bloques: [
            "Memoria → guardar [resultado] = 1 y [contador] = 0",
            "Bucles → repetir [5] veces hacer",
            "Memoria → sumar a memoria [contador] += 1",
            "Memoria → guardar [resultado] = leer [resultado] × leer [contador]",
            "Salida → enviar a salida y leer [resultado]"
          ],
          pasos: [
            "Inicia 'resultado' = 1 y 'contador' = 0.",
            "Dentro de 'repetir [5] veces', suma 1 a 'contador'.",
            "Multiplica leer [resultado] por leer [contador] y guarda el nuevo valor en 'resultado'.",
            "Fuera del bucle, envía leer [resultado] a salida y pulsa ▶."
          ],
          tip: "El resultado final es 1 × 2 × 3 × 4 × 5 = 120."
        },
        validar: (s, _c, mem) => mem.resultado === 120 && s.length === 1 && Number(s[0]) === 120
      },
      {
        numero: 7,
        title: "Potencia 2^5 con bucle",
        desc: "También podemos calcular potencias multiplicando el mismo número varias veces. En este reto multiplicaremos por 2 en cada vuelta.",
        goal: "🎯 Reto: Inicia 'resultado' en 1. Repite 5 veces: resultado = resultado × 2. Envía 'resultado' (32).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [resultado] = 1",
            "Bucles → repetir [5] veces hacer",
            "Memoria → guardar [resultado] = leer [resultado] × 2",
            "Salida → enviar a salida y leer [resultado]"
          ],
          pasos: [
            "Guarda 1 en 'resultado'.",
            "Dentro de 'repetir [5] veces', multiplica leer [resultado] por 2 y guarda el nuevo valor.",
            "Fuera del bucle, envía leer [resultado] a salida y pulsa ▶."
          ],
          tip: "Los resultados serán: 1 → 2 → 4 → 8 → 16 → 32."
        },
        validar: (s, _c, mem) => mem.resultado === 32 && s.length === 1 && Number(s[0]) === 32
      },
      {
        numero: 8,
        title: "Sumar solo impares (1+3+5)",
        desc: "Para sumar 1 + 3 + 5, inicia el contador en 1. En cada vuelta, primero suma su valor al acumulador y después aumenta el contador de 2 en 2.",
        goal: "🎯 Reto: Suma 1+3+5 en 'suma' y envíala (9).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Salida"],
          bloques: [
            "Memoria → guardar [suma] = 0 y [contador] = 1",
            "Bucles → repetir [3] veces hacer",
            "Memoria → sumar a memoria [suma] += leer [contador]",
            "Memoria → sumar a memoria [contador] += 2",
            "Salida → enviar a salida y leer [suma]"
          ],
          pasos: [
            "Inicia 'suma' = 0 y 'contador' = 1.",
            "Dentro de 'repetir [3] veces', primero suma leer [contador] a 'suma'.",
            "Después suma 2 a 'contador'.",
            "Fuera del bucle, envía leer [suma] a salida y pulsa ▶."
          ],
          tip: "El acumulador sumará 1 + 3 + 5 = 9."
        },
        validar: (s, _c, mem) => mem.suma === 9 && s.length === 1 && Number(s[0]) === 9
      },
      {
        numero: 9,
        title: "Suma de cuadrados",
        desc: "En este reto, el acumulador sumará el cuadrado de cada número: 1² + 2² + 3² = 1 + 4 + 9.",
        goal: "🎯 Reto: Calcula 1² + 2² + 3² en 'suma' y envíala (14).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Salida"],
          bloques: [
            "Memoria → guardar [suma] = 0 y [contador] = 0",
            "Bucles → repetir [3] veces hacer",
            "Memoria → sumar a memoria [contador] += 1",
            "Memoria → sumar a memoria [suma] += (leer [contador] × leer [contador])",
            "Salida → enviar a salida y leer [suma]"
          ],
          pasos: [
            "Inicia 'suma' = 0 y 'contador' = 0.",
            "Dentro de 'repetir [3] veces', suma 1 a 'contador'.",
            "Multiplica leer [contador] por sí mismo y suma ese resultado a 'suma'.",
            "Fuera del bucle, envía leer [suma] a salida y pulsa ▶."
          ],
          tip: "Se sumarán 1 × 1, 2 × 2 y 3 × 3. El resultado final es 14."
        },
        validar: (s, _c, mem) => mem.suma === 14 && s.length === 1 && Number(s[0]) === 14
      },
      {
        numero: 10,
        title: "Desafío: Suma con etiqueta",
        desc: "Calcula una sumatoria y presenta el resultado acompañado de un mensaje usando el bloque 'crear texto con'.",
        goal: "🎯 Reto: Suma 1+2+3+4+5 en 'suma' y muestra exactamente: Suma: 15",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Salida", "Texto"],
          bloques: [
            "Memoria → guardar [suma] = 0 y [contador] = 0",
            "Bucles → repetir [5] veces hacer",
            "Memoria → sumar a memoria [contador] += 1",
            "Memoria → sumar a memoria [suma] += leer [contador]",
            "Texto → crear texto con ('Suma: ' + leer [suma])",
            "Salida → enviar a salida el texto creado"
          ],
          pasos: [
            "Calcula la suma del 1 al 5 como en el reto 1.",
            "Fuera del bucle, utiliza 'crear texto con'.",
            "Coloca el texto 'Suma: ' en la primera entrada y leer [suma] en la segunda.",
            "Conecta el texto creado a 'enviar a salida'.",
            "Pulsa ▶ y comprueba que aparezca exactamente 'Suma: 15'."
          ],
          tip: "No olvides dejar un espacio después de los dos puntos en 'Suma: '."
        },
        validar: (s, _c, mem) => mem.suma === 15 && s.length === 1 && String(s[0]).trim() === "Suma: 15"
      }
    ]
  },

  // =========================================================================
  // TEMA 14: BUCLES WHILE (MIENTRAS) (10 retos)
  // =========================================================================
  {
    id: 14,
    nombre: "Bucles while (mientras)",
    niveles: [
      {
        numero: 1,
        title: "Contar mientras sea menor",
        desc: "El bucle 'mientras ... hacer' repite las instrucciones mientras una condición sea verdadera. Recuerda modificar la variable dentro del bucle para que llegue el momento de detenerse.",
        goal: "🎯 Reto: Inicia 'contador' = 0. Mientras (contador < 3), suma 1 a 'contador'. Envía 'contador' (3).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Lógica", "Salida"],
          bloques: [
            "Memoria → guardar [contador] = 0",
            "Bucles → mientras [ ] hacer",
            "Lógica → leer [contador] < 3",
            "Memoria → sumar a memoria [contador] += 1",
            "Salida → enviar a salida y leer [contador]"
          ],
          pasos: [
            "Guarda 0 en 'contador'.",
            "Arrastra 'mientras [ ] hacer' desde Bucles.",
            "Conecta la condición leer [contador] < 3.",
            "Dentro del bucle coloca 'sumar a memoria [contador] += 1'.",
            "Fuera del bucle, envía leer [contador] a salida y pulsa ▶."
          ],
          tip: "El bucle se detiene cuando 'contador' llega a 3, porque la condición 3 < 3 es falsa."
        },
        validar: (s, _c, mem) => mem.contador === 3 && s.length === 1 && Number(s[0]) === 3
      },
      {
        numero: 2,
        title: "Mostrar cada vuelta del while",
        desc: "Ahora mostraremos cómo cambia el contador dentro del bucle 'mientras', enviando su valor a la Consola en cada vuelta.",
        goal: "🎯 Reto: Inicia 'contador' = 0. Mientras (contador < 4): suma 1 y envíalo (1, 2, 3, 4).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Lógica", "Salida"],
          bloques: [
            "Memoria → guardar [contador] = 0",
            "Bucles → mientras leer [contador] < 4 hacer",
            "Memoria → sumar a memoria [contador] += 1",
            "Salida → enviar a salida y leer [contador]"
          ],
          pasos: [
            "Guarda 0 en 'contador'.",
            "Dentro de 'mientras leer [contador] < 4', primero suma 1 a 'contador'.",
            "Después envía leer [contador] a salida.",
            "Pulsa ▶ y comprueba que aparezcan 1, 2, 3 y 4."
          ],
          tip: "Como primero aumentas el contador y después lo envías, la primera salida será 1."
        },
        validar: (s, _c, mem) => mem.contador === 4 && s.length === 4 && [1, 2, 3, 4].every((v, i) => Number(s[i]) === v)
      },
      {
        numero: 3,
        title: "Descarga de batería",
        desc: "Los bucles 'mientras' permiten simular cómo una cantidad disminuye poco a poco hasta llegar a un valor determinado.",
        goal: "🎯 Reto: Inicia 'energia' = 30. Mientras (energia > 0): resta 10 y envía 'energia' (20, 10, 0).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Lógica", "Salida"],
          bloques: [
            "Memoria → guardar [energia] = 30",
            "Bucles → mientras leer [energia] > 0 hacer",
            "Memoria → guardar [energia] = leer [energia] - 10",
            "Salida → enviar a salida y leer [energia]"
          ],
          pasos: [
            "Guarda 30 en 'energia'.",
            "Coloca el bucle 'mientras leer [energia] > 0 hacer'.",
            "Dentro del bucle, resta 10 a 'energia'.",
            "Después envía leer [energia] a salida.",
            "Pulsa ▶ y comprueba que aparezcan 20, 10 y 0."
          ],
          tip: "Cuando 'energia' llega a 0, la condición 0 > 0 es falsa y el bucle termina."
        },
        validar: (s, _c, mem) => mem.energia === 0 && s.length === 3 && [20, 10, 0].every((v, i) => Number(s[i]) === v)
      },
      {
        numero: 4,
        title: "Recargar hasta 100",
        desc: "Ahora aumentaremos la energía de 20 en 20 mientras su valor sea menor que 100.",
        goal: "🎯 Reto: Inicia 'energia' = 40. Mientras (energia < 100): suma 20 a 'energia'. Al final envía 'energia' (100).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Lógica", "Salida"],
          bloques: [
            "Memoria → guardar [energia] = 40",
            "Bucles → mientras leer [energia] < 100 hacer",
            "Memoria → sumar a memoria [energia] += 20",
            "Salida → enviar a salida y leer [energia]"
          ],
          pasos: [
            "Guarda 40 en 'energia'.",
            "Coloca 'mientras leer [energia] < 100 hacer'.",
            "Dentro del bucle, suma 20 a 'energia'.",
            "Fuera del bucle, envía leer [energia] a salida y pulsa ▶."
          ],
          tip: "La energía cambiará así: 40 → 60 → 80 → 100. Al llegar a 100, el bucle termina."
        },
        validar: (s, _c, mem) => mem.energia === 100 && s.length === 1 && Number(s[0]) === 100
      },
      {
        numero: 5,
        title: "Duplicar hasta superar 10",
        desc: "Con 'mientras' puedes repetir una multiplicación sin indicar de antemano cuántas vueltas serán necesarias.",
        goal: "🎯 Reto: Inicia 'a' = 1. Mientras (a ≤ 10): guarda (a × 2) en 'a'. Al final envía 'a' (16).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Lógica", "Salida"],
          bloques: [
            "Memoria → guardar [a] = 1",
            "Bucles → mientras leer [a] ≤ 10 hacer",
            "Memoria → guardar [a] = leer [a] × 2",
            "Salida → enviar a salida y leer [a]"
          ],
          pasos: [
            "Guarda 1 en 'a'.",
            "Coloca 'mientras leer [a] ≤ 10 hacer'.",
            "Dentro del bucle, multiplica leer [a] por 2 y guarda el resultado en 'a'.",
            "Fuera del bucle, envía leer [a] a salida y pulsa ▶."
          ],
          tip: "La secuencia será 1 → 2 → 4 → 8 → 16. Cuando llega a 16, la condición 16 ≤ 10 es falsa."
        },
        validar: (s, _c, mem) => mem.a === 16 && s.length === 1 && Number(s[0]) === 16
      },
      {
        numero: 6,
        title: "Cuenta regresiva con while",
        desc: "Realiza una cuenta regresiva con el bucle 'mientras'. El contador debe disminuir hasta llegar a 0, pero el 0 no debe mostrarse.",
        goal: "🎯 Reto: Inicia 'contador' = 3. Mientras (contador > 0): envía 'contador' y luego réstale 1 (3, 2, 1).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Lógica", "Salida"],
          bloques: [
            "Memoria → guardar [contador] = 3",
            "Bucles → mientras leer [contador] > 0 hacer",
            "Salida → enviar a salida y leer [contador]",
            "Memoria → guardar [contador] = leer [contador] - 1"
          ],
          pasos: [
            "Guarda 3 en 'contador'.",
            "Coloca 'mientras leer [contador] > 0 hacer'.",
            "Dentro del bucle, primero envía leer [contador] a salida.",
            "Después guarda leer [contador] - 1 en 'contador'.",
            "Pulsa ▶ y comprueba que aparezcan 3, 2 y 1."
          ],
          tip: "Primero se muestra el número y después se resta 1. Así, el 0 no aparece en la Consola."
        },
        validar: (s, _c, mem) => mem.contador === 0 && s.length === 3 && [3, 2, 1].every((v, i) => Number(s[i]) === v)
      },
      {
        numero: 7,
        title: "Avanzar 3 veces con while",
        desc: "También podemos ejecutar acciones de Neurobot dentro de un bucle 'mientras'. El contador permitirá controlar cuántas veces se repite la acción.",
        goal: "🎯 Reto: Inicia 'contador' = 0. Mientras (contador < 3): ejecuta 'AVANZAR' y suma 1 a 'contador'.",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Lógica", "Salida"],
          bloques: [
            "Memoria → guardar [contador] = 0",
            "Bucles → mientras leer [contador] < 3 hacer",
            "Salida → acción Neurobot: [AVANZAR]",
            "Memoria → sumar a memoria [contador] += 1"
          ],
          pasos: [
            "Guarda 0 en 'contador'.",
            "Coloca 'mientras leer [contador] < 3 hacer'.",
            "Dentro del bucle, coloca la acción Neurobot [AVANZAR].",
            "Debajo de la acción, suma 1 a 'contador'.",
            "Pulsa ▶ y comprueba que se ejecuten 3 acciones AVANZAR."
          ],
          tip: "No olvides aumentar el contador. Si no lo haces, la condición seguirá siendo verdadera y el bucle no terminará."
        },
        validar: (s, _c, mem) => mem.contador === 3 && s.length === 3 && s.every(x => x === "AVANZAR")
      },
      {
        numero: 8,
        title: "Suma hasta llegar a 10",
        desc: "Utiliza un bucle 'mientras' para sumar números consecutivos hasta que el acumulador alcance 10 o más.",
        goal: "🎯 Reto: Inicia 'suma' = 0 y 'contador' = 0. Mientras (suma < 10): contador += 1, suma += contador. Envía 'suma' (10).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Lógica", "Salida"],
          bloques: [
            "Memoria → guardar [suma] = 0 y [contador] = 0",
            "Bucles → mientras leer [suma] < 10 hacer",
            "Memoria → sumar a memoria [contador] += 1",
            "Memoria → sumar a memoria [suma] += leer [contador]",
            "Salida → enviar a salida y leer [suma]"
          ],
          pasos: [
            "Inicia 'suma' = 0 y 'contador' = 0.",
            "Coloca 'mientras leer [suma] < 10 hacer'.",
            "Dentro del bucle, primero suma 1 a 'contador'.",
            "Después suma leer [contador] a 'suma'.",
            "Fuera del bucle, envía leer [suma] a salida y pulsa ▶."
          ],
          tip: "El acumulador sumará 1 + 2 + 3 + 4 = 10."
        },
        validar: (s, _c, mem) => mem.suma === 10 && s.length === 1 && Number(s[0]) === 10
      },
      {
        numero: 9,
        title: "Bucle hasta (until)",
        desc: "El bloque 'hasta' repite las instrucciones mientras la condición sea falsa. Cuando la condición se vuelve verdadera, el bucle termina.",
        goal: "🎯 Reto: Inicia 'contador' = 0. Repite hasta (contador = 5): suma 1 a 'contador'. Envía 'contador' (5).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Lógica", "Salida"],
          bloques: [
            "Memoria → guardar [contador] = 0",
            "Bucles → hasta [ ] hacer",
            "Lógica → leer [contador] = 5",
            "Memoria → sumar a memoria [contador] += 1",
            "Salida → enviar a salida y leer [contador]"
          ],
          pasos: [
            "Guarda 0 en 'contador'.",
            "Arrastra el bloque de bucle de Bucles y cambia su desplegable a 'hasta'.",
            "Conecta la condición leer [contador] = 5.",
            "Dentro del bucle, suma 1 a 'contador'.",
            "Fuera del bucle, envía leer [contador] a salida y pulsa ▶."
          ],
          tip: "El bloque 'hasta' continúa repitiendo mientras el contador sea diferente de 5. Cuando llega a 5, se detiene."
        },
        validar: (s, _c, mem) => mem.contador === 5 && s.length === 1 && Number(s[0]) === 5
      },
      {
        numero: 10,
        title: "Desafío: Mensaje de batería llena",
        desc: "Termina el tema recargando la batería con un bucle 'mientras' y mostrando un mensaje cuando la carga haya terminado.",
        goal: "🎯 Reto: Inicia 'energia' = 0. Mientras (energia < 60): suma 20. Al final envía 'LISTA'.",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Lógica", "Salida", "Texto"],
          bloques: [
            "Memoria → guardar [energia] = 0",
            "Bucles → mientras leer [energia] < 60 hacer",
            "Memoria → sumar a memoria [energia] += 20",
            "Salida → enviar a salida el texto 'LISTA'"
          ],
          pasos: [
            "Guarda 0 en 'energia'.",
            "Coloca 'mientras leer [energia] < 60 hacer'.",
            "Dentro del bucle, suma 20 a 'energia'.",
            "Fuera del bucle, envía el texto 'LISTA' a salida.",
            "Pulsa ▶ y comprueba que la energía llegue a 60 y aparezca el mensaje 'LISTA'."
          ],
          tip: "La energía aumentará de 20 en 20 hasta llegar a 60. El mensaje debe colocarse fuera del bucle."
        },
        validar: (s, _c, mem) => mem.energia === 60 && s.length === 1 && String(s[0]).trim() === "LISTA"
      }
    ]
  },

  // =========================================================================
  // TEMA 15: CONTROL BREAK Y CONTINUE (10 retos)
  // =========================================================================
  {
    id: 15,
    nombre: "Control break y continue",
    niveles: [
      {
        numero: 1,
        title: "Detener el bucle con break",
        desc: "El bloque 'salir del bucle' (break) permite detener una repetición inmediatamente cuando se cumple una condición, aunque todavía queden vueltas pendientes.",
        goal: "🎯 Reto: En 'repetir 5 veces': suma 1 a 'contador', envíalo y si (contador = 3) sal del bucle (1, 2, 3).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Lógica", "Salida"],
          bloques: [
            "Memoria → guardar [contador] = 0",
            "Bucles → repetir [5] veces hacer",
            "Memoria → sumar a memoria [contador] += 1",
            "Salida → enviar a salida y leer [contador]",
            "Lógica → si leer [contador] = 3 hacer",
            "Bucles → salir del bucle"
          ],
          pasos: [
            "Guarda 0 en 'contador'.",
            "Dentro de 'repetir [5] veces', suma 1 a 'contador'.",
            "Después envía leer [contador] a salida.",
            "Debajo coloca 'si leer [contador] = 3 hacer'.",
            "Dentro de esa condición, coloca 'salir del bucle'.",
            "Pulsa ▶ y comprueba que solo aparezcan 1, 2 y 3."
          ],
          tip: "El bloque 'salir del bucle' detiene la repetición cuando el contador llega a 3."
        },
        validar: (s, _c, mem) => mem.contador === 3 && s.length === 3 && [1, 2, 3].every((v, i) => Number(s[i]) === v)
      },
      {
        numero: 2,
        title: "Frenar antes de imprimir",
        desc: "La ubicación de 'salir del bucle' cambia el resultado. Si compruebas la condición antes de enviar el número, el 3 no llegará a mostrarse.",
        goal: "🎯 Reto: En 'repetir 5 veces': suma 1 a 'contador'. Si (contador = 3), sal del bucle. Si no se detiene, envía el número (1, 2).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Lógica", "Salida"],
          bloques: [
            "Memoria → guardar [contador] = 0",
            "Bucles → repetir [5] veces hacer",
            "Memoria → sumar a memoria [contador] += 1",
            "Lógica → si leer [contador] = 3 hacer",
            "Bucles → salir del bucle",
            "Salida → enviar a salida y leer [contador]"
          ],
          pasos: [
            "Guarda 0 en 'contador'.",
            "Dentro de 'repetir [5] veces', primero suma 1 a 'contador'.",
            "Después coloca 'si leer [contador] = 3 hacer'.",
            "Dentro de esa condición, coloca 'salir del bucle'.",
            "Debajo de la condición, pero todavía dentro del bucle, coloca 'enviar a salida' con leer [contador].",
            "Pulsa ▶ y comprueba que aparezcan únicamente 1 y 2."
          ],
          tip: "Cuando el contador llega a 3, el programa sale del bucle antes de ejecutar el bloque de salida."
        },
        validar: (s, _c, mem) => mem.contador === 3 && s.length === 2 && Number(s[0]) === 1 && Number(s[1]) === 2
      },
      {
        numero: 3,
        title: "Saltar un número con continue",
        desc: "El bloque 'continuar con la siguiente iteración' (continue) no detiene todo el bucle. Solo salta las instrucciones restantes de esa vuelta y pasa a la siguiente.",
        goal: "🎯 Reto: Del 1 al 5, salta el número 3 usando 'continuar'. Resultado esperado: 1, 2, 4, 5.",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Lógica", "Salida"],
          bloques: [
            "Memoria → guardar [contador] = 0",
            "Bucles → repetir [5] veces hacer",
            "Memoria → sumar a memoria [contador] += 1",
            "Lógica → si leer [contador] = 3 hacer",
            "Bucles → continuar con la siguiente iteración",
            "Salida → enviar a salida y leer [contador]"
          ],
          pasos: [
            "Guarda 0 en 'contador'.",
            "Dentro de 'repetir [5] veces', suma 1 a 'contador'.",
            "Coloca 'si leer [contador] = 3 hacer'.",
            "Dentro de esa condición, coloca 'continuar con la siguiente iteración'.",
            "Debajo de la condición, pero todavía dentro del bucle, envía leer [contador] a salida.",
            "Pulsa ▶ y comprueba que aparezcan 1, 2, 4 y 5."
          ],
          tip: "Cuando el contador llega a 3, 'continuar' salta el bloque de salida de esa vuelta."
        },
        validar: (s) => s.length === 4 && [1, 2, 4, 5].every((v, i) => Number(s[i]) === v)
      },
      {
        numero: 4,
        title: "Imprimir solo impares (saltar pares)",
        desc: "El residuo de una división permite reconocer números pares e impares. Si el residuo al dividir entre 2 es 0, el número es par y podemos saltarlo con 'continuar'.",
        goal: "🎯 Reto: Del 1 al 6, salta los pares (residuo de dividir entre 2 = 0). Resultado esperado: 1, 3, 5.",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Lógica", "Salida"],
          bloques: [
            "Memoria → guardar [contador] = 0",
            "Bucles → repetir [6] veces hacer",
            "Memoria → sumar a memoria [contador] += 1",
            "Lógica → si (residuo de [contador] ÷ 2 = 0) hacer",
            "Bucles → continuar con la siguiente iteración",
            "Salida → enviar a salida y leer [contador]"
          ],
          pasos: [
            "Guarda 0 en 'contador'.",
            "Dentro de 'repetir [6] veces', suma 1 a 'contador'.",
            "Comprueba si el residuo de leer [contador] al dividir entre 2 es igual a 0.",
            "Dentro de esa condición, coloca 'continuar con la siguiente iteración'.",
            "Debajo de la condición, pero todavía dentro del bucle, envía leer [contador] a salida.",
            "Pulsa ▶ y comprueba que aparezcan 1, 3 y 5."
          ],
          tip: "Los números pares tienen residuo 0 al dividirse entre 2. Por eso se saltarán 2, 4 y 6."
        },
        validar: (s) => s.length === 3 && [1, 3, 5].every((v, i) => Number(s[i]) === v)
      },
      {
        numero: 5,
        title: "Imprimir solo pares (saltar impares)",
        desc: "Ahora haremos lo contrario: si el residuo al dividir entre 2 es 1, el número es impar y debemos saltarlo con 'continuar'.",
        goal: "🎯 Reto: Del 1 al 6, salta los impares (residuo de dividir entre 2 = 1). Resultado esperado: 2, 4, 6.",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Lógica", "Salida"],
          bloques: [
            "Memoria → guardar [contador] = 0",
            "Bucles → repetir [6] veces hacer",
            "Memoria → sumar a memoria [contador] += 1",
            "Lógica → si (residuo de [contador] ÷ 2 = 1) hacer",
            "Bucles → continuar con la siguiente iteración",
            "Salida → enviar a salida y leer [contador]"
          ],
          pasos: [
            "Guarda 0 en 'contador'.",
            "Dentro de 'repetir [6] veces', suma 1 a 'contador'.",
            "Comprueba si el residuo de leer [contador] al dividir entre 2 es igual a 1.",
            "Dentro de esa condición, coloca 'continuar con la siguiente iteración'.",
            "Debajo de la condición, pero todavía dentro del bucle, envía leer [contador] a salida.",
            "Pulsa ▶ y comprueba que aparezcan 2, 4 y 6."
          ],
          tip: "Los números impares tienen residuo 1 al dividirse entre 2. Por eso se saltarán 1, 3 y 5."
        },
        validar: (s) => s.length === 3 && [2, 4, 6].every((v, i) => Number(s[i]) === v)
      },
      {
        numero: 6,
        title: "Detener al alcanzar energía mínima",
        desc: "En un robot, si la batería baja demasiado durante una tarea, es importante detener la repetición para evitar que siga consumiendo energía.",
        goal: "🎯 Reto: Inicia 'energia' = 50. Repite 10 veces: resta 10 a 'energia'. Si (energia = 20), sal del bucle. Envía 'energia' (20).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Lógica", "Salida"],
          bloques: [
            "Memoria → guardar [energia] = 50",
            "Bucles → repetir [10] veces hacer",
            "Memoria → guardar [energia] = leer [energia] - 10",
            "Lógica → si leer [energia] = 20 hacer",
            "Bucles → salir del bucle",
            "Salida → enviar a salida y leer [energia]"
          ],
          pasos: [
            "Guarda 50 en 'energia'.",
            "Dentro de 'repetir [10] veces', resta 10 a 'energia'.",
            "Después coloca 'si leer [energia] = 20 hacer'.",
            "Dentro de esa condición, coloca 'salir del bucle'.",
            "Fuera del bucle, envía leer [energia] a salida y pulsa ▶."
          ],
          tip: "La energía cambiará de 50 a 40, después a 30 y finalmente a 20. En ese momento se detendrá el bucle."
        },
        validar: (s, _c, mem) => mem.energia === 20 && s.length === 1 && Number(s[0]) === 20
      },
      {
        numero: 7,
        title: "Buscar primer múltiplo de 4",
        desc: "Recorre los números desde 1 y utiliza 'salir del bucle' cuando encuentres el primer número divisible entre 4.",
        goal: "🎯 Reto: En 'repetir 10 veces', suma 1 a 'contador'. Si el residuo de dividir entre 4 es 0, envía 'contador' y sal del bucle (4).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Lógica", "Salida"],
          bloques: [
            "Memoria → guardar [contador] = 0",
            "Bucles → repetir [10] veces hacer",
            "Memoria → sumar a memoria [contador] += 1",
            "Lógica → si (residuo de [contador] ÷ 4 = 0) hacer",
            "Salida → enviar a salida y leer [contador]",
            "Bucles → salir del bucle"
          ],
          pasos: [
            "Guarda 0 en 'contador'.",
            "Dentro de 'repetir [10] veces', suma 1 a 'contador'.",
            "Comprueba si el residuo de leer [contador] al dividir entre 4 es igual a 0.",
            "Dentro de esa condición, primero envía leer [contador] a salida.",
            "Después coloca 'salir del bucle'.",
            "Pulsa ▶ y comprueba que aparezca únicamente 4."
          ],
          tip: "El primer número divisible entre 4 es 4. Al encontrarlo, el bucle debe detenerse."
        },
        validar: (s, _c, mem) => mem.contador === 4 && s.length === 1 && Number(s[0]) === 4
      },
      {
        numero: 8,
        title: "Saltar múltiplos de 3",
        desc: "Utiliza 'continuar' para evitar mostrar los números que son múltiplos de 3.",
        goal: "🎯 Reto: Del 1 al 5, salta los múltiplos de 3 (residuo de dividir entre 3 = 0). Resultado esperado: 1, 2, 4, 5.",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Lógica", "Salida"],
          bloques: [
            "Memoria → guardar [contador] = 0",
            "Bucles → repetir [5] veces hacer",
            "Memoria → sumar a memoria [contador] += 1",
            "Lógica → si (residuo de [contador] ÷ 3 = 0) hacer",
            "Bucles → continuar con la siguiente iteración",
            "Salida → enviar a salida y leer [contador]"
          ],
          pasos: [
            "Guarda 0 en 'contador'.",
            "Dentro de 'repetir [5] veces', suma 1 a 'contador'.",
            "Comprueba si el residuo de leer [contador] al dividir entre 3 es igual a 0.",
            "Dentro de esa condición, coloca 'continuar con la siguiente iteración'.",
            "Debajo de la condición, pero todavía dentro del bucle, envía leer [contador] a salida.",
            "Pulsa ▶ y comprueba que aparezcan 1, 2, 4 y 5."
          ],
          tip: "El único múltiplo de 3 entre 1 y 5 es el 3. Ese número será saltado."
        },
        validar: (s) => s.length === 4 && [1, 2, 4, 5].every((v, i) => Number(s[i]) === v)
      },
      {
        numero: 9,
        title: "Salir al superar una suma",
        desc: "Un acumulador puede utilizarse junto con 'salir del bucle' para detener una repetición cuando la suma alcanza un valor determinado.",
        goal: "🎯 Reto: Inicia 'suma' = 0 y 'contador' = 0. Repite 10 veces: contador += 1, suma += contador. Si (suma ≥ 6), sal del bucle. Envía 'suma' (6).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Lógica", "Salida"],
          bloques: [
            "Memoria → guardar [suma] = 0 y [contador] = 0",
            "Bucles → repetir [10] veces hacer",
            "Memoria → sumar a memoria [contador] += 1",
            "Memoria → sumar a memoria [suma] += leer [contador]",
            "Lógica → si leer [suma] ≥ 6 hacer",
            "Bucles → salir del bucle",
            "Salida → enviar a salida y leer [suma]"
          ],
          pasos: [
            "Inicia 'suma' = 0 y 'contador' = 0.",
            "Dentro de 'repetir [10] veces', suma 1 a 'contador'.",
            "Después suma leer [contador] a 'suma'.",
            "Comprueba si leer [suma] es mayor o igual que 6.",
            "Dentro de esa condición, coloca 'salir del bucle'.",
            "Fuera del bucle, envía leer [suma] a salida y pulsa ▶."
          ],
          tip: "La suma será 1, luego 3 y finalmente 6. Cuando alcanza 6, el bucle se detiene."
        },
        validar: (s, _c, mem) => mem.suma === 6 && s.length === 1 && Number(s[0]) === 6
      },
      {
        numero: 10,
        title: "Desafío: Aviso de parada",
        desc: "Combina un contador, un bucle con freno de emergencia y un mensaje final que se mostrará después de salir del bucle.",
        goal: "🎯 Reto: Del 1 al 5, envía cada número, pero si (contador = 2), sal del bucle. Fuera del bucle envía 'STOP'.",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Lógica", "Salida", "Texto"],
          bloques: [
            "Memoria → guardar [contador] = 0",
            "Bucles → repetir [5] veces hacer",
            "Memoria → sumar a memoria [contador] += 1",
            "Salida → enviar a salida y leer [contador]",
            "Lógica → si leer [contador] = 2 hacer",
            "Bucles → salir del bucle",
            "Salida → enviar a salida el texto 'STOP'"
          ],
          pasos: [
            "Guarda 0 en 'contador'.",
            "Dentro de 'repetir [5] veces', suma 1 a 'contador'.",
            "Envía leer [contador] a salida.",
            "Después coloca 'si leer [contador] = 2 hacer'.",
            "Dentro de esa condición, coloca 'salir del bucle'.",
            "Fuera del bucle, envía el texto 'STOP' a salida.",
            "Pulsa ▶ y comprueba que aparezcan 1, 2 y STOP."
          ],
          tip: "El número 2 se muestra antes de detener el bucle. Después, el programa continúa y ejecuta el mensaje 'STOP'."
        },
        validar: (s) => s.length === 3 && Number(s[0]) === 1 && Number(s[1]) === 2 && String(s[2]).trim() === "STOP"
      }
    ]
  }
);