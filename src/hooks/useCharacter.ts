import { useEffect, useState } from 'react';
import type { Character } from '../types';
import { ENDPOINTS } from '../api/config';

async function fetchCharacter(id: string, signal: AbortSignal) {
  const res = await fetch(`${ENDPOINTS.characters}/${id}`, { signal });

  if (!res.ok) {
    throw new Error(res.status === 404 ? 'Character not found' : 'character failed');
  }

  return res.json();
}

export function useCharacter(id: string | undefined) {
  const [character, setCharacter] = useState<Character | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      return;
    }

    const controller = new AbortController();
    const { signal } = controller;

    const load = async () => {
      setIsLoading(true);
      setError(null);

      try {
        setCharacter(await fetchCharacter(id, signal));
      } catch (err) {
        if (!signal.aborted) {
          setError(err instanceof Error ? err.message : 'Something went wrong');
          setCharacter(null);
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
  }, [id]);

  if (!id) {
    return { character: null, isLoading: false, error: null };
  }

  return {
    character,
    isLoading,
    error,
  };
}
