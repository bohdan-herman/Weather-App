export async function checkCityExists(cityName) {
  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      cityName,
    )}&count=1`,
  );

  if (!response.ok) return null;

  const data = await response.json();

  return Array.isArray(data.results) && data.results.length > 0
    ? data.results[0]
    : null;
}

export async function weatherResponse(cityData) {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast
    ?latitude=${cityData.latitude}
    &longitude=${cityData.longitude}
    &current=temperature_2m,relative_humidity_2m,wind_speed_10m,pressure_msl,weather_code
    &timezone=auto`.replace(/\s+/g, ""),
  );

  if (!response.ok) return null;

  const data = await response.json();

  return data.current;
}
