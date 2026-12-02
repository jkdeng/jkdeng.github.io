(function () {
  var toggle = document.getElementById("theme-toggle");
  var root = document.documentElement;
  var themeColor = document.getElementById("theme-color-meta");

  if (!toggle) {
    return;
  }

  function applyTheme(theme) {
    var isDark = theme === "dark";

    root.setAttribute("data-theme", theme);
    toggle.setAttribute("aria-pressed", String(isDark));
    toggle.setAttribute("aria-label", "Switch to " + (isDark ? "light" : "dark") + " mode");
    toggle.querySelector(".theme-toggle__label").textContent = isDark ? "Light" : "Dark";

    if (themeColor) {
      themeColor.setAttribute("content", isDark ? "#0b1220" : "#ffffff");
    }
  }

  applyTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");

  toggle.addEventListener("click", function () {
    var theme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";

    applyTheme(theme);

    try {
      localStorage.setItem("preferred-theme", theme);
    } catch (error) {
      console.warn("Unable to save the theme preference.", error);
    }
  });
})();
