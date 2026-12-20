import type { Character } from '../types';
import { ENDPOINTS } from './config';

export interface CharactersPageData {
  characters: Character[];
  totalPages: number;
}

export async function fetchCharacters(
  page: number,
  search: string,
  signal: AbortSignal,
): Promise<CharactersPageData> {
  const params = new URLSearchParams({ page: String(page) });
  const name = search.trim();

  if (name) {
    params.set('name', name);
  }

  const res = await fetch(`${ENDPOINTS.characters}?${params}`, {
    signal,
  });

  if (res.status === 404) {
    throw new Error('No characters found');
  }

  if (!res.ok) {
    throw new Error('characters failed');
  }

  const data = await res.json();

  return {
    characters: data.results,
    totalPages: data.info.pages,
  };
}
