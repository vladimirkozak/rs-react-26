import { NavLink, Outlet } from 'react-router';
import { ThemeToggle } from '../ui/ThemeToggle/ThemeToggle';
import styles from './Layout.module.css';
import { CartSummary } from '../Cart/CartSummary/CartSummary';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { useEffect } from 'react';
import { loadProducts } from '../../store/slices/productsSlice';

const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? styles.activeLink : styles.link;

export function Layout() {
  const dispatch = useAppDispatch();
  const status = useAppSelector((state) => state.products.status);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(loadProducts());
    }
  }, [dispatch, status]);

  return (
    <div>
      <header className={styles.header}>
        <nav className={styles.nav}>
          <NavLink to="/" className={linkClass}>
            Products
          </NavLink>
          <NavLink to="/cart" className={linkClass}>
            Cart
          </NavLink>
        </nav>
        <div className={styles.actions}>
          <CartSummary />
          <ThemeToggle />
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
