// src/components/CountryDetail.jsx
import React, { useEffect, useState } from "react";
import { getWeatherByCity } from "../api";

export default function CountryDetail({ country }) {
  const [weather, setWeather] = useState(null);
  const [loadingWeather, setLoadingWeather] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!country?.capital?.[0]) return;

    const fetchWeather = async () => {
      setLoadingWeather(true);
      setError(null);
      try {
        const res = await getWeatherByCity(country.capital[0]);
        setWeather(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load weather 🌦️");
      } finally {
        setLoadingWeather(false);
      }
    };

    fetchWeather();
  }, [country]);

  if (!country) return <p className="text-center">Select a country...</p>;

  const currency = country.currencies
    ? Object.values(country.currencies)[0]
    : null;

  return (
    <div className="flex-1 bg-white/10 p-6 rounded-2xl shadow overflow-y-auto">
      {/* Flag + Country Name */}
      <div className="flex flex-col items-center mb-6">
        <img
          src={country.flags?.png}
          alt={country.name.common}
          className="w-32 h-20 rounded shadow-lg mb-3"
        />
        <h2 className="text-3xl font-bold">{country.name.common}</h2>
      </div>

      {/* Basic Info */}
      <ul className="space-y-2 text-sm text-center">
        <li><strong>Capital:</strong> {country.capital?.[0]}</li>
        <li><strong>Region:</strong> {country.region}</li>
        <li><strong>Population:</strong> {country.population?.toLocaleString()}</li>
        <li>
          <strong>Currency:</strong>{" "}
          {currency ? `${currency.name} (${currency.symbol})` : ""}
        </li>
        <li>
          <strong>Languages:</strong>{" "}
          {country.languages ? Object.values(country.languages).join(", ") : ""}
        </li>
        <li>
          <strong>Timezones:</strong> {country.timezones?.join(", ")}
        </li>
        <li>
          <strong>Map:</strong>{" "}
          <a
            href={country.maps.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-200"
          >
            View on Google Maps
          </a>
        </li>
      </ul>

      {/* Weather Info */}
      <div className="mt-6 text-center">
        <h3 className="text-lg font-semibold">🌦️ Weather in {country.capital?.[0]}</h3>
        {loadingWeather && <p>Loading weather...</p>}
        {error && <p className="text-red-400">{error}</p>}
        {weather && !loadingWeather && (
          <div className="mt-2">
            <p><strong>Temperature:</strong> {weather.main.temp} °C</p>
            <p><strong>Condition:</strong> {weather.weather[0].description}</p>
            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="Weather Icon"
              className="mx-auto mt-2"
            />
          </div>
        )}
      </div>
    </div>
  );
}
