import { Link, Outlet } from 'react-router';
import { useCharacters } from '../hooks/useCharacters';
import type { Character } from '../types';
import { Pagination } from '../components/Pagination';
import { useCharacterSearchParams } from '../hooks/useCharacterSearchParams';

export function CharactersPage() {
  const { search, page, setSearch, setPage, query } = useCharacterSearchParams();
  const { characters, totalPages, isLoading, error } = useCharacters(page, search);

  return (
    <div>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by name"
      />

      {isLoading && <p>Loading characters...</p>}
      {error && <p>{error}</p>}

      {!isLoading && !error && totalPages > 0 && (
        <ul>
          {characters.map((character: Character) => (
            <li key={character.id}>
              <Link to={`${character.id}?${query}`}>{character.name}</Link>
            </li>
          ))}
        </ul>
      )}
      <Outlet />
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}
