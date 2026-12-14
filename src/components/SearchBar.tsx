import { useState, type SubmitEvent } from 'react';
import type { Units } from '../types';

interface SearchBarProps {
  onSearch: (query: string, units: Units) => void;
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [units, setUnits] = useState<Units>('metric');

  const onSubmitHandler = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (query.trim()) {
      onSearch(query.trim(), units);
    }
  };

  return (
    <form onSubmit={onSubmitHandler}>
      <h2>Search</h2>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Enter city name"
        aria-label="City name"
      />
      <label>
        <input
          type="radio"
          name="units"
          value="metric"
          checked={units === 'metric'}
          onChange={() => setUnits('metric')}
        />
        Metric (°C)
      </label>
      <label>
        <input
          type="radio"
          name="units"
          value="imperial"
          checked={units === 'imperial'}
          onChange={() => setUnits('imperial')}
        />
        Imperial (°F)
      </label>
      <button type="submit">Search</button>
    </form>
  );
}
