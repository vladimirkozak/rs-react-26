import { Link, Outlet } from 'react-router';
import { useCharacters } from '../hooks/useCharacters';
import type { Character } from '../types';
import { Pagination } from '../components/Pagination';
import { useCharacterSearchParams } from '../hooks/useCharacterSearchParams';
import { SearchBar } from '../components/SearchBar';
import styles from './CharactersPage.module.css';

export function CharactersPage() {
  const { search, page, setSearch, setPage, query } = useCharacterSearchParams();
  const { characters, totalPages, isLoading, error } = useCharacters(page, search);

  return (
    <div className={styles.layout}>
      <section className={styles.listSection}>
        <SearchBar key={search} initialValue={search} onSearch={setSearch} />

        {isLoading && <p>Loading characters...</p>}
        {error && (
          <div>
            <p>{error}</p>
            {(search || page > 1) && <Link to="/characters?page=1">Reset</Link>}
          </div>
        )}

        {!isLoading && !error && totalPages > 0 && (
          <>
            <ul>
              {characters.map((character: Character) => (
                <li key={character.id}>
                  <Link to={`${character.id}?${query}`}>{character.name}</Link>
                </li>
              ))}
            </ul>
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          </>
        )}
      </section>

      <aside className={styles.detailsSection}>
        <Outlet />
      </aside>
    </div>
  );
}
