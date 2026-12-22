(() => {
  const root = document.documentElement;
  const storageKey = "theme";

  function getTheme() {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved === "dark" || saved === "light") return saved;
    } catch { /* storage unavailable */ }
    return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.classList.toggle("dark", theme === "dark");
    root.classList.toggle("light", theme === "light");
    const btn = document.querySelector(".theme-toggle");
    if (btn) {
      const isDark = theme === "dark";
      btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      btn.setAttribute("aria-pressed", String(isDark));
    }
  }

  applyTheme(getTheme());

  document.addEventListener("DOMContentLoaded", () => {
    const btn = document.querySelector(".theme-toggle");
    if (!btn) return;
    applyTheme(getTheme());
    btn.addEventListener("click", () => {
      const next = root.classList.contains("dark") ? "light" : "dark";
      try {
        localStorage.setItem(storageKey, next);
      } catch { /* storage unavailable */ }
      applyTheme(next);
    });
  });
})();
