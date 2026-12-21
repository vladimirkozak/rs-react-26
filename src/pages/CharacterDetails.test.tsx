import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';

const MOCK_CHARACTER = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  gender: 'Male',
  origin: { name: 'Earth (C-137)', url: '' },
  location: { name: 'Citadel of Ricks', url: '' },
  image: 'https://rickandmortyapi.com',
};

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

function createMasterDetailFetchMock() {
  return vi.fn((input: string | URL | Request) => {
    const isDetail = String(input).endsWith('/character/1');
    return Promise.resolve({
      ok: true,
      status: 200,
      json: () =>
        Promise.resolve(
          isDetail ? MOCK_CHARACTER : { info: { pages: 1 }, results: [MOCK_CHARACTER] },
        ),
    });
  });
}

describe('Master-detail flow', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('opens and closes character details via Outlet', async () => {
    const user = userEvent.setup();
    vi.stubGlobal('fetch', createMasterDetailFetchMock());
    renderAt('/characters?page=1');

    await user.click(await screen.findByRole('link', { name: 'Rick Sanchez' }));
    expect(await screen.findByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /close/iu }));
    expect(screen.queryByRole('heading', { name: 'Rick Sanchez' })).not.toBeInTheDocument();
  });

  it('shows loading indicator while fetching details', async () => {
    let resolveDetail!: (value: unknown) => void;
    const pending = new Promise((resolve) => {
      resolveDetail = resolve;
    });
    vi.stubGlobal(
      'fetch',
      vi.fn(() => pending),
    );
    renderAt('/characters/1?page=1');

    expect(screen.getByText(/loading details/iu)).toBeInTheDocument();
    resolveDetail({
      ok: true,
      status: 200,
      json: () => Promise.resolve(MOCK_CHARACTER),
    });
    expect(await screen.findByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
  });

  it('shows error message when character is not found', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve({ ok: false, status: 404 })),
    );
    renderAt('/characters/999?page=1');

    expect(await screen.findByText(/character not found/iu)).toBeInTheDocument();
  });
});
