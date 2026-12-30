(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.NeurobotLearningFeedback = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  function build(challenge, outcome, detail) {
    const steps = challenge && challenge.pista && Array.isArray(challenge.pista.pasos)
      ? challenge.pista.pasos.filter(step => typeof step === "string" && step.trim()).slice(0, 3)
      : [];
    const tip = challenge && challenge.pista && typeof challenge.pista.tip === "string"
      ? challenge.pista.tip.trim()
      : "";
    const goal = challenge && typeof challenge.goal === "string" ? challenge.goal.trim() : "";

    if (outcome === "needs-review") {
      return {
        title: "Vamos a revisar el resultado",
        message: "El programa se ejecutó, pero su resultado todavía no coincide con el objetivo del reto. Esto no significa que debas usar una única combinación de bloques: revisa qué resultado se espera y prueba otra forma de conseguirlo.",
        steps: [...(goal ? ["Vuelve a leer el objetivo: " + goal] : []), ...steps, ...(tip ? [tip] : [])].slice(0, 5)
      };
    }

    if (outcome === "execution-error") {
      const reasons = {
        syntax_error: "El motor no pudo interpretar alguna instrucción generada. Revisa las conexiones y los valores de los bloques.",
        runtime_error: "Una operación produjo un error durante la ejecución. Revisa los datos que recibe cada bloque y el orden de las operaciones.",
        step_limit: "El programa alcanzó el límite de pasos. Comprueba si algún bucle puede repetirse más veces de las necesarias.",
        timeout: "La ejecución tardó demasiado. Revisa los bucles y simplifica los pasos que no sean necesarios.",
        memory_limit: "El programa superó el límite de memoria. Comprueba si estás creando o guardando datos repetidamente.",
        output_limit: "El programa generó demasiadas salidas. Revisa si una instrucción de salida está dentro de un bucle.",
        cancelled: "La ejecución se canceló antes de terminar. Puedes volver a ejecutarla cuando el espacio de trabajo esté listo.",
        invalid_data: "El programa produjo un dato que el motor no admite. Revisa los valores y las operaciones que los generan.",
        "worker-error": "El motor seguro encontró un problema inesperado. Vuelve a intentarlo; si continúa, informa del error al docente."
      };
      return {
        title: "La ejecución necesita una revisión",
        message: reasons[detail] || "El programa no pudo terminar. Revisa las conexiones, los valores y el orden de las instrucciones antes de volver a ejecutarlo.",
        steps: [...(goal ? ["Ten presente el objetivo del reto: " + goal] : []), ...steps, ...(tip ? [tip] : [])].slice(0, 5)
      };
    }

    return {
      title: "Revisa el reto",
      message: "Consulta el objetivo y las pistas antes de volver a intentarlo.",
      steps: steps.slice(0, 3)
    };
  }

  return { build };
});
