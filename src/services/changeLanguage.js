import { langs } from "../locales/language";

export function changeLanguage(language, save = true) {
  if (save) {
    localStorage.setItem("language", language);
  }

  document.documentElement.lang = language;
  const dict = langs[language];

  function applyLanguage(dict) {
    for (const [selector, text] of Object.entries(dict)) {
      const el = document.querySelector(selector);
      if (!el) continue;

      if (el.tagName === "INPUT") {
        el.placeholder = text;
      } else {
        el.textContent = text;
      }
    }
  }

  applyLanguage(dict);
}
