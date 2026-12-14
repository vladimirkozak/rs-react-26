import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { SavedLocation } from '../types';
import { SavedLocationItem } from './SavedLocationItem';

const london: SavedLocation = {
  id: 'london-1',
  name: 'London',
  latitude: 51.5074,
  longitude: -0.1278,
  units: 'metric',
  status: 'success',
  weather: { tempC: 18, code: 1, fetchedAt: 1 },
};

function renderItem(item: SavedLocation = london, onRemove = vi.fn(), onRefetch = vi.fn()) {
  render(<SavedLocationItem item={item} onRemove={onRemove} onRefetch={onRefetch} />);
  return { onRemove, onRefetch };
}

describe('SavedLocationItem', () => {
  it('disables both buttons while loading', () => {
    renderItem({ ...london, status: 'loading' });

    expect(screen.getByRole('button', { name: /update/iu })).toBeDisabled();
    expect(screen.getByRole('button', { name: /remove/iu })).toBeDisabled();
  });

  it('shows the saved weather', () => {
    renderItem();

    expect(screen.getByText(/18°C/u)).toBeInTheDocument();
  });

  it('calls onRefetch with the location id', async () => {
    const user = userEvent.setup();
    const { onRefetch } = renderItem();

    await user.click(screen.getByRole('button', { name: /update/iu }));

    expect(onRefetch).toHaveBeenCalledWith(london.id);
  });

  it('calls onRemove with the location id', async () => {
    const user = userEvent.setup();
    const { onRemove } = renderItem();

    await user.click(screen.getByRole('button', { name: /remove/iu }));

    expect(onRemove).toHaveBeenCalledWith(london.id);
  });

  it('shows an error message when status is error', () => {
    renderItem({ ...london, status: 'error', error: 'Network error' });

    expect(screen.getByRole('alert')).toHaveTextContent('Network error');
  });
});
