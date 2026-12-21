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
  const [result, setResult] = useState<{
    id: string;
    character: Character | null;
    error: string | null;
  } | null>(null);

  useEffect(() => {
    if (!id) {
      return;
    }

    const controller = new AbortController();
    const { signal } = controller;

    const load = async () => {
      try {
        const character = await fetchCharacter(id, signal);

        if (!signal.aborted) {
          setResult({ id, character, error: null });
        }
      } catch (err) {
        if (!signal.aborted) {
          const error = err instanceof Error ? err.message : 'Something went wrong';
          setResult({ id, character: null, error });
        }
      }
    };

    void load();

    return () => {
      controller.abort();
    };
  }, [id]);

  const current = result && result.id === id ? result : null;

  return {
    character: current?.character ?? null,
    isLoading: Boolean(id) && !current,
    error: current?.error ?? null,
  };
}
