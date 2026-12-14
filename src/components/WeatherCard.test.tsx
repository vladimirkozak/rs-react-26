import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { WeatherResult } from '../types';
import { WeatherCard } from './WeatherCard';

describe('WeatherCard', () => {
  it('shows a loading message', () => {
    render(<WeatherCard result={null} isLoading error={null} onSave={vi.fn()} />);

    expect(screen.getByText(/loading weather/iu)).toBeInTheDocument();
  });

  it('shows an error message', () => {
    render(<WeatherCard result={null} isLoading={false} error="City not found" onSave={vi.fn()} />);

    expect(screen.getByRole('alert')).toHaveTextContent('City not found');
  });

  it('calls onSave when Save is clicked', async () => {
    const onSave = vi.fn();
    const user = userEvent.setup();
    const result: WeatherResult = {
      name: 'London',
      latitude: 51.5074,
      longitude: -0.1278,
      temperature: 18,
      code: 1,
      units: 'metric',
      fetchedAt: 1700000000000,
    };

    render(<WeatherCard result={result} isLoading={false} error={null} onSave={onSave} />);

    await user.click(screen.getByRole('button', { name: /save/iu }));

    expect(onSave).toHaveBeenCalledTimes(1);
  });
});
