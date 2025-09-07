// src/api.js
import axios from "axios";

export const getAllCountries = () => {
  // request only the fields we need (includes cca3 for a stable key)
  return axios.get(
    "https://restcountries.com/v3.1/all?fields=cca3,name,capital,population,flags,currencies"
  );
};
