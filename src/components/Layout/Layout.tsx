import { NavLink, Outlet } from 'react-router';
import { ThemeToggle } from '../ui/ThemeToggle/ThemeToggle';
import { useAppSelector } from '../../store/hooks';
import styles from './Layout.module.css';
import { selectTotalCount } from '../../store/selectors/cartSelectors';

const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? styles.activeLink : styles.link;

export function Layout() {
  const totalCount = useAppSelector(selectTotalCount);

  return (
    <div>
      <header className={styles.header}>
        <nav className={styles.nav}>
          <NavLink to="/" className={linkClass}>
            Products
          </NavLink>
          <NavLink to="/cart" className={linkClass}>
            Cart {totalCount > 0 && `(${totalCount})`}
          </NavLink>
        </nav>
        <ThemeToggle />
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
