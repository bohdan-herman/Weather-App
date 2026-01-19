import { renderCity } from "../services/renderCity";
import { checkCityExists, weatherResponse } from "../services/api";

export function menuContainer() {
  const el = document.createElement("div");
  el.classList.add("menu__container");

  const getCitiesHTML = () => {
    const cities = JSON.parse(localStorage.getItem("cities")) || [];
    return cities
      .map(
        (
          city,
        ) => `<div class="menu_city__container"><button class="searchButton" data-js-city-button-search>${city} </button><button class="deleteButton" data-js-city-button-delete><span class="material-symbols-outlined">
delete
</span></button></div>`,
      )
      .join("");
  };

  el.innerHTML = `<button id="burger"><span class="material-symbols-outlined">
menu
</span></button>

  <nav id="menu">
  <button id="closeButton"><span class="material-symbols-outlined">
close
</span></button>
    <div class="always" data-js-cities-container>
     ${getCitiesHTML()} 
    </div>
  </nav>`;

  const initCityButtons = () => {
    el.addEventListener("click", async (e) => {
      const searchBtn = e.target.closest("[data-js-city-button-search]");
      const deleteBtn = e.target.closest("[data-js-city-button-delete]");
      if (searchBtn) {
        const cityName = searchBtn.textContent.trim();
        const cityData = await checkCityExists(cityName);
        const weatherData = await weatherResponse(cityData);

        const weather = {
          name: cityData.name,
          temperature: weatherData.temperature_2m,
          humidity: weatherData.relative_humidity_2m,
          wind: weatherData.wind_speed_10m,
          pressure: weatherData.pressure_msl,
        };

        renderCity({
          name: weather.name,
          temperature: weather.temperature,
          humidity: weather.humidity,
          wind: weather.wind,
          pressure: weather.pressure,
        });
      } else if (deleteBtn) {
        const cityContainer = deleteBtn.closest(".menu_city__container");
        const cityName = cityContainer
          .querySelector("[data-js-city-button-search]")
          .textContent.trim();

        let cities = JSON.parse(localStorage.getItem("cities")) || [];
        cities = cities.filter((city) => city !== cityName);
        localStorage.setItem("cities", JSON.stringify(cities));

        cityContainer.remove();
      }
    });
  };

  initCityButtons();
  return el;
}

export function menuLogic(headerContent, menuContent, buttonsContainer) {
  const burger = menuContent.querySelector("#burger");
  const menu = menuContent.querySelector("#menu");
  const closeButton = menuContent.querySelector("#closeButton");
  const mq = window.matchMedia("(max-width: 600px)");

  function moveButtons(e) {
    if (e.matches) {
      menu.append(buttonsContainer);
    } else {
      headerContent.insertBefore(buttonsContainer, menuContent);
    }
  }

  moveButtons(mq);
  mq.addEventListener("change", moveButtons);

  burger.onclick = () => {
    menu.classList.toggle("open");
  };
  closeButton.onclick = () => {
    menu.classList.remove("open");
  };
  document.addEventListener("click", (e) => {
    if (
      !e.target.closest("#menu") &&
      !e.target.closest("#burger") &&
      !e.target.closest(".language__container") &&
      !e.target.closest(".switcher__container") &&
      !e.target.closest(".menu_city__container") &&
      !e.target.closest("[data-js-save-city]")
    )
      menu.classList.remove("open");
  });
}
