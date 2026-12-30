"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const read = path => fs.readFileSync(path, "utf8");
const performancePage = read("tests/worker-performance.html");
const hardwareProtocol = read("docs/PROTOCOLO-CALIBRACION-HARDWARE.md");
const xmlProtocol = read("docs/PROTOCOLO-INGRESO-XML-AUTENTICOS.md");
const pedagogicalTemplate = read("docs/PLANTILLA-DECISION-PEDAGOGICA.md");
const curricularRegister = read("docs/REGISTRO-EVIDENCIA-CURRICULAR.md");

const scriptStart = performancePage.indexOf("<script>");
const scriptEnd = performancePage.indexOf("</script>", scriptStart + 8);
assert.ok(scriptStart >= 0 && scriptEnd > scriptStart, "El banco debe contener su script de medición");
new vm.Script(performancePage.slice(scriptStart + 8, scriptEnd), { filename: "worker-performance.inline.js" });
assert.match(performancePage, /id="download"[^>]*disabled/, "La descarga JSON debe iniciar deshabilitada");
assert.match(performancePage, /WORKER_PERFORMANCE_RESULT/, "El banco debe conservar el resultado exportable");
assert.match(performancePage, /new Blob\(\[JSON\.stringify\(report/, "La descarga debe serializar el reporte JSON");
assert.match(performancePage, /URL\.createObjectURL/, "La descarga debe usar una URL temporal");
assert.match(hardwareProtocol, /Descargar evidencia JSON/, "El protocolo debe explicar la descarga");
assert.match(xmlProtocol, /SHA-256/, "La recepción de XML debe exigir huella de integridad");
assert.match(xmlProtocol, /No se han recibido XML auténticos/, "La ausencia de XML auténticos debe quedar explícita");
assert.match(pedagogicalTemplate, /CI, validadores y resultados del Worker no pueden/, "La aprobación humana no debe automatizarse");
assert.match(pedagogicalTemplate, /evidencia positiva, negativa y justificación curricular/, "La obligatoriedad debe requerir evidencia y justificación");
assert.match(curricularRegister, /pending-human-review/, "El registro debe conservar el estado pendiente de revisión");

console.log("phase2-evidence-tools: 11/11 comprobaciones aprobadas");
console.log("Alcance: integridad estática de herramientas y protocolos; no simula descarga de navegador, hardware real ni aprobación pedagógica.");
