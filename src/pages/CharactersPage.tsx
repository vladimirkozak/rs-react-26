import { Link, Outlet } from 'react-router';
import { useCharacters } from '../hooks/useCharacters';
import type { Character } from '../types';

export function CharactersPage() {
  const { characters } = useCharacters();

  return (
    <div>
      {characters.map((character: Character) => (
        <Link key={character.id} to={String(character.id)}>
          <div>{character.name}</div>
        </Link>
      ))}
      <Outlet />
    </div>
  );
}
