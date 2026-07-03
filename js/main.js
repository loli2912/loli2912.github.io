// Light / dark theme toggle with persistence.
// Priority: saved choice > dark (default).
(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  const initial = saved || "dark";

  applyTheme(initial);

  document.addEventListener("DOMContentLoaded", function () {
    const toggle = document.getElementById("theme-toggle");
    if (!toggle) return;

    updateIcon(toggle);
    toggle.addEventListener("click", function () {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("theme", next);
      updateIcon(toggle);
    });
  });

  function applyTheme(theme) {
    root.dataset.theme = theme;
  }

  function updateIcon(toggle) {
    const dark = root.dataset.theme === "dark";
    toggle.textContent = dark ? "☀️" : "🌙";
    toggle.setAttribute(
      "aria-label",
      dark ? "Switch to light mode" : "Switch to dark mode"
    );
  }
})();
