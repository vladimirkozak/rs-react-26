import { LocationActionType, locationsReducer } from '../features/locations/locationsReducer';
import { isSavedLocations } from '../features/locations/isSavedLocations';
import type { WeatherResult } from '../types';
import { useLocalStorageReducer } from './useLocalStorageReducer';
import { useRefetchLocations } from './useRefetchLocations';

export function useSavedLocations() {
  const [locations, dispatch] = useLocalStorageReducer(
    'saved-locations',
    locationsReducer,
    [],
    isSavedLocations,
  );

  useRefetchLocations(locations, dispatch);

  const save = (result: WeatherResult) => {
    const { name, latitude, longitude, units, temperature, code, fetchedAt } = result;

    dispatch({
      type: LocationActionType.ADD,
      payload: {
        id: `${latitude},${longitude}`,
        name,
        latitude,
        longitude,
        units,
        weather: { tempC: temperature, code, fetchedAt },
      },
    });
  };

  const remove = (id: string) => {
    dispatch({ type: LocationActionType.REMOVE, payload: { id } });
  };

  const refetch = (id: string) => {
    dispatch({ type: LocationActionType.REFETCH_START, payload: { id } });
  };

  return { locations, save, remove, refetch };
}
