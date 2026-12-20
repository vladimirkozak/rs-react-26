import { useEffect, useState } from 'react';
import type { Character } from '../types';
import { ENDPOINTS } from '../api/config';

export function useCharacters() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const load = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const res = await fetch(`${ENDPOINTS.characters}`, {
          signal,
        });

        if (!res.ok) {
          throw new Error('characters failed');
        }

        const data = await res.json();
        setCharacters(data.results);
      } catch (err) {
        if (!signal.aborted) {
          setError(err instanceof Error ? err.message : 'Something went wrong');
        }
      } finally {
        if (!signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    load();

    return () => {
      controller.abort();
    };
  }, []);

  return {
    characters,
    isLoading,
    error,
  };
}
