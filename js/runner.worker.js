/* NEUROBOT secure execution worker.
 * Student programs are interpreted and never evaluated by the browser engine.
 */
importScripts("../vendor/js-interpreter/acorn_interpreter.js");

var LIMITS = {
  maxSteps: 100000,
  maxTimeMs: 2000,
  chunkSteps: 1000,
  memoryBytes: 8 * 1024 * 1024,
  memoryCheckEvery: 25,
  maxCodeChars: 100000,
  maxOutputs: 500,
  maxOutputChars: 4096,
  maxArrayItems: 1000,
  maxObjectKeys: 100
};

var activeRun = null;
var MEMORY_KEYS = ["a", "b", "energia", "contador", "suma", "resultado"];
var SENSOR_VALUES = { bateria: 15, temperatura: 28, distancia: 40 };

function sendResult(runId, status, extra) {
  var payload = { type: "RESULT", runId: runId, status: status };
  if (extra) {
    Object.keys(extra).forEach(function(key) {
      payload[key] = extra[key];
    });
  }
  self.postMessage(payload);
}

function sanitizeData(value, depth, seen) {
  if (value === null || typeof value === "boolean") return value;

  if (typeof value === "string") {
    if (value.length > LIMITS.maxOutputChars) {
      throw new Error("Texto demasiado grande.");
    }
    return value;
  }

  if (typeof value === "number") {
    if (!isFinite(value)) throw new Error("Número no finito.");
    return value;
  }

  if (depth > 5 || typeof value !== "object") {
    throw new Error("Tipo o profundidad no permitidos.");
  }

  if (seen.has(value)) throw new Error("Referencia circular.");
  seen.add(value);

  var result;
  if (Array.isArray(value)) {
    if (value.length > LIMITS.maxArrayItems) {
      throw new Error("Lista demasiado grande.");
    }
    result = value.map(function(item) {
      return sanitizeData(item, depth + 1, seen);
    });
  } else {
    var keys = Object.keys(value);
    if (keys.length > LIMITS.maxObjectKeys) {
      throw new Error("Objeto demasiado grande.");
    }
    result = Object.create(null);
    keys.forEach(function(key) {
      if (key !== "__proto__" && key !== "prototype" && key !== "constructor") {
        result[key] = sanitizeData(value[key], depth + 1, seen);
      }
    });
  }

  seen.delete(value);
  return result;
}

/* Approximate interpreter-state size. This is a guard, not heap accounting. */
function estimateMemoryBytes(root, limit) {
  var pending = [root];
  var seen = new WeakSet();
  var bytes = 0;
  var visited = 0;

  while (pending.length) {
    var value = pending.pop();
    visited++;
    if (visited > 30000) return limit + 1;

    bytes += 8;
    if (typeof value === "string") {
      bytes += value.length * 2;
    } else if (value && typeof value === "object") {
      if (seen.has(value)) continue;
      seen.add(value);

      var keys = Object.keys(value);
      if (keys.length > 10000) return limit + 1;
      bytes += keys.length * 8;

      for (var i = 0; i < keys.length; i++) {
        pending.push(keys[i]);
        pending.push(value[keys[i]]);
      }
    }

    if (bytes > limit) return bytes;
  }

  return bytes;
}

function createInterpreter(code, outputs) {
  var memoryObject = null;

  var interpreter = new Interpreter(code, function(vm, globalObject) {
    memoryObject = vm.nativeToPseudo({});
    vm.setProperty(globalObject, "memoria", memoryObject);
    vm.setProperty(globalObject, "sensores", vm.nativeToPseudo(SENSOR_VALUES));

    var send = function(value) {
      var clean = sanitizeData(vm.pseudoToNative(value), 0, new WeakSet());

      if (outputs.length >= LIMITS.maxOutputs) {
        throw new Error("Se superó el límite de salidas.");
      }

      if (JSON.stringify(clean).length > LIMITS.maxOutputChars) {
        throw new Error("Salida demasiado grande.");
      }

      outputs.push(clean);
    };

    vm.setProperty(globalObject, "enviar", vm.createNativeFunction(send));
  });

  return { interpreter: interpreter, memoryObject: memoryObject };
}

function snapshotMemory(vm, memoryObject) {
  var result = Object.create(null);

  MEMORY_KEYS.forEach(function(key) {
    var value = vm.pseudoToNative(vm.getProperty(memoryObject, key));
    if (typeof value !== "undefined") {
      result[key] = sanitizeData(value, 0, new WeakSet());
    }
  });

  return result;
}

function runJob(message) {
  var runId = message.runId;

  if (typeof runId !== "number" || typeof message.code !== "string") {
    sendResult(runId, "invalid_data", { message: "Solicitud inválida." });
    return;
  }

  if (message.code.length > LIMITS.maxCodeChars) {
    sendResult(runId, "invalid_data", { message: "Programa demasiado grande." });
    return;
  }

  var outputs = [];
  var created;

  try {
    created = createInterpreter(message.code, outputs);
  } catch (error) {
    sendResult(runId, "syntax_error", {
      message: String(error.message || error).slice(0, 240)
    });
    return;
  }

  var job = {
    runId: runId,
    interpreter: created.interpreter,
    memoryObject: created.memoryObject,
    outputs: outputs,
    steps: 0,
    startedAt: Date.now(),
    cancelled: false
  };

  activeRun = job;

  function finish(status, messageText) {
    if (activeRun !== job) return;
    activeRun = null;

    var extra = {
      steps: job.steps,
      durationMs: Date.now() - job.startedAt
    };

    if (messageText) extra.message = String(messageText).slice(0, 240);

    if (status === "completed") {
      try {
        extra.salidas = job.outputs;
        extra.memoria = snapshotMemory(job.interpreter, job.memoryObject);
      } catch (error) {
        sendResult(runId, "invalid_data", {
          message: String(error.message || error).slice(0, 240),
          steps: job.steps,
          durationMs: Date.now() - job.startedAt
        });
        return;
      }
    }

    sendResult(runId, status, extra);
  }

  function tick() {
    if (activeRun !== job) return;

    if (job.cancelled) {
      finish("cancelled", "Ejecución cancelada.");
      return;
    }

    if (Date.now() - job.startedAt > LIMITS.maxTimeMs) {
      finish("timeout", "Tiempo máximo agotado.");
      return;
    }

    var count = 0;

    try {
      while (count < LIMITS.chunkSteps) {
        if (job.steps >= LIMITS.maxSteps) {
          finish("step_limit", "Presupuesto de pasos agotado.");
          return;
        }

        var hasMore = job.interpreter.step();
        job.steps++;
        count++;

        if (!hasMore) {
          finish("completed");
          return;
        }

        if (job.steps % LIMITS.memoryCheckEvery === 0) {
          var estimatedBytes = estimateMemoryBytes(
            job.interpreter.getStateStack(),
            LIMITS.memoryBytes
          );

          if (estimatedBytes > LIMITS.memoryBytes) {
            finish("memory_limit", "Límite aproximado de memoria superado.");
            return;
          }
        }

        if (Date.now() - job.startedAt > LIMITS.maxTimeMs) {
          finish("timeout", "Tiempo máximo agotado.");
          return;
        }
      }
    } catch (error) {
      finish("runtime_error", error && error.message ? error.message : "Error de ejecución.");
      return;
    }

    setTimeout(tick, 0);
  }

  setTimeout(tick, 0);
}

self.onmessage = function(event) {
  var message = event.data || {};

  if (message.type === "CANCEL" && activeRun &&
      message.runId === activeRun.runId) {
    activeRun.cancelled = true;
    return;
  }

  if (message.type === "RUN") {
    if (activeRun) activeRun.cancelled = true;
    runJob(message);
  }
};
