import { city } from "../components/city";

export function renderCity(weatherData) {
  const main = document.querySelector("main");
  const oldCity = main.querySelector(".city__container");
  if (oldCity) oldCity.remove();

  const cityComponent = city();

  cityComponent.setCity(
    weatherData.name,
    weatherData.temperature,
    weatherData.humidity,
    weatherData.wind,
    weatherData.pressure,
  );

  main.append(cityComponent.el);
  cityComponent.el.classList.add("seen");
}
