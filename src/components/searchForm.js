import { validateCity } from "../services/validators/cityValidator";
import { checkCityExists, weatherResponse } from "../services/api";
import { renderCity } from "../services/renderCity";

const selectors = {
  errors: "[data-js-form-field-errors]",
  input: "[data-js-city-search-input]",
  form: "[data-js-city-search-form]",
};

export function searchForm() {
  const mainContent = document.createElement("div");
  mainContent.classList.add("searchForm__container");
  mainContent.innerHTML = `
<form method="get" class="city-search" novalidate data-js-city-search-form>
 <input type="text" name="city" id="cityInput" placeholder="Search town" autocomplete="off" aria-errormessage="login-errors" minlength="3" required data-js-city-search-input />
 <button type="submit" data-js-city-search-button><b>Search</b></button>
  </form> 
  <span class="field__errors" id="login-errors" data-js-form-field-errors></span>`;

  function attachFormController() {
    const form = mainContent.querySelector(selectors.form);
    const input = mainContent.querySelector(selectors.input);
    const errorSpan = mainContent.querySelector(selectors.errors);

    function validate() {
      const error = validateCity(input.value.trim());

      if (error) {
        errorSpan.innerHTML = error;

        input.setAttribute("aria-invalid", "true");
        return false;
      }

      errorSpan.textContent = "";
      input.setAttribute("aria-invalid", "false");
      return true;
    }

    input.addEventListener("change", validate);
    input.addEventListener("blur", validate);
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      if (validate()) {
        const cityData = await checkCityExists(input.value.trim());

        if (!cityData) {
          errorSpan.textContent = "City not found";
          input.setAttribute("aria-invalid", "true");
          return;
        }

        errorSpan.textContent = "";
        input.setAttribute("aria-invalid", "false");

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
      }
    });
  }
  attachFormController();
  return mainContent;
}
