import { useEffect, useRef, type Dispatch } from 'react';
import { LocationActionType, type LocationActions } from '../features/locations/locationsReducer';
import type { SavedLocation } from '../types';
import { fetchCurrentWeather } from './useWeather';

async function refetchLocation(
  { id, latitude, longitude, units }: SavedLocation,
  signal: AbortSignal,
  dispatch: Dispatch<LocationActions>,
) {
  try {
    const { temperature, code } = await fetchCurrentWeather(latitude, longitude, units, signal);

    if (!signal.aborted) {
      const weather = { tempC: temperature, code, fetchedAt: Date.now() };
      dispatch({ type: LocationActionType.SET_SUCCESS, payload: { id, weather } });
    }
  } catch (err) {
    if (!signal.aborted) {
      const error = err instanceof Error ? err.message : 'Something went wrong';
      dispatch({ type: LocationActionType.SET_ERROR, payload: { id, error } });
    }
  }
}

export function useRefetchLocations(
  locations: SavedLocation[],
  dispatch: Dispatch<LocationActions>,
) {
  const controllersRef = useRef(new Map<string, AbortController>());

  useEffect(() => {
    const controllers = controllersRef.current;
    const loading = locations.filter((loc) => loc.status === 'loading');

    controllers.forEach((controller, id) => {
      if (!loading.some((loc) => loc.id === id)) {
        controller.abort();
        controllers.delete(id);
      }
    });

    loading.forEach((loc) => {
      if (!controllers.has(loc.id)) {
        const controller = new AbortController();
        controllers.set(loc.id, controller);
        refetchLocation(loc, controller.signal, dispatch);
      }
    });
  }, [locations, dispatch]);

  useEffect(() => {
    const controllers = controllersRef.current;

    return () => {
      controllers.forEach((controller) => controller.abort());
      controllers.clear();
    };
  }, []);
}
