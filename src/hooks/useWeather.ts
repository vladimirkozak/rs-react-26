import { useEffect, useState } from 'react';
import type { Units, WeatherResult } from '../types';

interface GeocodingResultDto {
  name: string;
  latitude: number;
  longitude: number;
}

interface GeocodingResponseDto {
  results?: GeocodingResultDto[];
}

interface ForecastResponseDto {
  current: {
    temperature_2m: number;
    weather_code: number;
  };
}

async function fetchGeocode(city: string, signal: AbortSignal) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
  const res = await fetch(url, { signal });

  if (!res.ok) {
    throw new Error('Geocoding failed');
  }

  const data: GeocodingResponseDto = await res.json();

  if (!data.results?.length) {
    throw new Error('City not found');
  }

  const { name, latitude, longitude } = data.results[0];

  return { name, latitude, longitude };
}

export async function fetchCurrentWeather(
  latitude: number,
  longitude: number,
  units: Units,
  signal: AbortSignal,
) {
  const unitParam = units === 'imperial' ? '&temperature_unit=fahrenheit' : '';
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code${unitParam}`;
  const res = await fetch(url, { signal });

  if (!res.ok) {
    throw new Error('Forecast failed');
  }

  const data: ForecastResponseDto = await res.json();

  return {
    temperature: data.current.temperature_2m,
    code: data.current.weather_code,
  };
}

async function loadWeather(
  city: string,
  units: Units,
  signal: AbortSignal,
): Promise<WeatherResult> {
  const { name, latitude, longitude } = await fetchGeocode(city, signal);
  const { temperature, code } = await fetchCurrentWeather(latitude, longitude, units, signal);

  return { name, latitude, longitude, temperature, code, units, fetchedAt: Date.now() };
}

export function useWeather(city?: string, units: Units = 'metric') {
  const [result, setResult] = useState<WeatherResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!city) {
      return;
    }

    const controller = new AbortController();
    const { signal } = controller;

    async function load(query: string) {
      setIsLoading(true);

      try {
        const weather = await loadWeather(query, units, signal);

        if (!signal.aborted) {
          setResult(weather);
          setError(null);
        }
      } catch (err) {
        if (!signal.aborted) {
          setError(err instanceof Error ? err.message : 'Something went wrong');
        }
      } finally {
        if (!signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    load(city);

    return () => controller.abort();
  }, [city, units]);

  return {
    result,
    isLoading: Boolean(city) && isLoading,
    error,
  };
}
