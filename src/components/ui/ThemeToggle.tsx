import { useTheme } from '../../context/ThemeContext';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === 'light';

  return (
    <button type="button" onClick={toggleTheme}>
      {isLight ? '🌙 dark' : '☀️ light'}
    </button>
  );
}
