window.TEMARIO_COMPLETO = window.TEMARIO_COMPLETO || [];

window.TEMARIO_COMPLETO.push(
  // =========================================================================
  // TEMA 25: PROYECTO INTEGRADOR NEUROBOT (10 retos)
  // =========================================================================
  {
    id: 25,
    nombre: "Proyecto integrador Neurobot",
    niveles: [
      {
        numero: 1,
        title: "Misión 1: Arranque seguro",
        desc: "¡Bienvenido al Proyecto Integrador! Empezaremos encendiendo a Neurobot con un saludo, una nota de documentación y un separador visual.",
        goal: "🎯 Reto: Agrega una nota (Notas), envía 'NEUROBOT ONLINE' y debajo imprime un 'separador'.",
        pista: {
          categorias: ["Notas", "Salida", "Texto"],
          bloques: [
            "Notas → 📝 nota:",
            "Salida → enviar a salida y Texto 'NEUROBOT ONLINE'",
            "Salida → ── imprimir separador ──"
          ],
          pasos: [
            "Coloca una nota amarilla explicando tu misión.",
            "Debajo envía el texto 'NEUROBOT ONLINE'.",
            "Termina con '── imprimir separador ──' y pulsa ▶."
          ],
          tip: "Asegúrate de respetar las mayúsculas exactas."
        },
        validar: (s, code, memoria, sensores, blockTypes) => Array.isArray(blockTypes) && blockTypes.indexOf("nb_comentario") !== -1 && s.length === 2 && String(s[0]).trim() === "NEUROBOT ONLINE" && String(s[1]) === "──────────"
      },
      {
        numero: 2,
        title: "Misión 2: Chequeo de batería",
        desc: "Antes de salir a explorar, Neurobot revisa su batería. Si está baja, activa el modo AHORRO; si no, modo NORMAL.",
        goal: "🎯 Reto: Si (sensor batería < 20) ejecuta 'AHORRO', si no 'NORMAL'.",
        pista: {
          categorias: ["Lógica", "Cálculos", "Salida"],
          bloques: [
            "Lógica → si sensor [batería] < 20 hacer ... si no",
            "Salida → acción Neurobot: [AHORRO] y [NORMAL]"
          ],
          pasos: [
            "Pon 'si ... hacer ... si no' con sensor [batería] < 20.",
            "En 'hacer' pon 'AHORRO' y en 'si no' pon 'NORMAL'.",
            "Pulsa ▶ y comprueba que se active AHORRO."
          ],
          tip: "Batería actual = 15%."
        },
        validar: (s) => s.length === 1 && s[0] === "AHORRO"
      },
      {
        numero: 3,
        title: "Misión 3: Patrulla cuadrada",
        desc: "Neurobot patrullará los 4 lados de una zona usando un bucle para caminar en cuadrado.",
        goal: "🎯 Reto: Repite 4 veces: AVANZAR y GIRAR (8 acciones en total).",
        pista: {
          categorias: ["Bucles", "Cálculos", "Salida"],
          bloques: [
            "Bucles → repetir [4] veces hacer",
            "Salida → acción Neurobot: [AVANZAR] y [GIRAR]"
          ],
          pasos: [
            "Pon 'repetir [4] veces hacer'.",
            "Dentro coloca 'AVANZAR' y debajo 'GIRAR'.",
            "Pulsa ▶ y revisa las 8 salidas."
          ],
          tip: "El bucle dibuja las 4 esquinas automáticamente."
        },
        validar: (s) => s.length === 8 && s.every((x, i) => i % 2 === 0 ? x === "AVANZAR" : x === "GIRAR")
      },
      {
        numero: 4,
        title: "Misión 4: Recarga de emergencia",
        desc: "Simula una recarga automática usando un bucle 'mientras' hasta llenar la batería a 100.",
        goal: "🎯 Reto: Inicia 'energia' = 20. Mientras (energia < 100): suma 20 a 'energia'. Al final envía 'energia' (100).",
        pista: {
          categorias: ["Memoria", "Cálculos", "Bucles", "Lógica", "Salida"],
          bloques: [
            "Memoria → guardar [energia] = 20",
            "Bucles → mientras leer [energia] < 100 hacer",
            "Memoria → sumar a memoria [energia] += 20",
            "Salida → enviar a salida y leer [energia]"
          ],
          pasos: [
            "Guarda 20 en 'energia'.",
            "En 'mientras leer [energia] < 100', suma 20 a 'energia'.",
            "Fuera del bucle envía leer [energia] a salida y pulsa ▶."
          ],
          tip: "20 → 40 → 60 → 80 → 100."
        },
        validar: (s, _c, mem) => mem.energia === 100 && s.length === 1 && Number(s[0]) === 100
      },
      {
        numero: 5,
        title: "Misión 5: Diagnóstico de temperatura",
        desc: "Usa una lista de 3 lecturas de temperatura para calcular su promedio.",
        goal: "🎯 Reto: Guarda [24, 28, 32] en 'a' y envía el promedio de la lista (28).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [24, 28, 32]",
            "Listas → promedio de la lista leer [a]",
            "Salida → enviar a salida (promedio de la lista leer [a])"
          ],
          pasos: [
            "Guarda la lista [24, 28, 32] en 'a'.",
            "Utiliza el bloque 'promedio de la lista' con leer [a].",
            "Envía el resultado a salida y pulsa ▶."
          ],
          tip: "(24 + 28 + 32) ÷ 3 = 28."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 28
      },
      {
        numero: 6,
        title: "Misión 6: Alerta de pico máximo",
        desc: "Revisa las lecturas de un sensor y encuentra cuál fue el pico más alto.",
        goal: "🎯 Reto: Guarda [18, 42, 31, 27] en 'a'. Guarda su máximo en 'resultado' y muestra: Max: 42",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [18, 42, 31, 27]",
            "Memoria → guardar [resultado] = máximo de la lista leer [a]",
            "Salida → crear texto con ('Max: ' + leer [resultado])"
          ],
          pasos: [
            "Guarda [18, 42, 31, 27] en 'a'.",
            "Guarda 'máximo de la lista leer [a]' en 'resultado'.",
            "Envía 'crear texto con': 'Max: ' (con espacio) y leer [resultado]."
          ],
          tip: "Debe mostrar exactamente Max: 42."
        },
        validar: (s, _c, mem) => mem.resultado === 42 && s.length === 1 && String(s[0]).trim() === "Max: 42"
      },
      {
        numero: 7,
        title: "Misión 7: Decodificar comando",
        desc: "A veces los mensajes llegan con espacios sobrantes y en minúsculas. ¡Límpialo y ponlo en mayúsculas!",
        goal: "🎯 Reto: Recorta los espacios de '  avanzar  ' y conviértelo a mayúsculas: AVANZAR",
        pista: {
          categorias: ["Salida", "Texto"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → a MAYÚSCULAS",
            "Texto → recortar espacios de ambos lados '  avanzar  '"
          ],
          pasos: [
            "Pon 'a MAYÚSCULAS' dentro de 'enviar a salida'.",
            "Dentro pon 'recortar espacios de ambos lados' con '  avanzar  '.",
            "Pulsa ▶ y verás AVANZAR."
          ],
          tip: "Primero recorta y luego convierte a mayúsculas."
        },
        validar: (s) => s.length === 1 && String(s[0]) === "AVANZAR"
      },
      {
        numero: 8,
        title: "Misión 8: Ordenar prioridades",
        desc: "Neurobot recibió una lista de tareas desordenadas. Ordénalas de mayor a menor y envía la más urgente (la primera).",
        goal: "🎯 Reto: Guarda [2, 9, 5, 7] en 'a'. Ordénala descendente en 'b' y envía el primero de 'b' (9).",
        pista: {
          categorias: ["Memoria", "Listas", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = [2, 9, 5, 7]",
            "Memoria → guardar [b] = ordenar numérico descendente leer [a]",
            "Salida → enviar a salida (obtener primero de leer [b])"
          ],
          pasos: [
            "Guarda [2, 9, 5, 7] en 'a'.",
            "Ordénala descendente en 'b' → [9, 7, 5, 2].",
            "Envía 'obtener primero' de leer [b] a salida y pulsa ▶."
          ],
          tip: "La prioridad más alta es 9."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 9
      },
      {
        numero: 9,
        title: "Misión 9: Ruta cifrada",
        desc: "Toma una lista de órdenes, conviértela en un solo mensaje separado por guiones y envíalo a la base.",
        goal: "🎯 Reto: Guarda ['AVANZAR', 'GIRAR', 'PULSO'] en 'a' y únela con '-' → AVANZAR-GIRAR-PULSO",
        pista: {
          categorias: ["Memoria", "Listas", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = ['AVANZAR', 'GIRAR', 'PULSO']",
            "Salida → enviar a salida (crear texto de leer [a] con '-')"
          ],
          pasos: [
            "Guarda ['AVANZAR', 'GIRAR', 'PULSO'] en 'a'.",
            "Envía 'crear texto a partir de la lista leer [a] con el delimitador -' y pulsa ▶."
          ],
          tip: "Todo en mayúsculas y unido con guiones sin espacios."
        },
        validar: (s) => s.length === 1 && String(s[0]) === "AVANZAR-GIRAR-PULSO"
      },
      {
        numero: 10,
        title: "GRAN FINAL: Misión completada",
        desc: "¡Felicidades! Has completado el Proyecto Integrador de Neurobot. Para celebrar tu logro, programa el saludo final de victoria con una nota, un pulso y el mensaje oficial.",
        goal: "🎯 Reto: Agrega una nota, ejecuta 'PULSO', imprime un 'separador' y envía 'MISION COMPLETADA'.",
        pista: {
          categorias: ["Notas", "Salida", "Texto"],
          bloques: [
            "Notas → 📝 nota:",
            "Salida → acción Neurobot: [PULSO]",
            "Salida → ── imprimir separador ──",
            "Salida → enviar a salida y Texto 'MISION COMPLETADA'"
          ],
          pasos: [
            "Coloca una nota amarilla celebrando tu logro.",
            "Debajo conecta 'acción Neurobot: [PULSO]'.",
            "Debajo conecta '── imprimir separador ──'.",
            "Termina enviando el texto 'MISION COMPLETADA' y pulsa ▶."
          ],
          tip: "Escribe MISION COMPLETADA en mayúsculas y sin tilde. ¡Eres un programador estrella!"
        },
        validar: (s, code, memoria, sensores, blockTypes) => Array.isArray(blockTypes) && blockTypes.indexOf("nb_comentario") !== -1 && s.length === 3 && s[0] === "PULSO" && String(s[1]) === "──────────" && String(s[2]).trim() === "MISION COMPLETADA"
      }
    ]
  },

  // =========================================================================
  // TEMA 26: DESAFÍOS DE CADENAS AVANZADAS (10 retos)
  // =========================================================================
  {
    id: 26,
    nombre: "Desafíos de cadenas avanzadas",
    niveles: [
      {
        numero: 1,
        title: "Palabra en espejo",
        desc: "Puedes invertir cualquier palabra si la separas en lista de letras, la inviertes y la vuelves a unir. ¡Vamos a probarlo con 'ABC'!",
        goal: "🎯 Reto: Separa 'A,B,C' por ',' en 'a', inviértela en 'b' y únela con '' (texto vacío) → CBA",
        pista: {
          categorias: ["Memoria", "Listas", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = crear lista a partir de 'A,B,C' con ','",
            "Memoria → guardar [b] = invertir leer [a]",
            "Salida → enviar a salida (crear texto de leer [b] con '')"
          ],
          pasos: [
            "Separa 'A,B,C' usando ',' y guárdalo en 'a'.",
            "Guarda 'invertir leer [a]' en 'b'.",
            "Envía 'crear texto a partir de la lista leer [b] con delimitador vacío '' y pulsa ▶."
          ],
          tip: "El delimitador vacío junta las letras sin comas ni espacios."
        },
        validar: (s) => s.length === 1 && String(s[0]) === "CBA"
      },
      {
        numero: 2,
        title: "Contar letras de una frase sin espacios",
        desc: "Si tienes dos palabras en variables distintas, puedes unirlas sin espacio y contar el total real de letras.",
        goal: "🎯 Reto: Guarda 'Hola' en 'a' y 'Bot' en 'b'. Envía la longitud de (a + b) → 7.",
        pista: {
          categorias: ["Memoria", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = 'Hola' y [b] = 'Bot'",
            "Salida → enviar a salida",
            "Texto → longitud de (crear texto con leer [a] y leer [b])"
          ],
          pasos: [
            "Guarda 'Hola' en 'a' y 'Bot' en 'b'.",
            "En 'enviar a salida', pon 'longitud de' y dentro 'crear texto con' [a] y [b].",
            "Pulsa ▶ y verás 7."
          ],
          tip: "4 + 3 = 7 letras."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 7
      },
      {
        numero: 3,
        title: "Verificar extensión .js",
        desc: "Para saber si un archivo es de JavaScript, comprobamos si el texto contiene '.js' usando 'encontrar la primera aparición'.",
        goal: "🎯 Reto: Guarda 'app.js' en 'a'. Si (encontrar '.js' en leer [a] > 0) envía 'JS OK'.",
        pista: {
          categorias: ["Memoria", "Lógica", "Texto", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = 'app.js'",
            "Lógica → si (encontrar '.js' en leer [a]) > 0 hacer",
            "Salida → enviar a salida y Texto 'JS OK'"
          ],
          pasos: [
            "Guarda 'app.js' en 'a'.",
            "Pregunta si 'en el texto leer [a] encontrar la primera aparición de .js' > 0.",
            "En 'hacer' envía 'JS OK' y pulsa ▶."
          ],
          tip: "'.js' empieza en la posición 4 (> 0)."
        },
        validar: (s) => s.length === 1 && String(s[0]).trim() === "JS OK"
      },
      {
        numero: 4,
        title: "Armar código de producto",
        desc: "Las tiendas crean códigos uniendo una categoría en mayúsculas, un guion y un número.",
        goal: "🎯 Reto: Une 'rob' a MAYÚSCULAS, '-' y '101' → ROB-101",
        pista: {
          categorias: ["Salida", "Texto"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → crear texto con (3 elementos)",
            "Texto → a MAYÚSCULAS 'rob', '-', '101'"
          ],
          pasos: [
            "Usa 'crear texto con' de Texto (añade un espacio extra con el engranaje azul si hace falta, o anida dos 'crear texto con').",
            "Primero pon 'a MAYÚSCULAS' de 'rob', luego '-', luego '101'.",
            "Pulsa ▶ y verás ROB-101."
          ],
          tip: "Puedes anidar 'crear texto con' dentro de otro si prefieres no usar el engranaje."
        },
        validar: (s) => s.length === 1 && String(s[0]) === "ROB-101"
      },
      {
        numero: 5,
        title: "Ocultar parte de un código",
        desc: "Por seguridad, muchos sistemas solo muestran los últimos 3 dígitos de una clave.",
        goal: "🎯 Reto: De '987654', obtén desde #4 hasta 'la última letra' y envíalo (654).",
        pista: {
          categorias: ["Salida", "Texto", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → en el texto ['987654'] obtener subcadena desde # [4] hasta [la última letra]"
          ],
          pasos: [
            "Usa 'obtener subcadena' de Texto dentro de 'enviar a salida'.",
            "Pon '987654', desde '#' 4 hasta 'la última letra'.",
            "Pulsa ▶ y verás 654."
          ],
          tip: "Las posiciones 4, 5 y 6 son 6, 5 y 4."
        },
        validar: (s) => s.length === 1 && String(s[0]) === "654"
      },
      {
        numero: 6,
        title: "Detectar palíndromo de 3 letras",
        desc: "Un palíndromo es una palabra que se lee igual al derecho y al revés (como 'oso' o 'ana'). Basta comparar la primera letra con la última.",
        goal: "🎯 Reto: Guarda 'oso' en 'a'. Si (primera letra = última letra) envía 'PALINDROMO'.",
        pista: {
          categorias: ["Memoria", "Lógica", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = 'oso'",
            "Lógica → si (primera letra de leer [a] = última letra de leer [a]) hacer",
            "Salida → enviar a salida 'PALINDROMO'"
          ],
          pasos: [
            "Guarda 'oso' en 'a'.",
            "En el 'si', compara la primera letra de [a] con la última letra de [a].",
            "Dentro del 'hacer' envía 'PALINDROMO' y pulsa ▶."
          ],
          tip: "Escribe PALINDROMO sin tilde y en mayúsculas."
        },
        validar: (s) => s.length === 1 && String(s[0]).trim() === "PALINDROMO"
      },
      {
        numero: 7,
        title: "Separar y ordenar palabras",
        desc: "Recibe una lista de frutas separadas por comas, ordénala alfabéticamente y muestra la primera.",
        goal: "🎯 Reto: Separa 'uva,pera,fresa' por ',' en 'a', ordénala alfabético ascendente en 'b' y envía el primero (fresa).",
        pista: {
          categorias: ["Memoria", "Listas", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = crear lista de 'uva,pera,fresa' con ','",
            "Memoria → guardar [b] = ordenar alfabético ascendente leer [a]",
            "Salida → enviar a salida (obtener primero de leer [b])"
          ],
          pasos: [
            "Separa 'uva,pera,fresa' por ',' y guárdalo en 'a'.",
            "Ordénala alfabético ascendente en 'b'.",
            "Envía 'obtener primero' de leer [b] a salida y pulsa ▶."
          ],
          tip: "En el abecedario, 'fresa' va antes que 'pera' y 'uva'."
        },
        validar: (s) => s.length === 1 && String(s[0]).trim() === "fresa"
      },
      {
        numero: 8,
        title: "Validar contraseña mínima",
        desc: "Un sistema seguro exige contraseñas de al menos 8 letras.",
        goal: "🎯 Reto: Guarda 'clave123' en 'a'. Si (longitud de a ≥ 8) envía 'SEGURA', si no 'CORTA'.",
        pista: {
          categorias: ["Memoria", "Lógica", "Texto", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = 'clave123'",
            "Lógica → si (longitud de leer [a] ≥ 8) ... si no",
            "Salida → enviar a salida ('SEGURA' o 'CORTA')"
          ],
          pasos: [
            "Guarda 'clave123' en 'a'.",
            "Si 'longitud de leer [a]' ≥ 8 → envía 'SEGURA', si no → 'CORTA'.",
            "Pulsa ▶ y verás SEGURA."
          ],
          tip: "'clave123' tiene exactamente 8 caracteres."
        },
        validar: (s) => s.length === 1 && String(s[0]).trim() === "SEGURA"
      },
      {
        numero: 9,
        title: "Comparar longitudes de dos palabras",
        desc: "Descubre cuál de dos palabras es más larga comparando sus longitudes.",
        goal: "🎯 Reto: Guarda 'Sol' en 'a' y 'Planeta' en 'b'. Si (longitud a > longitud b) envía a, si no envía b (Planeta).",
        pista: {
          categorias: ["Memoria", "Lógica", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [a] = 'Sol' y [b] = 'Planeta'",
            "Lógica → si (longitud de leer [a] > longitud de leer [b]) ... si no",
            "Salida → enviar a salida (leer [a] o leer [b])"
          ],
          pasos: [
            "Guarda 'Sol' en 'a' y 'Planeta' en 'b'.",
            "En el 'si', compara 'longitud de leer [a]' > 'longitud de leer [b]'.",
            "En 'hacer' envía leer [a]; en 'si no' envía leer [b]."
          ],
          tip: "'Planeta' tiene 7 letras y 'Sol' tiene 3."
        },
        validar: (s) => s.length === 1 && String(s[0]).trim() === "Planeta"
      },
      {
        numero: 10,
        title: "Desafío: Etiqueta de iniciales en mayúscula",
        desc: "Une dos iniciales en minúscula y pásalas a mayúsculas para formar el código de usuario.",
        goal: "🎯 Reto: Toma la primera letra de 'ana' y la primera de 'luis', únelas y conviértelas a mayúsculas: AL",
        pista: {
          categorias: ["Salida", "Texto"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → a MAYÚSCULAS",
            "Texto → crear texto con (primera letra 'ana' + primera letra 'luis')"
          ],
          pasos: [
            "Pon 'a MAYÚSCULAS' dentro de 'enviar a salida'.",
            "Dentro encaja 'crear texto con' la primera letra de 'ana' y la primera de 'luis'.",
            "Pulsa ▶ y verás AL."
          ],
          tip: "Debe aparecer exactamente AL."
        },
        validar: (s) => s.length === 1 && String(s[0]) === "AL"
      }
    ]
  },

  // =========================================================================
  // TEMA 27: PATRONES Y SERIES NUMÉRICAS (10 retos)
  // =========================================================================
  {
    id: 27,
    nombre: "Patrones y series numéricas",
    niveles: [
      {
        numero: 1,
        title: "Serie de 3 en 3",
        desc: "Una serie numérica sigue una regla fija. Aquí sumamos 3 en cada paso.",
        goal: "🎯 Reto: Envía los números: 3, 6, 9, 12.",
        pista: {
          categorias: ["Memoria", "Bucles", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [contador] = 0",
            "Bucles → repetir [4] veces hacer",
            "Memoria → sumar a memoria [contador] += 3",
            "Salida → enviar a salida y leer [contador]"
          ],
          pasos: [
            "Guarda 0 en 'contador'.",
            "En 'repetir [4] veces': suma 3 a 'contador' y envíalo a salida.",
            "Pulsa ▶ y verás 3, 6, 9, 12."
          ],
          tip: "Cada número es el anterior más 3."
        },
        validar: (s) => s.length === 4 && [3, 6, 9, 12].every((v, i) => Number(s[i]) === v)
      },
      {
        numero: 2,
        title: "Serie descendente de 5 en 5",
        desc: "Ahora restamos 5 en cada paso empezando desde 20.",
        goal: "🎯 Reto: Envía: 20, 15, 10, 5.",
        pista: {
          categorias: ["Memoria", "Bucles", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [contador] = 20",
            "Bucles → repetir [4] veces hacer",
            "Salida → enviar a salida y leer [contador]",
            "Memoria → guardar [contador] = leer [contador] - 5"
          ],
          pasos: [
            "Guarda 20 en 'contador'.",
            "En 'repetir [4] veces': envía leer [contador] y luego réstale 5.",
            "Pulsa ▶ y verás 20, 15, 10, 5."
          ],
          tip: "Enviar primero y restar después hace que empiece en 20."
        },
        validar: (s) => s.length === 4 && [20, 15, 10, 5].every((v, i) => Number(s[i]) === v)
      },
      {
        numero: 3,
        title: "Potencias de 2",
        desc: "Multiplicando por 2 en cada paso construyes la famosa serie de la computación: 2, 4, 8, 16.",
        goal: "🎯 Reto: Inicia 'a' = 1. Repite 4 veces: a = a × 2 y envía 'a' (2, 4, 8, 16).",
        pista: {
          categorias: ["Memoria", "Bucles", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = 1",
            "Bucles → repetir [4] veces hacer",
            "Memoria → guardar [a] = leer [a] × 2",
            "Salida → enviar a salida y leer [a]"
          ],
          pasos: [
            "Guarda 1 en 'a'.",
            "En 'repetir [4] veces': multiplica 'a' por 2 y envíalo a salida.",
            "Pulsa ▶ y verás 2, 4, 8, 16."
          ],
          tip: "Así crecen los gigabytes de memoria en las computadoras."
        },
        validar: (s) => s.length === 4 && [2, 4, 8, 16].every((v, i) => Number(s[i]) === v)
      },
      {
        numero: 4,
        title: "Potencias de 10",
        desc: "Multiplicar por 10 agrega un cero a la derecha en cada paso.",
        goal: "🎯 Reto: Inicia 'a' = 1. Repite 3 veces: a = a × 10 y envía 'a' (10, 100, 1000).",
        pista: {
          categorias: ["Memoria", "Bucles", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = 1",
            "Bucles → repetir [3] veces hacer",
            "Memoria → guardar [a] = leer [a] × 10",
            "Salida → enviar a salida y leer [a]"
          ],
          pasos: [
            "Guarda 1 en 'a'.",
            "En 'repetir [3] veces': multiplica 'a' por 10 y envíalo a salida.",
            "Pulsa ▶ y verás 10, 100, 1000."
          ],
          tip: "10 → 100 → 1000."
        },
        validar: (s) => s.length === 3 && [10, 100, 1000].every((v, i) => Number(s[i]) === v)
      },
      {
        numero: 5,
        title: "Números triangulares",
        desc: "Los números triangulares se forman sumando 1, luego +2, luego +3, luego +4: 1, 3, 6, 10.",
        goal: "🎯 Reto: Inicia 'suma'=0 y 'contador'=0. Repite 4 veces: contador+=1, suma+=contador y envía 'suma' (1, 3, 6, 10).",
        pista: {
          categorias: ["Memoria", "Bucles", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [suma] = 0 y [contador] = 0",
            "Bucles → repetir [4] veces hacer",
            "Memoria → [contador] += 1 y [suma] += leer [contador]",
            "Salida → enviar a salida y leer [suma]"
          ],
          pasos: [
            "Inicia 'suma' = 0 y 'contador' = 0.",
            "En 'repetir [4] veces': suma 1 a 'contador', súmalo a 'suma' y envía leer [suma].",
            "Pulsa ▶ y verás 1, 3, 6, 10."
          ],
          tip: "Si dibujas esa cantidad de puntos, forman un triángulo perfecto."
        },
        validar: (s) => s.length === 4 && [1, 3, 6, 10].every((v, i) => Number(s[i]) === v)
      },
      {
        numero: 6,
        title: "Inicio de Fibonacci (1, 1, 2, 3)",
        desc: "En la serie de Fibonacci cada número es la suma de los dos anteriores. ¡Usa 'a', 'b' y 'resultado'!",
        goal: "🎯 Reto: Inicia a=0 y b=1. Repite 4 veces: envía 'b', guarda (a+b) en 'resultado', guarda 'b' en 'a', guarda 'resultado' en 'b'.",
        pista: {
          categorias: ["Memoria", "Bucles", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = 0 y [b] = 1",
            "Bucles → repetir [4] veces hacer",
            "Salida → enviar a salida leer [b]",
            "Memoria → [resultado] = a+b, [a] = b, [b] = resultado"
          ],
          pasos: [
            "Guarda 0 en 'a' y 1 en 'b'.",
            "En 'repetir [4] veces': envía leer [b].",
            "Guarda leer [a] + leer [b] en 'resultado'.",
            "Guarda leer [b] en 'a' y leer [resultado] en 'b'.",
            "Pulsa ▶ y verás 1, 1, 2, 3."
          ],
          tip: "Esta serie aparece hasta en las flores y caracolas de la naturaleza."
        },
        validar: (s) => s.length === 4 && [1, 1, 2, 3].every((v, i) => Number(s[i]) === v)
      },
      {
        numero: 7,
        title: "Alternar 1 y 0",
        desc: "Con el residuo entre 2 de un contador puedes crear una señal que se prende y apaga: 1, 0, 1, 0.",
        goal: "🎯 Reto: Inicia 'contador'=0. Repite 4 veces: contador+=1 y envía (residuo de contador ÷ 2) → 1, 0, 1, 0.",
        pista: {
          categorias: ["Memoria", "Bucles", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [contador] = 0",
            "Bucles → repetir [4] veces hacer",
            "Memoria → [contador] += 1",
            "Salida → enviar a salida (residuo de leer [contador] ÷ 2)"
          ],
          pasos: [
            "Guarda 0 en 'contador'.",
            "En 'repetir [4] veces': suma 1 a 'contador' y envía el residuo entre 2.",
            "Pulsa ▶ y verás 1, 0, 1, 0."
          ],
          tip: "Impar da 1, par da 0."
        },
        validar: (s) => s.length === 4 && [1, 0, 1, 0].every((v, i) => Number(s[i]) === v)
      },
      {
        numero: 8,
        title: "Cubos del 1 al 3",
        desc: "Elevar un número al cubo significa multiplicarlo por sí mismo tres veces (n × n × n).",
        goal: "🎯 Reto: Envía los cubos de 1, 2 y 3 → 1, 8, 27.",
        pista: {
          categorias: ["Memoria", "Bucles", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [contador] = 0",
            "Bucles → repetir [3] veces hacer",
            "Memoria → [contador] += 1",
            "Salida → enviar a salida (leer [contador] ^ 3)"
          ],
          pasos: [
            "Guarda 0 en 'contador'.",
            "En 'repetir [3] veces': suma 1 a 'contador' y envía leer [contador] ^ 3.",
            "Pulsa ▶ y verás 1, 8, 27."
          ],
          tip: "1³=1, 2³=8, 3³=27."
        },
        validar: (s) => s.length === 3 && [1, 8, 27].every((v, i) => Number(s[i]) === v)
      },
      {
        numero: 9,
        title: "Mitades sucesivas",
        desc: "Si divides entre 2 en cada vuelta, el número se va encogiendo a la mitad cada vez.",
        goal: "🎯 Reto: Inicia 'a'=64. Repite 3 veces: a = a ÷ 2 y envía 'a' (32, 16, 8).",
        pista: {
          categorias: ["Memoria", "Bucles", "Cálculos", "Salida"],
          bloques: [
            "Memoria → guardar [a] = 64",
            "Bucles → repetir [3] veces hacer",
            "Memoria → guardar [a] = leer [a] ÷ 2",
            "Salida → enviar a salida y leer [a]"
          ],
          pasos: [
            "Guarda 64 en 'a'.",
            "En 'repetir [3] veces': divide 'a' entre 2 y envíalo a salida.",
            "Pulsa ▶ y verás 32, 16, 8."
          ],
          tip: "64 → 32 → 16 → 8."
        },
        validar: (s) => s.length === 3 && [32, 16, 8].every((v, i) => Number(s[i]) === v)
      },
      {
        numero: 10,
        title: "Desafío: Etiquetar serie doble",
        desc: "Combina una serie numérica con texto para etiquetar cada término.",
        goal: "🎯 Reto: Envía: 'x1=2', 'x2=4', 'x3=6' usando un bucle.",
        pista: {
          categorias: ["Memoria", "Bucles", "Cálculos", "Texto", "Salida"],
          bloques: [
            "Memoria → guardar [contador] = 0",
            "Bucles → repetir [3] veces hacer",
            "Memoria → [contador] += 1",
            "Texto → crear texto con 4 elementos: 'x', leer [contador], '=', leer [contador] × 2",
            "Salida → enviar a salida (resultado de crear texto)"
          ],
          pasos: [
            "Guarda 0 en 'contador'.",
            "En 'repetir [3] veces': suma 1 a 'contador'.",
            "Usa 'crear texto con' para unir cuatro elementos: 'x', leer [contador], '=', y (leer [contador] × 2).",
            "Envía el texto creado a salida.",
            "Pulsa ▶ y verás x1=2, x2=4, x3=6."
          ],
          tip: "Sin espacios en medio."
        },
        validar: (s) => s.length === 3 && String(s[0]).trim() === "x1=2" && String(s[1]).trim() === "x2=4" && String(s[2]).trim() === "x3=6"
      }
    ]
  }
);