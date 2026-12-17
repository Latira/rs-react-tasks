import { SearchBar, type Units } from './components/SearchBar';
import { useState, useEffect } from 'react';
import { WeatherCard, type WeatherData } from './components/WeatherCard';
import { fetchCityWeather } from './api/weatherApi';

export function App() {
  const [lastSearch, setLastSearch] = useState<{ city: string; units: Units } | null>(null);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!lastSearch) return;
    const controller = new AbortController();

    fetchCityWeather(lastSearch.city, lastSearch.units, controller.signal)
      .then((data) => {
        setWeather(data);
        setError(null);
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Unknown error');
        setWeather(null);
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });
    return () => controller.abort();
  }, [lastSearch]);

  function handleSearch(city: string, units: Units) {
    setIsLoading(true);
    setError(null);
    setLastSearch({ city, units });
  }

  return (
    <main>
      <h1>Weather Dashboard</h1>
      <SearchBar onSearch={handleSearch} />
      {lastSearch && (
        <p>
          Searching weather for: {lastSearch.city} ({lastSearch.units})
        </p>
      )}
      <WeatherCard isLoading={isLoading} error={error} weather={weather} />
    </main>
  );
}
