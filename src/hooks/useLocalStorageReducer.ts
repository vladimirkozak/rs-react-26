import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';

export function useLocalStorageReducer<State, Action>(
  key: string,
  reducer: (state: State, action: Action) => State,
  fallback: State,
  isValid: (value: unknown) => value is State,
) {
  const [state, setState] = useLocalStorage(key, fallback, isValid);

  const dispatch = useCallback(
    (action: Action) => setState((previous) => reducer(previous, action)),
    [reducer, setState],
  );

  return [state, dispatch] as const;
}
