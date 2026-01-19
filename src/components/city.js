import { langs } from "../locales/language";

export function city() {
  const el = document.createElement("div");

  el.classList.add("city__container");

  const saveCityToLocalStorage = (name) => {
    const cities = JSON.parse(localStorage.getItem("cities")) || [];
    if (!cities.includes(name)) {
      cities.push(name);
      localStorage.setItem("cities", JSON.stringify(cities));
      return true;
    }
    return false;
  };

  const saveCityToContainer = (name) => {
    const container = document.querySelector("[data-js-cities-container]");
    container.innerHTML += `<div class="menu_city__container"><button class="searchButton" data-js-city-button-search>${name}</button> <button class="deleteButton" data-js-city-button-delete><span class="material-symbols-outlined">
delete
</span></button></div>`;
  };

  function saveCity(name) {
    const button = el.querySelector("[data-js-save-city]");
    button.addEventListener("click", () => {
      const wasSaved = saveCityToLocalStorage(name);
      if (wasSaved) {
        saveCityToContainer(name);
      } else {
        console.log("City already saved");
      }
    });
  }

  function setCity(name, temperature, humidity, wind, pressure) {
    const lang = localStorage.getItem("language") || "en";
    el.innerHTML = `
    <h1>${name}</h1>
<div class="wheather__info"><p data-js-temperature>${langs[lang]["[data-js-temperature]"]}</p><span>${temperature} &#8451;</span></div>
<div class="wheather__info"><p data-js-humidity>${langs[lang]["[data-js-humidity]"]}</p><span>${humidity} %</span></div>
<div class="wheather__info">  <p data-js-wind>${langs[lang]["[data-js-wind]"]}</p><span>${wind} m/s</span></div>
<div class="wheather__info"><p data-js-pressure>${langs[lang]["[data-js-pressure]"]}</p><span>${pressure} hPa</span></div>  
    <button class="saveCity" data-js-save-city>${langs[lang]["[data-js-save-city]"]}</button>`;
    saveCity(name);
  }

  return {
    el,
    setCity,
  };
}
