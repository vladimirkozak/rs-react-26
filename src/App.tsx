import { Navigate, Route, Routes } from 'react-router';
import { CharactersPage } from './pages/CharactersPage';
import { AboutPage } from './pages/AboutPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { CharacterDetails } from './pages/CharacterDetails';
import { Layout } from './components/Layout';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={'/characters?page=1'} replace />} />
      <Route element={<Layout />}>
        <Route path="/characters" element={<CharactersPage />}>
          <Route path=":id" element={<CharacterDetails />} />
        </Route>
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
