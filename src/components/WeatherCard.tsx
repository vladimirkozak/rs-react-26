import type { WeatherResult } from '../types';

interface WeatherCardProps {
  result: WeatherResult | null;
  isLoading: boolean;
  error: string | null;
  onSave: () => void;
}

export function WeatherCard({ result, isLoading, error, onSave }: WeatherCardProps) {
  if (isLoading) {
    return (
      <section aria-busy="true">
        <p>Loading weather...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section role="alert">
        <p>Error: {error}</p>
      </section>
    );
  }

  if (!result) {
    return null;
  }

  const unitSymbol = result.units === 'metric' ? '°C' : '°F';

  return (
    <section>
      <h2>Weather for {result.name}</h2>
      <p>
        {result.temperature}
        {unitSymbol} — Code {result.code}
      </p>
      <button type="button" onClick={onSave}>
        Save
      </button>
    </section>
  );
}
