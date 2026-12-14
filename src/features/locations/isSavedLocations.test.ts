import { describe, expect, it } from 'vitest';
import { isSavedLocations } from './isSavedLocations';
import type { SavedLocation } from '../../types';

describe('isSavedLocations', () => {
  it('returns true for a valid array with one saved location', () => {
    const validLocations: SavedLocation[] = [
      {
        id: 'london-1',
        name: 'London',
        latitude: 51.5074,
        longitude: -0.1278,
        units: 'metric',
        status: 'success',
        weather: {
          tempC: 18,
          code: 1,
          fetchedAt: 1,
        },
      },
    ];

    expect(isSavedLocations(validLocations)).toBe(true);
  });

  it('returns false when the value is not an array', () => {
    expect(isSavedLocations({})).toBe(false);
    expect(isSavedLocations('not an array')).toBe(false);
  });

  it('returns false for a location with a wrong field type', () => {
    const invalidLocations = [
      {
        id: 'london-1',
        name: 'London',
        latitude: '51.5',
        longitude: -0.1278,
        units: 'metric',
        status: 'success',
      },
    ];

    expect(isSavedLocations(invalidLocations)).toBe(false);
  });
});
