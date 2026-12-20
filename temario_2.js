window.TEMARIO_COMPLETO = window.TEMARIO_COMPLETO || [];

window.TEMARIO_COMPLETO.push(
  // =========================================================================
  // TEMA 4: MULTIPLICACIÓN Y ÁREAS (10 retos)
  // =========================================================================
  {
    id: 4,
    nombre: "Multiplicación y áreas",
    niveles: [
      {
        numero: 1,
        title: "Doble de velocidad",
        desc: "Multiplicar significa sumar varias veces una misma cantidad. Por ejemplo, el doble de 12 es sumar 12 + 12. También podemos obtenerlo más rápido usando una multiplicación.",
        goal: "🎯 Reto: Calcula el doble de 12 usando una multiplicación. El resultado debe ser 24.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → bloque de multiplicación [ ] × [ ]",
            "Cálculos → número (×2)"
          ],
          pasos: [
            "Abre la categoría Salida y coloca el bloque 'enviar a salida' en el área de trabajo.",
            "Abre Cálculos y encaja un bloque de operación matemática dentro de 'enviar a salida'.",
            "Selecciona la operación de multiplicación (×).",
            "Escribe 12 en el primer espacio y 2 en el segundo.",
            "Pulsa ▶ y comprueba que aparezca 24 en la Consola."
          ],
          tip: "El doble de un número se obtiene multiplicándolo por 2: 12 × 2 = 24."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 24
      },
      {
        numero: 2,
        title: "Área de un cuadrado",
        desc: "El área es la medida de la superficie que ocupa una figura. Para calcular el área de un cuadrado, multiplicamos la medida de uno de sus lados por sí misma.",
        goal: "🎯 Reto: Calcula el área de un cuadrado cuyos lados miden 7 unidades. El resultado debe ser 49.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → bloque de multiplicación [ ] × [ ]",
            "Cálculos → número (×2)"
          ],
          pasos: [
            "Coloca el bloque 'enviar a salida' en el área de trabajo.",
            "Encaja dentro el bloque de multiplicación (×) de la categoría Cálculos.",
            "Escribe 7 en el primer espacio y 7 en el segundo.",
            "Pulsa ▶ y comprueba que aparezca 49 en la Consola."
          ],
          tip: "Para calcular el área del cuadrado multiplicamos lado × lado: 7 × 7 = 49."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 49
      },
      {
        numero: 3,
        title: "Área de un rectángulo",
        desc: "Un rectángulo tiene una base y una altura. Para calcular cuánto espacio ocupa su superficie, multiplicamos la medida de la base por la medida de la altura.",
        goal: "🎯 Reto: Calcula el área de un rectángulo con base 15 y altura 4. El resultado debe ser 60.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → bloque de multiplicación [ ] × [ ]",
            "Cálculos → número (×2)"
          ],
          pasos: [
            "Coloca el bloque 'enviar a salida' en el área de trabajo.",
            "Encaja dentro el bloque de multiplicación (×).",
            "Escribe 15 en el primer espacio, que representa la base.",
            "Escribe 4 en el segundo espacio, que representa la altura.",
            "Pulsa ▶ y comprueba que aparezca 60."
          ],
          tip: "El área de un rectángulo se calcula multiplicando base × altura: 15 × 4 = 60."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 60
      },
      {
        numero: 4,
        title: "Perímetro rectangular",
        desc: "El perímetro es la medida de todo el borde de una figura. En un rectángulo, los lados opuestos tienen la misma medida. Por eso podemos sumar la base y la altura y multiplicar el resultado por 2.",
        goal: "🎯 Reto: Calcula el perímetro de un rectángulo con base 10 y altura 5. El resultado debe ser 30.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → bloque de multiplicación [ ] × [ ]",
            "Cálculos → bloque de suma [ ] + [ ]",
            "Cálculos → número (×3)"
          ],
          pasos: [
            "Coloca el bloque 'enviar a salida' en el área de trabajo.",
            "Encaja dentro un bloque de multiplicación (×).",
            "En el primer espacio de la multiplicación, coloca el número 2.",
            "En el segundo espacio, encaja un bloque de suma (+).",
            "Escribe 10 y 5 en los espacios de la suma.",
            "Pulsa ▶ y comprueba que aparezca 30."
          ],
          tip: "Primero sumamos 10 + 5 = 15. Después multiplicamos 15 × 2 = 30."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 30
      },
      {
        numero: 5,
        title: "Volumen de un cubo",
        desc: "Un cubo tiene seis caras iguales y todas sus aristas miden lo mismo, como un dado. Para calcular su volumen, multiplicamos la medida de su lado tres veces.",
        goal: "🎯 Reto: Calcula el volumen de un cubo cuyo lado mide 4 unidades. El resultado debe ser 64.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → bloque de multiplicación [ ] × [ ] (×2)",
            "Cálculos → número (×3)"
          ],
          pasos: [
            "Coloca el bloque 'enviar a salida' en el área de trabajo.",
            "Encaja dentro un bloque de multiplicación (×).",
            "En el primer espacio coloca otra multiplicación (×).",
            "En la multiplicación interior escribe 4 y 4.",
            "En el segundo espacio de la multiplicación exterior escribe 4.",
            "Pulsa ▶ y comprueba que aparezca 64."
          ],
          tip: "Multiplicamos el lado tres veces: 4 × 4 × 4 = 64. El resultado representa unidades cúbicas."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 64
      },
      {
        numero: 6,
        title: "Conversión de minutos a segundos",
        desc: "Un minuto tiene 60 segundos. Para convertir una cantidad de minutos a segundos, multiplicamos los minutos por 60.",
        goal: "🎯 Reto: Convierte 5 minutos a segundos usando una multiplicación. El resultado debe ser 300.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → bloque de multiplicación [ ] × [ ]",
            "Cálculos → número (×2)"
          ],
          pasos: [
            "Coloca el bloque 'enviar a salida' en el área de trabajo.",
            "Encaja dentro un bloque de multiplicación (×).",
            "Escribe 5 en el primer espacio.",
            "Escribe 60 en el segundo espacio.",
            "Pulsa ▶ y comprueba que aparezca 300 en la Consola."
          ],
          tip: "Si un minuto tiene 60 segundos, cinco minutos tienen 5 × 60 = 300 segundos."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 300
      },
      {
        numero: 7,
        title: "Celdas solares en matriz",
        desc: "Imagina un panel solar formado por varias filas y columnas de celdas. Para conocer cuántas celdas tiene en total, multiplicamos el número de filas por el número de columnas.",
        goal: "🎯 Reto: Un panel tiene 8 filas y 6 columnas. Calcula cuántas celdas tiene en total. El resultado debe ser 48.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → bloque de multiplicación [ ] × [ ]",
            "Cálculos → número (×2)"
          ],
          pasos: [
            "Coloca el bloque 'enviar a salida' en el área de trabajo.",
            "Encaja dentro un bloque de multiplicación (×).",
            "Escribe 8 en el primer espacio, que representa las filas.",
            "Escribe 6 en el segundo espacio, que representa las columnas.",
            "Pulsa ▶ y comprueba que aparezca 48."
          ],
          tip: "Multiplicamos las filas por las columnas: 8 × 6 = 48 celdas."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 48
      },
      {
        numero: 8,
        title: "Área con mensaje",
        desc: "Un programa también puede presentar sus resultados acompañados de un mensaje. En este reto unirás un texto con una multiplicación para mostrar el área calculada.",
        goal: "🎯 Reto: Muestra exactamente: Área: 72. Para obtenerlo, calcula 9 × 8.",
        pista: {
          categorias: ["Salida", "Texto", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → crear texto con",
            "Texto → bloque de texto",
            "Cálculos → bloque de multiplicación [ ] × [ ]"
          ],
          pasos: [
            "Coloca 'enviar a salida' y encaja dentro el bloque 'crear texto con' de la categoría Texto.",
            "En la primera entrada del bloque escribe exactamente: Área: (incluye un espacio después de los dos puntos).",
            "En la segunda entrada encaja un bloque de multiplicación (×).",
            "Escribe 9 en el primer espacio de la multiplicación y 8 en el segundo.",
            "Pulsa ▶ y comprueba que aparezca: Área: 72."
          ],
          tip: "No olvides escribir Área con tilde y dejar un espacio después de los dos puntos."
        },
        validar: (s) => s.length === 1 && String(s[0]).trim() === "Área: 72"
      },
      {
        numero: 9,
        title: "Energía por paquetes",
        desc: "Neurobot tiene dos grupos de baterías: 3 baterías grandes con 20 puntos de energía cada una y 2 baterías pequeñas con 15 puntos cada una. Para conocer la energía total, calcula cada grupo y después suma los resultados.",
        goal: "🎯 Reto: Calcula la energía total de los dos grupos: (3 × 20) + (2 × 15). El resultado debe ser 90.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → bloque de suma [ ] + [ ]",
            "Cálculos → bloque de multiplicación [ ] × [ ] (×2)",
            "Cálculos → número (×4)"
          ],
          pasos: [
            "Coloca 'enviar a salida' y encaja dentro un bloque de suma (+).",
            "En el primer espacio de la suma coloca una multiplicación (×).",
            "Escribe 3 y 20 en los espacios de esa multiplicación.",
            "En el segundo espacio de la suma coloca otra multiplicación (×).",
            "Escribe 2 y 15 en los espacios de la segunda multiplicación.",
            "Pulsa ▶ y comprueba que aparezca 90."
          ],
          tip: "Primero calcula 3 × 20 = 60 y 2 × 15 = 30. Después suma 60 + 30 = 90."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 90
      },
      {
        numero: 10,
        title: "Desafío: Área del triángulo",
        desc: "El área de un triángulo se calcula multiplicando la base por la altura y dividiendo el resultado entre 2. Así obtenemos la mitad del área de un rectángulo que tiene la misma base y altura.",
        goal: "🎯 Reto: Calcula el área de un triángulo con base 12 y altura 10. El resultado debe ser 60.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → bloque de división [ ] ÷ [ ]",
            "Cálculos → bloque de multiplicación [ ] × [ ]",
            "Cálculos → número (×3)"
          ],
          pasos: [
            "Coloca 'enviar a salida' en el área de trabajo.",
            "Encaja dentro un bloque de división (÷).",
            "En el primer espacio de la división coloca una multiplicación (×).",
            "Escribe 12 y 10 en los espacios de la multiplicación.",
            "En el segundo espacio de la división escribe 2.",
            "Pulsa ▶ y comprueba que aparezca 60."
          ],
          tip: "Primero calcula 12 × 10 = 120. Después divide 120 ÷ 2 = 60."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 60
      }
    ]
  },

  // =========================================================================
  // TEMA 5: DIVISIÓN Y COCIENTES (10 retos)
  // =========================================================================
  {
    id: 5,
    nombre: "División y cocientes",
    niveles: [
      {
        numero: 1,
        title: "Reparto equitativo",
        desc: "Dividir significa repartir una cantidad en partes iguales. Por ejemplo, si tienes 100 caramelos y los repartes entre 4 amigos, cada uno recibe la misma cantidad.",
        goal: "🎯 Reto: Reparte 100 caramelos entre 4 amigos. Calcula cuántos recibe cada uno. El resultado debe ser 25.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → bloque de división [ ] ÷ [ ]",
            "Cálculos → número (×2)"
          ],
          pasos: [
            "Coloca 'enviar a salida' en el área de trabajo.",
            "Encaja dentro un bloque de operación matemática de Cálculos.",
            "Selecciona la operación de división (÷).",
            "Escribe 100 en el primer espacio y 4 en el segundo.",
            "Pulsa ▶ y comprueba que aparezca 25."
          ],
          tip: "100 ÷ 4 = 25. Cada amigo recibe 25 caramelos."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 25
      },
      {
        numero: 2,
        title: "La mitad exacta",
        desc: "La mitad de una cantidad se obtiene dividiéndola entre 2. Por ejemplo, si repartes 90 objetos en dos grupos iguales, cada grupo tendrá 45.",
        goal: "🎯 Reto: Calcula la mitad de 90 usando una división. El resultado debe ser 45.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → bloque de división [ ] ÷ [ ]",
            "Cálculos → número (×2)"
          ],
          pasos: [
            "Coloca 'enviar a salida' en el área de trabajo.",
            "Encaja dentro un bloque de división (÷).",
            "Escribe 90 en el primer espacio.",
            "Escribe 2 en el segundo espacio.",
            "Pulsa ▶ y comprueba que aparezca 45."
          ],
          tip: "La mitad de 90 es 45, porque 45 + 45 = 90."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 45
      },
      {
        numero: 3,
        title: "Velocidad media",
        desc: "La velocidad nos indica qué distancia se recorre en un tiempo determinado. Si Neurobot avanza 120 centímetros en 6 segundos, podemos calcular cuántos centímetros recorre en cada segundo dividiendo la distancia entre el tiempo.",
        goal: "🎯 Reto: Neurobot recorre 120 cm en 6 segundos. Calcula su velocidad media. El resultado numérico debe ser 20.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → bloque de división [ ] ÷ [ ]",
            "Cálculos → número (×2)"
          ],
          pasos: [
            "Coloca 'enviar a salida' en el área de trabajo.",
            "Encaja dentro un bloque de división (÷).",
            "Escribe 120 en el primer espacio, que representa la distancia en centímetros.",
            "Escribe 6 en el segundo espacio, que representa el tiempo en segundos.",
            "Pulsa ▶ y comprueba que aparezca 20."
          ],
          tip: "120 ÷ 6 = 20. Neurobot recorre 20 centímetros por segundo (20 cm/s)."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 20
      },
      {
        numero: 4,
        title: "Promedio de dos notas",
        desc: "El promedio permite conocer el valor que representa a un grupo de números. Para calcular el promedio de dos notas, primero las sumamos y después dividimos el resultado entre 2.",
        goal: "🎯 Reto: Calcula el promedio de las notas 14 y 18. El resultado debe ser 16.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → bloque de división [ ] ÷ [ ]",
            "Cálculos → bloque de suma [ ] + [ ]",
            "Cálculos → número (×3)"
          ],
          pasos: [
            "Coloca 'enviar a salida' en el área de trabajo.",
            "Encaja dentro un bloque de división (÷).",
            "En el primer espacio de la división coloca un bloque de suma (+).",
            "Escribe 14 y 18 en los espacios de la suma.",
            "En el segundo espacio de la división escribe 2.",
            "Pulsa ▶ y comprueba que aparezca 16."
          ],
          tip: "Primero suma 14 + 18 = 32. Después divide 32 ÷ 2 = 16."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 16
      },
      {
        numero: 5,
        title: "Promedio de tres sensores",
        desc: "Neurobot recibe información de tres sensores: uno registra 10, otro 20 y el último 30. Para calcular el promedio, sumamos los tres valores y dividimos el total entre 3.",
        goal: "🎯 Reto: Calcula el promedio de los valores 10, 20 y 30. El resultado debe ser 20.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → bloque de división [ ] ÷ [ ]",
            "Cálculos → bloque de suma [ ] + [ ] (×2)",
            "Cálculos → número (×4)"
          ],
          pasos: [
            "Coloca 'enviar a salida' en el área de trabajo.",
            "Encaja dentro un bloque de división (÷).",
            "En el primer espacio de la división coloca una suma (+).",
            "En el primer espacio de esa suma coloca otra suma (+) con los números 10 y 20.",
            "En el segundo espacio de la primera suma escribe 30.",
            "En el segundo espacio de la división escribe 3.",
            "Pulsa ▶ y comprueba que aparezca 20."
          ],
          tip: "Primero suma 10 + 20 + 30 = 60. Después divide 60 ÷ 3 = 20."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 20
      },
      {
        numero: 6,
        title: "Segundos a minutos",
        desc: "Sabemos que un minuto tiene 60 segundos. Para convertir segundos a minutos, dividimos la cantidad de segundos entre 60.",
        goal: "🎯 Reto: Convierte 240 segundos a minutos. El resultado debe ser 4.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → bloque de división [ ] ÷ [ ]",
            "Cálculos → número (×2)"
          ],
          pasos: [
            "Coloca 'enviar a salida' en el área de trabajo.",
            "Encaja dentro un bloque de división (÷).",
            "Escribe 240 en el primer espacio.",
            "Escribe 60 en el segundo espacio.",
            "Pulsa ▶ y comprueba que aparezca 4."
          ],
          tip: "240 ÷ 60 = 4. Por lo tanto, 240 segundos equivalen a 4 minutos."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 4
      },
      {
        numero: 7,
        title: "División con redondeo hacia abajo",
        desc: "Imagina que tienes 19 piezas y quieres guardarlas en cajas de 4 piezas cada una. Puedes llenar 4 cajas completas y quedan 3 piezas sin guardar. Para saber cuántas cajas completas llenas, usamos el redondeo hacia abajo.",
        goal: "🎯 Reto: Calcula cuántas cajas completas puedes llenar con 19 piezas, colocando 4 piezas en cada caja. El resultado debe ser 4.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → bloque de redondeo hacia abajo [ ]",
            "Cálculos → bloque de división [ ] ÷ [ ]",
            "Cálculos → número (×2)"
          ],
          pasos: [
            "Coloca 'enviar a salida' en el área de trabajo.",
            "Encaja dentro el bloque de redondeo de la categoría Cálculos.",
            "Abre el desplegable del bloque y selecciona 'redondear hacia abajo'.",
            "Dentro del bloque de redondeo encaja una división (÷).",
            "Escribe 19 en el primer espacio de la división y 4 en el segundo.",
            "Pulsa ▶ y comprueba que aparezca 4."
          ],
          tip: "Con 19 piezas puedes llenar 4 cajas de 4 piezas. Sobran 3 piezas."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 4
      },
      {
        numero: 8,
        title: "División con redondeo hacia arriba",
        desc: "Ahora tienes 19 piezas y necesitas guardarlas todas en cajas de 4 unidades. Aunque la última caja no quede llena, también necesitas utilizarla. Por eso redondeamos el resultado hacia arriba.",
        goal: "🎯 Reto: Calcula cuántas cajas necesitas para guardar las 19 piezas si cada caja tiene espacio para 4. El resultado debe ser 5.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → bloque de redondeo hacia arriba [ ]",
            "Cálculos → bloque de división [ ] ÷ [ ]",
            "Cálculos → número (×2)"
          ],
          pasos: [
            "Coloca 'enviar a salida' en el área de trabajo.",
            "Encaja dentro el bloque de redondeo de la categoría Cálculos.",
            "Abre el desplegable del bloque y selecciona 'redondear hacia arriba'.",
            "Dentro del bloque de redondeo encaja una división (÷).",
            "Escribe 19 en el primer espacio de la división y 4 en el segundo.",
            "Pulsa ▶ y comprueba que aparezca 5."
          ],
          tip: "19 ÷ 4 = 4.75. Necesitas 5 cajas para guardar todas las piezas."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 5
      },
      {
        numero: 9,
        title: "Porcentaje simple",
        desc: "El 25% de una cantidad representa la cuarta parte de esa cantidad. Por ejemplo, si dividimos una pizza en cuatro partes iguales, cada parte representa el 25%.",
        goal: "🎯 Reto: Calcula el 25% de 200 dividiendo entre 4. El resultado debe ser 50.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → bloque de división [ ] ÷ [ ]",
            "Cálculos → número (×2)"
          ],
          pasos: [
            "Coloca 'enviar a salida' en el área de trabajo.",
            "Encaja dentro un bloque de división (÷).",
            "Escribe 200 en el primer espacio.",
            "Escribe 4 en el segundo espacio.",
            "Pulsa ▶ y comprueba que aparezca 50."
          ],
          tip: "El 25% es la cuarta parte de una cantidad: 200 ÷ 4 = 50."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 50
      },
      {
        numero: 10,
        title: "Desafío: Reporte de eficiencia",
        desc: "En este desafío final combinarás texto y operaciones matemáticas. Calcularás el promedio de dos valores y presentarás el resultado acompañado de un mensaje.",
        goal: "🎯 Reto: Muestra exactamente: Promedio: 15. Para obtenerlo, calcula (12 + 18) ÷ 2.",
        pista: {
          categorias: ["Salida", "Texto", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → crear texto con",
            "Texto → bloque de texto",
            "Cálculos → bloque de división [ ] ÷ [ ]",
            "Cálculos → bloque de suma [ ] + [ ]"
          ],
          pasos: [
            "Coloca 'enviar a salida' y encaja dentro el bloque 'crear texto con'.",
            "En la primera entrada escribe exactamente: Promedio: (incluye un espacio después de los dos puntos).",
            "En la segunda entrada encaja un bloque de división (÷).",
            "En el primer espacio de la división coloca una suma (+) con los números 12 y 18.",
            "En el segundo espacio de la división escribe 2.",
            "Pulsa ▶ y comprueba que aparezca: Promedio: 15."
          ],
          tip: "Primero calcula 12 + 18 = 30. Después divide 30 ÷ 2 = 15."
        },
        validar: (s) => s.length === 1 && String(s[0]).trim() === "Promedio: 15"
      }
    ]
  },

  // =========================================================================
  // TEMA 6: MÓDULO Y PARIDAD (10 retos)
  // =========================================================================
  {
    id: 6,
    nombre: "Módulo y paridad",
    niveles: [
      {
        numero: 1,
        title: "El residuo de una división",
        desc: "Cuando repartimos una cantidad en partes iguales, a veces sobran algunos elementos. A esa cantidad que sobra la llamamos residuo. Por ejemplo, si repartimos 10 caramelos en grupos de 3, sobra 1 caramelo.",
        goal: "🎯 Reto: Calcula el residuo de dividir 10 entre 3. El resultado debe ser 1.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → residuo de [ ] ÷ [ ]",
            "Cálculos → número (×2)"
          ],
          pasos: [
            "Coloca 'enviar a salida' en el área de trabajo.",
            "Encaja dentro el bloque 'residuo de [ ] ÷ [ ]' de la categoría Cálculos.",
            "Escribe 10 en el primer espacio.",
            "Escribe 3 en el segundo espacio.",
            "Pulsa ▶ y comprueba que aparezca 1."
          ],
          tip: "3 × 3 = 9. Como tenemos 10, sobra 1."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 1
      },
      {
        numero: 2,
        title: "División exacta",
        desc: "Una división es exacta cuando no sobra ninguna cantidad. Por ejemplo, si repartimos 20 objetos en grupos de 5, no queda ningún objeto fuera de los grupos.",
        goal: "🎯 Reto: Calcula el residuo de dividir 20 entre 5. El resultado debe ser 0.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → residuo de [ ] ÷ [ ]",
            "Cálculos → número (×2)"
          ],
          pasos: [
            "Coloca 'enviar a salida' en el área de trabajo.",
            "Encaja dentro el bloque 'residuo de [ ] ÷ [ ]'.",
            "Escribe 20 en el primer espacio y 5 en el segundo.",
            "Pulsa ▶ y comprueba que aparezca 0."
          ],
          tip: "5 × 4 = 20. Como la división es exacta, el residuo es 0."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 0
      },
      {
        numero: 3,
        title: "Último dígito de un número",
        desc: "En los números enteros no negativos, al calcular el residuo de una división entre 10 obtenemos la cifra de las unidades, es decir, el último dígito del número.",
        goal: "🎯 Reto: Obtén el último dígito del número 247 usando el residuo de dividirlo entre 10. El resultado debe ser 7.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → residuo de [ ] ÷ [ ]",
            "Cálculos → número (×2)"
          ],
          pasos: [
            "Coloca 'enviar a salida' en el área de trabajo.",
            "Encaja dentro el bloque 'residuo de [ ] ÷ [ ]'.",
            "Escribe 247 en el primer espacio.",
            "Escribe 10 en el segundo espacio.",
            "Pulsa ▶ y comprueba que aparezca 7."
          ],
          tip: "Al dividir 247 entre 10, el residuo es 7. Esa es la cifra de las unidades."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 7
      },
      {
        numero: 4,
        title: "Sobras de cajas",
        desc: "Imagina que tienes 19 piezas y quieres guardarlas en cajas de 4 piezas cada una. Algunas piezas quedarán fuera de las cajas completas. Puedes usar el residuo para saber cuántas piezas sobran.",
        goal: "🎯 Reto: Calcula cuántas piezas sobran al guardar 19 piezas en cajas de 4. El resultado debe ser 3.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → residuo de [ ] ÷ [ ]",
            "Cálculos → número (×2)"
          ],
          pasos: [
            "Coloca 'enviar a salida' en el área de trabajo.",
            "Encaja dentro el bloque 'residuo de [ ] ÷ [ ]'.",
            "Escribe 19 en el primer espacio.",
            "Escribe 4 en el segundo espacio.",
            "Pulsa ▶ y comprueba que aparezca 3."
          ],
          tip: "Puedes llenar 4 cajas con 4 piezas cada una: 4 × 4 = 16. De las 19 piezas, sobran 3."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 3
      },
      {
        numero: 5,
        title: "Detectar si es par",
        desc: "Un número es par cuando puede dividirse entre 2 sin que sobre nada. Para comprobarlo, calculamos el residuo de dividirlo entre 2 y verificamos si el resultado es igual a 0.",
        goal: "🎯 Reto: Comprueba si 14 es un número par. Calcula el residuo de 14 ÷ 2 y compáralo con 0. El resultado de la comparación debe ser true (verdadero).",
        pista: {
          categorias: ["Salida", "Cálculos", "Lógica"],
          bloques: [
            "Salida → enviar a salida",
            "Lógica → bloque de comparación [ ] = [ ]",
            "Cálculos → residuo de [ ] ÷ [ ]",
            "Cálculos → número (×3)"
          ],
          pasos: [
            "Coloca 'enviar a salida' en el área de trabajo.",
            "Encaja dentro el bloque de comparación '[ ] = [ ]' de la categoría Lógica.",
            "En el primer espacio de la comparación coloca el bloque 'residuo de [ ] ÷ [ ]'.",
            "Escribe 14 y 2 en los espacios del bloque de residuo.",
            "En el segundo espacio de la comparación escribe 0.",
            "Pulsa ▶ y comprueba que aparezca true."
          ],
          tip: "14 ÷ 2 no deja residuo. Por eso el residuo es 0 y la comparación devuelve true: 14 es par."
        },
        validar: (s) => s.length === 1 && s[0] === true
      },
      {
        numero: 6,
        title: "Detectar si es impar",
        desc: "Un número impar no se puede dividir entre 2 en partes iguales sin que sobre nada. Cuando dividimos un número impar entre 2, el residuo es 1. Vamos a comprobarlo con el número 17.",
        goal: "🎯 Reto: Comprueba si 17 es impar. Calcula el residuo de 17 ÷ 2 y compáralo con 1. El resultado de la comparación debe ser true (verdadero).",
        pista: {
          categorias: ["Salida", "Cálculos", "Lógica"],
          bloques: [
            "Salida → enviar a salida",
            "Lógica → bloque de comparación [ ] = [ ]",
            "Cálculos → residuo de [ ] ÷ [ ]",
            "Cálculos → número (×3)"
          ],
          pasos: [
            "Coloca 'enviar a salida' en el área de trabajo.",
            "Encaja dentro el bloque de comparación '[ ] = [ ]' de la categoría Lógica.",
            "En el primer espacio de la comparación coloca el bloque 'residuo de [ ] ÷ [ ]'.",
            "Escribe 17 y 2 en los espacios del bloque de residuo.",
            "En el segundo espacio de la comparación escribe 1.",
            "Pulsa ▶ y comprueba que aparezca true."
          ],
          tip: "17 ÷ 2 deja un residuo de 1. Como la comparación es verdadera, sabemos que 17 es impar."
        },
        validar: (s) => s.length === 1 && s[0] === true
      },
      {
        numero: 7,
        title: "Reloj de 12 horas",
        desc: "En un reloj de 12 horas, después de llegar a las 12, la cuenta vuelve a empezar desde la 1. Si son las 10 y pasan 5 horas, podemos sumar las horas y calcular el residuo al dividir entre 12 para saber dónde continúa la cuenta.",
        goal: "🎯 Reto: Si un reloj marca las 10 y pasan 5 horas, calcula el residuo de (10 + 5) ÷ 12. El resultado debe ser 3, que representa las 3 en punto.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → residuo de [ ] ÷ [ ]",
            "Cálculos → bloque de suma [ ] + [ ]",
            "Cálculos → número (×3)"
          ],
          pasos: [
            "Coloca 'enviar a salida' en el área de trabajo.",
            "Encaja dentro el bloque 'residuo de [ ] ÷ [ ]'.",
            "En el primer espacio del bloque de residuo coloca una suma (+).",
            "Escribe 10 y 5 en los espacios de la suma.",
            "En el segundo espacio del bloque de residuo escribe 12.",
            "Pulsa ▶ y comprueba que aparezca 3."
          ],
          tip: "Primero suma 10 + 5 = 15. Al dividir 15 entre 12, el residuo es 3. En este ejercicio representa las 3 en punto."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 3
      },
      {
        numero: 8,
        title: "Minutos sobrantes",
        desc: "Una hora tiene 60 minutos. Si tienes 135 minutos, puedes formar 2 horas completas, que equivalen a 120 minutos. Los minutos que quedan se pueden calcular usando el residuo de dividir entre 60.",
        goal: "🎯 Reto: Calcula cuántos minutos sobran después de completar todas las horas posibles con 135 minutos. El resultado debe ser 15.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → residuo de [ ] ÷ [ ]",
            "Cálculos → número (×2)"
          ],
          pasos: [
            "Coloca 'enviar a salida' en el área de trabajo.",
            "Encaja dentro el bloque 'residuo de [ ] ÷ [ ]'.",
            "Escribe 135 en el primer espacio.",
            "Escribe 60 en el segundo espacio.",
            "Pulsa ▶ y comprueba que aparezca 15."
          ],
          tip: "135 minutos equivalen a 2 horas y 15 minutos. El residuo de 135 ÷ 60 es 15."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 15
      },
      {
        numero: 9,
        title: "¿Múltiplo de 7?",
        desc: "Un número es múltiplo de 7 cuando se obtiene al multiplicar 7 por un número entero. También podemos comprobarlo dividiéndolo entre 7: si el residuo es 0, significa que la división es exacta.",
        goal: "🎯 Reto: Comprueba si 49 es múltiplo de 7. Compara el residuo de 49 ÷ 7 con 0. El resultado debe ser true (verdadero).",
        pista: {
          categorias: ["Salida", "Cálculos", "Lógica"],
          bloques: [
            "Salida → enviar a salida",
            "Lógica → bloque de comparación [ ] = [ ]",
            "Cálculos → residuo de [ ] ÷ [ ]",
            "Cálculos → número (×3)"
          ],
          pasos: [
            "Coloca 'enviar a salida' en el área de trabajo.",
            "Encaja dentro el bloque de comparación '[ ] = [ ]' de la categoría Lógica.",
            "En el primer espacio de la comparación coloca el bloque 'residuo de [ ] ÷ [ ]'.",
            "Escribe 49 y 7 en los espacios del bloque de residuo.",
            "En el segundo espacio de la comparación escribe 0.",
            "Pulsa ▶ y comprueba que aparezca true."
          ],
          tip: "7 × 7 = 49. La división es exacta, por eso el residuo es 0 y la comparación devuelve true."
        },
        validar: (s) => s.length === 1 && s[0] === true
      },
      {
        numero: 10,
        title: "Desafío: Mensaje de residuo",
        desc: "En este último reto combinarás texto y matemáticas. Neurobot calculará cuántos elementos sobran en una división y mostrará el resultado acompañado de un mensaje.",
        goal: "🎯 Reto: Muestra exactamente: Sobra: 2. Para obtenerlo, calcula el residuo de dividir 29 entre 3.",
        pista: {
          categorias: ["Salida", "Texto", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → crear texto con",
            "Texto → bloque de texto",
            "Cálculos → residuo de [ ] ÷ [ ]"
          ],
          pasos: [
            "Coloca 'enviar a salida' y encaja dentro el bloque 'crear texto con' de la categoría Texto.",
            "En la primera entrada escribe exactamente: Sobra: (incluye un espacio después de los dos puntos).",
            "En la segunda entrada encaja el bloque 'residuo de [ ] ÷ [ ]' de la categoría Cálculos.",
            "Escribe 29 en el primer espacio del bloque de residuo.",
            "Escribe 3 en el segundo espacio.",
            "Pulsa ▶ y comprueba que aparezca: Sobra: 2."
          ],
          tip: "3 × 9 = 27. Como tenemos 29, sobran 2. No olvides el espacio después de los dos puntos."
        },
        validar: (s) => s.length === 1 && String(s[0]).trim() === "Sobra: 2"
      }
    ]
  }
);