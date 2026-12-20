window.TEMARIO_COMPLETO = window.TEMARIO_COMPLETO || [];

window.TEMARIO_COMPLETO.push(
  // =========================================================================
  // TEMA 7: VARIABLES Y MEMORIA (10 retos)
  // =========================================================================
  {
    id: 7,
    nombre: "Variables y memoria",
    niveles: [
      {
        numero: 1,
        title: "Primera caja de memoria",
        desc: "Una variable es como una caja con una etiqueta. Neurobot puede guardar en ella un número o un texto y utilizarlo después.",
        goal: "🎯 Reto: Guarda el número 100 en la memoria 'energia'. Después, lee esa variable y envía su valor a salida.",
        pista: {
          categorias: ["Memoria", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [energia] = [ ]",
            "Cálculos → número",
            "Salida → enviar a salida",
            "Memoria → leer memoria [energia]"
          ],
          pasos: [
            "Abre la categoría Memoria y arrastra 'guardar en memoria [energia] ='.",
            "Encaja el bloque número con el valor 100.",
            "Debajo conecta 'enviar a salida' y encaja 'leer memoria [energia]'.",
            "Pulsa ▶ y comprueba que aparezca 100 en la Consola y en el cuadro de memoria."
          ],
          tip: "Primero guarda el número en la variable y después utiliza el bloque para leerlo."
        },
        validar: (s, _c, mem) => mem.energia === 100 && s.length === 1 && Number(s[0]) === 100
      },
      {
        numero: 2,
        title: "Guardar y mostrar suma",
        desc: "Puedes guardar números en diferentes variables. Después puedes leer sus valores y utilizarlos en una operación matemática.",
        goal: "🎯 Reto: Guarda 12 en 'a' y 8 en 'b'. Después suma ambos valores y envía el resultado a salida (20).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [a] y [b]",
            "Cálculos → número (×2) y [ ] + [ ]",
            "Salida → enviar a salida",
            "Memoria → leer memoria [a] y [b]"
          ],
          pasos: [
            "Primero guarda el número 12 en la variable 'a'.",
            "Debajo conecta otro bloque para guardar el número 8 en la variable 'b'.",
            "Conecta 'enviar a salida' y encaja una operación de suma (+).",
            "En el lado izquierdo de la suma coloca 'leer memoria [a]'.",
            "En el lado derecho coloca 'leer memoria [b]'.",
            "Pulsa ▶ y comprueba que aparezca 20."
          ],
          tip: "Asegúrate de leer la variable correcta en cada lado de la suma."
        },
        validar: (s, _c, mem) => mem.a === 12 && mem.b === 8 && s.length === 1 && Number(s[0]) === 20
      },
      {
        numero: 3,
        title: "Actualizar el contador",
        desc: "Una variable puede cambiar de valor. Con el bloque 'sumar a memoria' puedes agregar una cantidad al número que ya está guardado.",
        goal: "🎯 Reto: Guarda 10 en 'contador', súmale 5 utilizando 'sumar a memoria' y envía el nuevo valor a salida (15).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [contador] = [10]",
            "Memoria → sumar a memoria [contador] += [5]",
            "Salida → enviar a salida",
            "Memoria → leer memoria [contador]"
          ],
          pasos: [
            "Guarda el número 10 en la variable 'contador'.",
            "Debajo conecta 'sumar a memoria [contador] +='.",
            "Encaja el número 5 en ese bloque.",
            "Debajo conecta 'enviar a salida' y coloca 'leer memoria [contador]'.",
            "Pulsa ▶ y comprueba que aparezca 15."
          ],
          tip: "El bloque '+=' agrega 5 al valor anterior. No reemplaza el 10, sino que lo aumenta."
        },
        validar: (s, _c, mem) => mem.contador === 15 && s.length === 1 && Number(s[0]) === 15
      },
      {
        numero: 4,
        title: "Reemplazar un valor",
        desc: "Cuando guardas un nuevo número en una variable que ya tiene un valor, el número anterior es reemplazado.",
        goal: "🎯 Reto: Guarda 50 en 'energia'. Después reemplaza ese valor por 25 y envía el valor final a salida.",
        pista: {
          categorias: ["Memoria", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [energia] = (×2)",
            "Cálculos → número (×2)",
            "Salida → enviar a salida",
            "Memoria → leer memoria [energia]"
          ],
          pasos: [
            "Primero guarda el número 50 en la variable 'energia'.",
            "Debajo conecta otro bloque 'guardar en memoria [energia] ='.",
            "En el segundo bloque coloca el número 25.",
            "Debajo conecta 'enviar a salida' y coloca 'leer memoria [energia]'.",
            "Pulsa ▶ y comprueba que aparezca 25."
          ],
          tip: "La segunda instrucción reemplaza el 50 por el nuevo valor: 25."
        },
        validar: (s, _c, mem) => mem.energia === 25 && s.length === 1 && Number(s[0]) === 25
      },
      {
        numero: 5,
        title: "Usar 'resultado'",
        desc: "Puedes guardar la respuesta de una operación en una variable llamada 'resultado' y utilizarla después.",
        goal: "🎯 Reto: Multiplica 7 por 6, guarda el resultado en la variable 'resultado' y envía su valor a salida (42).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [resultado] =",
            "Cálculos → [ ] × [ ]",
            "Salida → enviar a salida",
            "Memoria → leer memoria [resultado]"
          ],
          pasos: [
            "Arrastra 'guardar en memoria [resultado] ='.",
            "Encaja una multiplicación (×) con el número 7 a la izquierda y el número 6 a la derecha.",
            "Debajo conecta 'enviar a salida'.",
            "Encaja 'leer memoria [resultado]' dentro de la salida.",
            "Pulsa ▶ y comprueba que aparezca 42."
          ],
          tip: "Revisa que la variable 'resultado' también tenga el valor 42 en el cuadro de memoria."
        },
        validar: (s, _c, mem) => mem.resultado === 42 && s.length === 1 && Number(s[0]) === 42
      },
      {
        numero: 6,
        title: "Acumular tres valores",
        desc: "Puedes iniciar una variable en cero y agregarle varios números. Cada vez que sumas, el valor acumulado aumenta.",
        goal: "🎯 Reto: Inicia 'suma' en 0. Después agrégale 10, 20 y 30, en ese orden. Finalmente envía su valor a salida (60).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [suma] = 0",
            "Memoria → sumar a memoria [suma] += (×3)",
            "Salida → enviar a salida",
            "Memoria → leer memoria [suma]"
          ],
          pasos: [
            "Guarda el número 0 en la variable 'suma'.",
            "Debajo conecta un bloque 'sumar a memoria [suma] +=' y coloca 10.",
            "Conecta un segundo bloque de suma y coloca 20.",
            "Conecta un tercer bloque de suma y coloca 30.",
            "Al final conecta 'enviar a salida' con 'leer memoria [suma]'.",
            "Pulsa ▶ y comprueba que aparezca 60."
          ],
          tip: "Comienza en 0 y agrega cada número por separado: 0 + 10 + 20 + 30 = 60."
        },
        validar: (s, _c, mem) => mem.suma === 60 && s.length === 1 && Number(s[0]) === 60
      },
      {
        numero: 7,
        title: "Restar energía",
        desc: "También puedes actualizar una variable utilizando una resta. Para hacerlo, lees su valor actual y le quitas una cantidad.",
        goal: "🎯 Reto: Guarda 100 en 'energia'. Después réstale 35 y guarda el nuevo valor en la misma variable. Finalmente envíalo a salida (65).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [energia] = (×2)",
            "Cálculos → [ ] - [ ]",
            "Memoria → leer memoria [energia] (×2)",
            "Salida → enviar a salida"
          ],
          pasos: [
            "Primero guarda el número 100 en la variable 'energia'.",
            "Debajo conecta otro bloque 'guardar en memoria [energia] ='.",
            "Dentro coloca una resta: 'leer memoria [energia]' menos 35.",
            "Debajo conecta 'enviar a salida' y coloca 'leer memoria [energia]'.",
            "Pulsa ▶ y comprueba que aparezca 65."
          ],
          tip: "La operación es 100 - 35 = 65. Guarda la respuesta nuevamente en 'energia'."
        },
        validar: (s, _c, mem) => mem.energia === 65 && s.length === 1 && Number(s[0]) === 65
      },
      {
        numero: 8,
        title: "Duplicar una variable",
        desc: "Puedes leer el valor de una variable, multiplicarlo por 2 y guardar el resultado en otra variable.",
        goal: "🎯 Reto: Guarda 15 en 'a'. Después guarda el doble de 'a' en 'resultado' y envía ese valor a salida (30).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [a] = 15",
            "Memoria → guardar en memoria [resultado] =",
            "Cálculos → [ ] × [ ]",
            "Memoria → leer memoria [a] y [resultado]",
            "Salida → enviar a salida"
          ],
          pasos: [
            "Guarda el número 15 en la variable 'a'.",
            "Debajo conecta 'guardar en memoria [resultado] ='.",
            "Dentro coloca una multiplicación: 'leer memoria [a]' por 2.",
            "Debajo conecta 'enviar a salida' con 'leer memoria [resultado]'.",
            "Pulsa ▶ y comprueba que aparezca 30."
          ],
          tip: "El doble de 15 es 30. La variable 'a' conserva el valor 15 y 'resultado' guarda 30."
        },
        validar: (s, _c, mem) => mem.a === 15 && mem.resultado === 30 && s.length === 1 && Number(s[0]) === 30
      },
      {
        numero: 9,
        title: "Texto en memoria",
        desc: "Las variables también pueden guardar palabras y mensajes. No es necesario que siempre almacenen números.",
        goal: "🎯 Reto: Guarda el texto 'LISTO' en la variable 'resultado'. Después lee esa variable y envíala a salida.",
        pista: {
          categorias: ["Memoria", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [resultado] =",
            "Texto → bloque de texto",
            "Salida → enviar a salida",
            "Memoria → leer memoria [resultado]"
          ],
          pasos: [
            "Conecta 'guardar en memoria [resultado] ='.",
            "Encaja el bloque de texto y escribe LISTO en mayúsculas.",
            "Debajo conecta 'enviar a salida'.",
            "Dentro de la salida coloca 'leer memoria [resultado]'.",
            "Pulsa ▶ y comprueba que aparezca LISTO."
          ],
          tip: "Escribe LISTO en mayúsculas y utiliza el bloque de texto, no el bloque de número."
        },
        validar: (s, _c, mem) => String(mem.resultado).trim() === "LISTO" && s.length === 1 && String(s[0]).trim() === "LISTO"
      },
      {
        numero: 10,
        title: "Desafío: Intercambio de valores",
        desc: "Imagina que tienes dos vasos: uno contiene agua y otro contiene jugo. Para intercambiar sus contenidos sin perderlos necesitas un tercer vaso auxiliar. En programación utilizaremos la variable 'resultado'.",
        goal: "🎯 Reto: Guarda 5 en 'a' y 9 en 'b'. Intercambia sus valores para que al final 'a' tenga 9 y 'b' tenga 5. Envía ambos valores a salida, primero 'a' y después 'b'.",
        pista: {
          categorias: ["Memoria", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar en memoria (×5)",
            "Memoria → leer memoria (×5)",
            "Salida → enviar a salida (×2)"
          ],
          pasos: [
            "Primero guarda el número 5 en 'a' y el número 9 en 'b'.",
            "Guarda el valor de 'a' en la variable auxiliar 'resultado'. Así no perderás el número 5.",
            "Ahora guarda el valor de 'b' en 'a'. La variable 'a' tendrá 9.",
            "Después guarda el valor de 'resultado' en 'b'. La variable 'b' tendrá 5.",
            "Fuera de esas instrucciones, conecta un bloque 'enviar a salida' con 'leer memoria [a]'.",
            "Debajo conecta otro bloque 'enviar a salida' con 'leer memoria [b]'.",
            "Pulsa ▶ y comprueba que aparezcan 9 y 5, en ese orden."
          ],
          tip: "La variable auxiliar 'resultado' guarda temporalmente el 5. Sin ella perderías ese valor al reemplazar 'a'."
        },
        validar: (s, _c, mem) => mem.a === 9 && mem.b === 5 && s.length === 2 && Number(s[0]) === 9 && Number(s[1]) === 5
      }
    ]
  },

  // =========================================================================
  // TEMA 8: COMPARACIONES Y BOOLEANOS (10 retos)
  // =========================================================================
  {
    id: 8,
    nombre: "Comparaciones y booleanos",
    niveles: [
      {
        numero: 1,
        title: "¿Es mayor?",
        desc: "Los bloques de comparación permiten saber si una condición es verdadera o falsa. Sus respuestas son 'true' (verdadero) o 'false' (falso).",
        goal: "🎯 Reto: Comprueba si 10 es mayor que 5 y envía el resultado a salida (true).",
        pista: {
          categorias: ["Salida", "Lógica", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Lógica → [ ] > [ ]",
            "Cálculos → número (×2)"
          ],
          pasos: [
            "Conecta 'enviar a salida' y encaja un bloque de comparación de Lógica.",
            "Selecciona el signo '>' (mayor que) en el bloque de comparación.",
            "Coloca el número 10 a la izquierda y el número 5 a la derecha.",
            "Pulsa ▶ y comprueba que aparezca true."
          ],
          tip: "10 es mayor que 5, por eso la comparación devuelve true."
        },
        validar: (s) => s.length === 1 && s[0] === true
      },
      {
        numero: 2,
        title: "¿Es menor?",
        desc: "El signo '<' significa 'menor que'. Permite comprobar si el primer número es más pequeño que el segundo.",
        goal: "🎯 Reto: Comprueba si 8 es menor que 3 y envía el resultado a salida (false).",
        pista: {
          categorias: ["Salida", "Lógica", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Lógica → [ ] < [ ]",
            "Cálculos → número (×2)"
          ],
          pasos: [
            "Conecta 'enviar a salida' y encaja un bloque de comparación.",
            "Selecciona el signo '<' (menor que).",
            "Coloca el número 8 a la izquierda y el número 3 a la derecha.",
            "Pulsa ▶ y comprueba que aparezca false."
          ],
          tip: "8 no es menor que 3, por eso el resultado es false."
        },
        validar: (s) => s.length === 1 && s[0] === false
      },
      {
        numero: 3,
        title: "¿Son iguales?",
        desc: "El signo '=' permite comprobar si dos números o resultados matemáticos tienen exactamente el mismo valor.",
        goal: "🎯 Reto: Comprueba si 5 + 5 es igual a 10 y envía el resultado a salida (true).",
        pista: {
          categorias: ["Salida", "Lógica", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Lógica → [ ] = [ ]",
            "Cálculos → [ ] + [ ] y número"
          ],
          pasos: [
            "Conecta 'enviar a salida' y encaja un bloque de comparación con el signo '='.",
            "En el lado izquierdo coloca una suma con los números 5 y 5.",
            "En el lado derecho coloca el número 10.",
            "Pulsa ▶ y comprueba que aparezca true."
          ],
          tip: "La suma 5 + 5 vale 10. Como ambos lados tienen el mismo valor, el resultado es true."
        },
        validar: (s) => s.length === 1 && s[0] === true
      },
      {
        numero: 4,
        title: "¿Son distintos?",
        desc: "El signo '≠' permite comprobar si dos números tienen valores diferentes.",
        goal: "🎯 Reto: Comprueba si 7 es diferente de 9 y envía el resultado a salida (true).",
        pista: {
          categorias: ["Salida", "Lógica", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Lógica → [ ] ≠ [ ]",
            "Cálculos → número (×2)"
          ],
          pasos: [
            "Conecta 'enviar a salida' y encaja un bloque de comparación.",
            "Selecciona el signo '≠' (diferente de).",
            "Coloca el número 7 a la izquierda y el número 9 a la derecha.",
            "Pulsa ▶ y comprueba que aparezca true."
          ],
          tip: "7 y 9 son números diferentes, por eso la comparación devuelve true."
        },
        validar: (s) => s.length === 1 && s[0] === true
      },
      {
        numero: 5,
        title: "Mayor o igual",
        desc: "El signo '≥' significa 'mayor o igual que'. La comparación es verdadera cuando el primer número es mayor o cuando ambos son iguales.",
        goal: "🎯 Reto: Comprueba si 15 es mayor o igual que 15 y envía el resultado a salida (true).",
        pista: {
          categorias: ["Salida", "Lógica", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Lógica → [ ] ≥ [ ]",
            "Cálculos → número (×2)"
          ],
          pasos: [
            "Conecta 'enviar a salida' y encaja un bloque de comparación.",
            "Selecciona el signo '≥' (mayor o igual que).",
            "Coloca el número 15 en el lado izquierdo y también en el derecho.",
            "Pulsa ▶ y comprueba que aparezca true."
          ],
          tip: "Aunque 15 no es mayor que 15, sí es igual. Por eso el resultado es true."
        },
        validar: (s) => s.length === 1 && s[0] === true
      },
      {
        numero: 6,
        title: "Operador Y (AND)",
        desc: "El bloque lógico 'y' necesita que las dos condiciones sean verdaderas al mismo tiempo. Si una de ellas es falsa, el resultado será falso.",
        goal: "🎯 Reto: Evalúa la operación (verdadero Y falso) y envía el resultado a salida (false).",
        pista: {
          categorias: ["Salida", "Lógica"],
          bloques: [
            "Salida → enviar a salida",
            "Lógica → [ ] y [ ]",
            "Lógica → verdadero y falso"
          ],
          pasos: [
            "Conecta 'enviar a salida' y encaja el bloque lógico '[ ] y [ ]'.",
            "En el lado izquierdo coloca el bloque 'verdadero'.",
            "En el lado derecho coloca el bloque 'falso'.",
            "Pulsa ▶ y comprueba que aparezca false."
          ],
          tip: "El operador 'y' necesita dos valores verdaderos. Como uno es falso, toda la operación devuelve false."
        },
        validar: (s) => s.length === 1 && s[0] === false
      },
      {
        numero: 7,
        title: "Operador O (OR)",
        desc: "El bloque lógico 'o' devuelve verdadero cuando al menos una de las dos condiciones es verdadera.",
        goal: "🎯 Reto: Evalúa la operación (falso O verdadero) y envía el resultado a salida (true).",
        pista: {
          categorias: ["Salida", "Lógica"],
          bloques: [
            "Salida → enviar a salida",
            "Lógica → [ ] o [ ]",
            "Lógica → falso o verdadero"
          ],
          pasos: [
            "Conecta 'enviar a salida' y encaja el bloque lógico '[ ] o [ ]'.",
            "En el lado izquierdo coloca el bloque 'falso'.",
            "En el lado derecho coloca el bloque 'verdadero'.",
            "Pulsa ▶ y comprueba que aparezca true."
          ],
          tip: "El operador 'o' necesita al menos un valor verdadero. En este caso, la segunda condición es verdadera."
        },
        validar: (s) => s.length === 1 && s[0] === true
      },
      {
        numero: 8,
        title: "Negación (NO)",
        desc: "El bloque 'no' cambia el resultado de una condición por su contrario: verdadero se convierte en falso y falso se convierte en verdadero.",
        goal: "🎯 Reto: Evalúa la operación (NO falso) y envía el resultado a salida (true).",
        pista: {
          categorias: ["Salida", "Lógica"],
          bloques: [
            "Salida → enviar a salida",
            "Lógica → no [ ]",
            "Lógica → falso"
          ],
          pasos: [
            "Conecta 'enviar a salida' y encaja el bloque 'no [ ]'.",
            "Dentro del espacio del bloque 'no', coloca el bloque 'falso'.",
            "Pulsa ▶ y comprueba que aparezca true."
          ],
          tip: "El contrario de falso es verdadero. Por eso, NO falso devuelve true."
        },
        validar: (s) => s.length === 1 && s[0] === true
      },
      {
        numero: 9,
        title: "Leer un sensor",
        desc: "Neurobot puede consultar sus sensores para conocer lo que sucede. En este reto comprobarás si el nivel de batería está por debajo del 20%.",
        goal: "🎯 Reto: Comprueba si el sensor de batería (%) indica menos de 20 y envía el resultado a salida (true).",
        pista: {
          categorias: ["Salida", "Lógica", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Lógica → [ ] < [ ]",
            "Lógica → sensor [batería (%)]",
            "Cálculos → número"
          ],
          pasos: [
            "Conecta 'enviar a salida' y encaja un bloque de comparación con el signo '<'.",
            "En el lado izquierdo coloca 'sensor [batería (%)]' de Lógica.",
            "En el lado derecho coloca el número 20.",
            "Pulsa ▶ y comprueba que aparezca true."
          ],
          tip: "El sensor de batería indica 15%. Como 15 es menor que 20, la comparación devuelve true."
        },
        validar: (s) => s.length === 1 && s[0] === true
      },
      {
        numero: 10,
        title: "Desafío: Doble chequeo de sensores",
        desc: "Neurobot puede revisar dos sensores al mismo tiempo. Utilizaremos el operador 'y' para comprobar que la batería esté baja y que la temperatura sea alta.",
        goal: "🎯 Reto: Comprueba si la batería es menor que 20 Y la temperatura es mayor que 25. Envía el resultado a salida (true).",
        pista: {
          categorias: ["Salida", "Lógica", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Lógica → [ ] y [ ]",
            "Lógica → [ ] < [ ] y [ ] > [ ]",
            "Lógica → sensor [batería] y [temperatura]",
            "Cálculos → número (×2)"
          ],
          pasos: [
            "Conecta 'enviar a salida' y encaja el bloque lógico '[ ] y [ ]'.",
            "En el lado izquierdo coloca una comparación: sensor [batería] < 20.",
            "En el lado derecho coloca otra comparación: sensor [temperatura] > 25.",
            "Pulsa ▶ y comprueba que aparezca true."
          ],
          tip: "La batería indica 15 y la temperatura 28. Ambas condiciones se cumplen: 15 < 20 y 28 > 25."
        },
        validar: (s) => s.length === 1 && s[0] === true
      }
    ]
  },

  // =========================================================================
  // TEMA 9: CONDICIONALES IF / ELSE (10 retos)
  // =========================================================================
  {
    id: 9,
    nombre: "Condicionales if / else",
    niveles: [
      {
        numero: 1,
        title: "Tu primera decisión",
        desc: "El bloque 'si ... hacer' permite que Neurobot tome decisiones. Las instrucciones que están dentro de 'hacer' solo se ejecutan cuando la condición es verdadera.",
        goal: "🎯 Reto: Si el nivel del sensor de batería es menor que 20, ejecuta la acción 'ALERTA'.",
        pista: {
          categorias: ["Lógica", "Cálculos", "Salida"],
          bloques: [
            "Lógica → si [ ] hacer",
            "Lógica → [ ] < [ ]",
            "Lógica → sensor [batería (%)]",
            "Cálculos → número",
            "Salida → acción Neurobot: [ALERTA]"
          ],
          pasos: [
            "Arrastra el bloque 'si ... hacer' desde Lógica.",
            "En el espacio de la condición coloca una comparación: sensor [batería (%)] < 20.",
            "Dentro de 'hacer' coloca 'acción Neurobot: [ALERTA]'.",
            "Pulsa ▶ y comprueba que aparezca ALERTA en la Consola."
          ],
          tip: "La batería indica 15%. Como 15 es menor que 20, Neurobot ejecutará la acción ALERTA."
        },
        validar: (s) => s.length === 1 && s[0] === "ALERTA"
      },
      {
        numero: 2,
        title: "Decisión falsa (no ejecuta)",
        desc: "Cuando la condición de un bloque 'si' es falsa, Neurobot no ejecuta las instrucciones que están dentro. Después continúa con las instrucciones que están debajo.",
        goal: "🎯 Reto: Si la batería es mayor que 50, envía el texto 'LLENA'. Después, fuera del bloque 'si', envía el texto 'FIN'.",
        pista: {
          categorias: ["Lógica", "Cálculos", "Salida", "Texto"],
          bloques: [
            "Lógica → si [ ] hacer",
            "Lógica → [ ] > [ ] y sensor [batería (%)]",
            "Cálculos → número",
            "Salida → enviar a salida (×2)",
            "Texto → bloque de texto (×2)"
          ],
          pasos: [
            "Conecta el bloque 'si ... hacer'.",
            "En la condición coloca: sensor [batería (%)] > 50.",
            "Dentro de 'hacer' coloca 'enviar a salida' con el texto LLENA.",
            "Debajo del bloque 'si', pero fuera de él, conecta otro 'enviar a salida' con el texto FIN.",
            "Pulsa ▶ y comprueba que solo aparezca FIN."
          ],
          tip: "La batería indica 15%, por lo tanto la condición 15 > 50 es falsa. LLENA no se muestra, pero FIN sí."
        },
        validar: (s) => s.length === 1 && String(s[0]).trim() === "FIN"
      },
      {
        numero: 3,
        title: "Dos caminos: si / si no",
        desc: "El bloque 'si ... hacer ... si no' permite elegir entre dos caminos. Si la condición es verdadera, ejecuta 'hacer'; si es falsa, ejecuta 'si no'.",
        goal: "🎯 Reto: Si la temperatura es mayor que 30, envía 'CALOR'. Si no, envía 'NORMAL'.",
        pista: {
          categorias: ["Lógica", "Cálculos", "Salida", "Texto"],
          bloques: [
            "Lógica → si [ ] hacer ... si no",
            "Lógica → [ ] > [ ] y sensor [temperatura (°C)]",
            "Cálculos → número",
            "Salida → enviar a salida (×2)",
            "Texto → bloque de texto (×2)"
          ],
          pasos: [
            "Arrastra el bloque 'si ... hacer ... si no' de Lógica.",
            "En la condición coloca: sensor [temperatura (°C)] > 30.",
            "Dentro de 'hacer' coloca 'enviar a salida' con el texto CALOR.",
            "Dentro de 'si no' coloca otro 'enviar a salida' con el texto NORMAL.",
            "Pulsa ▶ y comprueba que aparezca NORMAL."
          ],
          tip: "La temperatura indica 28 °C. Como 28 no es mayor que 30, Neurobot ejecuta el camino 'si no'."
        },
        validar: (s) => s.length === 1 && String(s[0]).trim() === "NORMAL"
      },
      {
        numero: 4,
        title: "Control de obstáculo",
        desc: "Los robots utilizan sensores de distancia para detectar obstáculos. Si encuentran algo demasiado cerca, pueden girar; si el camino está libre, pueden avanzar.",
        goal: "🎯 Reto: Si la distancia es menor que 50 cm, ejecuta 'GIRAR'. Si no, ejecuta 'AVANZAR'.",
        pista: {
          categorias: ["Lógica", "Cálculos", "Salida"],
          bloques: [
            "Lógica → si [ ] hacer ... si no",
            "Lógica → [ ] < [ ] y sensor [distancia (cm)]",
            "Cálculos → número",
            "Salida → acción Neurobot: [GIRAR] y [AVANZAR]"
          ],
          pasos: [
            "Arrastra el bloque 'si ... hacer ... si no'.",
            "En la condición coloca: sensor [distancia (cm)] < 50.",
            "Dentro de 'hacer' coloca 'acción Neurobot: [GIRAR]'.",
            "Dentro de 'si no' coloca 'acción Neurobot: [AVANZAR]'.",
            "Pulsa ▶ y comprueba qué acción ejecuta Neurobot."
          ],
          tip: "La distancia indica 40 cm. Como 40 es menor que 50, Neurobot debe ejecutar GIRAR."
        },
        validar: (s) => s.length === 1 && s[0] === "GIRAR"
      },
      {
        numero: 5,
        title: "Ahorro de batería",
        desc: "También puedes utilizar variables guardadas en memoria para tomar decisiones. En este reto, Neurobot revisará el valor de la variable 'energia'.",
        goal: "🎯 Reto: Guarda 10 en 'energia'. Si su valor es menor o igual que 20, ejecuta 'AHORRO'. Si no, ejecuta 'NORMAL'.",
        pista: {
          categorias: ["Memoria", "Cálculos", "Lógica", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [energia] = 10",
            "Lógica → si [ ] hacer ... si no",
            "Lógica → [ ] ≤ [ ]",
            "Memoria → leer memoria [energia]",
            "Salida → acción Neurobot: [AHORRO] y [NORMAL]"
          ],
          pasos: [
            "Primero guarda el número 10 en la variable 'energia'.",
            "Debajo conecta el bloque 'si ... hacer ... si no'.",
            "En la condición coloca: leer memoria [energia] ≤ 20.",
            "Dentro de 'hacer' coloca 'acción Neurobot: [AHORRO]'.",
            "Dentro de 'si no' coloca 'acción Neurobot: [NORMAL]'.",
            "Pulsa ▶ y comprueba que aparezca AHORRO."
          ],
          tip: "La variable energia vale 10. Como 10 es menor o igual que 20, se ejecuta AHORRO."
        },
        validar: (s, _c, mem) => mem.energia === 10 && s.length === 1 && s[0] === "AHORRO"
      },
      {
        numero: 6,
        title: "¿Par o impar con if?",
        desc: "Un número es par cuando al dividirlo entre 2 el residuo es 0. Utilizaremos esta regla para que Neurobot identifique si un número es par o impar.",
        goal: "🎯 Reto: Guarda 8 en 'a'. Si el residuo de dividir 'a' entre 2 es igual a 0, envía 'PAR'. Si no, envía 'IMPAR'.",
        pista: {
          categorias: ["Memoria", "Cálculos", "Lógica", "Salida", "Texto"],
          bloques: [
            "Memoria → guardar en memoria [a] = 8",
            "Lógica → si [ ] hacer ... si no",
            "Lógica → [ ] = [ ]",
            "Cálculos → residuo de [ ] ÷ [ ]",
            "Salida → enviar a salida (×2) y Texto (×2)"
          ],
          pasos: [
            "Guarda el número 8 en la variable 'a'.",
            "Conecta el bloque 'si ... hacer ... si no'.",
            "En la condición coloca una comparación de igualdad (=).",
            "En el lado izquierdo de la comparación coloca el residuo de dividir 'leer memoria [a]' entre 2.",
            "En el lado derecho coloca el número 0.",
            "Dentro de 'hacer' envía el texto PAR a salida.",
            "Dentro de 'si no' envía el texto IMPAR a salida.",
            "Pulsa ▶ y comprueba que aparezca PAR."
          ],
          tip: "8 dividido entre 2 deja un residuo de 0. Si cambias el valor de 'a' por 7, el resultado será IMPAR."
        },
        validar: (s, _c, mem) => mem.a === 8 && s.length === 1 && String(s[0]).trim() === "PAR"
      },
      {
        numero: 7,
        title: "Aprobado o no",
        desc: "Podemos utilizar una condición para evaluar una nota. Si alcanza el mínimo establecido, el estudiante aprueba; si no, debe seguir practicando.",
        goal: "🎯 Reto: Guarda 16 en 'resultado'. Si 'resultado' es mayor o igual que 11, envía 'APROBADO'. Si no, envía 'INTENTA'.",
        pista: {
          categorias: ["Memoria", "Cálculos", "Lógica", "Salida", "Texto"],
          bloques: [
            "Memoria → guardar en memoria [resultado] = 16",
            "Lógica → si [ ] hacer ... si no",
            "Lógica → [ ] ≥ [ ]",
            "Salida → enviar a salida (×2) y Texto (×2)"
          ],
          pasos: [
            "Guarda el número 16 en la variable 'resultado'.",
            "Debajo conecta el bloque 'si ... hacer ... si no'.",
            "En la condición coloca: leer memoria [resultado] ≥ 11.",
            "Dentro de 'hacer' coloca 'enviar a salida' con el texto APROBADO.",
            "Dentro de 'si no' coloca 'enviar a salida' con el texto INTENTA.",
            "Pulsa ▶ y comprueba que aparezca APROBADO."
          ],
          tip: "La variable resultado vale 16. Como 16 es mayor que 11, se ejecuta el camino APROBADO."
        },
        validar: (s, _c, mem) => mem.resultado === 16 && s.length === 1 && String(s[0]).trim() === "APROBADO"
      },
      {
        numero: 8,
        title: "Condición con Y",
        desc: "El operador 'y' permite combinar dos condiciones. Para ejecutar una acción, las dos deben ser verdaderas al mismo tiempo.",
        goal: "🎯 Reto: Si la batería es menor que 20 Y la distancia es menor que 50, ejecuta la acción 'ALERTA'.",
        pista: {
          categorias: ["Lógica", "Cálculos", "Salida"],
          bloques: [
            "Lógica → si [ ] hacer",
            "Lógica → [ ] y [ ]",
            "Lógica → sensor [batería] < 20 y sensor [distancia] < 50",
            "Salida → acción Neurobot: [ALERTA]"
          ],
          pasos: [
            "Arrastra el bloque 'si ... hacer'.",
            "En la condición coloca el bloque lógico '[ ] y [ ]'.",
            "En el lado izquierdo coloca la comparación: sensor [batería] < 20.",
            "En el lado derecho coloca la comparación: sensor [distancia] < 50.",
            "Dentro de 'hacer' coloca 'acción Neurobot: [ALERTA]'.",
            "Pulsa ▶ y comprueba que aparezca ALERTA."
          ],
          tip: "La batería indica 15 y la distancia 40. Las dos condiciones son verdaderas, por eso se ejecuta ALERTA."
        },
        validar: (s) => s.length === 1 && s[0] === "ALERTA"
      },
      {
        numero: 9,
        title: "Operador ternario (prueba)",
        desc: "El bloque 'prueba ... si verdadero ... si falso' permite elegir entre dos resultados según una condición. Es una forma corta de tomar una decisión.",
        goal: "🎯 Reto: Utiliza el bloque 'prueba ... si verdadero ... si falso' para comprobar si la temperatura es mayor que 25. Si es verdadero, devuelve 'CALOR'; si es falso, devuelve 'FRIO'. Envía el resultado a salida.",
        pista: {
          categorias: ["Salida", "Lógica", "Cálculos", "Texto"],
          bloques: [
            "Salida → enviar a salida",
            "Lógica → prueba [ ] si verdadero [ ] si falso [ ]",
            "Lógica → sensor [temperatura] > 25",
            "Texto → 'CALOR' y 'FRIO'"
          ],
          pasos: [
            "Conecta 'enviar a salida' y encaja el bloque 'prueba ... si verdadero ... si falso' de Lógica.",
            "En el espacio 'prueba' coloca la comparación: sensor [temperatura] > 25.",
            "En el espacio 'si verdadero' coloca un bloque de texto con la palabra CALOR.",
            "En el espacio 'si falso' coloca un bloque de texto con la palabra FRIO.",
            "Pulsa ▶ y comprueba que aparezca CALOR."
          ],
          tip: "La temperatura indica 28 °C. Como 28 es mayor que 25, el bloque devuelve CALOR."
        },
        validar: (s) => s.length === 1 && String(s[0]).trim() === "CALOR"
      },
      {
        numero: 10,
        title: "Desafío: Guardar el mayor",
        desc: "Un programa puede comparar dos números y guardar el mayor en una variable. Para lograrlo, utilizaremos un bloque 'si ... hacer ... si no'.",
        goal: "🎯 Reto: Guarda 14 en 'a' y 29 en 'b'. Compara ambos valores y guarda el mayor en 'resultado'. Finalmente, envía 'resultado' a salida (29).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Lógica", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [a] = 14 y [b] = 29",
            "Lógica → si [ ] hacer ... si no",
            "Lógica → leer [a] > leer [b]",
            "Memoria → guardar en memoria [resultado] = (×2)",
            "Salida → enviar a salida y leer [resultado]"
          ],
          pasos: [
            "Guarda el número 14 en la variable 'a'.",
            "Debajo guarda el número 29 en la variable 'b'.",
            "Conecta el bloque 'si ... hacer ... si no'.",
            "En la condición coloca una comparación: leer memoria [a] > leer memoria [b].",
            "Dentro de 'hacer' conecta 'guardar en memoria [resultado] =' y coloca 'leer memoria [a]'.",
            "Dentro de 'si no' conecta otro 'guardar en memoria [resultado] =' y coloca 'leer memoria [b]'.",
            "Fuera del bloque 'si', conecta 'enviar a salida' con 'leer memoria [resultado]'.",
            "Pulsa ▶ y comprueba que aparezca 29."
          ],
          tip: "Como 14 no es mayor que 29, se ejecuta el camino 'si no'. Por eso, resultado guarda el valor 29."
        },
        validar: (s, _c, mem) => mem.a === 14 && mem.b === 29 && mem.resultado === 29 && s.length === 1 && Number(s[0]) === 29
      }
    ]
  }
);