// src/App.jsx
import React, { useEffect, useState } from "react";
import { getAllCountries } from "./api";
import CountryList from "./components/CountryList";
import CountryDetail from "./components/CountryDetail";
import SearchBar from "./components/SearchBar";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";

export default function App() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [query, setQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(null);

  // fetch & sort
  const fetchCountries = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getAllCountries();
      const data = res.data || [];
      // sort alphabetically
      data.sort((a, b) => a.name.common.localeCompare(b.name.common));
      setCountries(data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch countries. Please check your internet.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCountries();
  }, []);

  // filter by search query
  const filtered = countries.filter((c) =>
    c.name.common.toLowerCase().includes(query.toLowerCase())
  );

  if (loading) return <Loader />;

  if (error) return <ErrorMessage message={error} onRetry={fetchCountries} />;

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white p-6">
      <h1 className="text-3xl md:text-4xl font-extrabold text-center mb-6">
        🌍 Countries Info
      </h1>

      <div className="max-w-6xl mx-auto">
        <SearchBar value={query} onChange={setQuery} />

        <div className="flex flex-col md:flex-row gap-6">
          {/* left: list */}
          <CountryList
            countries={filtered}
            onSelect={(c) => setSelectedCountry(c)}
            selectedCca3={selectedCountry?.cca3}
          />

          {/* right: detail */}
          <div className="flex-1">
            {selectedCountry ? (
              <CountryDetail country={selectedCountry} />
            ) : (
              <div className="bg-white/10 p-6 rounded-2xl shadow text-center">
                <p className="text-lg">Click a country to see details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
