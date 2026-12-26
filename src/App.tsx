import { ProductList } from './components/ProductList/ProductList';
import { ThemeToggle } from './components/ui/ThemeToggle';
import { ThemeProvider } from './context/ThemeContext';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole Mini-shop here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */
export function App() {
  return (
    <ThemeProvider>
      <main>
        <h1>Mini-shop — start here</h1>
        <ThemeToggle />
        <ProductList />
      </main>
    </ThemeProvider>
  );
}
