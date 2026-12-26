window.TEMARIO_COMPLETO = window.TEMARIO_COMPLETO || [];

window.TEMARIO_COMPLETO.push(
  // =========================================================================
  // TEMA 1: SECUENCIA BÁSICA (10 retos)
  // =========================================================================
  {
    id: 1,
    nombre: "Secuencia básica",
    niveles: [
      {
        numero: 1,
        title: "Primer encendido",
        desc: "Un programa es como una receta de cocina: sus instrucciones se siguen en orden, una después de otra. Hoy aprenderás a enviar tu primer saludo a la pantalla de Neurobot.",
        goal: "🎯 Reto: Envía a la Consola el texto exacto: Hola Neurobot",
        pista: {
          categorias: ["Salida", "Texto"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → bloque de texto (el que tiene comillas)"
          ],
          pasos: [
            "Abre la categoría Salida y arrastra el bloque 'enviar a salida' al área de trabajo.",
            "Abre la categoría Texto y coloca un bloque de texto dentro de 'enviar a salida'.",
            "Escribe exactamente: Hola Neurobot. Recuerda usar H y N mayúsculas y dejar un espacio entre las palabras.",
            "Presiona el botón verde ▶ para ver el saludo en la Consola."
          ],
          tip: "No agregues un punto al final ni espacios adicionales. El mensaje debe ser exactamente igual al solicitado."
        },
        validar: (s) => s.length === 1 && String(s[0]).trim() === "Hola Neurobot"
      },
      {
        numero: 2,
        title: "Dos pasos en orden",
        desc: "Neurobot sigue las instrucciones de arriba hacia abajo, como si bajara una escalera. Si quieres mostrar dos mensajes, debes colocar un bloque debajo del otro y respetar el orden.",
        goal: "🎯 Reto: Envía primero 'Paso 1' y después 'Paso 2', utilizando dos bloques de salida.",
        pista: {
          categorias: ["Salida", "Texto"],
          bloques: [
            "Salida → enviar a salida (×2)",
            "Texto → bloque de texto (×2)"
          ],
          pasos: [
            "Coloca un bloque 'enviar a salida' y dentro escribe el texto 'Paso 1'.",
            "Conecta otro bloque 'enviar a salida' justo debajo del primero.",
            "En el segundo bloque, coloca un texto que diga 'Paso 2'.",
            "Pulsa ▶ y comprueba que aparezcan dos líneas en la Consola, primero 'Paso 1' y después 'Paso 2'."
          ],
          tip: "Los bloques deben quedar bien conectados, uno debajo del otro. El orden de los bloques determina el orden de los mensajes."
        },
        validar: (s) => s.length === 2 && String(s[0]).trim() === "Paso 1" && String(s[1]).trim() === "Paso 2"
      },
      {
        numero: 3,
        title: "Cuenta regresiva corta",
        desc: "En programación, el orden de las instrucciones es muy importante. Si cambias el orden de los bloques, también cambiará el resultado. Vamos a realizar una cuenta regresiva antes de un despegue: 3, 2, 1.",
        goal: "🎯 Reto: Envía los números en este orden: 3, luego 2 y finalmente 1.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida (×3)",
            "Cálculos → número (×3)"
          ],
          pasos: [
            "Coloca tres bloques 'enviar a salida', uno debajo del otro.",
            "Abre la categoría Cálculos y coloca un bloque de número dentro de cada bloque de salida.",
            "Escribe los números en este orden: 3 en el primero, 2 en el segundo y 1 en el tercero.",
            "Presiona ▶ y revisa que los números aparezcan en ese mismo orden en la Consola."
          ],
          tip: "Recuerda que para colocar números debes utilizar el bloque azul de la categoría Cálculos."
        },
        validar: (s) => s.length === 3 && Number(s[0]) === 3 && Number(s[1]) === 2 && Number(s[2]) === 1
      },
      {
        numero: 4,
        title: "Separador visual",
        desc: "Cuando mostramos varios mensajes, podemos colocar una línea para dividirlos y hacer que la información sea más fácil de leer. Esa línea se llama separador.",
        goal: "🎯 Reto: Muestra 'Inicio', después una línea separadora y finalmente 'Fin'.",
        pista: {
          categorias: ["Salida", "Texto"],
          bloques: [
            "Salida → enviar a salida (×2)",
            "Salida → ── imprimir separador ──",
            "Texto → bloque de texto (×2)"
          ],
          pasos: [
            "Coloca un bloque 'enviar a salida' con el texto 'Inicio'.",
            "Debajo conecta el bloque '── imprimir separador ──' de la categoría Salida.",
            "Termina conectando otro bloque 'enviar a salida' con el texto 'Fin'.",
            "Presiona ▶ para ver los mensajes y la línea separadora en la Consola."
          ],
          tip: "No necesitas escribir los guiones. Utiliza el bloque especial de separador."
        },
        validar: (s) => s.length === 3 && String(s[0]).trim() === "Inicio" && String(s[1]) === "──────────" && String(s[2]).trim() === "Fin"
      },
      {
        numero: 5,
        title: "Secuencia de movimientos",
        desc: "Neurobot también puede realizar movimientos siguiendo instrucciones. En este reto aprenderás a combinar dos movimientos para crear una pequeña secuencia: primero avanzará dos veces y después girará.",
        goal: "🎯 Reto: Ejecuta esta secuencia de movimientos: AVANZAR, AVANZAR y GIRAR.",
        pista: {
          categorias: ["Salida"],
          bloques: [
            "Salida → acción Neurobot: [AVANZAR] (×2)",
            "Salida → acción Neurobot: [GIRAR]"
          ],
          pasos: [
            "Abre la categoría Salida y arrastra tres bloques de 'acción Neurobot' al área de trabajo.",
            "En el primer bloque selecciona AVANZAR.",
            "En el segundo bloque también selecciona AVANZAR.",
            "En el tercer bloque selecciona GIRAR.",
            "Pulsa ▶ y observa la secuencia en la pestaña Neurobot."
          ],
          tip: "Utiliza únicamente los bloques de 'acción Neurobot' de la categoría Salida y respeta el orden solicitado."
        },
        validar: (s) => s.length === 3 && s[0] === "AVANZAR" && s[1] === "AVANZAR" && s[2] === "GIRAR"
      },
      {
        numero: 6,
        title: "Estados de Neurobot",
        desc: "Neurobot puede mostrar diferentes estados para indicar lo que está haciendo. En este reto cambiarás sus estados siguiendo un orden: primero estará en alerta, después ahorrará energía y finalmente volverá a su estado normal.",
        goal: "🎯 Reto: Envía las acciones en este orden: ALERTA, AHORRO y NORMAL.",
        pista: {
          categorias: ["Salida"],
          bloques: [
            "Salida → acción Neurobot: [ALERTA]",
            "Salida → acción Neurobot: [AHORRO]",
            "Salida → acción Neurobot: [NORMAL]"
          ],
          pasos: [
            "Arrastra tres bloques 'acción Neurobot' desde la categoría Salida.",
            "En el primer bloque selecciona ALERTA.",
            "En el segundo bloque selecciona AHORRO.",
            "En el tercer bloque selecciona NORMAL.",
            "Pulsa ▶ y comprueba que las tres acciones aparezcan en el orden solicitado."
          ],
          tip: "Revisa que los tres bloques estén conectados y que cada uno tenga seleccionada la acción correcta."
        },
        validar: (s) => s.length === 3 && s[0] === "ALERTA" && s[1] === "AHORRO" && s[2] === "NORMAL"
      },
      {
        numero: 7,
        title: "Agrega una nota a tu programa",
        desc: "Los programadores pueden escribir notas para explicar qué hace su programa. Estas notas sirven como recordatorios y ayudan a otras personas a comprender las instrucciones.",
        goal: "🎯 Reto: Agrega un bloque de nota y después envía el mensaje 'Listo' a la Consola.",
        pista: {
          categorias: ["Notas", "Salida", "Texto"],
          bloques: [
            "Notas → 📝 nota:",
            "Salida → enviar a salida",
            "Texto → bloque de texto"
          ],
          pasos: [
            "Abre la categoría Notas y arrastra el bloque amarillo '📝 nota:'.",
            "Escribe un comentario corto dentro de la nota. Por ejemplo: Mi programa.",
            "Debajo de la nota, conecta un bloque 'enviar a salida' con el texto 'Listo'.",
            "Pulsa ▶ y comprueba que en la Consola aparezca únicamente el mensaje 'Listo'."
          ],
          tip: "Si abres la pestaña Código JS, podrás observar que la nota aparece como un comentario que comienza con //."
        },
        validar: (s, code, memoria, sensores, blockTypes) => Array.isArray(blockTypes) && blockTypes.indexOf("nb_comentario") !== -1 && s.length === 1 && String(s[0]).trim() === "Listo"
      },
      {
        numero: 8,
        title: "Recorriendo dos lados",
        desc: "Imagina que Neurobot quiere recorrer dos lados de un cuadrado. Primero debe avanzar por un lado, girar en la esquina, avanzar por el segundo lado y volver a girar.",
        goal: "🎯 Reto: Ejecuta esta secuencia: AVANZAR, GIRAR, AVANZAR y GIRAR.",
        pista: {
          categorias: ["Salida"],
          bloques: [
            "Salida → acción Neurobot: [AVANZAR] (×2)",
            "Salida → acción Neurobot: [GIRAR] (×2)"
          ],
          pasos: [
            "Coloca cuatro bloques de 'acción Neurobot' uno debajo del otro.",
            "Configura el primer bloque en AVANZAR.",
            "Configura el segundo bloque en GIRAR.",
            "Configura el tercer bloque en AVANZAR y el cuarto en GIRAR.",
            "Pulsa ▶ y comprueba que las cuatro acciones aparezcan en el orden solicitado."
          ],
          tip: "Recuerda alternar los movimientos: AVANZAR, GIRAR, AVANZAR, GIRAR."
        },
        validar: (s) => s.length === 4 && s[0] === "AVANZAR" && s[1] === "GIRAR" && s[2] === "AVANZAR" && s[3] === "GIRAR"
      },
      {
        numero: 9,
        title: "Mensaje y dos pulsos",
        desc: "En un programa podemos combinar mensajes de texto con acciones de Neurobot. Primero mostraremos que está calibrando, después enviaremos dos pulsos y finalmente mostraremos que todo está listo.",
        goal: "🎯 Reto: Envía 'Calibrando', luego 'PULSO', después otro 'PULSO' y finalmente 'OK'.",
        pista: {
          categorias: ["Salida", "Texto"],
          bloques: [
            "Salida → enviar a salida (×2)",
            "Texto → bloque de texto (×2)",
            "Salida → acción Neurobot: [PULSO] (×2)"
          ],
          pasos: [
            "Primero coloca un bloque 'enviar a salida' con el texto 'Calibrando'.",
            "Debajo conecta dos bloques 'acción Neurobot' y selecciona PULSO en ambos.",
            "Termina con otro bloque 'enviar a salida' y escribe el texto 'OK'.",
            "Pulsa ▶ y comprueba que aparezcan las cuatro salidas en el orden solicitado."
          ],
          tip: "Respeta las mayúsculas: 'Calibrando' comienza con C mayúscula y 'OK' se escribe con ambas letras en mayúscula."
        },
        validar: (s) => s.length === 4 && String(s[0]).trim() === "Calibrando" && s[1] === "PULSO" && s[2] === "PULSO" && String(s[3]).trim() === "OK"
      },
      {
        numero: 10,
        title: "Desafío: Secuencia de despegue",
        desc: "¡Llegaste al desafío final del Tema 1! Ahora combinarás números, texto y un separador para crear una cuenta regresiva y simular el despegue de un cohete.",
        goal: "🎯 Reto: Muestra los números 3, 2 y 1; después el mensaje 'DESPEGUE' y termina con una línea separadora.",
        pista: {
          categorias: ["Salida", "Cálculos", "Texto"],
          bloques: [
            "Salida → enviar a salida (×4)",
            "Cálculos → número (×3)",
            "Texto → bloque de texto",
            "Salida → ── imprimir separador ──"
          ],
          pasos: [
            "Agrega tres bloques 'enviar a salida' con los números 3, 2 y 1, respetando ese orden.",
            "Debajo agrega otro bloque 'enviar a salida' y escribe el texto 'DESPEGUE' en mayúsculas.",
            "Termina conectando el bloque '── imprimir separador ──'.",
            "Pulsa ▶ y comprueba que aparezcan las cinco salidas en la Consola."
          ],
          tip: "El resultado debe tener exactamente cinco líneas: 3, 2, 1, DESPEGUE y el separador."
        },
        validar: (s) => s.length === 5 && Number(s[0]) === 3 && Number(s[1]) === 2 && Number(s[2]) === 1 && String(s[3]).trim() === "DESPEGUE" && String(s[4]) === "──────────"
      }
    ]
  },

  // =========================================================================
  // TEMA 2: CADENAS Y MENSAJES (10 retos)
  // =========================================================================
  {
    id: 2,
    nombre: "Cadenas y mensajes",
    niveles: [
      {
        numero: 1,
        title: "Primer mensaje de texto",
        desc: "En programación, a cualquier palabra o frase la llamamos 'cadena de texto'. Para trabajar con textos utilizamos un bloque especial que permite escribir palabras y mensajes.",
        goal: "🎯 Reto: Envía a la Consola el texto exacto: Sistema activo",
        pista: {
          categorias: ["Salida", "Texto"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → bloque de texto"
          ],
          pasos: [
            "Arrastra el bloque 'enviar a salida' desde la categoría Salida.",
            "Coloca un bloque de texto de la categoría Texto dentro de 'enviar a salida'.",
            "Escribe exactamente: Sistema activo. Recuerda que solo la S va en mayúscula.",
            "Presiona ▶ para comprobar el resultado."
          ],
          tip: "Fíjate que 'activo' debe escribirse completamente en minúsculas."
        },
        validar: (s) => s.length === 1 && String(s[0]).trim() === "Sistema activo"
      },
      {
        numero: 2,
        title: "Uniendo dos palabras",
        desc: "A veces queremos unir dos palabras para formar una frase, como si juntáramos dos piezas de un rompecabezas. Para hacerlo utilizamos el bloque 'crear texto con'.",
        goal: "🎯 Reto: Une 'Hola ' y 'Mundo' para mostrar exactamente: Hola Mundo",
        pista: {
          categorias: ["Salida", "Texto"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → crear texto con",
            "Texto → bloque de texto (×2)"
          ],
          pasos: [
            "Coloca un bloque 'enviar a salida' y dentro conecta 'crear texto con' de la categoría Texto.",
            "En la primera entrada escribe 'Hola ' (deja un espacio después de la palabra).",
            "En la segunda entrada escribe 'Mundo'.",
            "Pulsa ▶ y comprueba que aparezca 'Hola Mundo' con un espacio entre las dos palabras."
          ],
          tip: "Si olvidas el espacio después de 'Hola', el resultado será 'HolaMundo', con las palabras pegadas."
        },
        validar: (s) => s.length === 1 && String(s[0]) === "Hola Mundo"
      },
      {
        numero: 3,
        title: "Todo en mayúsculas",
        desc: "Cuando queremos destacar un mensaje, podemos convertir todas sus letras a mayúsculas. Para hacerlo utilizaremos el bloque 'a MAYÚSCULAS'.",
        goal: "🎯 Reto: Convierte el texto 'neurobot' a mayúsculas para obtener: NEUROBOT",
        pista: {
          categorias: ["Salida", "Texto"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → a MAYÚSCULAS",
            "Texto → bloque de texto"
          ],
          pasos: [
            "Coloca un bloque 'enviar a salida' y dentro conecta el bloque 'a MAYÚSCULAS' de la categoría Texto.",
            "Dentro de ese bloque coloca un bloque de texto y escribe 'neurobot' en minúsculas.",
            "Pulsa ▶ y observa cómo Neurobot transforma todas las letras en mayúsculas."
          ],
          tip: "Revisa que el bloque esté configurado en 'a MAYÚSCULAS'."
        },
        validar: (s) => s.length === 1 && String(s[0]).trim() === "NEUROBOT"
      },
      {
        numero: 4,
        title: "Todo en minúsculas",
        desc: "También podemos convertir un texto que está en mayúsculas para que todas sus letras aparezcan en minúsculas. En este reto transformarás la palabra ALERTA.",
        goal: "🎯 Reto: Convierte el texto 'ALERTA' a minúsculas para obtener: alerta",
        pista: {
          categorias: ["Salida", "Texto"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → a minúsculas",
            "Texto → bloque de texto"
          ],
          pasos: [
            "Coloca un bloque 'enviar a salida' y dentro conecta el bloque de transformación de texto de la categoría Texto.",
            "Abre su lista desplegable y selecciona 'a minúsculas'.",
            "Coloca un bloque de texto con la palabra 'ALERTA' dentro de la operación.",
            "Pulsa ▶ y comprueba que el resultado sea 'alerta'."
          ],
          tip: "Asegúrate de que la operación seleccionada sea 'a minúsculas' y no 'a MAYÚSCULAS'."
        },
        validar: (s) => s.length === 1 && String(s[0]).trim() === "alerta"
      },
      {
        numero: 5,
        title: "Longitud de un texto",
        desc: "El bloque 'longitud de' permite contar cuántos caracteres tiene una palabra o frase. Es como contar sus letras una por una.",
        goal: "🎯 Reto: Calcula y muestra la cantidad de caracteres de la palabra 'Algoritmo'. El resultado debe ser 9.",
        pista: {
          categorias: ["Salida", "Texto"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → longitud de",
            "Texto → bloque de texto"
          ],
          pasos: [
            "Coloca un bloque 'enviar a salida' y dentro conecta el bloque 'longitud de' de la categoría Texto.",
            "Dentro de 'longitud de' coloca un bloque de texto con la palabra 'Algoritmo'.",
            "Pulsa ▶ y comprueba que aparezca el número 9."
          ],
          tip: "No escribas el número 9 directamente. Utiliza el bloque para que Neurobot cuente los caracteres."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 9
      },
      {
        numero: 6,
        title: "Limpiando espacios",
        desc: "A veces escribimos una palabra dejando espacios en blanco antes o después de ella. El bloque 'recortar espacios' permite quitar esos espacios para dejar el texto limpio.",
        goal: "🎯 Reto: Quita los espacios de antes y después del texto '  Robot  ' para mostrar exactamente: Robot",
        pista: {
          categorias: ["Salida", "Texto"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → recortar espacios de ambos lados",
            "Texto → bloque de texto"
          ],
          pasos: [
            "Coloca un bloque 'enviar a salida' y dentro conecta 'recortar espacios de ambos lados' de la categoría Texto.",
            "Dentro de ese bloque coloca un texto con dos espacios antes y dos espacios después de la palabra Robot: '  Robot  '.",
            "Pulsa ▶ y observa que los espacios desaparezcan."
          ],
          tip: "Comprueba que la opción seleccionada sea 'de ambos lados'."
        },
        validar: (s) => s.length === 1 && String(s[0]) === "Robot"
      },
      {
        numero: 7,
        title: "¿El texto está vacío?",
        desc: "Un texto está vacío cuando no contiene ninguna letra, número ni espacio. El bloque 'está vacío' permite comprobar si hay algo escrito o si el texto no contiene ningún carácter.",
        goal: "🎯 Reto: Comprueba si un texto sin contenido está vacío y muestra el resultado.",
        pista: {
          categorias: ["Salida", "Texto"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → está vacío",
            "Texto → bloque de texto (sin nada escrito)"
          ],
          pasos: [
            "Coloca un bloque 'enviar a salida' y dentro conecta el bloque 'está vacío' de la categoría Texto.",
            "Dentro de ese bloque coloca un bloque de texto y borra todo su contenido para dejarlo completamente vacío.",
            "Pulsa ▶ y comprueba que el resultado sea true (verdadero)."
          ],
          tip: "No dejes letras, números ni espacios dentro del bloque de texto. Debe quedar completamente vacío."
        },
        validar: (s) => s.length === 1 && s[0] === true
      },
      {
        numero: 8,
        title: "Saludo y cantidad de letras",
        desc: "Ahora combinarás dos operaciones: escribir un mensaje y calcular cuántas letras tiene una palabra. Neurobot contará los caracteres de 'Peru' y los unirá con el mensaje.",
        goal: "🎯 Reto: Utiliza la longitud de 'Peru' para mostrar exactamente: Letras: 4",
        pista: {
          categorias: ["Salida", "Texto"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → crear texto con",
            "Texto → bloque de texto (×2)",
            "Texto → longitud de"
          ],
          pasos: [
            "Coloca un bloque 'enviar a salida' y dentro conecta 'crear texto con'.",
            "En la primera entrada escribe 'Letras: ' (deja un espacio después de los dos puntos).",
            "En la segunda entrada coloca el bloque 'longitud de' y dentro escribe 'Peru'.",
            "Pulsa ▶ y comprueba que aparezca 'Letras: 4'."
          ],
          tip: "Revisa que el mensaje tenga los dos puntos y un espacio después de ellos."
        },
        validar: (s) => s.length === 1 && String(s[0]).trim() === "Letras: 4"
      },
      {
        numero: 9,
        title: "Etiqueta de estado",
        desc: "Los robots pueden mostrar mensajes cortos para indicar su estado. En este reto crearás la etiqueta 'ESTADO: OK', convirtiendo la palabra 'ok' a mayúsculas.",
        goal: "🎯 Reto: Muestra exactamente: ESTADO: OK, convirtiendo 'ok' a mayúsculas.",
        pista: {
          categorias: ["Salida", "Texto"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → crear texto con",
            "Texto → bloque de texto (×2)",
            "Texto → a MAYÚSCULAS"
          ],
          pasos: [
            "Coloca un bloque 'enviar a salida' y dentro conecta 'crear texto con'.",
            "En la primera entrada escribe 'ESTADO: ' (deja un espacio después de los dos puntos).",
            "En la segunda entrada coloca el bloque 'a MAYÚSCULAS' y dentro escribe 'ok'.",
            "Pulsa ▶ y comprueba que aparezca 'ESTADO: OK'."
          ],
          tip: "Escribe ESTADO completamente en mayúsculas y deja un espacio después de los dos puntos."
        },
        validar: (s) => s.length === 1 && String(s[0]).trim() === "ESTADO: OK"
      },
      {
        numero: 10,
        title: "Desafío: Mensaje limpio y en mayúsculas",
        desc: "¡Llegaste al desafío final del Tema 2! Combinarás dos operaciones de texto: primero quitarás los espacios sobrantes y después convertirás todas las letras a mayúsculas.",
        goal: "🎯 Reto: Quita los espacios de '  listo  ' y convierte la palabra a mayúsculas para obtener: LISTO",
        pista: {
          categorias: ["Salida", "Texto"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → a MAYÚSCULAS",
            "Texto → recortar espacios de ambos lados",
            "Texto → bloque de texto"
          ],
          pasos: [
            "Coloca un bloque 'enviar a salida' y dentro conecta 'a MAYÚSCULAS'.",
            "Dentro de 'a MAYÚSCULAS', conecta el bloque 'recortar espacios de ambos lados'.",
            "Dentro de este último bloque coloca un texto con dos espacios antes y dos espacios después de la palabra listo: '  listo  '.",
            "Pulsa ▶ y comprueba que aparezca exactamente LISTO."
          ],
          tip: "Las operaciones trabajan desde adentro hacia afuera: primero se quitan los espacios y después se convierten las letras a mayúsculas."
        },
        validar: (s) => s.length === 1 && String(s[0]) === "LISTO"
      }
    ]
  },

  // =========================================================================
  // TEMA 3: ARITMÉTICA ELEMENTAL (10 retos)
  // =========================================================================
  {
    id: 3,
    nombre: "Aritmética elemental",
    niveles: [
      {
        numero: 1,
        title: "Suma de energía",
        desc: "Neurobot también puede resolver operaciones matemáticas. En este reto utilizarás el bloque de suma (+) para juntar dos cantidades de energía y calcular el total.",
        goal: "🎯 Reto: Calcula e imprime 25 + 75. El resultado esperado es 100.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → [ ] + [ ]",
            "Cálculos → número (×2)"
          ],
          pasos: [
            "Coloca el bloque 'enviar a salida' de la categoría Salida.",
            "Dentro conecta el bloque de suma (+) de la categoría Cálculos.",
            "Escribe 25 en la primera entrada y 75 en la segunda.",
            "Pulsa ▶ para comprobar que aparezca 100 en la Consola."
          ],
          tip: "No escribas 100 directamente. Utiliza el bloque de suma para que Neurobot realice el cálculo."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 100
      },
      {
        numero: 2,
        title: "Consumo de batería",
        desc: "Cuando un robot realiza movimientos o enciende sus luces, consume energía. Si tiene 100 unidades de batería y gasta 37, podemos utilizar una resta para calcular cuánta energía le queda.",
        goal: "🎯 Reto: Calcula cuánta batería queda después de restar 37 a 100. El resultado esperado es 63.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → [ ] - [ ]",
            "Cálculos → número (×2)"
          ],
          pasos: [
            "Coloca el bloque 'enviar a salida' y dentro conecta el bloque de operación matemática de Cálculos.",
            "Abre la lista de operaciones y selecciona el signo de resta (-).",
            "Escribe 100 en la primera entrada y 37 en la segunda.",
            "Pulsa ▶ y comprueba que el resultado sea 63."
          ],
          tip: "En esta resta, 100 debe estar primero porque es la cantidad inicial de batería."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 63
      },
      {
        numero: 3,
        title: "Suma de tres sensores",
        desc: "Podemos colocar una suma dentro de otra suma para calcular el total de varias cantidades. En este reto sumarás tres valores, como si estuvieras reuniendo las lecturas de tres sensores.",
        goal: "🎯 Reto: Calcula e imprime 10 + 20 + 35. El resultado esperado es 65.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → [ ] + [ ] (×2)",
            "Cálculos → número (×3)"
          ],
          pasos: [
            "Coloca el bloque 'enviar a salida' y dentro conecta una operación de suma (+).",
            "En la primera entrada de la suma grande coloca otra suma (+) con los números 10 y 20.",
            "En la segunda entrada de la suma grande coloca el número 35.",
            "Pulsa ▶ para comprobar que aparezca 65 en la Consola."
          ],
          tip: "Primero se calcula 10 + 20 = 30. Después se suma 30 + 35 para obtener 65."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 65
      },
      {
        numero: 4,
        title: "Potencia al cuadrado",
        desc: "Elevar un número al cuadrado significa multiplicarlo por sí mismo. Por ejemplo, 6 al cuadrado es 6 × 6. En este reto utilizarás la operación de potencia (^).",
        goal: "🎯 Reto: Calcula 6 elevado a la 2. El resultado esperado es 36.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → [ ] ^ [ ]",
            "Cálculos → número (×2)"
          ],
          pasos: [
            "Coloca el bloque de operación matemática de Cálculos dentro de 'enviar a salida'.",
            "Abre la lista de operaciones y selecciona '^' (potencia).",
            "Escribe 6 en la primera entrada y 2 en la segunda.",
            "Pulsa ▶ y comprueba que aparezca 36."
          ],
          tip: "Recuerda: 6 elevado a la 2 significa multiplicar 6 × 6."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 36
      },
      {
        numero: 5,
        title: "Raíz cuadrada",
        desc: "La raíz cuadrada nos permite descubrir qué número, multiplicado por sí mismo, da como resultado otro número. Por ejemplo, 9 × 9 = 81, por eso la raíz cuadrada de 81 es 9.",
        goal: "🎯 Reto: Calcula la raíz cuadrada de 81. El resultado esperado es 9.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → raíz cuadrada [ ]",
            "Cálculos → número"
          ],
          pasos: [
            "Coloca el bloque 'enviar a salida' y dentro conecta el bloque 'raíz cuadrada' de Cálculos.",
            "Coloca el número 81 dentro de la operación.",
            "Pulsa ▶ y comprueba que el resultado sea 9."
          ],
          tip: "Piensa qué número multiplicado por sí mismo da 81. Ese número es 9."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 9
      },
      {
        numero: 6,
        title: "Redondeando decimales",
        desc: "Algunos números tienen una parte decimal, como 7.6. El bloque 'redondear' permite convertirlos al número entero más cercano. En este caso, 7.6 está más cerca de 8 que de 7.",
        goal: "🎯 Reto: Redondea el número 7.6 al entero más cercano. El resultado esperado es 8.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → redondear [ ]",
            "Cálculos → número"
          ],
          pasos: [
            "Coloca el bloque 'enviar a salida' y dentro conecta el bloque 'redondear' de Cálculos.",
            "Escribe 7.6 dentro de la operación. Utiliza un punto para separar los decimales.",
            "Pulsa ▶ y comprueba que aparezca 8 en la Consola."
          ],
          tip: "Cuando la parte decimal es 0.5 o mayor, el número se redondea hacia el entero siguiente."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 8
      },
      {
        numero: 7,
        title: "Valor absoluto",
        desc: "El valor absoluto permite conocer la distancia de un número al cero. Por eso, el valor absoluto de un número negativo se muestra como un número positivo. Por ejemplo, el valor absoluto de -42 es 42.",
        goal: "🎯 Reto: Calcula el valor absoluto de -42. El resultado esperado es 42.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → absoluto [ ]",
            "Cálculos → número"
          ],
          pasos: [
            "Coloca el bloque 'enviar a salida' y dentro conecta el bloque de operación matemática de Cálculos.",
            "Abre la lista de operaciones y selecciona 'absoluto'.",
            "Coloca el número -42 dentro de la operación.",
            "Pulsa ▶ y comprueba que el resultado sea 42."
          ],
          tip: "El valor absoluto de -42 es 42. El resultado no lleva el signo menos."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 42
      },
      {
        numero: 8,
        title: "Limitar un número",
        desc: "A veces necesitamos que un número se mantenga dentro de ciertos límites. Por ejemplo, si permitimos valores entre 0 y 100, cualquier número mayor que 100 se ajustará a 100 y cualquier número menor que 0 se ajustará a 0.",
        goal: "🎯 Reto: Limita el número 150 entre un mínimo de 0 y un máximo de 100. El resultado esperado es 100.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → limitar [ ] entre bajo [ ] y alto [ ]",
            "Cálculos → número (×3)"
          ],
          pasos: [
            "Arrastra el bloque 'limitar' de la categoría Cálculos y colócalo dentro de 'enviar a salida'.",
            "En la primera entrada escribe 150, que es el número que deseas limitar.",
            "En la entrada 'bajo' escribe 0 y en la entrada 'alto' escribe 100.",
            "Pulsa ▶ y comprueba que el resultado sea 100."
          ],
          tip: "Recuerda el orden de los valores: primero 150, después el límite inferior 0 y finalmente el límite superior 100."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 100
      },
      {
        numero: 9,
        title: "Balance de carga",
        desc: "Ahora combinarás dos operaciones matemáticas para calcular la energía que queda después de cargar y gastar batería. Primero sumarás 80 y 40, y después restarás 25 al resultado.",
        goal: "🎯 Reto: Calcula (80 + 40) - 25. El resultado esperado es 95.",
        pista: {
          categorias: ["Salida", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Cálculos → [ ] - [ ]",
            "Cálculos → [ ] + [ ]",
            "Cálculos → número (×3)"
          ],
          pasos: [
            "Coloca una operación de resta (-) dentro de 'enviar a salida'.",
            "En la primera entrada de la resta coloca una operación de suma (+) con los números 80 y 40.",
            "En la segunda entrada de la resta coloca el número 25.",
            "Pulsa ▶ y comprueba que aparezca 95."
          ],
          tip: "Primero suma 80 + 40 = 120. Después resta 120 - 25 = 95."
        },
        validar: (s) => s.length === 1 && Number(s[0]) === 95
      },
      {
        numero: 10,
        title: "Desafío: Etiqueta y cálculo",
        desc: "¡Llegaste al desafío final del Tema 3! En este reto combinarás textos y operaciones matemáticas para mostrar un mensaje acompañado de un resultado calculado por Neurobot.",
        goal: "🎯 Reto: Utiliza 'crear texto con' para mostrar exactamente: Total: 50. Debes obtener el resultado sumando 18 + 32.",
        pista: {
          categorias: ["Salida", "Texto", "Cálculos"],
          bloques: [
            "Salida → enviar a salida",
            "Texto → crear texto con",
            "Texto → bloque de texto",
            "Cálculos → [ ] + [ ]"
          ],
          pasos: [
            "Coloca un bloque 'enviar a salida' y dentro conecta 'crear texto con'.",
            "En la primera entrada escribe 'Total: ' (deja un espacio después de los dos puntos).",
            "En la segunda entrada coloca una operación de suma (+) con los números 18 y 32.",
            "Pulsa ▶ y comprueba que aparezca exactamente 'Total: 50'."
          ],
          tip: "No olvides dejar un espacio después de los dos puntos en el texto 'Total: '."
        },
        validar: (s) => s.length === 1 && String(s[0]).trim() === "Total: 50"
      }
    ]
  }
);