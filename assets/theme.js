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
    // The entrance in style.css runs once: without this, the app cards would fade again on every language change.
    Promise.allSettled(document.getAnimations().filter((x) => x.animationName === "fade-in").map((x) => x.finished)).then(() => root.classList.add("entered"));
    document.getElementById("theme").addEventListener("click", () => {
      theme = theme === "dark" ? "light" : "dark";
      try { localStorage.setItem("theme", theme); } catch (e) {}
      apply();
    });
  });
})();
