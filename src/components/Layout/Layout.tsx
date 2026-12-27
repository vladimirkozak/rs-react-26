import { NavLink, Outlet } from 'react-router';
import { ThemeToggle } from '../ui/ThemeToggle';

export function Layout() {
  return (
    <div>
      <header>
        <nav>
          <NavLink to="/">Products</NavLink>
          <NavLink to="/cart">Cart</NavLink>
        </nav>
        <ThemeToggle />
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
