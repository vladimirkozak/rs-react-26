import { useEffect, useState } from 'react';
import type { Character } from '../types';
import { ENDPOINTS } from '../api/config';

export function useCharacters(page: number, search: string) {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const params = new URLSearchParams({ page: String(page) });
    if (search.trim()) {
      params.set('name', search.trim());
    }

    const load = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const res = await fetch(`${ENDPOINTS.characters}?${params.toString()}`, {
          signal,
        });

        if (res.status === 404) {
          setCharacters([]);
          setTotalPages(0);
          setError('No characters found');
          return;
        }

        if (!res.ok) {
          throw new Error('characters failed');
        }

        const data = await res.json();
        setCharacters(data.results);
        setTotalPages(data.info.pages);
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
  }, [page, search]);

  return {
    characters,
    totalPages,
    isLoading,
    error,
  };
}
