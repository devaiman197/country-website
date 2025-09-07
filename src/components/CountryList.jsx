// src/components/CountryList.jsx
import React from "react";

export default function CountryList({ countries = [], onSelect, selectedCca3 }) {
  return (
    <div className="md:w-80 w-full">
      <div className="bg-white/10 p-4 rounded-2xl shadow h-[70vh] overflow-y-auto">
        {countries.length === 0 ? (
          <p className="text-center text-sm">No countries found.</p>
        ) : (
          countries.map((country) => {
            const active = selectedCca3 === country.cca3;
            return (
              <button
                key={country.cca3}
                onClick={() => onSelect(country)}
                className={`w-full flex items-center gap-3 py-2 px-3 mb-2 rounded-lg transition transform ${
                  active
                    ? "bg-white/30 scale-105"
                    : "bg-white/5 hover:bg-white/20"
                }`}
              >
                {/* Small flag */}
                <img
                  src={country.flags?.png}
                  alt={`Flag of ${country.name.common}`}
                  className="w-6 h-4 object-cover rounded-sm shadow"
                />
                {/* Country name */}
                <span className="font-medium text-sm">{country.name.common}</span>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
