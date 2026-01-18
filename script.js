const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherInfo = document.getElementById("weatherInfo");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city !== "") {
    getCoordinates(city);
  }
});

async function getCoordinates(city) {
  try {
    weatherInfo.innerHTML = "Loading...";

    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
    );

    const geoData = await geoResponse.json();

    if (!geoData.results) {
      throw new Error("City not found");
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    getWeather(latitude, longitude, name, country);
  } catch (error) {
    weatherInfo.innerHTML = `<p>${error.message}</p>`;
  }
}

async function getWeather(lat, lon, name, country) {
  try {
    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
    );

    const weatherData = await weatherResponse.json();

    displayWeather(weatherData, name, country);
  } catch (error) {
    weatherInfo.innerHTML = `<p>Failed to fetch weather</p>`;
  }
}

function displayWeather(data, name, country) {
  const { temperature: temp, windspeed: wind } = data.current_weather;

  weatherInfo.innerHTML = `
    <h2>${name}, ${country}</h2>

    <p>🌡 Temperature: ${temp}°C</p>
    <p>💨 Wind Speed: ${wind} km/h</p>
  `;
}