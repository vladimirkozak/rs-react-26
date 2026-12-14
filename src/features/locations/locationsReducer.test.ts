import { describe, expect, it } from 'vitest';
import { LocationActionType, locationsReducer } from './locationsReducer';
import type { SavedLocation } from '../../types';

const london = {
  id: '51.5,-0.12',
  name: 'London',
  latitude: 51.5,
  longitude: -0.12,
  units: 'metric' as const,
  weather: { tempC: 10, code: 1, fetchedAt: 1 },
};

describe('locationsReducer add & remove', () => {
  it('adds a new location with success status', () => {
    const next = locationsReducer([], { type: LocationActionType.ADD, payload: london });

    expect(next).toEqual([{ ...london, status: 'success' }]);
  });

  it('updates a saved location on repeated add', () => {
    const state = [{ ...london, status: 'success' as const }];
    const updated = {
      ...london,
      units: 'imperial' as const,
      weather: { tempC: 50, code: 2, fetchedAt: 2 },
    };

    const next = locationsReducer(state, { type: LocationActionType.ADD, payload: updated });

    expect(next).toHaveLength(1);
    expect(next[0]).toMatchObject(updated);
  });

  it('removes a location', () => {
    const state = [{ ...london, status: 'success' as const }];
    const next = locationsReducer(state, {
      type: LocationActionType.REMOVE,
      payload: { id: london.id },
    });

    expect(next).toEqual([]);
  });
});

describe('locationsReducer refetch', () => {
  it('sets loading status on refetch', () => {
    const state = [{ ...london, status: 'success' as const }];
    const next = locationsReducer(state, {
      type: LocationActionType.REFETCH_START,
      payload: { id: london.id },
    });

    expect(next).toEqual([{ ...london, status: 'loading', error: undefined }]);
    expect(state[0].status).toBe('success');
  });

  it('stores new weather on success', () => {
    const state: SavedLocation[] = [{ ...london, status: 'loading', error: 'Old error' }];
    const weather = { tempC: 25, code: 3, fetchedAt: 2 };
    const next = locationsReducer(state, {
      type: LocationActionType.SET_SUCCESS,
      payload: { id: london.id, weather },
    });

    expect(next).toEqual([{ ...london, status: 'success', weather, error: undefined }]);
  });

  it('stores an error message on failure', () => {
    const state: SavedLocation[] = [{ ...london, status: 'loading' }];
    const next = locationsReducer(state, {
      type: LocationActionType.SET_ERROR,
      payload: { id: london.id, error: 'Failed to fetch weather' },
    });

    expect(next).toEqual([{ ...london, status: 'error', error: 'Failed to fetch weather' }]);
  });
});

describe('locationsReducer edge cases', () => {
  it('returns current state for an unknown action type', () => {
    const state: SavedLocation[] = [{ ...london, status: 'success' }];

    // @ts-expect-error testing runtime fallback for unknown action
    const next = locationsReducer(state, { type: 'UNKNOWN_ACTION' });

    expect(next).toBe(state);
  });

  it('leaves locations unchanged when id is not found', () => {
    const state: SavedLocation[] = [{ ...london, status: 'success' }];
    const weather = { tempC: 20, code: 1, fetchedAt: 2 };

    expect(
      locationsReducer(state, {
        type: LocationActionType.REFETCH_START,
        payload: { id: 'unknown-id' },
      }),
    ).toEqual(state);
    expect(
      locationsReducer(state, {
        type: LocationActionType.SET_SUCCESS,
        payload: { id: 'unknown-id', weather },
      }),
    ).toEqual(state);
    expect(
      locationsReducer(state, {
        type: LocationActionType.SET_ERROR,
        payload: { id: 'unknown-id', error: 'Error' },
      }),
    ).toEqual(state);
  });
});
