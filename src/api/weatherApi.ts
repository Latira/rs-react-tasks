import { type Units } from '../components/SearchBar';
import { type WeatherData } from '../components/WeatherCard';

interface GeoResponse {
  results?: Array<{
    latitude: number;
    longitude: number;
    name: string;
  }>;
}

interface WeatherResponse {
  current: {
    temperature_2m: number;
    weather_code: number;
  };
}

export async function fetchCityWeather(
  city: string,
  units: Units,
  signal: AbortSignal,
): Promise<WeatherData> {
  const geoUrl = new URL('https://geocoding-api.open-meteo.com/v1/search');
  geoUrl.searchParams.set('name', city);
  geoUrl.searchParams.set('count', '1');
  geoUrl.searchParams.set('language', 'en');
  geoUrl.searchParams.set('format', 'json');

  const geoRes = await fetch(geoUrl, { signal });
  if (!geoRes.ok) {
    throw new Error("Can't find the city");
  }

  const geoData: GeoResponse = await geoRes.json();
  if (!geoData.results || geoData.results.length === 0) {
    throw new Error(`City "${city}" isn't found`);
  }

  const { latitude, longitude, name } = geoData.results[0];
  const tempUnit = units === 'imperial' ? 'fahrenheit' : 'celsius';

  const weatherUrl = new URL('https://api.open-meteo.com/v1/forecast');
  weatherUrl.searchParams.set('latitude', String(latitude));
  weatherUrl.searchParams.set('longitude', String(longitude));
  weatherUrl.searchParams.set('current', 'temperature_2m,weather_code');
  weatherUrl.searchParams.set('temperature_unit', tempUnit);

  const weatherRes = await fetch(weatherUrl, { signal });
  if (!weatherRes.ok) {
    throw new Error("Can't find weather data");
  }

  const weatherData: WeatherResponse = await weatherRes.json();
  return {
    name,
    temp: weatherData.current.temperature_2m,
    units,
  };
}
