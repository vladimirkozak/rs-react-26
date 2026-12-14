import { useState } from 'react';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { useWeather } from './hooks/useWeather';
import type { Units } from './types';
import { SavedLocations } from './components/SavedLocations';
import { useSavedLocations } from './hooks/useSavedLocations';
import { ErrorBoundary } from './components/ErrorBoundary';
import { CrashTestButton } from './components/CrashTestButton';

export function App() {
  const [searchParams, setSearchParams] = useState<{ query: string; units: Units }>();
  const { result, isLoading, error } = useWeather(searchParams?.query, searchParams?.units);
  const { locations, save, remove, refetch } = useSavedLocations();

  const handleSearch = (query: string, units: Units) => {
    setSearchParams({ query, units });
  };

  const handleSave = () => {
    if (result) {
      save(result);
    }
  };

  return (
    <main>
      <SearchBar onSearch={handleSearch} />
      <ErrorBoundary>
        <CrashTestButton />
        <WeatherCard result={result} isLoading={isLoading} error={error} onSave={handleSave} />
        <SavedLocations locations={locations} onRemove={remove} onRefetch={refetch} />
      </ErrorBoundary>
    </main>
  );
}
