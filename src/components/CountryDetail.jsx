import React from "react";

export default function CountryDetail({ country }) {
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
        <li><strong>Capital:</strong> {country.capital?.[0] || "N/A"}</li>
        <li><strong>Population:</strong> {country.population?.toLocaleString() || "N/A"}</li>
        <li>
          <strong>Currency:</strong>{" "}
          {currency ? `${currency.name} (${currency.symbol})` : "N/A"}
        </li>
      </ul>
    </div>
  );
}
