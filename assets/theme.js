// Light/dark theme, shared by every page. Loaded in <head> so the page never flashes the wrong one.
// Light is the default, whatever the system uses; the visitor's choice on the button is remembered.
(() => {
  const root = document.documentElement;
  let theme = "light";
  try { if (localStorage.getItem("theme") === "dark") theme = "dark"; } catch (e) {}
  const apply = () => {
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0a0a0a" : "#ffffff");
    document.getElementById("theme")?.setAttribute("aria-pressed", String(theme === "dark"));
  };
  apply();
  document.addEventListener("DOMContentLoaded", () => {
    apply();
    document.getElementById("theme").addEventListener("click", () => {
      theme = theme === "dark" ? "light" : "dark";
      try { localStorage.setItem("theme", theme); } catch (e) {}
      apply();
    });
  });
})();
