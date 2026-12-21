import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

function mockCharactersFetch() {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: () =>
        Promise.resolve({
          info: { pages: 2 },
          results: [{ id: 1, name: 'Rick Sanchez' }],
        }),
    }),
  );
}

describe('App routing', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders About page on /about', () => {
    renderAt('/about');
    expect(screen.getByRole('heading', { name: /about/iu })).toBeInTheDocument();
  });

  it('renders 404 page with back link on unknown route', () => {
    renderAt('/nope');
    expect(screen.getByText(/404/u)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /back/iu })).toHaveAttribute(
      'href',
      '/characters?page=1',
    );
  });

  it('redirects from / to /characters?page=1 and renders list', async () => {
    mockCharactersFetch();
    renderAt('/');

    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
    expect(screen.getByText(/1\s*\/\s*2/u)).toBeInTheDocument();
  });
});
