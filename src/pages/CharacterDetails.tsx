import { useParams } from 'react-router';
import { useCharacter } from '../hooks/useCharacter';

export function CharacterDetails() {
  const { id } = useParams();
  const { character } = useCharacter(id);

  return <div>{character?.name}</div>;
}
