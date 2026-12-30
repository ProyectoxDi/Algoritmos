"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const progress = require("../js/learning-progress.js");

const keys = ["T1-N1", "T1-N2"];
const malformed = [
  null,
  undefined,
  "not-json-state",
  42,
  [],
  { version: 2, completed: "T1-N1", challenges: [] },
  { version: 1, completed: ["T1-N1"], challenges: { "T1-N1": { attempts: 50 } } }
];
for (const raw of malformed) {
  const normalized = progress.normalize(raw, keys);
  assert.equal(normalized.version, 2);
  assert.ok(Array.isArray(normalized.completed));
  assert.equal(Object.getPrototypeOf(normalized.challenges), null);
}
console.log("learning-privacy: payloads ausentes, inválidos y de versión antigua normalizados");

const hostile = JSON.parse('{"version":2,"completed":["T1-N1","T1-N1","unknown"],"challenges":{"T1-N1":{"attempts":999999999,"passedAttempts":999999999,"lastOutcome":"forged","extra":"private"},"__proto__":{"attempts":8,"passedAttempts":8,"lastOutcome":"passed"},"unknown":{"attempts":7,"passedAttempts":7,"lastOutcome":"passed"}}}');
const safe = progress.normalize(hostile, keys);
assert.deepEqual(safe.completed, ["T1-N1"]);
assert.deepEqual(safe.challenges["T1-N1"], {
  attempts: 1000000,
  passedAttempts: 1000000,
  lastOutcome: null
});
assert.equal(Object.keys(safe.challenges).length, 1);
assert.deepEqual(Object.keys(safe.challenges["T1-N1"]).sort(), ["attempts", "lastOutcome", "passedAttempts"]);
assert.equal(Object.prototype.polluted, undefined);
console.log("learning-privacy: claves desconocidas, propiedades extra y valores manipulados filtrados");

const capped = progress.recordAttempt(safe, "T1-N1", "needs-review", keys);
assert.equal(capped.challenges["T1-N1"].attempts, 1000000);
assert.equal(capped.challenges["T1-N1"].passedAttempts, 1000000);
assert.equal(capped.challenges["T1-N1"].lastOutcome, "needs-review");

const source = fs.readFileSync(require.resolve("../js/learning-progress.js"), "utf8");
for (const forbidden of ["fetch(", "XMLHttpRequest", "sendBeacon", "WebSocket", "document.cookie"]) {
  assert.equal(source.includes(forbidden), false, "El módulo local no debe usar " + forbidden);
}
const course = fs.readFileSync(require.resolve("../curso.html"), "utf8");
assert.match(course, /localStorage\.setItem\(PROGRESS_STORAGE_KEY, JSON\.stringify\(evidenciaAprendizaje\)\)/);
assert.match(course, /const PROGRESS_STORAGE_KEY = ['"]neurobot-progress-v1['"]/);
assert.equal(/localStorage\.setItem\([^,]+,\s*JSON\.stringify\(\{[^}]*?(?:code|xml|salidas|identificador)/i.test(course), false);

console.log("learning-privacy: 15/15 comprobaciones de resiliencia y minimización de datos aprobadas");
console.log("Alcance: contrato del progreso local y superficie estática; no es una auditoría de privacidad independiente ni prueba de red completa.");
