import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';

function mockFetch() {
  vi.stubGlobal(
    'fetch',
    vi.fn((url: string) => {
      const body = url.includes('geocoding')
        ? { results: [{ name: 'London', latitude: 51.5, longitude: -0.12 }] }
        : { current: { temperature_2m: 18, weather_code: 1 } };

      return new Response(JSON.stringify(body));
    }),
  );
}

async function searchCity(user: ReturnType<typeof userEvent.setup>, city: string) {
  await user.type(screen.getByRole('textbox', { name: /city name/iu }), city);
  await user.click(screen.getByRole('button', { name: /^search$/iu }));
}

async function searchAndSaveLondon() {
  mockFetch();
  const user = userEvent.setup();
  const rendered = render(<App />);

  await searchCity(user, 'London');
  await user.click(await screen.findByRole('button', { name: /^save$/iu }));

  return { user, ...rendered };
}

afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
});

describe('App search', () => {
  it('shows weather for the searched city', async () => {
    mockFetch();
    const user = userEvent.setup();
    render(<App />);

    await searchCity(user, 'London');

    expect(
      await screen.findByRole('heading', { name: /weather for london/iu }),
    ).toBeInTheDocument();
  });

  it('shows an error when city is not found', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => new Response(JSON.stringify({ results: [] }))),
    );
    const user = userEvent.setup();
    render(<App />);

    await searchCity(user, 'Unknown');

    expect(await screen.findByRole('alert')).toBeInTheDocument();
  });
});

describe('App saved locations', () => {
  it('saves and removes a location', async () => {
    const { user } = await searchAndSaveLondon();

    const removeButton = screen.getByRole('button', { name: /^remove$/iu });
    expect(removeButton).toBeInTheDocument();

    await user.click(removeButton);
    expect(screen.queryByRole('button', { name: /^remove$/iu })).not.toBeInTheDocument();
  });

  it('persists saved locations across remounts', async () => {
    const { unmount } = await searchAndSaveLondon();

    unmount();
    render(<App />);

    expect(screen.getByText(/london/iu)).toBeInTheDocument();
    expect(screen.getByText(/18°C/u)).toBeInTheDocument();
  });
});

describe('App location updates', () => {
  it('updates the weather of a saved location', async () => {
    const { user } = await searchAndSaveLondon();

    vi.stubGlobal(
      'fetch',
      vi.fn(
        () => new Response(JSON.stringify({ current: { temperature_2m: 25, weather_code: 2 } })),
      ),
    );

    await user.click(screen.getByRole('button', { name: /update/iu }));
    expect(await screen.findByText(/25°C/u)).toBeInTheDocument();
  });

  it('shows an error when update fails', async () => {
    const { user } = await searchAndSaveLondon();

    vi.stubGlobal(
      'fetch',
      vi.fn(() => new Response(null, { status: 500 })),
    );

    await user.click(screen.getByRole('button', { name: /update/iu }));
    expect(await screen.findByText(/forecast failed/iu)).toBeInTheDocument();
  });
});
