import { Link, Outlet, useSearchParams } from 'react-router';
import { useCharacters } from '../hooks/useCharacters';
import type { Character } from '../types';
import { useEffect } from 'react';
import { Pagination } from '../components/Pagination';

export function CharactersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('name') ?? '';
  const page = Math.max(1, Number(searchParams.get('page')) || 1);

  const { characters, totalPages, isLoading, error } = useCharacters(page, search);

  useEffect(() => {
    if (!searchParams.has('page')) {
      const next = new URLSearchParams(searchParams);
      next.set('page', '1');
      setSearchParams(next, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const handleSearch = (value: string) => {
    const next = new URLSearchParams();

    if (value) {
      next.set('name', value);
    }

    next.set('page', '1');
    setSearchParams(next);
  };

  const goToPage = (p: number) => {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(p));
    setSearchParams(next);
  };

  return (
    <div>
      {isLoading && <p>Loading characters...</p>}
      {error && <p>{error}</p>}
      <div>
        <input
          type="text"
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search by name"
        />
      </div>

      {!isLoading && !error && (
        <ul>
          {characters.map((character: Character) => (
            <li key={character.id}>
              <Link to={`${character.id}?${searchParams.toString()}`}>{character.name}</Link>
            </li>
          ))}
        </ul>
      )}
      <Outlet />
      <Pagination page={page} totalPages={totalPages} onPageChange={goToPage} />
    </div>
  );
}
