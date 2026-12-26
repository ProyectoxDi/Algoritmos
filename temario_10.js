window.TEMARIO_COMPLETO = window.TEMARIO_COMPLETO || [];

window.TEMARIO_COMPLETO.push(
  // =========================================================================
  // TEMA 28: ESTADÍSTICA CON LISTAS (10 retos)
  // =========================================================================
  {
    id: 28,
    nombre: "Estadística con listas",
    niveles: [
      {
        numero: 1,
        title: "Media aritmética",
        desc: "En estadística, a lo que llamamos promedio también se le conoce como 'media aritmética'.",
        goal: "🎯 Reto: Guarda [10, 20, 30, 40] en 'a' y envía el promedio de 'a' (25).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [10, 20, 30, 40]",
            "Salida → enviar a salida (promedio de la lista leer [a])"
          ],
          pasos: [
            "Guarda [10, 20, 30, 40] en 'a'.",
            "Envía 'promedio de la lista leer [a]' a salida y pulsa ▶."
          ],
          tip: "100 ÷ 4 = 25."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 25
      },
      {
        numero: 2,
        title: "Mediana con bloque directo",
        desc: "El bloque 'suma de la lista' de Cálculos también tiene la opción 'mediana', que ordena los datos y te da el valor del centro.",
        goal: "🎯 Reto: Guarda [50, 10, 30] en 'a' y envía la mediana de 'a' (30).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [50, 10, 30]",
            "Salida → enviar a salida (mediana de la lista leer [a])"
          ],
          pasos: [
            "Guarda [50, 10, 30] en 'a'.",
            "Toma 'suma de la lista' de Cálculos y cambia a 'mediana'.",
            "Encaja leer [a] y pulsa ▶."
          ],
          tip: "Ordenada queda [10, 30, 50], y el centro es 30."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 30
      },
      {
        numero: 3,
        title: "Rango estadístico",
        desc: "El rango te dice qué tan separados están los datos: es la resta del máximo menos el mínimo.",
        goal: "🎯 Reto: Guarda [8, 22, 14] en 'a' y envía (máximo - mínimo) = 14.",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [8, 22, 14]",
            "Salida → enviar a salida (máximo leer [a] - mínimo leer [a])"
          ],
          pasos: [
            "Guarda [8, 22, 14] en 'a'.",
            "En 'enviar a salida', resta 'máximo de la lista leer [a]' menos 'mínimo de la lista leer [a]'.",
            "Pulsa ▶ y verás 14."
          ],
          tip: "22 - 8 = 14."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 14
      },
      {
        numero: 4,
        title: "Contar notas aprobatorias",
        desc: "Recorre la lista de notas de un salón y cuenta cuántas son mayores o iguales a 11.",
        goal: "🎯 Reto: Guarda [8, 12, 15, 9, 18] en 'a'. Cuenta en 'resultado' las ≥ 11 y envíalo (3).",
        pista: {
          categorias: ["Memoria", "Listas", "Bucles", "Lógica", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [8, 12, 15, 9, 18], [resultado] = 0, [contador] = 0",
            "Bucles → repetir [5] veces hacer",
            "Memoria → [contador] = leer [contador] + 1",
            "Listas → en la lista leer [a] obtener elemento # leer [contador]",
            "Lógica → si elemento ≥ 11 → [resultado] = leer [resultado] + 1",
            "Salida → enviar a salida leer [resultado]"
          ],
          pasos: [
            "Inicia 'a', 'resultado' = 0 y 'contador' = 0.",
            "En 'repetir [5] veces', suma 1 a 'contador'.",
            "Obtén el elemento de 'a' ubicado en la posición #contador.",
            "Si ese elemento es ≥ 11, suma 1 a 'resultado'.",
            "Fuera del bucle envía leer [resultado] a salida y pulsa ▶."
          ],
          tip: "12, 15 y 18 aprueban (total: 3)."
        },
        validar: (s, _c, mem) =>
          mem.resultado === 3 &&
          s.length === 1 &&
          Number(s[0]) === 3
      },
      {
        numero: 5,
        title: "Contar ceros en un sensor",
        desc: "A veces los sensores fallan y mandan ceros. Vamos a contar cuántos ceros hay en la lista.",
        goal: "🎯 Reto: Guarda [10, 0, 5, 0, 0] en 'a'. Cuenta en 'resultado' cuántos son = 0 y envíalo (3).",
        pista: {
          categorias: ["Memoria", "Listas", "Bucles", "Lógica", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [10, 0, 5, 0, 0], [resultado] = 0, [contador] = 0",
            "Bucles → repetir [5] veces hacer",
            "Memoria → [contador] = leer [contador] + 1",
            "Listas → en la lista leer [a] obtener elemento # leer [contador]",
            "Lógica → si elemento = 0 → [resultado] = leer [resultado] + 1",
            "Salida → enviar a salida leer [resultado]"
          ],
          pasos: [
            "Inicia 'a', 'resultado' = 0 y 'contador' = 0.",
            "En 'repetir [5] veces', suma 1 a 'contador'.",
            "Obtén el elemento de 'a' ubicado en la posición #contador.",
            "Si ese elemento es igual a 0, suma 1 a 'resultado'.",
            "Fuera del bucle envía leer [resultado] a salida y pulsa ▶."
          ],
          tip: "Hay exactamente 3 ceros."
        },
        validar: (s, _c, mem) =>
          mem.resultado === 3 &&
          s.length === 1 &&
          Number(s[0]) === 3
      },
      {
        numero: 6,
        title: "Desviación de un dato respecto a la media",
        desc: "Si sabes el promedio de un grupo y el puntaje de un alumno, puedes ver por cuántos puntos se aleja del promedio.",
        goal: "🎯 Reto: Guarda [10, 20, 30] en 'a'. Calcula (30 - promedio de 'a') y envíalo (10).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [10, 20, 30]",
            "Salida → enviar a salida (30 - promedio de la lista leer [a])"
          ],
          pasos: [
            "Guarda [10, 20, 30] en 'a'.",
            "Envía la resta: 30 menos 'promedio de la lista leer [a]'.",
            "Pulsa ▶ y verás 10."
          ],
          tip: "El promedio es 20, y 30 - 20 = 10."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 10
      },
      {
        numero: 7,
        title: "Porcentaje de aciertos",
        desc: "Si acertaste 3 preguntas de un total de 4, el porcentaje se calcula como (aciertos ÷ total) × 100.",
        goal: "🎯 Reto: Calcula (3 ÷ 4) × 100 y envíalo (75).",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → (3 ÷ 4) × 100"
          ],
          pasos: [
            "Pon una multiplicación (×) dentro de 'enviar a salida'.",
            "En la izquierda pon 3 ÷ 4 y en la derecha pon 100.",
            "Pulsa ▶ y verás 75."
          ],
          tip: "0.75 × 100 = 75%."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 75
      },
      {
        numero: 8,
        title: "Promedio redondeado",
        desc: "Cuando el promedio sale con decimales, puedes usar 'redondear' para mostrar una nota entera.",
        goal: "🎯 Reto: Guarda [10, 11, 13] en 'a' y envía 'redondear' del promedio de 'a' (11).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [10, 11, 13]",
            "Salida → enviar a salida (redondear (promedio de la lista leer [a]))"
          ],
          pasos: [
            "Guarda [10, 11, 13] en 'a'.",
            "Envía 'redondear' con 'promedio de la lista leer [a]' adentro.",
            "Pulsa ▶ y verás 11."
          ],
          tip: "34 ÷ 3 = 11.33, redondeado es 11."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 11
      },
      {
        numero: 9,
        title: "Comparar dos promedios",
        desc: "Compara dos listas de puntajes y descubre cuál equipo tuvo mejor promedio.",
        goal: "🎯 Reto: Guarda [10, 20] en 'a' y [30, 40] en 'b'. Si (promedio a > promedio b) envía 'A', si no 'B'.",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Lógica", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [10, 20] y [b] = [30, 40]",
            "Lógica → si (promedio leer [a] > promedio leer [b]) ... si no",
            "Salida → enviar a salida ('A' o 'B')"
          ],
          pasos: [
            "Guarda [10, 20] en 'a' y [30, 40] en 'b'.",
            "Compara 'promedio de leer [a]' > 'promedio de leer [b]'.",
            "En 'hacer' envía 'A', en 'si no' envía 'B' y pulsa ▶."
          ],
          tip: "El equipo B promedia 35 frente a 15 del equipo A."
        },
        validar: (s) => s.length === 1 && String(s[0]).trim() === "B"
      },
      {
        numero: 10,
        title: "Desafío: Reporte mínimo y máximo",
        desc: "Muestra en dos líneas el mínimo y el máximo de una muestra de datos.",
        goal: "🎯 Reto: Guarda [14, 7, 29, 12] en 'a'. Envía el mínimo (7) y debajo el máximo (29).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [14, 7, 29, 12]",
            "Salida → enviar a salida (mínimo de leer [a])",
            "Salida → enviar a salida (máximo de leer [a])"
          ],
          pasos: [
            "Guarda [14, 7, 29, 12] en 'a'.",
            "Envía 'mínimo de la lista leer [a]' y debajo 'máximo de la lista leer [a]'.",
            "Pulsa ▶ y verás 7 y 29."
          ],
          tip: "Primero el mínimo (7), luego el máximo (29)."
        },
        validar: (s) =>
          s.length === 2 &&
          Number(s[0]) === 7 &&
          Number(s[1]) === 29
      }
    ]
  },

  // =========================================================================
  // TEMA 29: ROBÓTICA Y SENSORES (10 retos)
  // =========================================================================
  {
    id: 29,
    nombre: "Robótica y sensores",
    niveles: [
      {
        numero: 1,
        title: "Lectura de distancia",
        desc: "El sensor ultrasónico mide cuántos centímetros faltan para chocar con un obstáculo.",
        goal: "🎯 Reto: Envía a salida el valor actual de 'sensor [distancia (cm)]' (40).",
        pista: {
          categorias: ["Salida", "Lógica"],
          bloques: [
            "Salida → enviar a salida",
            "Lógica → sensor [distancia (cm)]"
          ],
          pasos: [
            "Arrastra 'enviar a salida' desde Salida.",
            "Encaja 'sensor [distancia (cm)]' de Lógica y pulsa ▶."
          ],
          tip: "La distancia simulada de Neurobot es 40 cm."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 40
      },
      {
        numero: 2,
        title: "Lectura de temperatura",
        desc: "El termómetro interno ayuda a Neurobot a saber si sus motores están calientes.",
        goal: "🎯 Reto: Envía a salida el valor de 'sensor [temperatura (°C)]' (28).",
        pista: {
          categorias: ["Salida", "Lógica"],
          bloques: [
            "Salida → enviar a salida",
            "Lógica → sensor [temperatura (°C)]"
          ],
          pasos: [
            "Pon 'sensor [temperatura (°C)]' dentro de 'enviar a salida' y pulsa ▶."
          ],
          tip: "La temperatura actual es 28."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 28
      },
      {
        numero: 3,
        title: "Lectura de batería",
        desc: "Siempre es buena idea revisar cuánta carga queda antes de iniciar un movimiento.",
        goal: "🎯 Reto: Envía a salida el valor de 'sensor [batería (%)]' (15).",
        pista: {
          categorias: ["Salida", "Lógica"],
          bloques: [
            "Salida → enviar a salida",
            "Lógica → sensor [batería (%)]"
          ],
          pasos: [
            "Pon 'sensor [batería (%)]' dentro de 'enviar a salida' y pulsa ▶."
          ],
          tip: "La batería actual es 15."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 15
      },
      {
        numero: 4,
        title: "Evasión de obstáculo",
        desc: "Si hay algo a menos de 50 cm, Neurobot gira para no chocar y luego envía un pulso.",
        goal: "🎯 Reto: Si (distancia < 50), ejecuta 'GIRAR' y luego 'PULSO'.",
        pista: {
          categorias: ["Lógica", "Cálculos", "Salida"],
          bloques: [
            "Lógica → si sensor [distancia] < 50 hacer",
            "Salida → acción Neurobot: [GIRAR] y [PULSO]"
          ],
          pasos: [
            "Pon 'si sensor [distancia] < 50 hacer'.",
            "Dentro coloca 'GIRAR' y debajo 'PULSO'.",
            "Pulsa ▶ y comprueba ambas acciones."
          ],
          tip: "Distancia actual = 40 (< 50)."
        },
        validar: (s) =>
          s.length === 2 &&
          s[0] === "GIRAR" &&
          s[1] === "PULSO"
      },
      {
        numero: 5,
        title: "Calcular batería faltante",
        desc: "Restando el porcentaje actual de batería a 100 sabes exactamente cuánto le falta por cargar.",
        goal: "🎯 Reto: Calcula (100 - sensor batería) y envíalo (85).",
        pista: {
          categorias: ["Salida", "Cálculos", "Lógica"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → 100 - sensor [batería (%)]"
          ],
          pasos: [
            "Pon una resta (-) dentro de 'enviar a salida'.",
            "A la izquierda pon 100 y a la derecha 'sensor [batería (%)]'.",
            "Pulsa ▶ y verás 85."
          ],
          tip: "100 - 15 = 85%."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 85
      },
      {
        numero: 6,
        title: "Convertir °C a °F (aproximado)",
        desc: "Una fórmula sencilla para estimar grados Fahrenheit es (Celsius × 2) + 30.",
        goal: "🎯 Reto: Calcula (sensor temperatura × 2) + 30 y envíalo (86).",
        pista: {
          categorias: ["Salida", "Cálculos", "Lógica"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → (sensor [temperatura] × 2) + 30"
          ],
          pasos: [
            "Pon una suma (+) dentro de 'enviar a salida'.",
            "A la izquierda pon (sensor [temperatura] × 2) y a la derecha pon 30.",
            "Pulsa ▶ y verás 86."
          ],
          tip: "28 × 2 = 56, y 56 + 30 = 86."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 86
      },
      {
        numero: 7,
        title: "Distancia en milímetros",
        desc: "Cada centímetro tiene 10 milímetros. Multiplica el sensor de distancia por 10.",
        goal: "🎯 Reto: Calcula (sensor distancia × 10) y envíalo (400).",
        pista: {
          categorias: ["Salida", "Cálculos", "Lógica"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → sensor [distancia] × 10"
          ],
          pasos: [
            "Multiplica 'sensor [distancia]' por 10 dentro de 'enviar a salida' y pulsa ▶."
          ],
          tip: "40 cm × 10 = 400 mm."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 400
      },
      {
        numero: 8,
        title: "Patrulla en L",
        desc: "Haz que Neurobot avance 2 veces, gire, y vuelva a avanzar 2 veces.",
        goal: "🎯 Reto: Ejecuta: AVANZAR, AVANZAR, GIRAR, AVANZAR, AVANZAR.",
        pista: {
          categorias: ["Bucles", "Cálculos", "Salida"],
          bloques: [
            "Bucles → repetir [2] veces → [AVANZAR] (×2)",
            "Salida → acción Neurobot: [GIRAR]"
          ],
          pasos: [
            "Pon 'repetir [2] veces' con 'AVANZAR'.",
            "Debajo pon 'GIRAR'.",
            "Debajo pon otro 'repetir [2] veces' con 'AVANZAR' y pulsa ▶."
          ],
          tip: "En total saldrán 5 acciones."
        },
        validar: (s) =>
          s.length === 5 &&
          s[0] === "AVANZAR" &&
          s[1] === "AVANZAR" &&
          s[2] === "GIRAR" &&
          s[3] === "AVANZAR" &&
          s[4] === "AVANZAR"
      },
      {
        numero: 9,
        title: "Estado térmico del robot",
        desc: "Clasifica la temperatura de Neurobot en 'FRIO' (< 15), 'OPTIMO' (15 a 30) o 'ALTO' (> 30).",
        goal: "🎯 Reto: Con sensor temperatura (28), envía 'OPTIMO'.",
        pista: {
          categorias: ["Lógica", "Cálculos", "Texto", "Salida"],
          bloques: [
            "Lógica → si / si no (×2 anidados)",
            "Lógica → sensor [temperatura]",
            "Salida → enviar a salida ('FRIO', 'OPTIMO', 'ALTO')"
          ],
          pasos: [
            "Si temperatura < 15 → 'FRIO'.",
            "En el 'si no', si temperatura ≤ 30 → 'OPTIMO', si no → 'ALTO'.",
            "Pulsa ▶ y verás OPTIMO."
          ],
          tip: "Escribe OPTIMO sin tilde."
        },
        validar: (s) =>
          s.length === 1 &&
          String(s[0]).trim() === "OPTIMO"
      },
      {
        numero: 10,
        title: "Desafío: Etiqueta de telemetría",
        desc: "Arma un mensaje de telemetría profesional uniendo texto con la lectura real del sensor.",
        goal: "🎯 Reto: Muestra exactamente: Bateria: 15% (usando sensor batería).",
        pista: {
          categorias: ["Salida", "Texto", "Lógica"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → crear texto con ('Bateria: ', sensor [batería], '%')"
          ],
          pasos: [
            "Usa 'crear texto con' dentro de 'enviar a salida'.",
            "Une 'Bateria: ' (sin tilde y con espacio), 'sensor [batería]', y '%'.",
            "Pulsa ▶ y verás Bateria: 15%."
          ],
          tip: "Puedes anidar dos 'crear texto con' si prefieres."
        },
        validar: (s) =>
          s.length === 1 &&
          String(s[0]).trim() === "Bateria: 15%"
      }
    ]
  },

  // =========================================================================
  // TEMA 30: GRAN MAESTRO NEUROBOT (10 retos)
  // =========================================================================
  {
    id: 30,
    nombre: "Gran Maestro Neurobot",
    niveles: [
      {
        numero: 1,
        title: "Suma de tres condiciones",
        desc: "¡Llegaste al Tema 30! Demuestra que dominas las listas, los bucles y las decisiones.",
        goal: "🎯 Reto: Guarda [5, 10, 15, 20] en 'a'. Suma en 'suma' solo los ≥ 10 y envíala (45).",
        pista: {
          categorias: ["Memoria", "Listas", "Bucles", "Lógica", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [5, 10, 15, 20], [suma] = 0, [contador] = 0",
            "Bucles → repetir [4] veces hacer",
            "Memoria → [contador] = leer [contador] + 1",
            "Listas → en la lista leer [a] obtener elemento # leer [contador]",
            "Lógica → si elemento ≥ 10 → [suma] = leer [suma] + elemento",
            "Salida → enviar a salida leer [suma]"
          ],
          pasos: [
            "Inicia 'a', 'suma' = 0 y 'contador' = 0.",
            "En 'repetir [4] veces': suma 1 a 'contador'.",
            "Obtén el elemento de 'a' ubicado en la posición #contador.",
            "Si el elemento es ≥ 10, súmalo a 'suma'.",
            "Fuera del bucle envía leer [suma] a salida y pulsa ▶."
          ],
          tip: "10 + 15 + 20 = 45."
        },
        validar: (s, _c, mem) =>
          mem.suma === 45 &&
          s.length === 1 &&
          Number(s[0]) === 45
      },
      {
        numero: 2,
        title: "Multiplicar y redondear",
        desc: "Combina operaciones decimales con el bloque 'redondear hacia arriba'.",
        goal: "🎯 Reto: Calcula redondear hacia arriba de (17 ÷ 5) y envíalo (4).",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → redondear hacia arriba [17 ÷ 5]"
          ],
          pasos: [
            "Pon 'redondear hacia arriba' con la división 17 ÷ 5 dentro de 'enviar a salida' y pulsa ▶."
          ],
          tip: "17 ÷ 5 = 3.4, hacia arriba es 4."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 4
      },
      {
        numero: 3,
        title: "Encontrar el segundo mayor",
        desc: "Un clásico de las entrevistas de programación: ordena descendente y obtén el elemento #2.",
        goal: "🎯 Reto: Guarda [12, 85, 43, 67] en 'a'. Ordénala descendente en 'b' y envía el #2 (67).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [12, 85, 43, 67]",
            "Memoria → guardar [b] = ordenar numérico descendente leer [a]",
            "Salida → enviar a salida (obtener #2 de leer [b])"
          ],
          pasos: [
            "Guarda [12, 85, 43, 67] en 'a'.",
            "Ordénala descendente en 'b' → [85, 67, 43, 12].",
            "Envía el elemento #2 de leer [b] a salida y pulsa ▶."
          ],
          tip: "El mayor es 85 y el segundo mayor es 67."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 67
      },
      {
        numero: 4,
        title: "Contar múltiplos de 5 del 1 al 20",
        desc: "Recorre los números del 1 al 20 y cuenta cuántos son divisibles entre 5.",
        goal: "🎯 Reto: Inicia 'contador'=0 y 'resultado'=0. Repite 20 veces: contador+=1; si (residuo de contador ÷ 5 = 0) resultado+=1. Envía 'resultado' (4).",
        pista: {
          categorias: ["Memoria", "Bucles", "Lógica", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [contador] = 0 y [resultado] = 0",
            "Bucles → repetir [20] veces hacer",
            "Memoria → [contador] = leer [contador] + 1",
            "Cálculos → residuo de leer [contador] ÷ 5",
            "Lógica → si (residuo = 0) → [resultado] = leer [resultado] + 1",
            "Salida → enviar a salida leer [resultado]"
          ],
          pasos: [
            "Inicia 'contador' = 0 y 'resultado' = 0.",
            "En 'repetir [20] veces', suma 1 a 'contador'.",
            "Calcula el residuo de dividir 'contador' entre 5.",
            "Si el residuo es igual a 0, suma 1 a 'resultado'.",
            "Fuera del bucle envía leer [resultado] a salida y pulsa ▶."
          ],
          tip: "Son 5, 10, 15 y 20 (total: 4)."
        },
        validar: (s, _c, mem) =>
          mem.resultado === 4 &&
          s.length === 1 &&
          Number(s[0]) === 4
      },
      {
        numero: 5,
        title: "Limpiar y unir comando",
        desc: "Recorta espacios, convierte a mayúsculas y agrega una etiqueta delante.",
        goal: "🎯 Reto: Limpia '  ok  ', pásalo a MAYÚSCULAS y únelo con 'CMD:' → CMD:OK",
        pista: {
          categorias: ["Salida", "Texto"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → crear texto con ('CMD:', a MAYÚSCULAS (recortar espacios '  ok  '))"
          ],
          pasos: [
            "Pon 'crear texto con' dentro de 'enviar a salida'.",
            "A la izquierda pon 'CMD:' (sin espacio).",
            "A la derecha pon 'a MAYÚSCULAS' con 'recortar espacios de ambos lados' de '  ok  '.",
            "Pulsa ▶ y verás CMD:OK."
          ],
          tip: "Sin espacios en medio."
        },
        validar: (s) =>
          s.length === 1 &&
          String(s[0]) === "CMD:OK"
      },
      {
        numero: 6,
        title: "Doble bucle mental: suma de pares hasta 10",
        desc: "Suma 2 + 4 + 6 + 8 + 10 usando un bucle con condición de paridad.",
        goal: "🎯 Reto: Calcula 2+4+6+8+10 en 'suma' y envíala (30).",
        pista: {
          categorias: ["Memoria", "Bucles", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [suma] = 0 y [contador] = 0",
            "Bucles → repetir [5] veces hacer",
            "Memoria → [contador] = leer [contador] + 2 y [suma] = leer [suma] + leer [contador]",
            "Salida → enviar a salida leer [suma]"
          ],
          pasos: [
            "Inicia 'suma' = 0 y 'contador' = 0.",
            "En 'repetir [5] veces': suma 2 a 'contador' y súmalo a 'suma'.",
            "Fuera del bucle envía leer [suma] a salida y pulsa ▶."
          ],
          tip: "2 + 4 + 6 + 8 + 10 = 30."
        },
        validar: (s, _c, mem) =>
          mem.suma === 30 &&
          s.length === 1 &&
          Number(s[0]) === 30
      },
      {
        numero: 7,
        title: "Intercambio de variables",
        desc: "Intercambia dos variables usando 'resultado' y al final comprueba que 'a' tiene el valor que antes tenía 'b'.",
        goal: "🎯 Reto: Inicia a = 12, b = 34. Intercámbialos y envía 'a' (34) y luego 'b' (12).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = 12, [b] = 34 y [resultado] = leer [a]",
            "Memoria → guardar [a] = leer [b]",
            "Memoria → guardar [b] = leer [resultado]",
            "Salida → enviar a salida leer [a] y luego leer [b]"
          ],
          pasos: [
            "Guarda 12 en 'a' y 34 en 'b'.",
            "Guarda leer [a] en 'resultado'.",
            "Guarda leer [b] en 'a'.",
            "Guarda leer [resultado] en 'b'.",
            "Envía leer [a] y debajo leer [b] y pulsa ▶."
          ],
          tip: "Primero sale 34 y luego 12."
        },
        validar: (s, _c, mem) =>
          mem.a === 34 &&
          mem.b === 12 &&
          s.length === 2 &&
          Number(s[0]) === 34 &&
          Number(s[1]) === 12
      },
      {
        numero: 8,
        title: "Sublista y promedio",
        desc: "Calcula el promedio únicamente de los tres primeros elementos de una lista más larga.",
        goal: "🎯 Reto: Guarda [10, 20, 30, 99, 99] en 'a'. Guarda sublista (#1 a #3) en 'b' y envía promedio de 'b' (20).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [10, 20, 30, 99, 99]",
            "Listas → obtener sublista desde #1 hasta #3 de leer [a]",
            "Memoria → guardar [b] = resultado de obtener sublista",
            "Salida → enviar a salida (promedio de la lista leer [b])"
          ],
          pasos: [
            "Guarda [10, 20, 30, 99, 99] en 'a'.",
            "Obtén la sublista de 'a' desde #1 hasta #3 y guárdala en 'b'.",
            "Envía 'promedio de la lista leer [b]' a salida y pulsa ▶."
          ],
          tip: "Los dos 99 quedan afuera; el promedio de [10, 20, 30] es 20."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 20
      },
      {
        numero: 9,
        title: "Freno de emergencia en patrulla",
        desc: "Neurobot intenta avanzar 10 veces, pero un 'salir del bucle' lo frena justo al cuarto paso.",
        goal: "🎯 Reto: Inicia 'contador'=0. Repite 10 veces: contador+=1, ejecuta 'AVANZAR', y si (contador=4) sal del bucle.",
        pista: {
          categorias: ["Memoria", "Bucles", "Lógica", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [contador] = 0",
            "Bucles → repetir [10] veces hacer",
            "Memoria → [contador] = leer [contador] + 1",
            "Salida → acción Neurobot: [AVANZAR]",
            "Lógica → si leer [contador] = 4 → salir del bucle"
          ],
          pasos: [
            "Guarda 0 en 'contador'.",
            "En 'repetir [10] veces': suma 1 a 'contador'.",
            "Ejecuta 'AVANZAR'.",
            "Si leer [contador] = 4, ejecuta 'salir del bucle'.",
            "Pulsa ▶ y verás exactamente 4 avances."
          ],
          tip: "Al final 'contador' vale 4."
        },
        validar: (s, _c, mem) =>
          mem.contador === 4 &&
          s.length === 4 &&
          s.every(x => x === "AVANZAR")
      },
      {
        numero: 10,
        title: "LEYENDA: 300 de 300",
        desc: "¡Has llegado al reto #300! Eres oficialmente un Gran Maestro de la programación con Neurobot. Cierra con broche de oro.",
        goal: "🎯 Reto: Agrega una nota, ejecuta 'AVANZAR', 'GIRAR', 'PULSO', imprime un separador y envía 'GRAN MAESTRO'.",
        pista: {
          categorias: ["Notas", "Salida", "Texto"],
          bloques: [
            "Notas → 📝 nota:",
            "Salida → acciones: [AVANZAR], [GIRAR], [PULSO]",
            "Salida → ── imprimir separador ──",
            "Salida → enviar a salida 'GRAN MAESTRO'"
          ],
          pasos: [
            "Deja una nota amarilla celebrando tus 300 retos completados.",
            "Apila las acciones: AVANZAR, GIRAR, PULSO.",
            "Pon '── imprimir separador ──'.",
            "Termina enviando el texto 'GRAN MAESTRO' y pulsa ▶."
          ],
          tip: "¡Felicitaciones totales! Completaste toda la ruta de Neurobot."
        },
        validar: (s, code, memoria, sensores, blockTypes) =>
          Array.isArray(blockTypes) &&
          blockTypes.indexOf("nb_comentario") !== -1 &&
          s.length === 5 &&
          s[0] === "AVANZAR" &&
          s[1] === "GIRAR" &&
          s[2] === "PULSO" &&
          String(s[3]) === "──────────" &&
          String(s[4]).trim() === "GRAN MAESTRO"
      }
    ]
  }
);