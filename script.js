const weatherCodeMap = {
  0: ["Clear Sky", "./images/sun.png"],
  1: ["Mainly Clear", "./images/sun.png"],
  2: ["Partly Cloudy", "./images/cloudy.png"],
  3: ["Overcast", "./images/overcast.png"],
  45: ["Fog", "./images/fog.png"],
  48: ["Depositing Rime Fog", "./images/fog.png"],
  51: ["Light Drizzle", "./images/rain.png"],
  53: ["Moderate Drizzle", "./images/rain.png"],
  55: ["Dense Drizzle", "./images/rain.png"],
  56: ["Light Freezing Drizzle", "./images/rain.png"],
  57: ["Dense Freezing Drizzle", "./images/rain.png"],
  61: ["Slight Rain", "./images/rain.png"],
  63: ["Moderate Rain", "./images/rain.png"],
  65: ["Heavy Rain", "./images/rain.png"],
  66: ["Light Freezing Rain", "./images/rain.png"],
  67: ["Dense Freezing Rain", "./images/rain.png"],
  71: ["Light Snow", "./images/snow.png"],
  73: ["Moderate Snow", "./images/snow.png"],
  75: ["Heavy Snow", "./images/snow.png"],
  77: ["Snow Grains", "./images/snow.png"],
  80: ["Slight Rain Showers", "./images/rain.png"],
  81: ["Moderate Rain Showers", "./images/rain.png"],
  82: ["Violent Rain Showers", "./images/rain.png"],
  85: ["Slight Snow Showers", "./images/snow.png"],
  86: ["Heavy Snow Showers", "./images/snow.png"],
  95: ["Thunderstorm", "./images/thunderstorm.png"],
  96: ["Thunderstorm With Slight Hail", "./images/thunderstorm.png"],
  99: ["Thunderstorm With Heavy Hail", "./images/thunderstorm.png"]
};

const cityInput = document.getElementById("cityinput");
const searchbutton = document.getElementById("searchbutton");
searchbutton.addEventListener("click", getweather);

cityInput.addEventListener("keypress" ,function(e){
    if(e.key === "Enter"){
        getweather();
    }
});

async function getweather() {
  const city = cityInput.value.trim();

  if (city == "") {
    alert("Please enter a city name.");
    return;
  }

  //geocoding API (City -> Latitude & Longitude)
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;
  const geoResponse = await fetch(geoUrl);
  const geoData = await geoResponse.json();

  if (!geoData.results) {
    alert("City not found.");
    return;
  }

  const latitude = geoData.results[0].latitude;
  const longitude = geoData.results[0].longitude;
  const country = geoData.results[0].country;
  const cityName = geoData.results[0].country;

  //weather API
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m`;
  const weatherResponse = await fetch(weatherUrl);
  const weatherData = await weatherResponse.json();

  const temperature = weatherData.current.temperature_2m;
  const feelsLike = weatherData.current.apparent_temperature;
  const windSpeed = weatherData.current.wind_speed_10m;
  const weatherCode = weatherData.current.weather_code;
  const humidity = weatherData.current.relative_humidity_2m;

  const updatedTime = new Date();

  const formatted = updatedTime.toLocaleString("en-IN",{
    month:"short",
    day : "numeric",
    year : "numeric",
    hour : "2-digit",
    minute : "2-digit",
    hour12 : true
  });

  const weatherInfo = weatherCodeMap[weatherCode];
  // const [weatherInfo, weatherImage] = weatherCodeMap[weatherCode];

  let weatherCondition = "Unknown";
  let weatherImage = "./images/cloudy.png";

  if (weatherInfo) {
    weatherCondition = weatherInfo[0];
    weatherImage = weatherInfo[1];
  }

  if (country && city != country) {
    document.getElementById("city").innerText = `${city}, ${country}`;
  } else {
    document.getElementById("city").innerText = `${city}`;
  }

  document.getElementById("weatherimage").src = weatherImage;
  document.getElementById("temperature").innerText = `${temperature}°C`;
  document.getElementById("feelslike").innerText = `Feels Like ${feelsLike}°C`;
  document.getElementById("weathercondition").innerText = weatherCondition;
  document.getElementById("windspeed").innerText = `${windSpeed}km/h`;
  document.getElementById("humidity").innerText = `${humidity}%`;
  document.getElementById("lastupdated").innerText = `Last Updated: ${formatted}`;
}
