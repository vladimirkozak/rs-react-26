import { useEffect, useState } from 'react';
import type { Character } from '../types';
import { fetchCharacters } from '../api/characters';

export function useCharacters(page: number, search: string) {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const load = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const data = await fetchCharacters(page, search, signal);

        if (!signal.aborted) {
          setCharacters(data.characters);
          setTotalPages(data.totalPages);
        }
      } catch (err) {
        if (!signal.aborted) {
          setCharacters([]);
          setTotalPages(0);
          setError(err instanceof Error ? err.message : 'Something went wrong');
        }
      } finally {
        if (!signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    void load();

    return () => {
      controller.abort();
    };
  }, [page, search]);

  return {
    characters,
    totalPages,
    isLoading,
    error,
  };
}
