import { SavedLocationItem } from './SavedLocationItem';
import type { SavedLocation } from '../types';

interface SavedLocationsProps {
  locations: SavedLocation[];
  onRemove: (id: string) => void;
  onRefetch: (id: string) => void;
}

export function SavedLocations({ locations, onRemove, onRefetch }: SavedLocationsProps) {
  return (
    <div>
      <h2>Saved Locations ({locations.length})</h2>
      {locations.length === 0 ? (
        <p>No saved locations yet.</p>
      ) : (
        <ul>
          {locations.map((loc) => (
            <SavedLocationItem key={loc.id} item={loc} onRemove={onRemove} onRefetch={onRefetch} />
          ))}
        </ul>
      )}
    </div>
  );
}
