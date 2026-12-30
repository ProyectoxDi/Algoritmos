const { chromium } = require("playwright");
const { spawn } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

(async () => {
  const root = path.resolve(__dirname, "..");
  const output = path.join(root, "artifacts", "visual-states");
  fs.mkdirSync(output, { recursive: true });
  const server = spawn("python3", ["-m", "http.server", "4174", "--bind", "127.0.0.1"], {
    cwd: root, stdio: "ignore"
  });
  let browser;
  try {
    await new Promise((resolve, reject) => {
      const started = Date.now();
      const poll = () => fetch("http://127.0.0.1:4174/curso.html")
        .then(r => r.ok ? resolve() : setTimeout(poll, 200))
        .catch(() => Date.now() - started > 10000
          ? reject(new Error("Servidor HTTP no inició"))
          : setTimeout(poll, 200));
      poll();
    });

    browser = await chromium.launch({ headless: true });
    const viewports = [
      { name: "mobile", width: 375, height: 812 },
      { name: "tablet", width: 768, height: 1024 },
      { name: "desktop", width: 1365, height: 900 }
    ];
    const captures = [];
    for (const viewport of viewports) {
      for (const theme of ["light", "dark"]) {
        const page = await browser.newPage({
          viewport: { width: viewport.width, height: viewport.height },
          deviceScaleFactor: 1
        });
        const errors = [];
        page.on("pageerror", error => errors.push(error.message));
        await page.addInitScript(() => {
          localStorage.removeItem("neurobot-progress-v1");
          localStorage.setItem("neurobot-theme", "light");
        });
        await page.goto("http://127.0.0.1:4174/curso.html?tema=1", { waitUntil: "networkidle" });
        await page.waitForSelector("#blocklyDiv .blocklySvg", { timeout: 30000 });
        await page.evaluate(value => window.NeurobotTheme.setTheme(value, false), theme);
        await page.waitForTimeout(350);

        const built = await page.evaluate(() => {
          const ws = Blockly.getMainWorkspace();
          ws.clear();
          const send = ws.newBlock("nb_enviar");
          const text = ws.newBlock("text");
          text.setFieldValue("Hola Neurobot", "TEXT");
          send.getInput("VAL").connection.connect(text.outputConnection);
          send.initSvg(); send.render();
          text.initSvg(); text.render();
          send.moveBy(90, 70);
          return {
            blockTypes: ws.getAllBlocks(false).map(b => b.type),
            connected: send.getInputTargetBlock("VAL") === text,
            gridPattern: (() => {
              const background = document.querySelector("#blocklyDiv .blocklyMainBackground");
              const fill = background && (
                background.getAttribute("fill") ||
                getComputedStyle(background).fill
              );
              return typeof fill === "string" && fill.includes("url(");
            })()
          };
        });
        if (!built.connected || built.blockTypes.length !== 2 || !built.gridPattern) {
          throw new Error("No se pudo construir el workspace visual: " + JSON.stringify(built));
        }
        await page.waitForTimeout(250);

        const prefix = `${viewport.name}-${theme}`;
        const save = async state => {
          const file = `${state}-${prefix}.png`;
          await page.screenshot({
            path: path.join(output, file),
            fullPage: true,
            animations: "disabled"
          });
          captures.push(file);
        };

        await save("program");
        await page.getByRole("button", { name: "Ejecutar" }).click();
        await page.waitForFunction(() =>
          document.querySelector("#statusMsg").classList.contains("success"), { timeout: 15000 });
        const successText = await page.locator("#statusMsg").innerText();
        const outputText = await page.locator("#resultContainer").innerText();
        if (!successText.includes("completado") || !outputText.includes("Hola Neurobot")) {
          throw new Error("La ejecución válida no mostró salida esperada: " + JSON.stringify({successText,outputText}));
        }
        await save("success");

        await page.evaluate(() => {
          const textBlock = Blockly.getMainWorkspace().getAllBlocks(false).find(b => b.type === "text");
          textBlock.setFieldValue("Salida incorrecta", "TEXT");
        });
        await page.getByRole("button", { name: "Ejecutar" }).click();
        await page.waitForFunction(() =>
          document.querySelector("#statusMsg").classList.contains("error"), { timeout: 15000 });
        const errorText = await page.locator("#statusMsg").innerText();
        if (!errorText.includes("no coincide")) {
          throw new Error("El estado de retroalimentación no coincide con el reto: " + errorText);
        }
        await save("error");

        await page.getByRole("button", { name: "Pistas" }).click();
        await page.waitForFunction(() =>
          document.querySelector(".hint-card, .hints-container, #resultContainer .steps-list"));
        await save("hints");

        await page.getByRole("button", { name: "Código JS" }).click();
        await page.waitForFunction(() =>
          document.querySelector("#resultContainer .code-editor"));
        const generatedCode = await page.locator("#resultContainer").innerText();
        if (!generatedCode.includes("enviar(") || !generatedCode.includes("Salida incorrecta")) {
          throw new Error("La vista de código no refleja el workspace actual: " + generatedCode);
        }
        await save("code");

        if (errors.length) throw new Error("Errores de página: " + errors.join(" | "));
        await page.close();
      }
    }
    const files = fs.readdirSync(output).filter(name => name.endsWith(".png"));
    if (files.length !== 30) {
      // Cinco estados por viewport/tema: programa, éxito, error, pistas y código.
      throw new Error(`Se esperaban 30 capturas y se generaron ${files.length}`);
    }
    console.log(JSON.stringify({ status: "success", count: files.length, screenshots: captures }, null, 2));
  } finally {
    if (browser) await browser.close();
    server.kill();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
