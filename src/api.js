// src/api.js
import axios from "axios";

// Your working API key
const WEATHER_API_KEY = "5bbd4e6213cb384249b213fec1397518";

// ✅ Fetch all countries with required fields
export const getAllCountries = () => {
  return axios.get(
    "https://restcountries.com/v3.1/all?fields=cca3,name,capital,population,flags,currencies,region,languages,timezones,maps"
  );
};

// ✅ Fetch weather by city name
export const getWeatherByCity = (city) => {
  if (!city) return Promise.resolve(null); // handle empty capital case
  return axios.get(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`
  );
};
