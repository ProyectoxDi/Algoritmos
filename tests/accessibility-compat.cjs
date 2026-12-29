const { chromium, firefox, webkit } = require("playwright");
const axePath = require.resolve("axe-core");
const { spawn } = require("node:child_process");
const path = require("node:path");


async function auditContrast(page) {
  await page.addScriptTag({ path: axePath });
  const violations = [];
  for (const theme of ["dark", "light"]) {
    await page.evaluate(value => {
      if (window.NeurobotTheme) window.NeurobotTheme.setTheme(value, false);
    }, theme);
    await page.waitForTimeout(250);
    const audit = await page.evaluate(async () => {
      const results = await axe.run(document, {
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
        exclude: [["#blocklyDiv"]]
      });
      return results.violations.map(v => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.length,
        summary: v.help,
        samples: v.nodes.slice(0, 4).map(node => ({ target: node.target, summary: node.failureSummary }))
      }));
    });
    if (audit.length) violations.push({ theme, violations: audit });
  }
  return violations;
}

async function auditBlocklyGrid(page) {
  const results = [];
  for (const theme of ["dark", "light"]) {
    await page.evaluate(value => {
      if (window.NeurobotTheme) window.NeurobotTheme.setTheme(value, false);
    }, theme);
    await page.waitForTimeout(250);
    const sample = await page.evaluate(() => {
      const background = document.querySelector("#blocklyDiv .blocklyMainBackground");
      const pattern = document.querySelector("#blocklyDiv svg defs pattern");
      const mark = pattern?.querySelector("circle, path, line") || pattern?.firstElementChild;
      // WebKit puede conservar un estilo calculado en caché tras cambiar atributos SVG.
      // Forzar layout antes de leer el estilo refleja el estado que realmente se pinta.
      if (mark) mark.getBoundingClientRect();
      if (background) background.getBoundingClientRect();
      const backgroundFill = background ? getComputedStyle(background).fill : "";
      const markStyle = mark ? getComputedStyle(mark) : null;
      const fill = markStyle?.fill || "";
      const stroke = markStyle?.stroke || "";
      const visiblePaint = [fill, stroke].some(value =>
        value && value !== "none" && value !== "transparent" &&
        value !== "rgba(0, 0, 0, 0)"
      );
      return {
        rootTheme: document.documentElement.getAttribute("data-theme"),
        rootGridColor: getComputedStyle(document.documentElement).getPropertyValue("--workspace-grid-color").trim(),
        backgroundFill, patternExists: !!pattern,
        marks: pattern?.children.length || 0,
        markFill: fill, markStroke: stroke,
        markOpacity: markStyle?.opacity || "0",
        markFillAttribute: mark?.getAttribute("fill") || null,
        markStrokeAttribute: mark?.getAttribute("stroke") || null,
        markStyleAttribute: mark?.getAttribute("style") || null,
        markInlineFill: mark?.style?.getPropertyValue("fill") || null,
        markInlineFillPriority: mark?.style?.getPropertyPriority("fill") || null,
        markOuterHTML: mark?.outerHTML || null,
        visiblePaint
      };
    });
    const expectedColor = theme === "light" ? "rgb(147, 136, 121)" : "rgb(119, 119, 127)";
    const valid = sample.rootTheme === theme &&
      sample.rootGridColor !== "" &&
      sample.backgroundFill.includes("url(") &&
      sample.patternExists && sample.marks > 0 &&
      Number(sample.markOpacity) > 0 && sample.visiblePaint &&
      (sample.markFill === expectedColor || sample.markStroke === expectedColor);
    results.push({ theme, valid, sample });
  }
  return results;
}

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
          const homeAxeViolations = await auditContrast(page);
          if (homeAxeViolations.length) failures.push({ browser: name, viewport, issue: "axe-core en portada", violations: homeAxeViolations });

          await page.goto("http://127.0.0.1:4173/curso.html?tema=1", { waitUntil: "networkidle" });
          await page.waitForSelector("#blocklyDiv .blocklySvg", { timeout: 30000 });
          const course = await page.evaluate(() => ({
            width: document.documentElement.clientWidth,
            scrollWidth: document.documentElement.scrollWidth,
            resultLive: document.querySelector("#resultContainer")?.getAttribute("aria-live"),
            statusRole: document.querySelector("#statusMsg")?.getAttribute("role"),
            blocklyLabel: document.querySelector("#blocklyDiv")?.getAttribute("aria-label"),
            gridPattern: !!document.querySelector("#blocklyDiv svg defs pattern"),
            gridMarks: document.querySelectorAll("#blocklyDiv svg defs pattern > *").length,
            workspaceBackground: getComputedStyle(document.querySelector("#blocklyDiv .blocklyMainBackground")).fill,
            reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches
          }));
          if (course.scrollWidth > course.width + 2) failures.push({ browser: name, viewport, issue: "desbordamiento horizontal en curso", course });
          if (!course.gridPattern || course.gridMarks < 1 || !course.workspaceBackground || course.workspaceBackground === "none") {
            failures.push({ browser: name, viewport, issue: "la cuadrícula o el fondo del workspace Blockly no se conservan", course });
          }
          const gridAudit = await auditBlocklyGrid(page);
          if (gridAudit.some(result => !result.valid)) {
            failures.push({ browser: name, viewport, issue: "la cuadrícula Blockly no es visible en ambos temas", gridAudit });
          }
          if (course.resultLive !== "polite" || course.statusRole !== "status" || !course.blocklyLabel) {
            failures.push({ browser: name, viewport, issue: "semántica accesible de resultados/Blockly incompleta", course });
          }

          const courseAxeViolations = await auditContrast(page);
          if (courseAxeViolations.length) failures.push({ browser: name, viewport, issue: "axe-core en curso", violations: courseAxeViolations });

          await page.keyboard.press("Tab");
          const focus = await page.evaluate(() => {
            const el = document.activeElement;
            return { tag: el?.tagName, outlineStyle: el ? getComputedStyle(el).outlineStyle : "none", outlineWidth: el ? getComputedStyle(el).outlineWidth : "0px" };
          });
          if (focus.outlineStyle === "none" || focus.outlineWidth === "0px") failures.push({ browser: name, viewport, issue: "foco de teclado no visible", focus });
          if (pageErrors.length) failures.push({ browser: name, viewport, issue: "errores JavaScript", pageErrors });
          console.log(JSON.stringify({ browser: name, viewport, home, course, gridAudit, axeViolations: { home: homeAxeViolations.length, course: courseAxeViolations.length }, keyboardFocus: focus }));
          await page.close();
        }
      } finally {
        await browser.close();
      }
    }
    if (failures.length) throw new Error(JSON.stringify(failures, null, 2));
    console.log("Accesibilidad estructural, contraste WCAG AA, foco de teclado y responsive: 9 combinaciones navegador/viewport aprobadas en ambos temas.");
    console.log("Nota: el SVG interno de Blockly queda fuera de axe; la cuadrícula se verifica por separado en ambos temas y los colores de los bloques se conservan.");
  } finally {
    server.kill();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
