const { chromium } = require("playwright");
const { spawn } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

(async () => {
  const root = path.resolve(__dirname, "..");
  const output = path.join(root, "artifacts", "visual-audit");
  fs.mkdirSync(output, { recursive: true });
  const server = spawn("python3", ["-m", "http.server", "4173", "--bind", "127.0.0.1"], {
    cwd: root, stdio: "ignore"
  });
  let browser;
  try {
    await new Promise((resolve, reject) => {
      const started = Date.now();
      const poll = () => fetch("http://127.0.0.1:4173/index.html")
        .then(response => response.ok ? resolve() : setTimeout(poll, 200))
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
    for (const viewport of viewports) {
      const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height }, deviceScaleFactor: 1 });
      for (const theme of ["light", "dark"]) {
        await page.goto("http://127.0.0.1:4173/index.html", { waitUntil: "networkidle" });
        await page.evaluate(value => window.NeurobotTheme?.setTheme(value, false), theme);
        await page.waitForTimeout(300);
        await page.screenshot({
          path: path.join(output, `home-${viewport.name}-${theme}.png`),
          fullPage: true, animations: "disabled"
        });

        await page.goto("http://127.0.0.1:4173/curso.html?tema=1", { waitUntil: "networkidle" });
        await page.waitForSelector("#blocklyDiv .blocklySvg", { timeout: 30000 });
        await page.evaluate(value => window.NeurobotTheme?.setTheme(value, false), theme);
        await page.waitForTimeout(500);
        await page.screenshot({
          path: path.join(output, `course-${viewport.name}-${theme}.png`),
          fullPage: true, animations: "disabled"
        });
      }
      await page.close();
    }
    const files = fs.readdirSync(output).filter(name => name.endsWith(".png"));
    if (files.length !== 12) throw new Error(`Se esperaban 12 capturas y se generaron ${files.length}`);
    console.log(JSON.stringify({ status: "success", screenshots: files, count: files.length }, null, 2));
  } finally {
    if (browser) await browser.close();
    server.kill();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
