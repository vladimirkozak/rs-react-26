import type { SavedLocation } from '../../types';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isWeather(value: unknown) {
  return (
    isRecord(value) &&
    typeof value.tempC === 'number' &&
    typeof value.code === 'number' &&
    typeof value.fetchedAt === 'number'
  );
}

function isSavedLocation(value: unknown): value is SavedLocation {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    typeof value.latitude === 'number' &&
    typeof value.longitude === 'number' &&
    (value.units === 'metric' || value.units === 'imperial') &&
    (value.status === 'idle' ||
      value.status === 'loading' ||
      value.status === 'success' ||
      value.status === 'error') &&
    (value.weather === undefined || isWeather(value.weather)) &&
    (value.error === undefined || typeof value.error === 'string')
  );
}

export function isSavedLocations(value: unknown): value is SavedLocation[] {
  return Array.isArray(value) && value.every((item) => isSavedLocation(item));
}
