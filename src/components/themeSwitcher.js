export function switchThemeButtons() {
  const el = document.createElement("div");
  el.classList.add("switcher__container");

  function switchTheme() {
    const html = document.documentElement;
    const sun = el.querySelector("[data-js-button-sun]");
    const moon = el.querySelector("[data-js-button-moon]");

    sun.addEventListener("click", () => {
      html.classList.add("light");
      html.classList.remove("dark");
    });

    moon.addEventListener("click", () => {
      html.classList.add("dark");
      html.classList.remove("light");
    });
  }

  el.innerHTML = `
    <button class="sun" data-js-button-sun>
      <span class="material-symbols-outlined">
brightness_7
</span>
    </button>
    <button class="moon" data-js-button-moon>
  <span class="material-symbols-outlined">
bedtime
</span>
    </button>
  `;
  switchTheme();
  return el;
}
