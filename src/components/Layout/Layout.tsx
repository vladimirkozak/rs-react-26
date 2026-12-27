import { NavLink, Outlet } from 'react-router';
import { ThemeToggle } from '../ui/ThemeToggle';
import { useAppSelector } from '../../store/hooks';

export function Layout() {
  const totalCount = useAppSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0),
  );

  return (
    <div>
      <header>
        <nav>
          <NavLink to="/">Products</NavLink>
          <NavLink to="/cart">Cart {totalCount > 0 && `(${totalCount})`}</NavLink>
        </nav>
        <ThemeToggle />
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
