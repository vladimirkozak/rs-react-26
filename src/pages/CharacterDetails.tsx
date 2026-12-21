import { Link, useLocation, useParams } from 'react-router';
import { useCharacter } from '../hooks/useCharacter';

export function CharacterDetails() {
  const { id } = useParams();
  const { search } = useLocation();
  const { character, isLoading, error } = useCharacter(id);

  if (isLoading) {
    return <p>Loading details ...</p>;
  }

  if (error || !character) {
    return (
      <div>
        <p>{error ?? 'Character not found'}</p>
        <Link to={`/characters${search}`}>Close</Link>
      </div>
    );
  }

  return (
    <aside>
      <Link to={`/characters${search}`}>Close</Link>
      <h2>{character?.name}</h2>
      <img src={character?.image} alt={character?.name} />
      <p>Status: {character?.status}</p>
      <p>Species: {character?.species}</p>
      <p>Gender: {character?.gender}</p>
      <p>Origin: {character?.origin.name}</p>
      <p>Location: {character?.location.name}</p>
    </aside>
  );
}
