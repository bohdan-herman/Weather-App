import { langs } from "../../locales/language";
const forbiddenPattern = /[0-9!@#$%^&*()_+\=\[\]{};:'",.<>\/?\\|`~]/;

export function validateCity(value) {
  const lang = localStorage.getItem("language") || "en";
  if (!value) {
    return `<span data-js-form-field-error-1>${langs[lang]["[data-js-form-field-error-1]"]}</span>`;
  }
  if (value.length < 3)
    return `<span data-js-form-field-error-2>${langs[lang]["[data-js-form-field-error-2]"]}</span>`;
  if (forbiddenPattern.test(value))
    return `<span data-js-form-field-error-3>${langs[lang]["[data-js-form-field-error-3]"]}</span>`;

  return null;
}
