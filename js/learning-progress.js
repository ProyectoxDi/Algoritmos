(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.NeuRobotLearningProgress = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const OUTCOMES = new Set(["passed", "needs-review", "execution-error"]);

  function normalize(raw, knownKeys) {
    const known = new Set(knownKeys);
    const completed = Array.isArray(raw && raw.completed)
      ? Array.from(new Set(raw.completed.filter(key => typeof key === "string" && known.has(key))))
      : [];
    const challenges = Object.create(null);

    if (raw && raw.version === 2 && raw.challenges && typeof raw.challenges === "object" && !Array.isArray(raw.challenges)) {
      Object.keys(raw.challenges).forEach(key => {
        if (!known.has(key)) return;
        const item = raw.challenges[key];
        if (!item || typeof item !== "object") return;
        const attempts = Number.isSafeInteger(item.attempts) && item.attempts >= 0 ? Math.min(item.attempts, 1000000) : 0;
        const passedAttempts = Number.isSafeInteger(item.passedAttempts) && item.passedAttempts >= 0
          ? Math.min(item.passedAttempts, attempts)
          : 0;
        challenges[key] = {
          attempts,
          passedAttempts,
          lastOutcome: OUTCOMES.has(item.lastOutcome) ? item.lastOutcome : null
        };
      });
    }

    // Version 1 stored only completed keys. Preserve them without inventing attempt counts.
    return { version: 2, completed, challenges };
  }

  function recordAttempt(state, key, outcome, knownKeys) {
    if (!new Set(knownKeys).has(key)) throw new Error("Reto desconocido.");
    if (!OUTCOMES.has(outcome)) throw new Error("Resultado de intento no permitido.");

    const next = normalize(state, knownKeys);
    const previous = next.challenges[key] || { attempts: 0, passedAttempts: 0, lastOutcome: null };
    next.challenges[key] = {
      attempts: Math.min(previous.attempts + 1, 1000000),
      passedAttempts: Math.min(previous.passedAttempts + (outcome === "passed" ? 1 : 0), 1000000),
      lastOutcome: outcome
    };
    if (outcome === "passed" && !next.completed.includes(key)) next.completed.push(key);
    return next;
  }

  function summary(state, knownKeys) {
    const normalized = normalize(state, knownKeys);
    return Object.keys(normalized.challenges).reduce((total, key) => {
      total.attempts += normalized.challenges[key].attempts;
      total.passedAttempts += normalized.challenges[key].passedAttempts;
      return total;
    }, { attempts: 0, passedAttempts: 0, completed: normalized.completed.length });
  }

  return { normalize, recordAttempt, summary };
});
