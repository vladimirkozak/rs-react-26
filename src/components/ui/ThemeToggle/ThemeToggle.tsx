import { useTheme } from '../../../context/ThemeContext';
import styles from './ThemeToggle.module.css';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === 'light';

  return (
    <button type="button" className={styles.toggle} onClick={toggleTheme}>
      {isLight ? '🌙 dark' : '☀️ light'}
    </button>
  );
}
