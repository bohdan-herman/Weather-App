import { changeLanguage } from "../services/changeLanguage";

const selectors = {
  cz: "[data-js-button-cz]",
  en: "[data-js-button-en]",
  ru: "[data-js-button-ru]",
  ua: "[data-js-button-ua]",
};

export function languageButtons() {
  const el = document.createElement("div");
  el.classList.add("language__container");

  el.innerHTML = `
    <button data-js-button-cz><b>CZ</b></button>
<button data-js-button-en><b>EN</b></button>
<button data-js-button-ua><b>UA</b></button>
<button data-js-button-ru><b>RU</b></button>
  `;

  function initLanguageButtons() {
    const en = el.querySelector(selectors.en);
    const cz = el.querySelector(selectors.cz);
    const ua = el.querySelector(selectors.ua);
    const ru = el.querySelector(selectors.ru);

    en.addEventListener("click", () => {
      changeLanguage("en");
    });
    cz.addEventListener("click", () => {
      changeLanguage("cz");
    });
    ru.addEventListener("click", () => {
      changeLanguage("ru");
    });
    ua.addEventListener("click", () => {
      changeLanguage("ua");
    });
  }

  initLanguageButtons();

  return el;
}
