import type { SavedLocation } from '../../types';

export const LocationActionType = {
  ADD: 'ADD',
  REMOVE: 'REMOVE',
  REFETCH_START: 'REFETCH_START',
  SET_SUCCESS: 'SET_SUCCESS',
  SET_ERROR: 'SET_ERROR',
} as const;

export type LocationActions =
  | {
      type: typeof LocationActionType.ADD;
      payload: Omit<SavedLocation, 'status' | 'error' | 'weather'> & {
        weather: NonNullable<SavedLocation['weather']>;
      };
    }
  | {
      type: typeof LocationActionType.REMOVE;
      payload: { id: string };
    }
  | {
      type: typeof LocationActionType.REFETCH_START;
      payload: { id: string };
    }
  | {
      type: typeof LocationActionType.SET_SUCCESS;
      payload: { id: string; weather: NonNullable<SavedLocation['weather']> };
    }
  | {
      type: typeof LocationActionType.SET_ERROR;
      payload: { id: string; error: string };
    };

export function locationsReducer(state: SavedLocation[], action: LocationActions): SavedLocation[] {
  switch (action.type) {
    case LocationActionType.ADD: {
      const saved: SavedLocation = { ...action.payload, status: 'success', error: undefined };
      const exists = state.some((loc) => loc.id === saved.id);

      return exists ? state.map((loc) => (loc.id === saved.id ? saved : loc)) : [...state, saved];
    }

    case LocationActionType.REMOVE:
      return state.filter((loc) => loc.id !== action.payload.id);

    case LocationActionType.REFETCH_START:
      return state.map((loc) =>
        loc.id === action.payload.id ? { ...loc, status: 'loading', error: undefined } : loc,
      );

    case LocationActionType.SET_SUCCESS:
      return state.map((loc) =>
        loc.id === action.payload.id
          ? { ...loc, status: 'success', weather: action.payload.weather, error: undefined }
          : loc,
      );

    case LocationActionType.SET_ERROR:
      return state.map((loc) =>
        loc.id === action.payload.id
          ? { ...loc, status: 'error', error: action.payload.error }
          : loc,
      );

    default:
      return state;
  }
}
