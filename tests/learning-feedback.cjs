"use strict";
const assert = require("node:assert/strict");
const feedback = require("../js/learning-feedback.js");

const challenge = {
  goal: "Muestra el total en la salida.",
  pista: { pasos: ["Comprueba la entrada.", "Revisa la operación."], tip: "Prueba con un valor pequeño." }
};
const review = feedback.build(challenge, "needs-review");
assert.equal(review.title, "Vamos a revisar el resultado");
assert.ok(review.message.includes("no coincide"));
assert.ok(review.steps[0].includes("Muestra el total"));
assert.equal(review.steps.length, 4);

const loop = feedback.build(challenge, "execution-error", "step_limit");
assert.ok(loop.message.includes("límite de pasos"));
assert.equal(loop.steps.length, 4);
assert.ok(feedback.build(challenge, "execution-error", "timeout").message.includes("demasiado"));
assert.ok(feedback.build(challenge, "execution-error", "runtime_error").message.includes("error"));
assert.ok(feedback.build(challenge, "execution-error", "syntax_error").message.includes("interpretar"));
assert.ok(feedback.build(challenge, "execution-error", "memory_limit").message.includes("memoria"));
assert.ok(feedback.build(challenge, "execution-error", "output_limit").message.includes("salidas"));
assert.ok(feedback.build(challenge, "execution-error", "invalid_data").message.includes("dato"));
assert.ok(feedback.build(challenge, "execution-error", "worker-error").message.includes("inesperado"));
assert.ok(feedback.build(null, "needs-review").steps.length === 0);
assert.ok(feedback.build(challenge, "other").message.includes("objetivo"));

console.log("learning-feedback: 12/12 comprobaciones aprobadas");
console.log("Alcance: mensajes y pistas contextuales; no evalúa ni modifica la corrección del programa.");
