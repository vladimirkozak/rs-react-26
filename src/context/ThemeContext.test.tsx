import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { ThemeProvider, useTheme } from './ThemeContext';

function ThemeConsumer() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button type="button" onClick={toggleTheme}>
      Current: {theme}
    </button>
  );
}

describe('ThemeContext', () => {
  beforeEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset.theme;
  });

  it('toggles theme and syncs dataset.theme with localStorage', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <ThemeConsumer />
      </ThemeProvider>,
    );

    const button = screen.getByRole('button');
    const initialTheme = document.documentElement.dataset.theme;

    await user.click(button);

    const nextTheme = initialTheme === 'dark' ? 'light' : 'dark';
    expect(document.documentElement.dataset.theme).toBe(nextTheme);
    expect(localStorage.getItem('app-theme')).toBe(nextTheme);
  });

  it('throws an error when useTheme is used outside ThemeProvider', () => {
    expect(() => render(<ThemeConsumer />)).toThrow(/ThemeProvider/iu);
  });
});
