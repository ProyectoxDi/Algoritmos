const { chromium } = require("playwright");
const { spawn } = require("node:child_process");
const path = require("node:path");

(async () => {
  const root = path.resolve(__dirname, "..");
  const server = spawn("python3", ["-m", "http.server", "4175", "--bind", "127.0.0.1"], {
    cwd: root, stdio: "ignore"
  });
  let browser;
  try {
    await new Promise((resolve, reject) => {
      const started = Date.now();
      const poll = () => fetch("http://127.0.0.1:4175/curso.html")
        .then(r => r.ok ? resolve() : setTimeout(poll, 200))
        .catch(() => Date.now() - started > 10000
          ? reject(new Error("Servidor HTTP no inició"))
          : setTimeout(poll, 200));
      poll();
    });

    browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    const pageErrors = [];
    page.on("pageerror", error => pageErrors.push(error.message));
    page.on("requestfailed", request => {
      if (request.url().includes("unpkg.com/blockly@13.5.1/")) {
        pageErrors.push("No se pudo cargar " + request.url());
      }
    });
    await page.goto("http://127.0.0.1:4175/curso.html?tema=16", { waitUntil: "networkidle" });
    await page.waitForFunction(() =>
      !!window.Blockly && !!Blockly.getMainWorkspace() &&
      !!window.javascript && !!javascript.javascriptGenerator, { timeout: 90000 });

    const results = await page.evaluate(async () => {
      const workspace = Blockly.getMainWorkspace();
      const generator = javascript.javascriptGenerator;
      const make = (type, field, value) => {
        const block = workspace.newBlock(type);
        if (field) block.setFieldValue(String(value), field);
        block.initSvg();
        block.render();
        return block;
      };
      const number = value => make("math_number", "NUM", value);
      const connectValue = (parent, input, child) =>
        parent.getInput(input).connection.connect(child.outputConnection);
      const connectStatement = (parent, input, child) =>
        parent.getInput(input).connection.connect(child.previousConnection);
      const execute = code => new Promise((resolve, reject) => {
        const worker = new Worker("../js/runner.worker.js");
        const runId = Date.now() + Math.floor(Math.random() * 100000);
        let finished = false;
        const timer = setTimeout(() => {
          if (finished) return;
          finished = true;
          worker.terminate();
          reject(new Error("Timeout del Worker"));
        }, 9000);
        worker.onmessage = event => {
          if (finished || event.data.runId !== runId || event.data.type !== "RESULT") return;
          finished = true;
          clearTimeout(timer);
          worker.terminate();
          resolve(event.data);
        };
        worker.onerror = event => {
          if (finished) return;
          finished = true;
          clearTimeout(timer);
          worker.terminate();
          reject(new Error(event.message || "Error del Worker"));
        };
        worker.postMessage({ type: "RUN", runId, code });
      });
      const runCase = async (name, build, expected) => {
        workspace.clear();
        build();
        workspace.render();
        const code = generator.workspaceToCode(workspace);
        const result = await execute(code);
        const passed = result.status === "completed" &&
          JSON.stringify(result.salidas) === JSON.stringify(expected);
        return {
          name, passed, expected, actual: result.salidas || null,
          status: result.status, code, message: result.message || null,
          blockTypes: workspace.getAllBlocks(false).map(block => block.type)
        };
      };

      const cases = [];
      cases.push(await runCase("Lista creada y recorrida en reversa", () => {
        const list = make("lists_create_with");
        const mutation = document.createElement("mutation");
        mutation.setAttribute("items", "3");
        list.domToMutation(mutation);
        connectValue(list, "ADD0", number(1));
        connectValue(list, "ADD1", number(2));
        connectValue(list, "ADD2", number(3));
        const reverse = make("lists_reverse");
        connectValue(reverse, "LIST", list);
        const send = make("nb_enviar");
        connectValue(send, "VAL", reverse);
      }, [[3, 2, 1]]));

      cases.push(await runCase("Bucle repetir con acumulador de memoria", () => {
        const initialize = make("nb_guardar_var", "VAR", "suma");
        connectValue(initialize, "VAL", number(0));
        const repeat = make("controls_repeat_ext");
        connectValue(repeat, "TIMES", number(4));
        const add = make("nb_sumar_var", "VAR", "suma");
        connectValue(add, "VAL", number(2));
        connectStatement(repeat, "DO", add);
        initialize.nextConnection.connect(repeat.previousConnection);
        const read = make("nb_leer_var", "VAR", "suma");
        const send = make("nb_enviar");
        connectValue(send, "VAL", read);
        repeat.nextConnection.connect(send.previousConnection);
      }, [8]));

      cases.push(await runCase("Condicional con sensor y comparación", () => {
        const conditional = make("controls_if");
        const compare = make("logic_compare", "OP", "LT");
        const sensor = make("nb_sensor", "TIPO", "bateria");
        connectValue(compare, "A", sensor);
        connectValue(compare, "B", number(20));
        connectValue(conditional, "IF0", compare);
        const send = make("nb_enviar");
        connectValue(send, "VAL", make("text", "TEXT", "BAJA"));
        connectStatement(conditional, "DO0", send);
      }, ["BAJA"]));

      const topic16 = window.TEMARIO_COMPLETO.find(topic => topic.id === 16);
      const challenge4 = topic16 && topic16.niveles.find(level => level.numero === 4);
      const challenge8 = topic16 && topic16.niveles.find(level => level.numero === 8);
      if (!challenge4 || !challenge8) throw new Error("No se encontraron los validadores curriculares T16-N4/T16-N8.");

      const runAlternative = async (name, build, challenge, expectedOutput, expectedMemory) => {
        workspace.clear();
        build();
        workspace.render();
        const code = generator.workspaceToCode(workspace);
        const result = await execute(code);
        const validatorPassed = result.status === "completed" &&
          challenge.validar(result.salidas, code, result.memoria);
        return {
          name,
          passed: !!validatorPassed,
          status: result.status,
          outputs: result.salidas || null,
          memory: result.memoria || null,
          expectedOutput,
          expectedMemory,
          blockTypes: workspace.getAllBlocks(false).map(block => block.type),
          code
        };
      };

      // Alternativa T16-N4: construir explícitamente los cuatro elementos,
      // sin usar lists_repeat. El objetivo es el resultado, no un bloque concreto.
      cases.push(await runAlternative("T16-N4 alternativa sin lists_repeat", () => {
        const save = make("nb_guardar_var", "VAR", "a");
        const list = make("lists_create_with");
        const mutation = document.createElement("mutation");
        mutation.setAttribute("items", "4");
        list.domToMutation(mutation);
        connectValue(list, "ADD0", number(5));
        connectValue(list, "ADD1", number(5));
        connectValue(list, "ADD2", number(5));
        connectValue(list, "ADD3", number(5));
        connectValue(save, "VAL", list);
        const read = make("nb_leer_var", "VAR", "a");
        const send = make("nb_enviar");
        connectValue(send, "VAL", read);
        save.nextConnection.connect(send.previousConnection);
      }, challenge4, [[5, 5, 5, 5]], { a: [5, 5, 5, 5] }));

      // Alternativa T16-N8: conservar a=[1,2,3] y emitir una lista nueva
      // invertida, sin usar lists_reverse.
      cases.push(await runAlternative("T16-N8 alternativa sin lists_reverse", () => {
        const save = make("nb_guardar_var", "VAR", "a");
        const source = make("lists_create_with");
        const sourceMutation = document.createElement("mutation");
        sourceMutation.setAttribute("items", "3");
        source.domToMutation(sourceMutation);
        connectValue(source, "ADD0", number(1));
        connectValue(source, "ADD1", number(2));
        connectValue(source, "ADD2", number(3));
        connectValue(save, "VAL", source);
        const reversed = make("lists_create_with");
        const reversedMutation = document.createElement("mutation");
        reversedMutation.setAttribute("items", "3");
        reversed.domToMutation(reversedMutation);
        connectValue(reversed, "ADD0", number(3));
        connectValue(reversed, "ADD1", number(2));
        connectValue(reversed, "ADD2", number(1));
        const send = make("nb_enviar");
        connectValue(send, "VAL", reversed);
        save.nextConnection.connect(send.previousConnection);
      }, challenge8, [[3, 2, 1]], { a: [1, 2, 3] }));

      workspace.clear();
      return cases;
    });

    console.log(JSON.stringify({ status: "completed", cases: results }, null, 2));
    const failures = results.filter(result => !result.passed);
    if (failures.length || pageErrors.length) {
      throw new Error(JSON.stringify({ failures, pageErrors }, null, 2));
    }
    console.log("5 programas Blockly reales (listas, bucles/memoria, condicional/sensor y 2 alternativas curriculares T16) ejecutados en el Worker aislado.");
  } finally {
    if (browser) await browser.close();
    server.kill();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
