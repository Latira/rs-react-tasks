import { useState, type FormEvent } from 'react';

export type Units = 'metric' | 'imperial';

interface SearchProps {
  onSearch: (city: string, unit: Units) => void;
}

export function SearchBar({ onSearch }: SearchProps) {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!city.trim()) return;
    onSearch(city.trim(), units);
  }
  return (
    <form onSubmit={handleSubmit}>
      <input
        aria-label="City name"
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter your city"
      />
      <select
        aria-label="Temperature units"
        value={units}
        onChange={(e) => {
          const value = e.target.value;
          if (value === 'metric' || value === 'imperial') {
            setUnits(value);
          }
        }}
      >
        <option value="metric">°C (Metric)</option>
        <option value="imperial">°F (Imperial)</option>
      </select>
      <button type="submit">Search</button>
    </form>
  );
}
