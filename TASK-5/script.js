// API KEY

const apiKey = "9c7e24d5c189af1890e928eac9295bb8";

// ELEMENTS

const cityInput = document.getElementById("cityInput");

const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");

const temperature = document.getElementById("temperature");

const description = document.getElementById("description");

const humidity = document.getElementById("humidity");

const wind = document.getElementById("wind");

// SEARCH BUTTON

searchBtn.addEventListener("click", () => {

  const city = cityInput.value;

  if(city !== ""){
    getWeather(city);
  }

});

// FETCH WEATHER

async function getWeather(city){

  const url =
  `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try{

    const response = await fetch(url);

    const data = await response.json();

    // UPDATE UI

    cityName.innerHTML = data.name;

    temperature.innerHTML =
    `${Math.round(data.main.temp)}°C`;

    description.innerHTML =
    data.weather[0].description;

    humidity.innerHTML =
    `${data.main.humidity}%`;

    wind.innerHTML =
    `${data.wind.speed} km/h`;

  }

  catch(error){

    alert("City not found!");

  }

}