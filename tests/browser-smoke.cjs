const { chromium } = require("playwright");
const { spawn } = require("node:child_process");
const path = require("node:path");

(async () => {
  const root = path.resolve(__dirname, "..");
  const server = spawn("python3", ["-m", "http.server", "4173", "--bind", "127.0.0.1"], {
    cwd: root,
    stdio: "ignore"
  });
  let browser;
  try {
    await new Promise((resolve, reject) => {
      const started = Date.now();
      const poll = () => {
        fetch("http://127.0.0.1:4173/tests/seguridad.html")
          .then(r => r.ok ? resolve() : setTimeout(poll, 200))
          .catch(() => Date.now() - started > 10000 ? reject(new Error("Servidor HTTP no inició")) : setTimeout(poll, 200));
      };
      poll();
    });

    browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    const pageErrors = [];
    page.on("pageerror", error => pageErrors.push(error.message));
    await page.goto("http://127.0.0.1:4173/tests/seguridad.html");
    await page.getByRole("button", { name: "Ejecutar pruebas" }).click();
    await page.waitForFunction(() => !document.querySelector("#run").disabled, { timeout: 90000 });
    const summary = await page.locator("#summary").textContent();
    const failures = await page.locator("#results li.fail").allTextContents();
    const results = await page.locator("#results li").allTextContents();
    console.log("Resultados: " + JSON.stringify(results));
    if (failures.length || pageErrors.length || !/^11 \/ 11 pruebas aprobadas/.test(summary)) {
      throw new Error(JSON.stringify({ summary, failures, pageErrors }, null, 2));
    }
    console.log(summary);
    console.log("11 casos del smoke test aprobados en Chromium real.");

    const regressionPage = await browser.newPage();
    const regressionErrors = [];
    regressionPage.on("pageerror", error => regressionErrors.push(error.message));
    await regressionPage.goto("http://127.0.0.1:4173/tests/regresion-retos.html");
    await regressionPage.waitForFunction(() => !!window.REGRESSION_RESULT);
    const regression = await regressionPage.evaluate(() => window.REGRESSION_RESULT);
    console.log("Regresión curricular: " + JSON.stringify(regression));
    if (regression.total !== 300 || regression.failures.length || regressionErrors.length) {
      throw new Error(JSON.stringify({ regression, regressionErrors }, null, 2));
    }
    console.log("300 retos: estructura, pistas y contratos de validadores inspeccionados.");

    const blocksPage = await browser.newPage();
    const blocksErrors = [];
    blocksPage.on("pageerror", error => blocksErrors.push(error.message));
    await blocksPage.goto("http://127.0.0.1:4173/tests/regresion-bloques.html");
    await blocksPage.waitForFunction(() => !!window.BLOCK_REGRESSION_RESULT, { timeout: 90000 });
    const blockRegression = await blocksPage.evaluate(() => window.BLOCK_REGRESSION_RESULT);
    console.log("Compatibilidad de bloques: " + JSON.stringify(blockRegression));
    if (blockRegression.passed !== blockRegression.total || blocksErrors.length) {
      throw new Error(JSON.stringify({ blockRegression, blocksErrors }, null, 2));
    }
    console.log(blockRegression.total + " patrones de bloques ejecutados en el Worker real.");
    const blocklyPage = await browser.newPage();
    const blocklyErrors = [];
    blocklyPage.on("pageerror", error => blocklyErrors.push(error.message));
    blocklyPage.on("requestfailed", request => {
      if (request.url().includes("unpkg.com/blockly@13.5.1/")) {
        blocklyErrors.push("No se pudo cargar " + request.url());
      }
    });
    await blocklyPage.goto("http://127.0.0.1:4173/tests/blockly-compat.html", { waitUntil: "networkidle" });
    await blocklyPage.waitForFunction(() => !!window.BLOCKLY_COMPAT_RESULT, { timeout: 90000 });
    const blocklyCompatibility = await blocklyPage.evaluate(() => window.BLOCKLY_COMPAT_RESULT);
    console.log("Blockly 13.5.1: " + JSON.stringify(blocklyCompatibility));
    if (blocklyCompatibility.failures.length || blocklyErrors.length) {
      throw new Error(JSON.stringify({ blocklyCompatibility, blocklyErrors }, null, 2));
    }
    console.log("Blockly fijado; disponibilidad y generadores inspeccionados sin errores.");

    const policyPage = await browser.newPage();
    const policyErrors = [];
    policyPage.on("pageerror", error => policyErrors.push(error.message));
    policyPage.on("requestfailed", request => {
      if (request.url().includes("unpkg.com/blockly@13.5.1/")) {
        policyErrors.push("No se pudo cargar " + request.url());
      }
    });
    await policyPage.goto("http://127.0.0.1:4173/tests/workspace-policy.html", { waitUntil: "networkidle" });
    await policyPage.waitForFunction(() => !!window.WORKSPACE_POLICY_RESULT, { timeout: 90000 });
    const workspacePolicy = await policyPage.evaluate(() => window.WORKSPACE_POLICY_RESULT);
    console.log("Política de workspace: " + JSON.stringify(workspacePolicy));
    if (workspacePolicy.passed !== workspacePolicy.total || policyErrors.length) {
      throw new Error(JSON.stringify({ workspacePolicy, policyErrors }, null, 2));
    }
    console.log(workspacePolicy.total + " pruebas de evidencia y allowlist Blockly aprobadas.");

  } finally {
    if (browser) await browser.close();
    server.kill();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
