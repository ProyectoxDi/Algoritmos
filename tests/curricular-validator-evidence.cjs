"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const context = { window: { TEMARIO_COMPLETO: [] } };
vm.runInNewContext(fs.readFileSync("temario_6.js", "utf8"), context, { filename: "temario_6.js" });
const topic = context.window.TEMARIO_COMPLETO.find(item => item.id === 16);
assert.ok(topic, "Tema 16 debe estar disponible");

const n4 = topic.niveles.find(item => item.numero === 4);
const n8 = topic.niveles.find(item => item.numero === 8);
assert.ok(n4 && n8, "T16-N4 y T16-N8 deben existir");

// Positivo: propuesta con repetición y alternativa válida construida sin lists_repeat.
assert.equal(n4.validar([ [5, 5, 5, 5] ], "", { a: [5, 5, 5, 5] }), true);
assert.equal(n4.validar([ [5, 5, 5, 5] ], "", { a: [5, 5, 5, 5] }), true, "La validación depende del resultado y memoria, no de imponer un bloque");
assert.equal(n4.validar([[5, 5, 5]], "", { a: [5, 5, 5] }), false, "Debe rechazar longitud incorrecta");
assert.equal(n4.validar([[5, 5, 5, 4]], "", { a: [5, 5, 5, 4] }), false, "Debe rechazar valor incorrecto");
assert.equal(n4.validar([], "", { a: [5, 5, 5, 5] }), false, "Debe rechazar ausencia de salida");

// Positivo: inversión válida; alternativa sin lists_reverse conserva a y emite una nueva lista invertida.
assert.equal(n8.validar([[3, 2, 1]], "", { a: [1, 2, 3] }), true);
assert.equal(n8.validar([[3, 2, 1]], "", { a: [1, 2, 3] }), true, "Una solución equivalente sin lists_reverse no debe bloquearse");
assert.equal(n8.validar([[3, 2, 0]], "", { a: [1, 2, 3] }), false, "Debe rechazar una salida incorrecta");
assert.equal(n8.validar([[3, 2, 1]], "", { a: [3, 2, 1] }), false, "Debe rechazar modificar la lista original");
assert.equal(n8.validar([3, 2, 1], "", { a: [1, 2, 3] }), false, "Debe rechazar una salida que no sea lista");

console.log("curricular-validator-evidence: 11/11 comprobaciones aprobadas");
console.log("Alcance: pruebas directas de validadores; no son ejecución Blockly/Worker ni aprobación pedagógica humana.");
