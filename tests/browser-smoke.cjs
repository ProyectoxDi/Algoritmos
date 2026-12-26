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
  } finally {
    if (browser) await browser.close();
    server.kill();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
