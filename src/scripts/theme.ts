const THEME_KEY = "theme";
const LIGHT = "light";
const DARK = "dark";

function getPreferredTheme(): string {
  const stored = localStorage.getItem(THEME_KEY);
  if (stored) return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? DARK
    : LIGHT;
}

// Reuse the value already set by the inline FOUC-prevention script if available.
let themeValue: string =
  (window as unknown as { __theme?: { value: string } }).__theme?.value ??
  getPreferredTheme();

function persist(): void {
  localStorage.setItem(THEME_KEY, themeValue);
  reflect();
}

function reflect(): void {
  const root = document.firstElementChild;
  root?.setAttribute("data-theme", themeValue);
  root?.classList.toggle("dark", themeValue === DARK);
  document.querySelector("#theme-btn")?.setAttribute("aria-label", themeValue);

  // Fill every <meta name="theme-color"> with the computed background colour
  // so iOS Safari and standalone status bars match the active theme without flash.
  const bg = themeValue === DARK ? "#141311" : "#faf9f6";
  document.querySelectorAll("meta[name='theme-color']").forEach(meta => {
    meta.setAttribute("content", bg);
  });
}

function setup(): void {
  reflect();
  const btn = document.querySelector("#theme-btn");
  if (btn && !btn.hasAttribute("data-theme-bound")) {
    btn.setAttribute("data-theme-bound", "true");
    btn.addEventListener("click", () => {
      themeValue = themeValue === LIGHT ? DARK : LIGHT;
      persist();
    });
  }
}

setup();

// Re-run after View Transitions navigation.
document.addEventListener("astro:after-swap", setup);

// Carry the theme-color value across View Transitions to prevent status-bar
// flashes during page transitions.
document.addEventListener("astro:before-swap", event => {
  const color = themeValue === DARK ? "#141311" : "#faf9f6";
  (event as { newDocument: Document }).newDocument
    .querySelectorAll("meta[name='theme-color']")
    .forEach(meta => meta.setAttribute("content", color));
});

// Sync with OS-level dark/light preference changes.
window
  .matchMedia("(prefers-color-scheme: dark)")
  .addEventListener("change", ({ matches }) => {
    themeValue = matches ? DARK : LIGHT;
    persist();
  });
