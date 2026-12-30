"use strict";
const assert = require("node:assert/strict");
const progress = require("../js/learning-progress.js");

const keys = ["T1-N1", "T1-N2", "T2-N1"];
const migrated = progress.normalize({ version: 1, completed: ["T1-N1", "unknown"] }, keys);
assert.deepEqual(migrated.completed, ["T1-N1"]);
assert.equal(Object.keys(migrated.challenges).length, 0);
assert.equal(progress.summary(migrated, keys).attempts, 0, "La migración no debe inventar intentos históricos");

let state = progress.recordAttempt(migrated, "T1-N2", "needs-review", keys);
state = progress.recordAttempt(state, "T1-N2", "execution-error", keys);
state = progress.recordAttempt(state, "T1-N2", "passed", keys);
assert.deepEqual(state.challenges["T1-N2"], { attempts: 3, passedAttempts: 1, lastOutcome: "passed" });
assert.ok(state.completed.includes("T1-N2"));
assert.equal(progress.summary(state, keys).attempts, 3);
assert.equal(progress.summary(state, keys).passedAttempts, 1);
assert.equal(progress.summary(state, keys).completed, 2);

const sanitized = progress.normalize({
  version: 2,
  completed: ["T2-N1", "forged"],
  challenges: {
    "T2-N1": { attempts: 8, passedAttempts: 12, lastOutcome: "unknown" },
    forged: { attempts: 999, passedAttempts: 999, lastOutcome: "passed" }
  }
}, keys);
assert.deepEqual(sanitized.completed, ["T2-N1"]);
assert.deepEqual(sanitized.challenges["T2-N1"], { attempts: 8, passedAttempts: 8, lastOutcome: null });
assert.equal(Object.keys(sanitized.challenges).length, 1);
assert.throws(() => progress.recordAttempt(state, "unknown", "passed", keys), /Reto desconocido/);
assert.throws(() => progress.recordAttempt(state, "T1-N1", "invented", keys), /Resultado de intento/);

console.log("learning-progress: 13/13 comprobaciones aprobadas");
console.log("Alcance: migración v1, normalización, registro local de intentos y resumen; no mide dominio ni aprendizaje.");
