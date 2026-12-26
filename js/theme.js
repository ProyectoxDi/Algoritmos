(function (root) {
  "use strict";

  var VALID_THEMES = ["dark", "light"];
  var STORAGE_KEY = "neurobot-theme";
  var mediaQuery = null;
  var initialized = false;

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
    button.textContent = isLight ? "🌙 Modo oscuro" : "☀️ Modo claro";
    // El texto visible del botón cambia con el tema y ya proporciona su nombre accesible.
    button.removeAttribute("aria-label");
    button.setAttribute("title", "Cambiar a modo " + (isLight ? "oscuro" : "claro"));
    button.setAttribute("aria-pressed", String(isLight));
  }

  function setTheme(theme, persist) {
    if (VALID_THEMES.indexOf(theme) < 0 || !root.document) return false;
    root.document.documentElement.setAttribute("data-theme", theme);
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
