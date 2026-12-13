import type { SavedLocation } from '../types';

interface SavedLocationItemProps {
  item: SavedLocation;
  onRemove: (id: string) => void;
  onRefetch: (id: string) => void;
}

export function SavedLocationItem({ item, onRemove, onRefetch }: SavedLocationItemProps) {
  const isLoading = item.status === 'loading';
  const unitSymbol = item.units === 'metric' ? '°C' : '°F';

  return (
    <li>
      <strong>{item.name}</strong>
      {item.status === 'loading' && <span> — Loading...</span>}
      {item.status === 'success' && item.weather && (
        <span>
          {' '}
          — {item.weather.tempC}
          {unitSymbol} (Code: {item.weather.code})
        </span>
      )}
      {item.status === 'error' && (
        <span role="alert"> — Error: {item.error ?? 'Failed to fetch weather'}</span>
      )}
      <div>
        <button type="button" onClick={() => onRefetch(item.id)} disabled={isLoading}>
          Update
        </button>
        <button type="button" onClick={() => onRemove(item.id)} disabled={isLoading}>
          Remove
        </button>
      </div>
    </li>
  );
}
