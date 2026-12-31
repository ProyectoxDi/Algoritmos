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

    // Comprobar que el curso sobrevive si falla el CDN primario de Blockly.
    const fallbackPage = await browser.newPage();
    const fallbackErrors = [];
    const fallbackRequests = [];
    const fallbackResponses = [];
    fallbackPage.on("pageerror", error => fallbackErrors.push(error.message));
    fallbackPage.on("console", message => {
      if (message.type() === "error") fallbackErrors.push("console: " + message.text());
    });
    fallbackPage.on("requestfailed", request => {
      if (request.url().includes("blockly@13.5.1/")) {
        fallbackRequests.push({ url: request.url(), outcome: "failed", error: request.failure()?.errorText || "unknown" });
      }
    });
    fallbackPage.on("request", request => {
      if (request.url().includes("blockly@13.5.1/")) {
        fallbackRequests.push({ url: request.url(), outcome: "requested" });
      }
    });
    fallbackPage.on("response", response => {
      if (response.url().includes("blockly@13.5.1/")) {
        fallbackResponses.push({ url: response.url(), status: response.status() });
      }
    });
    await fallbackPage.route("https://unpkg.com/blockly@13.5.1/**", route => route.abort());
    await fallbackPage.goto("http://127.0.0.1:4173/curso.html", { waitUntil: "networkidle" });
    try {
      await fallbackPage.waitForFunction(() =>
        !!document.querySelector(".blocklyMainBackground") &&
        !!window.Blockly &&
        !!window.javascript?.javascriptGenerator,
        undefined,
        { timeout: 90000 }
      );
    } catch (error) {
      const diagnostic = await fallbackPage.evaluate(() => ({
        readyState: document.readyState,
        scripts: Array.from(document.scripts)
          .filter(script => script.src.includes("blockly@13.5.1/"))
          .map(script => ({ src: script.src, loaded: script.dataset.loaded || null })),
        blocklyGlobal: typeof window.Blockly,
        javascriptGlobal: typeof window.javascript,
        generator: !!window.javascript?.javascriptGenerator,
        workspaceGlobal: typeof window.workspace,
        blocklyDiv: !!document.querySelector("#blocklyDiv"),
        blocklySvg: !!document.querySelector("#blocklyDiv .blocklySvg"),
        mainBackground: !!document.querySelector(".blocklyMainBackground"),
        resourceEntries: performance.getEntriesByType("resource")
          .filter(entry => entry.name.includes("blockly@13.5.1/"))
          .map(entry => ({ name: entry.name, duration: Math.round(entry.duration), transferSize: entry.transferSize }))
      }));
      throw new Error("El fallback CDN no inicializó Blockly: " + JSON.stringify({
        diagnostic, fallbackRequests, fallbackResponses, fallbackErrors, cause: error.message
      }));
    }
    const fallbackLoaded = await fallbackPage.evaluate(() => ({
      workspace: typeof workspace !== "undefined",
      blockly: !!window.Blockly,
      generator: !!window.javascript?.javascriptGenerator
    }));
    const fallbackJsdelivrRequests = fallbackRequests.filter(url => url.includes("cdn.jsdelivr.net"));
    if (fallbackErrors.length || fallbackRequests.filter(url => url.includes("unpkg.com")).length !== 4 ||
        fallbackJsdelivrRequests.length !== 4 || !fallbackLoaded.workspace ||
        !fallbackLoaded.blockly || !fallbackLoaded.generator) {
      throw new Error("El fallback CDN de Blockly no completó la carga: " + JSON.stringify({
        fallbackLoaded, fallbackRequests, fallbackErrors
      }));
    }
    console.log("Fallback CDN Blockly: 4 recursos alternativos cargados y workspace inicializado.");
    await fallbackPage.close();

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
    if (regression.total !== 300 || regression.failures.length || regressionErrors.length || regression.hardeningPassed !== regression.hardeningTotal || regression.hardeningTotal !== 17) {
      throw new Error(JSON.stringify({ regression, regressionErrors }, null, 2));
    }
    console.log("300 retos: estructura, pistas y contratos; endurecimiento: " + regression.hardeningPassed + "/" + regression.hardeningTotal + ".");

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

    const themePage = await browser.newPage();
    const themeErrors = [];
    themePage.on("pageerror", error => themeErrors.push(error.message));
    await themePage.goto("http://127.0.0.1:4173/tests/theme-mode.html");
    const themeResult = await themePage.evaluate(() => window.THEME_TEST_RESULT || null);
    console.log("Tema visual: " + JSON.stringify({ themeResult, themeErrors }));
    if (!themeResult || themeResult.passed !== themeResult.total || themeErrors.length) {
      throw new Error(JSON.stringify({ themeResult, themeErrors }, null, 2));
    }
    console.log(themeResult.total + " pruebas de preferencia y alternancia de tema aprobadas.");

    const courseThemePage = await browser.newPage();
    const courseThemeErrors = [];
    courseThemePage.on("pageerror", error => courseThemeErrors.push(error.message));
    courseThemePage.on("requestfailed", request => {
      if (request.url().includes("unpkg.com/blockly@13.5.1/")) {
        courseThemeErrors.push("No se pudo cargar " + request.url());
      }
    });
    await courseThemePage.emulateMedia({ colorScheme: "dark" });
    await courseThemePage.addInitScript(() => {
      if (!sessionStorage.getItem("neurobot-theme-test-started")) {
        localStorage.removeItem("neurobot-theme");
        sessionStorage.setItem("neurobot-theme-test-started", "1");
      }
    });
    await courseThemePage.goto("http://127.0.0.1:4173/curso.html", { waitUntil: "networkidle" });
    await courseThemePage.waitForFunction(() => !!document.querySelector(".blocklyMainBackground"));
    const initialCourseTheme = await courseThemePage.evaluate(() => ({
      theme: document.documentElement.getAttribute("data-theme"),
      background: getComputedStyle(document.body).backgroundColor
    }));
    await courseThemePage.locator("#themeToggle").click();
    const changedCourseTheme = await courseThemePage.evaluate(() => ({
      theme: document.documentElement.getAttribute("data-theme"),
      background: getComputedStyle(document.body).backgroundColor,
      workspaceBackground: getComputedStyle(document.querySelector(".blocklyMainBackground")).fill
    }));
    console.log("Curso y Blockly con alternancia: " + JSON.stringify({ initialCourseTheme, changedCourseTheme }));
    if (initialCourseTheme.theme !== "dark" || changedCourseTheme.theme !== "light" ||
        initialCourseTheme.background === changedCourseTheme.background ||
        courseThemeErrors.length) {
      throw new Error(JSON.stringify({ initialCourseTheme, changedCourseTheme, courseThemeErrors }, null, 2));
    }
    console.log("Tema del curso alterna sin errores de carga de Blockly.");
    await courseThemePage.reload({ waitUntil: "networkidle" });
    const persistedCourseTheme = await courseThemePage.evaluate(() => document.documentElement.getAttribute("data-theme"));
    if (persistedCourseTheme !== "light") {
      throw new Error("La preferencia manual no prevaleció tras recargar el curso: " + persistedCourseTheme);
    }
    console.log("La preferencia manual del tema persiste tras recargar.");

    const homeThemePage = await browser.newPage();
    const homeThemeErrors = [];
    homeThemePage.on("pageerror", error => homeThemeErrors.push(error.message));
    await homeThemePage.emulateMedia({ colorScheme: "light" });
    await homeThemePage.addInitScript(() => localStorage.removeItem("neurobot-theme"));
    await homeThemePage.goto("http://127.0.0.1:4173/index.html", { waitUntil: "networkidle" });
    const initialHomeTheme = await homeThemePage.evaluate(() => ({
      theme: document.documentElement.getAttribute("data-theme"),
      background: getComputedStyle(document.body).backgroundColor
    }));
    await homeThemePage.locator("#themeToggle").click();
    const changedHomeTheme = await homeThemePage.evaluate(() => ({
      theme: document.documentElement.getAttribute("data-theme"),
      background: getComputedStyle(document.body).backgroundColor
    }));
    console.log("Portada y selección de temas: " + JSON.stringify({ initialHomeTheme, changedHomeTheme }));
    if (initialHomeTheme.theme !== "light" || changedHomeTheme.theme !== "dark" ||
        initialHomeTheme.background === changedHomeTheme.background || homeThemeErrors.length) {
      throw new Error(JSON.stringify({ initialHomeTheme, changedHomeTheme, homeThemeErrors }, null, 2));
    }
    console.log("Portada y selección de temas también alternan correctamente.");

    const reviewPage = await browser.newPage();
    const reviewErrors = [];
    reviewPage.on("pageerror", error => reviewErrors.push(error.message));
    reviewPage.on("requestfailed", request => {
      if (request.url().includes("unpkg.com/blockly@13.5.1/")) {
        reviewErrors.push("No se pudo cargar " + request.url());
      }
    });
    await reviewPage.goto("http://127.0.0.1:4173/tests/reference-workspace-review.html", { waitUntil: "networkidle" });
    await reviewPage.waitForFunction(() => !!window.REFERENCE_REVIEW_READY, { timeout: 90000 });
    const reviewReady = await reviewPage.evaluate(() => window.REFERENCE_REVIEW_READY);
    const exportInitiallyDisabled = await reviewPage.locator("#exportXml").isDisabled();
    console.log("Harness de workspaces de referencia: " + JSON.stringify(reviewReady));
    if (!reviewReady.exportRequiresValidation || reviewReady.challenges.length !== 2 ||
        !exportInitiallyDisabled || reviewErrors.length) {
      throw new Error(JSON.stringify({ reviewReady, exportInitiallyDisabled, reviewErrors }, null, 2));
    }
    console.log("Harness listo: T16-N4/T16-N8; exportación bloqueada hasta validar.");
    if (!reviewReady.candidateLoader) {
      throw new Error("No está disponible el generador de propuestas curriculares.");
    }
    for (const challenge of ["T16-N4", "T16-N8"]) {
      await reviewPage.locator("#challengeSelect").selectOption(challenge);
      await reviewPage.locator("#loadCandidate").click();
      await reviewPage.locator("#runReview").click();
      await reviewPage.waitForFunction(() => !document.querySelector("#runReview").disabled, { timeout: 20000 });
      const candidate = await reviewPage.evaluate(() => ({
        exportEnabled: !document.querySelector("#exportXml").disabled,
        evidence: JSON.parse(document.querySelector("#reviewEvidence").textContent)
      }));
      console.log("Propuesta curricular " + challenge + ": " + JSON.stringify({
        passed: candidate.evidence.passed,
        usedTypes: candidate.evidence.usedTypes,
        outputs: candidate.evidence.outputs,
        pedagogicalApproval: candidate.evidence.pedagogicalApproval
      }));
      if (!candidate.exportEnabled || !candidate.evidence.passed ||
          candidate.evidence.pedagogicalApproval !== "pending-human-review") {
        throw new Error("La propuesta " + challenge + " no superó el Worker y validador curricular: " + JSON.stringify(candidate));
      }
    }
    console.log("T16-N4/T16-N8: propuestas ejecutadas y validadas; aprobación pedagógica sigue pendiente.");

    const referenceEvidence = await reviewPage.locator("#reviewEvidence").textContent();
    const referenceXml = JSON.parse(referenceEvidence).workspaceXml;
    if (!referenceXml || referenceXml.indexOf("<xml") === -1) {
      throw new Error("No se pudo obtener XML real desde el workspace de referencia.");
    }
    await reviewPage.locator("#xmlImport").setInputFiles({
      name: "t16-n8-import.xml",
      mimeType: "text/xml",
      buffer: Buffer.from(referenceXml, "utf8")
    });
    await reviewPage.waitForFunction(() => document.querySelector("#xmlImport").value === "", { timeout: 10000 });
    const importStatus = await reviewPage.locator("#reviewStatus").textContent();
    console.log("Estado de importación XML: " + importStatus);
    if (!importStatus.includes("XML importado")) {
      throw new Error("No se pudo importar XML: " + importStatus + " / " + await reviewPage.locator("#reviewEvidence").textContent());
    }
    if (!(await reviewPage.locator("#exportXml").isDisabled())) {
      throw new Error("Importar XML no debe conservar aprobación previa.");
    }
    const importedEvidence = JSON.parse(await reviewPage.locator("#reviewEvidence").textContent());
    if (importedEvidence.source !== "imported-xml" || importedEvidence.executionApproval !== "not-run") {
      throw new Error("La evidencia de importación no identifica correctamente el estado pendiente.");
    }
    await reviewPage.locator("#runReview").click();
    await reviewPage.waitForFunction(() => !document.querySelector("#runReview").disabled, { timeout: 20000 });
    const importedValidation = JSON.parse(await reviewPage.locator("#reviewEvidence").textContent());
    if (!importedValidation.passed || importedValidation.source !== "imported-xml" ||
        importedValidation.pedagogicalApproval !== "pending-human-review" ||
        (await reviewPage.locator("#exportXml").isDisabled())) {
      throw new Error("El XML importado no completó correctamente la validación del Worker.");
    }
    await reviewPage.locator("#xmlImport").setInputFiles({
      name: "malformed.xml",
      mimeType: "text/xml",
      buffer: Buffer.from("<xml><block>", "utf8")
    });
    await reviewPage.waitForFunction(() => document.querySelector("#xmlImport").value === "", { timeout: 10000 });
    const malformedStatus = await reviewPage.locator("#reviewStatus").textContent();
    if (!malformedStatus.includes("XML rechazado")) {
      throw new Error("El XML malformado no fue rechazado: " + malformedStatus);
    }
    if (!(await reviewPage.locator("#exportXml").isDisabled())) {
      throw new Error("Un XML inválido no debe permitir exportación.");
    }
    console.log("Importación XML: round-trip y validación aprobados; XML malformado rechazado; aprobación pedagógica sigue pendiente.");


    const performancePage = await browser.newPage();
    const performanceErrors = [];
    performancePage.on("pageerror", error => performanceErrors.push(error.message));
    await performancePage.goto("http://127.0.0.1:4173/tests/worker-performance.html");
    await performancePage.locator("#run").click();
    await performancePage.waitForFunction(() => !!window.WORKER_PERFORMANCE_RESULT, { timeout: 90000 });
    const performanceResult = await performancePage.evaluate(() => window.WORKER_PERFORMANCE_RESULT);
    console.log("Rendimiento Worker: " + JSON.stringify(performanceResult));
    if (!performanceResult.summary || performanceResult.summary.passed !== performanceResult.summary.total ||
        performanceResult.summary.workerRuns !== 21 || performanceResult.failures.length ||
        performanceResult.limitsChanged !== false || performanceResult.calibration !== "not-calibrated" ||
        performanceErrors.length) {
      throw new Error(JSON.stringify({ performanceResult, performanceErrors }, null, 2));
    }
    console.log("Banco de rendimiento: 21 ejecuciones aprobadas; medición registrada sin alterar límites.");



    const progressionPage = await browser.newPage();
    const progressionErrors = [];
    progressionPage.on("pageerror", error => progressionErrors.push(error.message));
    progressionPage.on("requestfailed", request => {
      if (request.url().includes("blockly")) {
        progressionErrors.push("Solicitud Blockly fallida: " + request.url() + " — " + (request.failure()?.errorText || "sin detalle"));
      }
    });
    await progressionPage.addInitScript(() => {
      if (!sessionStorage.getItem("neurobot-progress-test-started")) {
        localStorage.removeItem("neurobot-progress-v1");
        sessionStorage.setItem("neurobot-progress-test-started", "1");
      }
    });
    await progressionPage.goto("http://127.0.0.1:4173/curso.html", { waitUntil: "networkidle" });
    try {
      await progressionPage.waitForFunction(() => !!document.querySelector(".blocklyMainBackground"), { timeout: 90000 });
    } catch (error) {
      const diagnostic = await progressionPage.evaluate(() => ({
        readyState: document.readyState,
        blocklyGlobal: typeof window.Blockly,
        workspaceGlobal: typeof window.workspace,
        blocklyDiv: !!document.querySelector("#blocklyDiv"),
        blocklySvg: !!document.querySelector("#blocklyDiv .blocklySvg"),
        bodyText: document.body.innerText.slice(0, 1200)
      }));
      throw new Error("Blockly no se inicializó en la prueba de progresión: " + JSON.stringify({ diagnostic, progressionErrors, cause: error.message }));
    }
    const initialProgression = await progressionPage.evaluate(() => ({
      title: document.querySelector("#levelTitle").textContent,
      levels: Array.from(document.querySelectorAll("#levelPills button")).map(button => ({
        disabled: button.disabled,
        label: button.getAttribute("aria-label")
      })),
      categories: Array.from(document.querySelectorAll("#scratchRail button")).map(button => ({
        label: button.textContent.trim(),
        visible: !button.hidden,
        disabled: button.disabled
      }))
    }));
    if (initialProgression.title !== "Primer encendido" ||
        initialProgression.levels.filter(level => !level.disabled).length !== 1 ||
        initialProgression.categories.some(category => !category.visible) ||
        initialProgression.categories.filter(category => !category.disabled).length !== 2 ||
        !initialProgression.categories.some(category => category.disabled && category.label.includes("Cálculos")) ||
        progressionErrors.length) {
      throw new Error("La progresión inicial no está secuenciada: " + JSON.stringify({ initialProgression, progressionErrors }));
    }
    const challengeXml = '<xml xmlns="https://developers.google.com/blockly/xml"><block type="nb_enviar" x="20" y="20"><value name="VAL"><block type="text"><field name="TEXT">Hola Neurobot</field></block></value></block></xml>';
    await progressionPage.evaluate(xml => {
      const dom = Blockly.utils.xml.textToDom(xml);
      Blockly.Xml.domToWorkspace(dom, workspace);
    }, challengeXml);
    await progressionPage.getByRole("button", { name: "Ejecutar algoritmo" }).click();
    await progressionPage.waitForFunction(() => document.querySelector("#statusMsg").textContent.includes("Nivel 1 completado"), { timeout: 15000 });
    let savedProgress = await progressionPage.evaluate(() => JSON.parse(localStorage.getItem("neurobot-progress-v1")));
    if (!savedProgress || savedProgress.version !== 2 || !savedProgress.completed.includes("T1-N1") ||
        savedProgress.challenges?.["T1-N1"]?.attempts !== 1 ||
        savedProgress.challenges?.["T1-N1"]?.passedAttempts !== 1 ||
        savedProgress.challenges?.["T1-N1"]?.lastOutcome !== "passed") {
      throw new Error("El intento aprobado no se registró correctamente: " + JSON.stringify(savedProgress));
    }
    await progressionPage.evaluate(() => workspace.clear());
    const incorrectXml = '<xml xmlns="https://developers.google.com/blockly/xml"><block type="nb_enviar" x="20" y="20"><value name="VAL"><block type="text"><field name="TEXT">Respuesta diferente</field></block></value></block></xml>';
    await progressionPage.evaluate(xml => Blockly.Xml.domToWorkspace(Blockly.utils.xml.textToDom(xml), workspace), incorrectXml);
    await progressionPage.getByRole("button", { name: "Ejecutar algoritmo" }).click();
    await progressionPage.waitForFunction(() => document.querySelector("#statusMsg").textContent.includes("no coincide con el reto"), { timeout: 15000 });
    const feedback = await progressionPage.locator("#learningFeedback").evaluate(el => ({
      visible: !el.hidden,
      title: document.querySelector("#learningFeedbackTitle").textContent,
      message: document.querySelector("#learningFeedbackMessage").textContent,
      steps: Array.from(document.querySelectorAll("#learningFeedbackSteps li")).map(item => item.textContent)
    }));
    if (!feedback.visible || !feedback.title.includes("revisar") || !feedback.message.includes("no coincide") || feedback.steps.length === 0) {
      throw new Error("La retroalimentación pedagógica no se mostró correctamente: " + JSON.stringify(feedback));
    }
    await progressionPage.locator("#levelPills button").first().click();
    const feedbackAfterNavigation = await progressionPage.locator("#learningFeedback").evaluate(el => el.hidden);
    if (!feedbackAfterNavigation) {
      throw new Error("La retroalimentación del reto anterior debe ocultarse al navegar a otro reto.");
    }
    savedProgress = await progressionPage.evaluate(() => JSON.parse(localStorage.getItem("neurobot-progress-v1")));
    if (savedProgress.challenges?.["T1-N1"]?.attempts !== 2 ||
        savedProgress.challenges?.["T1-N1"]?.passedAttempts !== 1 ||
        savedProgress.challenges?.["T1-N1"]?.lastOutcome !== "needs-review" ||
        !savedProgress.completed.includes("T1-N1")) {
      throw new Error("El intento que requiere revisión no se registró correctamente: " + JSON.stringify(savedProgress));
    }
    await progressionPage.reload({ waitUntil: "networkidle" });
    await progressionPage.waitForFunction(() => document.querySelector("#levelTitle").textContent === "Primer encendido");
    const restoredProgression = await progressionPage.evaluate(() => ({
      title: document.querySelector("#levelTitle").textContent,
      levels: Array.from(document.querySelectorAll("#levelPills button")).map(button => ({
        disabled: button.disabled,
        label: button.getAttribute("aria-label")
      })),
      topicOptions: Array.from(document.querySelectorAll("#topicSelect option")).map(button => ({
        disabled: button.disabled,
        label: button.textContent
      }))
    }));
    if (restoredProgression.levels.filter(level => !level.disabled).length !== 2 ||
        !restoredProgression.levels[0].label.includes("completado") ||
        !restoredProgression.levels[2].disabled ||
        restoredProgression.topicOptions.some(option => option.disabled)) {
      throw new Error("La restauración o la independencia de temas no es correcta: " + JSON.stringify(restoredProgression));
    }
    const evidenceAfterReload = await progressionPage.evaluate(() =>
      JSON.parse(localStorage.getItem("neurobot-progress-v1"))
    );
    if (evidenceAfterReload.challenges?.["T1-N1"]?.attempts !== 2 ||
        evidenceAfterReload.challenges?.["T1-N1"]?.passedAttempts !== 1 ||
        evidenceAfterReload.challenges?.["T1-N1"]?.lastOutcome !== "needs-review") {
      throw new Error("Recargar el curso no debe duplicar ni alterar intentos existentes: " + JSON.stringify(evidenceAfterReload));
    }
    await progressionPage.evaluate(() => {
      const xml = '<xml xmlns="https://developers.google.com/blockly/xml"><block type="math_number" x="20" y="20"><field name="NUM">7</field></block></xml>';
      Blockly.Xml.domToWorkspace(Blockly.utils.xml.textToDom(xml), workspace);
    });
    await progressionPage.getByRole("button", { name: "Ejecutar algoritmo" }).click();
    const rejectedHiddenBlock = await progressionPage.locator("#statusMsg").textContent();
    if (!rejectedHiddenBlock.includes("no tiene desbloqueado") || progressionErrors.length) {
      throw new Error("Un bloque de categoría bloqueada pudo ejecutarse: " + JSON.stringify({ rejectedHiddenBlock, progressionErrors }));
    }
    console.log("Progresión: retos secuenciales por tema, persistencia independiente y rechazo de bloque XML no disponible aprobados.");
    const independentTopicPage = await browser.newPage();
    const independentTopicErrors = [];
    independentTopicPage.on("pageerror", error => independentTopicErrors.push(error.message));
    await independentTopicPage.addInitScript(() => {
      localStorage.setItem("neurobot-progress-v1", JSON.stringify({
        version: 1,
        completed: ["T1-N1", "T6-N1"]
      }));
    });
    await independentTopicPage.goto("http://127.0.0.1:4173/curso.html?tema=6&nivel=basico", { waitUntil: "networkidle" });
    await independentTopicPage.waitForSelector("#blocklyDiv .blocklySvg");
    const directTopic = await independentTopicPage.evaluate(() => ({
      title: document.querySelector("#levelTitle").textContent,
      badge: document.querySelector("#levelBadge").textContent,
      firstChallenge: window.TEMARIO_COMPLETO.find(topic => Number(topic.id) === 6).niveles[0].title,
      secondChallengeDisabled: document.querySelectorAll("#levelPills button")[1]?.disabled,
      selectedTopic: document.querySelector("#topicSelect").selectedOptions[0]?.textContent
    }));
    if (directTopic.title !== directTopic.firstChallenge ||
        !directTopic.badge.includes("Tema 6") ||
        directTopic.secondChallengeDisabled ||
        !directTopic.selectedTopic.startsWith("6.") ||
        independentTopicErrors.length) {
      throw new Error("El Tema 6 no inicia de forma independiente en su Reto 1: " + JSON.stringify({ directTopic, independentTopicErrors }));
    }
    await independentTopicPage.getByRole("button", { name: "Volver a la selección de temas" }).click();
    await independentTopicPage.waitForURL(/index\.html\?nivel=basico&mostrarTemas=1&tema=6/);
    await independentTopicPage.waitForFunction(() => !document.querySelector("#pantallaTemas").hidden);
    const catalogReturn = await independentTopicPage.evaluate(() => ({
      homeHidden: document.querySelector("#pantallaInicio").hidden,
      topicsVisible: !document.querySelector("#pantallaTemas").hidden,
      selectedCard: document.activeElement?.getAttribute("data-tema"),
      topicSixExists: !!document.querySelector('#listaTemas [data-tema="6"]')
    }));
    if (!catalogReturn.homeHidden || !catalogReturn.topicsVisible ||
        catalogReturn.selectedCard !== "6" || !catalogReturn.topicSixExists ||
        independentTopicErrors.length) {
      throw new Error("El botón Temas no regresó al catálogo correspondiente: " + JSON.stringify({ catalogReturn, independentTopicErrors }));
    }
    console.log("Acceso independiente al Tema 6, inicio en Reto 1 y regreso al catálogo: aprobados.");
    await independentTopicPage.close();

    // Persistencia real: almacenamiento bloqueado, cuota excedida y JSON corrupto.
    for (const storageMode of ["blocked", "quota", "corrupt"]) {
      const storagePage = await browser.newPage();
      const storageErrors = [];
      storagePage.on("pageerror", error => storageErrors.push(error.message));
      await storagePage.addInitScript(mode => {
        const key = "neurobot-progress-v1";
        const originalGet = Storage.prototype.getItem;
        const originalSet = Storage.prototype.setItem;
        let corruptPending = mode === "corrupt";
        Storage.prototype.getItem = function (name) {
          if (this === window.localStorage && name === key) {
            if (mode === "blocked") throw new DOMException("Storage blocked", "SecurityError");
            if (corruptPending) return "{not-valid-json";
          }
          return originalGet.call(this, name);
        };
        Storage.prototype.setItem = function (name, value) {
          if (this === window.localStorage && name === key) {
            if (mode === "quota" || mode === "blocked") {
              const errorName = mode === "quota" ? "QuotaExceededError" : "SecurityError";
              throw new DOMException("Storage write rejected", errorName);
            }
            // Simular un almacenamiento que acepta la recuperación del JSON corrupto.
            corruptPending = false;
          }
          return originalSet.call(this, name, value);
        };
      }, storageMode);
      await storagePage.goto("http://127.0.0.1:4173/curso.html", { waitUntil: "networkidle" });
      await storagePage.waitForSelector("#blocklyDiv .blocklySvg", { timeout: 90000 });
      if (storageMode === "corrupt") {
        const corruptNotice = await storagePage.locator("#learningEvidenceLabel").textContent();
        if (!corruptNotice.includes("datos locales inválidos")) {
          throw new Error("El JSON corrupto no se comunicó al iniciar: " + corruptNotice);
        }
      }
      await storagePage.evaluate(xml => {
        Blockly.Xml.domToWorkspace(Blockly.utils.xml.textToDom(xml), workspace);
      }, challengeXml);
      await storagePage.getByRole("button", { name: "Ejecutar algoritmo" }).click();
      await storagePage.waitForFunction(() => document.querySelector("#statusMsg").textContent.includes("Nivel 1 completado"), { timeout: 15000 });
      const storageState = await storagePage.evaluate(() => ({
        label: document.querySelector("#learningEvidenceLabel").textContent,
        status: document.querySelector("#statusMsg").textContent,
        stored: (() => { try { return localStorage.getItem("neurobot-progress-v1"); } catch (error) { return null; } })()
      }));
      if (storageErrors.length || !storageState.label.includes("1 intentos registrados")) {
        throw new Error("El curso falló al registrar un intento con storage " + storageMode + ": " + JSON.stringify({ storageState, storageErrors }));
      }
      if (storageMode === "corrupt") {
        const recovered = JSON.parse(storageState.stored);
        if (recovered.challenges?.["T1-N1"]?.attempts !== 1 ||
            !storageState.label.includes("guardado local disponible")) {
          throw new Error("No se recuperó el almacenamiento corrupto tras un guardado válido: " + JSON.stringify(storageState));
        }
      } else if (!storageState.label.includes("solo dura esta sesión") || storageState.stored !== null) {
        throw new Error("El fallo de persistencia no se informó correctamente (" + storageMode + "): " + JSON.stringify(storageState));
      }
      console.log("Persistencia " + storageMode + ": el reto se ejecuta sin error y el estado de guardado es explícito.");
      await storagePage.close();
    }


  } finally {
    if (browser) await browser.close();
    server.kill();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
