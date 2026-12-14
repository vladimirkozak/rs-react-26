import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SearchBar } from './SearchBar';

describe('SearchBar', () => {
  it('submits the entered city with metric units by default', async () => {
    const onSearch = vi.fn();
    const user = userEvent.setup();
    render(<SearchBar onSearch={onSearch} />);

    await user.type(screen.getByRole('textbox', { name: /city name/iu }), 'London');
    await user.click(screen.getByRole('button', { name: /search/iu }));

    expect(onSearch).toHaveBeenCalledWith('London', 'metric');
  });

  it('submits imperial units when selected', async () => {
    const onSearch = vi.fn();
    const user = userEvent.setup();
    render(<SearchBar onSearch={onSearch} />);

    await user.type(screen.getByRole('textbox', { name: /city name/iu }), 'London');
    await user.click(screen.getByRole('radio', { name: /imperial/iu }));
    await user.click(screen.getByRole('button', { name: /search/iu }));

    expect(onSearch).toHaveBeenCalledWith('London', 'imperial');
  });

  it('does not submit an empty city', async () => {
    const onSearch = vi.fn();
    const user = userEvent.setup();
    render(<SearchBar onSearch={onSearch} />);

    await user.type(screen.getByRole('textbox', { name: /city name/iu }), '   ');
    await user.click(screen.getByRole('button', { name: /search/iu }));

    expect(onSearch).not.toHaveBeenCalled();
  });
});
