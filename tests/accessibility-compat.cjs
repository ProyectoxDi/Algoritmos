const { chromium, firefox, webkit } = require("playwright");
const axePath = require.resolve("axe-core");
const { spawn } = require("node:child_process");
const path = require("node:path");

(async () => {
  const root = path.resolve(__dirname, "..");
  const server = spawn("python3", ["-m", "http.server", "4173", "--bind", "127.0.0.1"], {
    cwd: root, stdio: "ignore"
  });
  const engines = [{ name: "Chromium", engine: chromium }, { name: "Firefox", engine: firefox }, { name: "WebKit", engine: webkit }];
  const failures = [];
  try {
    await new Promise((resolve, reject) => {
      const started = Date.now();
      const poll = () => fetch("http://127.0.0.1:4173/index.html")
        .then(r => r.ok ? resolve() : setTimeout(poll, 200))
        .catch(() => Date.now() - started > 10000 ? reject(new Error("Servidor HTTP no inició")) : setTimeout(poll, 200));
      poll();
    });

    for (const { name, engine } of engines) {
      const browser = await engine.launch({ headless: true });
      try {
        for (const viewport of [{ width: 375, height: 812 }, { width: 768, height: 1024 }, { width: 1365, height: 900 }]) {
          const page = await browser.newPage({ viewport });
          const pageErrors = [];
          page.on("pageerror", error => pageErrors.push(error.message));
          await page.goto("http://127.0.0.1:4173/index.html", { waitUntil: "networkidle" });
          const home = await page.evaluate(() => ({
            width: document.documentElement.clientWidth,
            scrollWidth: document.documentElement.scrollWidth,
            themeButton: !!document.querySelector("#themeToggle"),
            mainCount: document.querySelectorAll("main:not([hidden])").length
          }));
          if (home.scrollWidth > home.width + 2) failures.push({ browser: name, viewport, issue: "desbordamiento horizontal en portada", home });
          if (!home.themeButton || home.mainCount !== 1) failures.push({ browser: name, viewport, issue: "estructura de portada incompleta", home });

          await page.goto("http://127.0.0.1:4173/curso.html?tema=1", { waitUntil: "networkidle" });
          await page.waitForSelector("#blocklyDiv .blocklySvg", { timeout: 30000 });
          const course = await page.evaluate(() => ({
            width: document.documentElement.clientWidth,
            scrollWidth: document.documentElement.scrollWidth,
            resultLive: document.querySelector("#resultContainer")?.getAttribute("aria-live"),
            statusRole: document.querySelector("#statusMsg")?.getAttribute("role"),
            blocklyLabel: document.querySelector("#blocklyDiv")?.getAttribute("aria-label"),
            reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches
          }));
          if (course.scrollWidth > course.width + 2) failures.push({ browser: name, viewport, issue: "desbordamiento horizontal en curso", course });
          if (course.resultLive !== "polite" || course.statusRole !== "status" || !course.blocklyLabel) {
            failures.push({ browser: name, viewport, issue: "semántica accesible de resultados/Blockly incompleta", course });
          }

          await page.addScriptTag({ path: axePath });
          const audit = await page.evaluate(async () => {
            const results = await axe.run(document, {
              runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
              rules: { "color-contrast": { enabled: false } },
              // Blockly aporta su propio SVG/DOM; se audita el marco de la aplicación.
              exclude: [["#blocklyDiv"]]
            });
            return { violations: results.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, summary: v.help })) };
          });
          if (audit.violations.length) failures.push({ browser: name, viewport, issue: "axe-core", violations: audit.violations });

          await page.keyboard.press("Tab");
          const focus = await page.evaluate(() => {
            const el = document.activeElement;
            return { tag: el?.tagName, outlineStyle: el ? getComputedStyle(el).outlineStyle : "none", outlineWidth: el ? getComputedStyle(el).outlineWidth : "0px" };
          });
          if (focus.outlineStyle === "none" || focus.outlineWidth === "0px") failures.push({ browser: name, viewport, issue: "foco de teclado no visible", focus });
          if (pageErrors.length) failures.push({ browser: name, viewport, issue: "errores JavaScript", pageErrors });
          console.log(JSON.stringify({ browser: name, viewport, home, course, axeViolations: audit.violations.length, keyboardFocus: focus }));
          await page.close();
        }
      } finally {
        await browser.close();
      }
    }
    if (failures.length) throw new Error(JSON.stringify(failures, null, 2));
    console.log("Accesibilidad estructural, foco de teclado y responsive: 9 combinaciones navegador/viewport aprobadas.");
    console.log("Nota: el contraste de color y el interior SVG de Blockly quedan fuera de esta primera puerta automatizada.");
  } finally {
    server.kill();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
