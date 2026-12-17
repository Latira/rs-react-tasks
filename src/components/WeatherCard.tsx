import { type Units } from './SearchBar';

export interface WeatherData {
  name: string;
  temp: number;
  units: Units;
}

interface WeatherCardProps {
  isLoading: boolean;
  error: string | null;
  weather: WeatherData | null;
}

export function WeatherCard({ isLoading, error, weather }: WeatherCardProps) {
  if (isLoading) {
    return <p>Loading...</p>;
  }
  if (error) {
    return <p role="alert">{error}</p>;
  }
  if (weather) {
    return (
      <div>
        <h2>{weather.name}</h2>
        <p>
          {weather.temp}°{weather.units === 'metric' ? 'C' : 'F'}
        </p>
      </div>
    );
  }
  return <p>Search for a city to see the weather.</p>;
}
