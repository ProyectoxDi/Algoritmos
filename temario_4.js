window.TEMARIO_COMPLETO = window.TEMARIO_COMPLETO || [];

window.TEMARIO_COMPLETO.push(
  // =========================================================================
  // TEMA 10: CONDICIONALES MÚLTIPLES (10 retos)
  // =========================================================================
  {
    id: 10,
    nombre: "Condicionales múltiples",
    niveles: [
      {
        numero: 1,
        title: "Tres opciones de acción",
        desc: "Cuando un programa debe tomar varias decisiones, puedes colocar varios bloques 'si' uno debajo del otro. Cada bloque revisa su propia condición.",
        goal: "🎯 Reto: Si la batería es menor que 20, envía 'BAJA'. Después, si la temperatura es mayor que 25, envía 'CALOR'.",
        pista: {
          categorias: ["Lógica", "Cálculos", "Salida", "Texto"],
          bloques: [
            "Lógica → si [ ] hacer (×2)",
            "Lógica → sensor [batería] < 20 y sensor [temperatura] > 25",
            "Salida → enviar a salida (×2) y Texto (×2)"
          ],
          pasos: [
            "Coloca un primer bloque 'si'. En su condición conecta sensor [batería] < 20.",
            "Dentro de 'hacer', coloca enviar a salida con el texto 'BAJA'.",
            "Debajo del primer bloque, coloca un segundo bloque 'si'. Conecta sensor [temperatura] > 25.",
            "Dentro del segundo 'hacer', coloca enviar a salida con el texto 'CALOR'.",
            "Pulsa ▶ y comprueba que aparezcan las dos respuestas en la Consola."
          ],
          tip: "Los dos bloques 'si' son independientes. Si ambas condiciones se cumplen, aparecerán las dos respuestas."
        },
        validar: (s) => s.length === 2 && String(s[0]).trim() === "BAJA" && String(s[1]).trim() === "CALOR"
      },
      {
        numero: 2,
        title: "Clasificar batería (Nivel 1)",
        desc: "Una batería puede tener diferentes niveles de energía. Utilizaremos dos decisiones para clasificarla como crítica, media o alta.",
        goal: "🎯 Reto: Guarda 10 en 'energia'. Si es menor que 20, envía 'CRITICA'. Si no, comprueba si es menor que 50 y envía 'MEDIA'. En el último caso, envía 'ALTA'.",
        pista: {
          categorias: ["Memoria", "Cálculos", "Lógica", "Salida", "Texto"],
          bloques: [
            "Memoria → guardar en memoria [energia] = 10",
            "Lógica → si / si no (×2 anidados)",
            "Salida → enviar a salida (×3) y Texto (×3)"
          ],
          pasos: [
            "Primero guarda el número 10 en la memoria [energia].",
            "Coloca un bloque 'si / si no' y conecta la condición leer [energia] < 20.",
            "Dentro de 'hacer', envía el texto 'CRITICA'.",
            "Dentro de 'si no', coloca otro bloque 'si / si no'. Su condición será leer [energia] < 50.",
            "Dentro del segundo 'hacer', envía 'MEDIA'. En su 'si no', envía 'ALTA'.",
            "Pulsa ▶ y comprueba que aparezca 'CRITICA'."
          ],
          tip: "El número 10 es menor que 20, por eso el programa utiliza la primera respuesta."
        },
        validar: (s, _c, mem) => mem.energia === 10 && s.length === 1 && String(s[0]).trim() === "CRITICA"
      },
      {
        numero: 3,
        title: "Clasificar batería (Nivel 2)",
        desc: "Ahora probaremos la misma clasificación con una batería que tiene una cantidad intermedia de energía.",
        goal: "🎯 Reto: Guarda 35 en 'energia'. Si es menor que 20, envía 'CRITICA'. Si es menor que 50, envía 'MEDIA'. En caso contrario, envía 'ALTA'.",
        pista: {
          categorias: ["Memoria", "Cálculos", "Lógica", "Salida", "Texto"],
          bloques: [
            "Memoria → guardar en memoria [energia] = 35",
            "Lógica → si / si no (×2 anidados)",
            "Salida → enviar a salida (×3) y Texto (×3)"
          ],
          pasos: [
            "Guarda el número 35 en la memoria [energia].",
            "Coloca un bloque 'si / si no' con la condición leer [energia] < 20.",
            "Dentro de 'hacer', envía 'CRITICA'.",
            "Dentro de 'si no', coloca otro bloque 'si / si no' con la condición leer [energia] < 50.",
            "Dentro del segundo 'hacer', envía 'MEDIA'. En el último 'si no', envía 'ALTA'.",
            "Pulsa ▶ y comprueba que aparezca 'MEDIA'."
          ],
          tip: "35 no es menor que 20, pero sí es menor que 50. Por eso aparece 'MEDIA'."
        },
        validar: (s, _c, mem) => mem.energia === 35 && s.length === 1 && String(s[0]).trim() === "MEDIA"
      },
      {
        numero: 4,
        title: "Clasificar batería (Nivel 3)",
        desc: "Completaremos la clasificación probando una batería con un nivel alto de energía.",
        goal: "🎯 Reto: Guarda 85 en 'energia'. Si es menor que 20, envía 'CRITICA'. Si es menor que 50, envía 'MEDIA'. En caso contrario, envía 'ALTA'.",
        pista: {
          categorias: ["Memoria", "Cálculos", "Lógica", "Salida", "Texto"],
          bloques: [
            "Memoria → guardar en memoria [energia] = 85",
            "Lógica → si / si no (×2 anidados)",
            "Salida → enviar a salida (×3) y Texto (×3)"
          ],
          pasos: [
            "Guarda el número 85 en la memoria [energia].",
            "Coloca el primer bloque 'si / si no' con la condición leer [energia] < 20.",
            "En 'hacer', envía 'CRITICA'.",
            "En 'si no', coloca otro bloque 'si / si no' con la condición leer [energia] < 50.",
            "En el segundo 'hacer', envía 'MEDIA'. En el último 'si no', envía 'ALTA'.",
            "Pulsa ▶ y comprueba que aparezca 'ALTA'."
          ],
          tip: "85 no es menor que 20 ni menor que 50, así que el programa llega al último 'si no'."
        },
        validar: (s, _c, mem) => mem.energia === 85 && s.length === 1 && String(s[0]).trim() === "ALTA"
      },
      {
        numero: 5,
        title: "Signo de un número",
        desc: "Un número puede ser positivo, negativo o cero. Utilizaremos dos decisiones para descubrir qué tipo de número es -7.",
        goal: "🎯 Reto: Guarda -7 en 'a'. Si es mayor que 0, envía 'POSITIVO'. Si es menor que 0, envía 'NEGATIVO'. En caso contrario, envía 'CERO'.",
        pista: {
          categorias: ["Memoria", "Cálculos", "Lógica", "Salida", "Texto"],
          bloques: [
            "Memoria → guardar en memoria [a] = -7",
            "Lógica → si / si no (×2 anidados)",
            "Salida → enviar a salida (×3) y Texto (×3)"
          ],
          pasos: [
            "Guarda el número -7 en la memoria [a].",
            "Coloca un bloque 'si / si no' y conecta la condición leer [a] > 0.",
            "Dentro de 'hacer', envía 'POSITIVO'.",
            "Dentro de 'si no', coloca otro bloque 'si / si no' con la condición leer [a] < 0.",
            "Dentro del segundo 'hacer', envía 'NEGATIVO'. En el último 'si no', envía 'CERO'.",
            "Pulsa ▶ y comprueba que aparezca 'NEGATIVO'."
          ],
          tip: "Los números negativos son menores que cero. Por eso -7 se clasifica como 'NEGATIVO'."
        },
        validar: (s, _c, mem) => mem.a === -7 && s.length === 1 && String(s[0]).trim() === "NEGATIVO"
      },
      {
        numero: 6,
        title: "Número cero",
        desc: "Ahora utilizaremos la misma clasificación, pero la variable tendrá el valor 0. Recuerda que el cero no es positivo ni negativo.",
        goal: "🎯 Reto: Guarda 0 en 'a'. Si es mayor que 0, envía 'POSITIVO'. Si es menor que 0, envía 'NEGATIVO'. En caso contrario, envía 'CERO'.",
        pista: {
          categorias: ["Memoria", "Cálculos", "Lógica", "Salida", "Texto"],
          bloques: [
            "Memoria → guardar en memoria [a] = 0",
            "Lógica → si / si no (×2 anidados)",
            "Salida → enviar a salida (×3) y Texto (×3)"
          ],
          pasos: [
            "Guarda el número 0 en la memoria [a].",
            "Coloca un bloque 'si / si no' con la condición leer [a] > 0.",
            "Dentro de 'hacer', envía 'POSITIVO'.",
            "En 'si no', coloca otro bloque 'si / si no' con la condición leer [a] < 0.",
            "Dentro del segundo 'hacer', envía 'NEGATIVO'. En el último 'si no', envía 'CERO'.",
            "Pulsa ▶ y comprueba que aparezca 'CERO'."
          ],
          tip: "El cero no cumple ninguna de las dos condiciones. Por eso se ejecuta el último 'si no'."
        },
        validar: (s, _c, mem) => mem.a === 0 && s.length === 1 && String(s[0]).trim() === "CERO"
      },
      {
        numero: 7,
        title: "Rango de velocidad",
        desc: "Podemos comprobar si una velocidad se encuentra dentro de un intervalo. Para ello, uniremos dos comparaciones utilizando el operador 'y'.",
        goal: "🎯 Reto: Guarda 45 en 'a'. Si a es mayor o igual que 20 Y menor o igual que 60, envía 'RANGO OK'. Si no, envía 'FUERA'.",
        pista: {
          categorias: ["Memoria", "Cálculos", "Lógica", "Salida", "Texto"],
          bloques: [
            "Memoria → guardar en memoria [a] = 45",
            "Lógica → si / si no y [ ] y [ ]",
            "Salida → enviar a salida (×2) y Texto (×2)"
          ],
          pasos: [
            "Guarda el número 45 en la memoria [a].",
            "Coloca un bloque 'si / si no'.",
            "En la condición, coloca el bloque 'y' para unir dos comparaciones.",
            "En la primera comparación, conecta leer [a] ≥ 20.",
            "En la segunda comparación, conecta leer [a] ≤ 60.",
            "Dentro de 'hacer', envía 'RANGO OK'. En 'si no', envía 'FUERA'.",
            "Pulsa ▶ y comprueba que aparezca 'RANGO OK'."
          ],
          tip: "El operador 'y' necesita que las dos comparaciones sean verdaderas. El número 45 cumple ambas."
        },
        validar: (s, _c, mem) => mem.a === 45 && s.length === 1 && String(s[0]).trim() === "RANGO OK"
      },
      {
        numero: 8,
        title: "Alerta por extremo (O)",
        desc: "Si un valor es demasiado bajo o demasiado alto, podemos activar una alerta. Utilizaremos el operador 'o' para revisar dos posibilidades.",
        goal: "🎯 Reto: Guarda 110 en 'a'. Si a es menor que 0 O mayor que 100, ejecuta 'ALERTA'. Si no, ejecuta 'NORMAL'.",
        pista: {
          categorias: ["Memoria", "Cálculos", "Lógica", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [a] = 110",
            "Lógica → si / si no y [ ] o [ ]",
            "Salida → acción Neurobot: [ALERTA] y [NORMAL]"
          ],
          pasos: [
            "Guarda el número 110 en la memoria [a].",
            "Coloca un bloque 'si / si no'.",
            "En su condición, conecta el bloque 'o' para unir dos comparaciones.",
            "En la primera comparación, conecta leer [a] < 0.",
            "En la segunda comparación, conecta leer [a] > 100.",
            "Dentro de 'hacer', coloca la acción Neurobot [ALERTA]. En 'si no', coloca [NORMAL].",
            "Pulsa ▶ y comprueba que se ejecute 'ALERTA'."
          ],
          tip: "El operador 'o' necesita que al menos una comparación sea verdadera. Como 110 es mayor que 100, se activa la alerta."
        },
        validar: (s, _c, mem) => mem.a === 110 && s.length === 1 && s[0] === "ALERTA"
      },
      {
        numero: 9,
        title: "Semáforo de distancia",
        desc: "Neurobot puede elegir una acción según la distancia a un obstáculo. Primero revisará si está demasiado cerca y después comprobará si necesita girar.",
        goal: "🎯 Reto: Si la distancia es menor que 20 cm, ejecuta 'ALERTA'. Si no, comprueba si es menor que 50 cm y ejecuta 'GIRAR'. En caso contrario, ejecuta 'AVANZAR'.",
        pista: {
          categorias: ["Lógica", "Cálculos", "Salida"],
          bloques: [
            "Lógica → si / si no (×2 anidados)",
            "Lógica → sensor [distancia (cm)]",
            "Salida → acción Neurobot: [ALERTA], [GIRAR] y [AVANZAR]"
          ],
          pasos: [
            "Coloca un primer bloque 'si / si no' y conecta sensor [distancia] < 20.",
            "Dentro de 'hacer', coloca la acción Neurobot [ALERTA].",
            "Dentro de 'si no', coloca un segundo bloque 'si / si no' con sensor [distancia] < 50.",
            "Dentro del segundo 'hacer', coloca [GIRAR]. En el último 'si no', coloca [AVANZAR].",
            "Pulsa ▶ y comprueba que se ejecute [GIRAR]."
          ],
          tip: "La distancia del sensor es de 40 cm: no es menor que 20, pero sí es menor que 50."
        },
        validar: (s) => s.length === 1 && s[0] === "GIRAR"
      },
      {
        numero: 10,
        title: "Desafío: Reporte de tres sensores",
        desc: "¡Reto final del Tema 10! Revisaremos tres sensores de Neurobot. Cada uno tendrá su propia condición y podrá ejecutar una acción independiente.",
        goal: "🎯 Reto: Si la batería es menor que 20, ejecuta 'AHORRO'. Si la temperatura es mayor que 25, ejecuta 'ALERTA'. Si la distancia es menor que 50, ejecuta 'GIRAR'.",
        pista: {
          categorias: ["Lógica", "Cálculos", "Salida"],
          bloques: [
            "Lógica → si [ ] hacer (×3)",
            "Lógica → sensor [batería], [temperatura] y [distancia]",
            "Salida → acción Neurobot: [AHORRO], [ALERTA] y [GIRAR]"
          ],
          pasos: [
            "Coloca un primer bloque 'si'. Conecta sensor [batería] < 20 y dentro coloca [AHORRO].",
            "Debajo del primer bloque, coloca un segundo 'si'. Conecta sensor [temperatura] > 25 y dentro coloca [ALERTA].",
            "Debajo del segundo bloque, coloca un tercer 'si'. Conecta sensor [distancia] < 50 y dentro coloca [GIRAR].",
            "Pulsa ▶ y comprueba que aparezcan las tres acciones en ese orden."
          ],
          tip: "Los tres bloques 'si' deben estar uno debajo del otro, sin colocarlos dentro de otros bloques."
        },
        validar: (s) => s.length === 3 && s[0] === "AHORRO" && s[1] === "ALERTA" && s[2] === "GIRAR"
      }
    ]
  },

  // =========================================================================
  // TEMA 11: BUCLES REPETIR N VECES (10 retos)
  // =========================================================================
  {
    id: 11,
    nombre: "Bucles repetir N veces",
    niveles: [
      {
        numero: 1,
        title: "Tres saludos automáticos",
        desc: "Un bucle permite repetir una acción sin colocar el mismo bloque muchas veces. Todo lo que coloques dentro de 'repetir' se ejecutará la cantidad de veces indicada.",
        goal: "🎯 Reto: Utiliza 'repetir 3 veces' para enviar el texto 'Hola' tres veces.",
        pista: {
          categorias: ["Bucles", "Cálculos", "Salida", "Texto"],
          bloques: [
            "Bucles → repetir [3] veces hacer",
            "Cálculos → número",
            "Salida → enviar a salida",
            "Texto → bloque de texto"
          ],
          pasos: [
            "Abre la categoría Bucles y arrastra 'repetir ... veces hacer'.",
            "Coloca el número 3 en el espacio de repeticiones.",
            "Dentro del bucle, coloca 'enviar a salida' con el texto 'Hola'.",
            "Pulsa ▶ y comprueba que aparezcan tres líneas con 'Hola' en la Consola."
          ],
          tip: "Solo necesitas un bloque 'enviar a salida' dentro del bucle. El bucle se encargará de repetirlo."
        },
        validar: (s) => s.length === 3 && s.every(x => String(x).trim() === "Hola")
      },
      {
        numero: 2,
        title: "Cuatro pulsos",
        desc: "Los robots pueden repetir señales, como un pulso de luz o una alarma. Utilizaremos un bucle para ejecutar la misma acción cuatro veces.",
        goal: "🎯 Reto: Repite la acción Neurobot 'PULSO' cuatro veces.",
        pista: {
          categorias: ["Bucles", "Cálculos", "Salida"],
          bloques: [
            "Bucles → repetir [4] veces hacer",
            "Cálculos → número",
            "Salida → acción Neurobot: [PULSO]"
          ],
          pasos: [
            "Arrastra el bloque 'repetir ... veces hacer'.",
            "Escribe el número 4 en el espacio de repeticiones.",
            "Dentro del bucle, coloca 'acción Neurobot: [PULSO]'.",
            "Pulsa ▶ y comprueba que aparezcan cuatro acciones PULSO."
          ],
          tip: "Un solo bloque PULSO dentro del bucle es suficiente para generar cuatro repeticiones."
        },
        validar: (s) => s.length === 4 && s.every(x => x === "PULSO")
      },
      {
        numero: 3,
        title: "Caminar en línea recta",
        desc: "En lugar de colocar cinco bloques AVANZAR, podemos utilizar uno solo dentro de un bucle que lo repita cinco veces.",
        goal: "🎯 Reto: Utiliza un bucle para repetir la acción 'AVANZAR' cinco veces.",
        pista: {
          categorias: ["Bucles", "Cálculos", "Salida"],
          bloques: [
            "Bucles → repetir [5] veces hacer",
            "Cálculos → número",
            "Salida → acción Neurobot: [AVANZAR]"
          ],
          pasos: [
            "Coloca el bloque 'repetir ... veces hacer'.",
            "Escribe 5 en el espacio de repeticiones.",
            "Dentro del bucle, coloca 'acción Neurobot: [AVANZAR]'.",
            "Pulsa ▶ y comprueba que aparezcan cinco acciones AVANZAR."
          ],
          tip: "El bucle repite automáticamente la acción que está dentro de su espacio."
        },
        validar: (s) => s.length === 5 && s.every(x => x === "AVANZAR")
      },
      {
        numero: 4,
        title: "Lados de un cuadrado",
        desc: "Un cuadrado tiene cuatro lados. Para representar su recorrido, Neurobot debe avanzar y después girar en cada lado. Esta secuencia se repite cuatro veces.",
        goal: "🎯 Reto: Repite cuatro veces esta secuencia: AVANZAR y después GIRAR. Deben aparecer ocho acciones en total.",
        pista: {
          categorias: ["Bucles", "Cálculos", "Salida"],
          bloques: [
            "Bucles → repetir [4] veces hacer",
            "Cálculos → número",
            "Salida → acción Neurobot: [AVANZAR]",
            "Salida → acción Neurobot: [GIRAR]"
          ],
          pasos: [
            "Coloca 'repetir [4] veces hacer'.",
            "Dentro del bucle, coloca primero 'acción Neurobot: [AVANZAR]'.",
            "Debajo de AVANZAR, coloca 'acción Neurobot: [GIRAR]'.",
            "Pulsa ▶ y verifica que aparezcan ocho acciones alternadas."
          ],
          tip: "El orden importa: primero AVANZAR y después GIRAR. Los dos bloques deben estar dentro del mismo bucle."
        },
        validar: (s) => s.length === 8 && s.every((x, i) => i % 2 === 0 ? x === "AVANZAR" : x === "GIRAR")
      },
      {
        numero: 5,
        title: "Línea punteada con separadores",
        desc: "El bloque separador permite crear líneas para organizar la información que aparece en la Consola. Podemos repetirlo automáticamente.",
        goal: "🎯 Reto: Utiliza un bucle para imprimir un separador tres veces.",
        pista: {
          categorias: ["Bucles", "Cálculos", "Salida"],
          bloques: [
            "Bucles → repetir [3] veces hacer",
            "Cálculos → número",
            "Salida → imprimir separador"
          ],
          pasos: [
            "Coloca 'repetir [3] veces hacer'.",
            "Escribe 3 en el espacio de repeticiones.",
            "Dentro del bucle, coloca el bloque 'imprimir separador' de la categoría Salida.",
            "Pulsa ▶ y comprueba que aparezcan tres líneas separadoras."
          ],
          tip: "No necesitas escribir guiones manualmente. Utiliza el bloque especial 'imprimir separador'."
        },
        validar: (s) => s.length === 3 && s.every(x => String(x) === "──────────")
      },
      {
        numero: 6,
        title: "Contador con bucle",
        desc: "Una variable puede guardar un número y aumentar su valor en cada repetición. Así podemos contar automáticamente.",
        goal: "🎯 Reto: Inicia 'contador' en 0. Repite cinco veces: suma 1 a 'contador'. Al terminar, envía su valor a la Consola. El resultado debe ser 5.",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [contador] = 0",
            "Bucles → repetir [5] veces hacer",
            "Memoria → sumar a memoria [contador] += 1",
            "Salida → enviar a salida y leer memoria [contador]"
          ],
          pasos: [
            "Antes del bucle, guarda el número 0 en la memoria [contador].",
            "Debajo, coloca 'repetir [5] veces hacer'.",
            "Dentro del bucle, coloca 'sumar a memoria [contador] += 1'.",
            "Debajo del bucle, pero fuera de él, coloca 'enviar a salida' y conecta leer memoria [contador].",
            "Pulsa ▶ y comprueba que aparezca una sola línea con el número 5."
          ],
          tip: "Si colocas 'enviar a salida' dentro del bucle, aparecerán cinco resultados. En este reto queremos mostrar solamente el resultado final."
        },
        validar: (s, _c, mem) => mem.contador === 5 && s.length === 1 && Number(s[0]) === 5
      },
      {
        numero: 7,
        title: "Contar y mostrar cada paso",
        desc: "Ahora queremos observar cómo aumenta el contador. En cada repetición sumaremos 1 y mostraremos el nuevo valor.",
        goal: "🎯 Reto: Inicia 'contador' en 0. Repite cuatro veces: suma 1 a 'contador' y envía su valor a la Consola. Deben aparecer 1, 2, 3 y 4.",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [contador] = 0",
            "Bucles → repetir [4] veces hacer",
            "Memoria → sumar a memoria [contador] += 1",
            "Salida → enviar a salida y leer memoria [contador]"
          ],
          pasos: [
            "Antes del bucle, guarda el número 0 en la memoria [contador].",
            "Coloca 'repetir [4] veces hacer'.",
            "Dentro del bucle, coloca primero 'sumar a memoria [contador] += 1'.",
            "Debajo de ese bloque, pero todavía dentro del bucle, coloca 'enviar a salida' con leer memoria [contador].",
            "Pulsa ▶ y comprueba que aparezcan 1, 2, 3 y 4."
          ],
          tip: "Primero aumenta el contador y después muestra su valor. Ambos bloques deben estar dentro del bucle."
        },
        validar: (s, _c, mem) => mem.contador === 4 && s.length === 4 && s.every((v, i) => Number(v) === i + 1)
      },
      {
        numero: 8,
        title: "Ahorro de energía repetitivo",
        desc: "Neurobot comienza con 100 unidades de energía. En cada repetición gastará 10 unidades hasta completar tres repeticiones.",
        goal: "🎯 Reto: Inicia 'energia' en 100. Repite tres veces: guarda el valor de energia - 10 en 'energia'. Al terminar, envía su valor a la Consola. El resultado debe ser 70.",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [energia] = 100",
            "Bucles → repetir [3] veces hacer",
            "Memoria → guardar en memoria [energia] = leer [energia] - 10",
            "Salida → enviar a salida y leer [energia]"
          ],
          pasos: [
            "Antes del bucle, guarda 100 en la memoria [energia].",
            "Coloca 'repetir [3] veces hacer'.",
            "Dentro del bucle, coloca 'guardar en memoria [energia]'.",
            "Conecta una resta: leer [energia] - 10.",
            "Debajo del bucle, pero fuera de él, coloca 'enviar a salida' con leer [energia].",
            "Pulsa ▶ y comprueba que aparezca 70."
          ],
          tip: "La energía cambia así: 100 → 90 → 80 → 70. La salida debe estar fuera del bucle para mostrar solo el resultado final."
        },
        validar: (s, _c, mem) => mem.energia === 70 && s.length === 1 && Number(s[0]) === 70
      },
      {
        numero: 9,
        title: "Duplicación exponencial",
        desc: "Si multiplicamos un número por 2 en cada repetición, su valor se duplica continuamente. Observaremos cómo crece desde el número 1.",
        goal: "🎯 Reto: Inicia 'a' en 1. Repite cuatro veces: guarda el resultado de a × 2 en 'a'. Al terminar, envía su valor a la Consola. El resultado debe ser 16.",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Salida"],
          bloques: [
            "Memoria → guardar en memoria [a] = 1",
            "Bucles → repetir [4] veces hacer",
            "Memoria → guardar en memoria [a] = leer [a] × 2",
            "Salida → enviar a salida y leer [a]"
          ],
          pasos: [
            "Antes del bucle, guarda 1 en la memoria [a].",
            "Coloca 'repetir [4] veces hacer'.",
            "Dentro del bucle, coloca 'guardar en memoria [a]'.",
            "Conecta una multiplicación: leer [a] × 2.",
            "Debajo del bucle, pero fuera de él, coloca 'enviar a salida' con leer [a].",
            "Pulsa ▶ y comprueba que aparezca 16."
          ],
          tip: "El valor cambia así: 1 → 2 → 4 → 8 → 16. En cada repetición se multiplica el valor anterior por 2."
        },
        validar: (s, _c, mem) => mem.a === 16 && s.length === 1 && Number(s[0]) === 16
      },
      {
        numero: 10,
        title: "Desafío: Inicio, bucle y fin",
        desc: "Un programa puede tener un mensaje inicial, varias acciones repetidas y un mensaje final. El orden de los bloques permite organizar toda la secuencia.",
        goal: "🎯 Reto: Envía primero 'INICIO', después repite tres veces la acción 'PULSO' y finalmente envía 'FIN'.",
        pista: {
          categorias: ["Salida", "Texto", "Bucles", "Cálculos"],
          bloques: [
            "Salida → enviar a salida (×2)",
            "Texto → 'INICIO' y 'FIN'",
            "Bucles → repetir [3] veces hacer",
            "Salida → acción Neurobot: [PULSO]"
          ],
          pasos: [
            "Primero coloca 'enviar a salida' con el texto 'INICIO'.",
            "Debajo, coloca 'repetir [3] veces hacer'.",
            "Dentro del bucle, coloca 'acción Neurobot: [PULSO]'.",
            "Debajo del bucle, pero fuera de él, coloca otro 'enviar a salida' con el texto 'FIN'.",
            "Pulsa ▶ y comprueba que aparezcan cinco resultados en este orden: INICIO, PULSO, PULSO, PULSO y FIN."
          ],
          tip: "Solo PULSO va dentro del bucle. Los mensajes INICIO y FIN deben estar fuera."
        },
        validar: (s) => s.length === 5 && String(s[0]).trim() === "INICIO" && s[1] === "PULSO" && s[2] === "PULSO" && s[3] === "PULSO" && String(s[4]).trim() === "FIN"
      }
    ]
  },

  // =========================================================================
  // TEMA 12: BUCLES FOR Y CONTADORES (10 retos)
  // =========================================================================
  {
    id: 12,
    nombre: "Bucles for y contadores",
    niveles: [
      {
        numero: 1,
        title: "Contar del 1 al 5",
        desc: "El bloque 'contar con [i] desde 1 hasta 5 por 1' crea un contador que aumenta automáticamente en cada repetición. No necesitas crear otra variable para contar.",
        goal: "🎯 Reto: Utiliza 'contar con [i] desde 1 hasta 5 por 1' y envía el valor de [i] en cada repetición. Deben aparecer 1, 2, 3, 4 y 5.",
        pista: {
          categorias: ["Bucles", "Cálculos", "Salida"],
          bloques: [
            "Bucles → contar con [i] desde [1] hasta [5] por [1]",
            "Salida → enviar a salida",
            "Cálculos → número"
          ],
          pasos: [
            "Arrastra el bloque 'contar con [i] desde 1 hasta 5 por 1' desde Bucles.",
            "Dentro del espacio del bucle, coloca 'enviar a salida'.",
            "Conecta la variable del contador [i] en el bloque de salida.",
            "Pulsa ▶ y comprueba que aparezcan 1, 2, 3, 4 y 5."
          ],
          tip: "El bloque 'contar con' aumenta automáticamente el valor de [i]. No necesitas sumar 1 manualmente."
        },
        validar: (s) => s.length === 5 && [1, 2, 3, 4, 5].every((v, i) => Number(s[i]) === v)
      },
      {
        numero: 2,
        title: "Contar de 2 en 2",
        desc: "El bloque 'contar con' permite avanzar con saltos. Si comenzamos en 2 y aumentamos de 2 en 2, obtendremos los números pares hasta 10.",
        goal: "🎯 Reto: Utiliza 'contar con' desde 2 hasta 10 por 2 y envía cada número a la Consola. Deben aparecer 2, 4, 6, 8 y 10.",
        pista: {
          categorias: ["Bucles", "Cálculos", "Salida"],
          bloques: [
            "Bucles → contar con [i] desde [2] hasta [10] por [2]",
            "Salida → enviar a salida",
            "Cálculos → número"
          ],
          pasos: [
            "Arrastra el bloque 'contar con [i] desde ... hasta ... por ...'.",
            "Coloca 2 en el inicio, 10 en el final y 2 en el incremento.",
            "Dentro del bucle, coloca 'enviar a salida' con el valor del contador [i].",
            "Pulsa ▶ y comprueba que aparezcan 2, 4, 6, 8 y 10."
          ],
          tip: "El valor inicial es 2 y el incremento también es 2. Así el contador avanza de dos en dos."
        },
        validar: (s) => s.length === 5 && [2, 4, 6, 8, 10].every((v, i) => Number(s[i]) === v)
      },
      {
        numero: 3,
        title: "Cuenta regresiva 5 al 1",
        desc: "Un contador también puede disminuir. Comenzaremos en 5 y restaremos 1 en cada repetición hasta llegar a 1.",
        goal: "🎯 Reto: Utiliza 'contar con' desde 5 hasta 1 por -1 y envía cada número a la Consola. Deben aparecer 5, 4, 3, 2 y 1.",
        pista: {
          categorias: ["Bucles", "Cálculos", "Salida"],
          bloques: [
            "Bucles → contar con [i] desde [5] hasta [1] por [-1]",
            "Salida → enviar a salida",
            "Cálculos → número"
          ],
          pasos: [
            "Arrastra el bloque 'contar con [i] desde ... hasta ... por ...'.",
            "Coloca 5 como valor inicial.",
            "Coloca 1 como valor final.",
            "Coloca -1 como incremento para que el contador disminuya.",
            "Dentro del bucle, coloca 'enviar a salida' con el valor del contador [i].",
            "Pulsa ▶ y comprueba que aparezcan 5, 4, 3, 2 y 1."
          ],
          tip: "El incremento negativo hace que el contador disminuya una unidad en cada repetición."
        },
        validar: (s) => s.length === 5 && [5, 4, 3, 2, 1].every((v, i) => Number(s[i]) === v)
      },
      {
        numero: 4,
        title: "Números impares",
        desc: "Los números impares comienzan en 1 y aumentan de dos en dos. Utilizaremos el contador para mostrar los primeros cinco.",
        goal: "🎯 Reto: Utiliza 'contar con' desde 1 hasta 9 por 2 y envía cada número. Deben aparecer 1, 3, 5, 7 y 9.",
        pista: {
          categorias: ["Bucles", "Cálculos", "Salida"],
          bloques: [
            "Bucles → contar con [i] desde [1] hasta [9] por [2]",
            "Salida → enviar a salida",
            "Cálculos → número"
          ],
          pasos: [
            "Coloca el bloque 'contar con [i] desde ... hasta ... por ...'.",
            "Escribe 1 como inicio, 9 como final y 2 como incremento.",
            "Dentro del bucle, coloca 'enviar a salida' con el valor del contador [i].",
            "Pulsa ▶ y comprueba que aparezcan 1, 3, 5, 7 y 9."
          ],
          tip: "Al comenzar en 1 y sumar 2 en cada vuelta, el contador solo muestra números impares."
        },
        validar: (s) => s.length === 5 && [1, 3, 5, 7, 9].every((v, i) => Number(s[i]) === v)
      },
      {
        numero: 5,
        title: "Múltiplos de 5",
        desc: "Los múltiplos de 5 se obtienen avanzando de cinco en cinco. Utilizaremos un contador para mostrar los primeros cinco resultados.",
        goal: "🎯 Reto: Utiliza 'contar con' desde 5 hasta 25 por 5 y envía cada número. Deben aparecer 5, 10, 15, 20 y 25.",
        pista: {
          categorias: ["Bucles", "Cálculos", "Salida"],
          bloques: [
            "Bucles → contar con [i] desde [5] hasta [25] por [5]",
            "Salida → enviar a salida",
            "Cálculos → número"
          ],
          pasos: [
            "Coloca el bloque 'contar con [i] desde ... hasta ... por ...'.",
            "Escribe 5 como inicio, 25 como final y 5 como incremento.",
            "Dentro del bucle, coloca 'enviar a salida' con el valor del contador [i].",
            "Pulsa ▶ y comprueba que aparezcan 5, 10, 15, 20 y 25."
          ],
          tip: "El contador comienza en 5 y aumenta cinco unidades en cada repetición."
        },
        validar: (s) => s.length === 5 && [5, 10, 15, 20, 25].every((v, i) => Number(s[i]) === v)
      },
      {
        numero: 6,
        title: "Tabla del 3",
        desc: "Podemos utilizar el contador para calcular una tabla de multiplicar. Multiplicaremos cada número del 1 al 5 por 3.",
        goal: "🎯 Reto: Utiliza 'contar con' desde 1 hasta 5 por 1. Envía el resultado de multiplicar cada valor del contador por 3. Deben aparecer 3, 6, 9, 12 y 15.",
        pista: {
          categorias: ["Bucles", "Cálculos", "Salida"],
          bloques: [
            "Bucles → contar con [i] desde [1] hasta [5] por [1]",
            "Cálculos → multiplicación",
            "Salida → enviar a salida"
          ],
          pasos: [
            "Coloca el bloque 'contar con [i] desde 1 hasta 5 por 1'.",
            "Dentro del bucle, coloca 'enviar a salida'.",
            "Conecta una multiplicación: valor del contador [i] × 3.",
            "Pulsa ▶ y comprueba que aparezcan 3, 6, 9, 12 y 15."
          ],
          tip: "En cada repetición, el contador cambia. Al multiplicarlo por 3, obtienes un resultado diferente de la tabla."
        },
        validar: (s) => s.length === 5 && [3, 6, 9, 12, 15].every((v, i) => Number(s[i]) === v)
      },
      {
        numero: 7,
        title: "Cuadrados perfectos",
        desc: "Un cuadrado perfecto se obtiene al multiplicar un número por sí mismo. Calcularemos los cuadrados de los números del 1 al 4.",
        goal: "🎯 Reto: Utiliza 'contar con' desde 1 hasta 4 por 1 y envía el resultado de multiplicar el contador por sí mismo. Deben aparecer 1, 4, 9 y 16.",
        pista: {
          categorias: ["Bucles", "Cálculos", "Salida"],
          bloques: [
            "Bucles → contar con [i] desde [1] hasta [4] por [1]",
            "Cálculos → multiplicación",
            "Salida → enviar a salida"
          ],
          pasos: [
            "Coloca el bloque 'contar con [i] desde 1 hasta 4 por 1'.",
            "Dentro del bucle, coloca 'enviar a salida'.",
            "Conecta una multiplicación utilizando el contador en ambos lados: [i] × [i].",
            "Pulsa ▶ y comprueba que aparezcan 1, 4, 9 y 16."
          ],
          tip: "Multiplicar el contador por sí mismo permite calcular su cuadrado: 1×1, 2×2, 3×3 y 4×4."
        },
        validar: (s) => s.length === 4 && [1, 4, 9, 16].every((v, i) => Number(s[i]) === v)
      },
      {
        numero: 8,
        title: "Saltos de 10 en 10",
        desc: "Ahora avanzaremos de diez en diez, comenzando en 10 y terminando en 40.",
        goal: "🎯 Reto: Utiliza 'contar con' desde 10 hasta 40 por 10 y envía cada número. Deben aparecer 10, 20, 30 y 40.",
        pista: {
          categorias: ["Bucles", "Cálculos", "Salida"],
          bloques: [
            "Bucles → contar con [i] desde [10] hasta [40] por [10]",
            "Salida → enviar a salida",
            "Cálculos → número"
          ],
          pasos: [
            "Coloca el bloque 'contar con [i] desde ... hasta ... por ...'.",
            "Escribe 10 como inicio, 40 como final y 10 como incremento.",
            "Dentro del bucle, coloca 'enviar a salida' con el valor del contador [i].",
            "Pulsa ▶ y comprueba que aparezcan 10, 20, 30 y 40."
          ],
          tip: "El contador comienza en 10 y aumenta diez unidades en cada repetición."
        },
        validar: (s) => s.length === 4 && [10, 20, 30, 40].every((v, i) => Number(s[i]) === v)
      },
      {
        numero: 9,
        title: "Doble de cada posición",
        desc: "Cada posición tiene un número. Si multiplicamos cada posición del 1 al 5 por 2, obtendremos su doble.",
        goal: "🎯 Reto: Utiliza 'contar con' desde 1 hasta 5 por 1 y envía el doble de cada valor. Deben aparecer 2, 4, 6, 8 y 10.",
        pista: {
          categorias: ["Bucles", "Cálculos", "Salida"],
          bloques: [
            "Bucles → contar con [i] desde [1] hasta [5] por [1]",
            "Cálculos → multiplicación",
            "Salida → enviar a salida"
          ],
          pasos: [
            "Coloca el bloque 'contar con [i] desde 1 hasta 5 por 1'.",
            "Dentro del bucle, coloca 'enviar a salida'.",
            "Conecta una multiplicación: valor del contador [i] × 2.",
            "Pulsa ▶ y comprueba que aparezcan 2, 4, 6, 8 y 10."
          ],
          tip: "En cada repetición, multiplica el valor actual del contador por 2 para obtener su doble."
        },
        validar: (s) => s.length === 5 && [2, 4, 6, 8, 10].every((v, i) => Number(s[i]) === v)
      },
      {
        numero: 10,
        title: "Desafío: Etiquetar pasos",
        desc: "Podemos combinar un contador con el bloque 'crear texto con' para generar mensajes numerados automáticamente.",
        goal: "🎯 Reto: Utiliza 'contar con' desde 1 hasta 3 por 1 y envía los mensajes 'Paso 1', 'Paso 2' y 'Paso 3'.",
        pista: {
          categorias: ["Bucles", "Cálculos", "Salida", "Texto"],
          bloques: [
            "Bucles → contar con [i] desde [1] hasta [3] por [1]",
            "Salida → enviar a salida",
            "Texto → crear texto con ('Paso ' + valor del contador)"
          ],
          pasos: [
            "Coloca el bloque 'contar con [i] desde 1 hasta 3 por 1'.",
            "Dentro del bucle, coloca 'enviar a salida'.",
            "Conecta el bloque 'crear texto con'.",
            "En la primera parte del texto, escribe 'Paso ' incluyendo un espacio al final.",
            "En la segunda parte, conecta el valor del contador [i].",
            "Pulsa ▶ y comprueba que aparezcan Paso 1, Paso 2 y Paso 3."
          ],
          tip: "El espacio después de la palabra 'Paso' permite separar correctamente el texto del número."
        },
        validar: (s) => s.length === 3 && String(s[0]).trim() === "Paso 1" && String(s[1]).trim() === "Paso 2" && String(s[2]).trim() === "Paso 3"
      }
    ]
  }
);