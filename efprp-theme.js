// EFPRP shared theme. Keep this file identical in every EFPRP app.
// Load it in <head>, without defer, so that the page never flashes in the wrong theme.
// A button with the attribute data-theme-toggle changes the theme.
(() => {
  const KEY = "efprp-theme";
  const device = window.matchMedia("(prefers-color-scheme: dark)");
  const SUN = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>';
  const MOON = '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>';

  function saved() {
    try { return localStorage.getItem(KEY); } catch { return null; }
  }

  function apply(theme) {
    document.documentElement.dataset.theme = theme;
    const label = theme === "dark" ? "Use light theme" : "Use dark theme";
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.setAttribute("aria-label", label);
      button.title = label;
      button.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${theme === "dark" ? SUN : MOON}</svg>`;
    });
  }

  const current = () => saved() || (device.matches ? "dark" : "light");

  apply(current());
  document.addEventListener("DOMContentLoaded", () => apply(current()));
  device.addEventListener("change", () => apply(current()));
  document.addEventListener("click", (event) => {
    if (!event.target.closest("[data-theme-toggle]")) return;
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    // Back to the device's own theme: forget the choice, so the app follows the device again
    try {
      if (theme === (device.matches ? "dark" : "light")) localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, theme);
    } catch { /* private window: the choice lasts until the page closes */ }
    apply(theme);
  });
})();
