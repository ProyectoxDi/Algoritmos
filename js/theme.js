(function (root) {
  "use strict";

  var VALID_THEMES = ["dark", "light"];
  var STORAGE_KEY = "neurobot-theme";
  var mediaQuery = null;
  var initialized = false;
  var gridObserver = null;
  var themeObserver = null;

  function readPreference() {
    try {
      var saved = root.localStorage.getItem(STORAGE_KEY);
      return VALID_THEMES.indexOf(saved) >= 0 ? saved : null;
    } catch (_) {
      return null;
    }
  }

  function systemTheme() {
    try {
      mediaQuery = root.matchMedia ? root.matchMedia("(prefers-color-scheme: light)") : null;
      return mediaQuery && mediaQuery.matches ? "light" : "dark";
    } catch (_) {
      return "dark";
    }
  }

  function updateButton(theme) {
    if (!root.document) return;
    var button = root.document.getElementById("themeToggle");
    if (!button) return;
    var isLight = theme === "light";
    button.textContent = isLight ? "Modo oscuro" : "Modo claro";
    // El nombre accesible coincide exactamente con la etiqueta visible.
    button.setAttribute("aria-label", button.textContent);
    button.setAttribute("title", "Cambiar a modo " + (isLight ? "oscuro" : "claro"));
    button.setAttribute("aria-pressed", String(isLight));
  }

  function updateBlocklyGrid(theme) {
    if (!root.document) return;
    var color = theme === "light" ? "#938879" : "#77777f";
    var workspace = root.document.getElementById("blocklyDiv");
    var wasObserving = !!(gridObserver && workspace);
    // WebKit conserva el recurso SVG de patrón si solo mutamos sus atributos.
    // Reemplazar cada marca fuerza a reconstruir el nodo que pinta el patrón.
    if (wasObserving) gridObserver.disconnect();
    var marks = root.document.querySelectorAll("#blocklyDiv svg defs pattern > *");
    for (var i = 0; i < marks.length; i += 1) {
      var mark = marks[i];
      if (!mark.parentNode) continue;
      var replacement = mark.cloneNode(true);
      replacement.setAttribute("fill", color);
      replacement.setAttribute("stroke", color);
      replacement.setAttribute("opacity", "1");
      replacement.setAttribute("fill-opacity", "1");
      replacement.removeAttribute("style");
      mark.parentNode.replaceChild(replacement, mark);
    }
    if (wasObserving) {
      gridObserver.observe(workspace, { childList: true, subtree: true });
    }
  }

  function observeBlocklyGrid() {
    if (!root.document || typeof root.MutationObserver !== "function") return;
    var workspace = root.document.getElementById("blocklyDiv");
    if (workspace && !gridObserver) {
      gridObserver = new root.MutationObserver(function () {
        updateBlocklyGrid(root.document.documentElement.getAttribute("data-theme"));
      });
      gridObserver.observe(workspace, { childList: true, subtree: true });
    }
    if (!themeObserver) {
      themeObserver = new root.MutationObserver(function () {
        updateBlocklyGrid(root.document.documentElement.getAttribute("data-theme"));
      });
      themeObserver.observe(root.document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"]
      });
    }
    updateBlocklyGrid(root.document.documentElement.getAttribute("data-theme"));
  }

  function setTheme(theme, persist) {
    if (VALID_THEMES.indexOf(theme) < 0 || !root.document) return false;
    root.document.documentElement.setAttribute("data-theme", theme);
    observeBlocklyGrid();
    updateBlocklyGrid(theme);
    updateButton(theme);
    if (persist !== false) {
      try { root.localStorage.setItem(STORAGE_KEY, theme); } catch (_) {}
    }
    return true;
  }

  function toggleTheme() {
    var current = root.document && root.document.documentElement.getAttribute("data-theme");
    return setTheme(current === "light" ? "dark" : "light", true);
  }

  function applyInitialTheme() {
    if (!root.document) return "dark";
    var theme = readPreference() || systemTheme();
    root.document.documentElement.setAttribute("data-theme", theme);
    return theme;
  }

  function init() {
    if (!root.document) return "dark";
    var saved = readPreference();
    var theme = saved || systemTheme();
    setTheme(theme, false);
    observeBlocklyGrid();

    if (!initialized) {
      initialized = true;
      var button = root.document.getElementById("themeToggle");
      if (button) button.addEventListener("click", toggleTheme);
      if (mediaQuery && typeof mediaQuery.addEventListener === "function") {
        mediaQuery.addEventListener("change", function (event) {
          if (!readPreference()) setTheme(event.matches ? "light" : "dark", false);
        });
      } else if (mediaQuery && typeof mediaQuery.addListener === "function") {
        mediaQuery.addListener(function (event) {
          if (!readPreference()) setTheme(event.matches ? "light" : "dark", false);
        });
      }
    }
    return theme;
  }

  root.NeurobotTheme = {
    init: init,
    applyInitialTheme: applyInitialTheme,
    setTheme: setTheme,
    toggleTheme: toggleTheme,
    getTheme: function () {
      return root.document ? root.document.documentElement.getAttribute("data-theme") : null;
    }
  };
}(typeof window !== "undefined" ? window : this));
