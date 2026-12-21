import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CharactersPage } from './CharactersPage';

function mockSearchResponse(input: string | URL | Request) {
  const isUnknown = String(input).includes('name=unknown');
  if (isUnknown) {
    return Promise.resolve({ ok: false, status: 404 });
  }
  return Promise.resolve({
    ok: true,
    status: 200,
    json: () =>
      Promise.resolve({
        info: { pages: 1 },
        results: [{ id: 1, name: 'Rick Sanchez' }],
      }),
  });
}

describe('CharactersPage search', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('submits search query and resets page to 1', async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn(mockSearchResponse);
    vi.stubGlobal('fetch', fetchMock);

    render(
      <MemoryRouter initialEntries={['/characters?page=2']}>
        <CharactersPage />
      </MemoryRouter>,
    );

    const input = await screen.findByPlaceholderText(/search by name/iu);
    await user.type(input, 'rick');
    await user.click(screen.getByRole('button', { name: /search/iu }));

    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
    expect(fetchMock).toHaveBeenLastCalledWith(
      expect.stringMatching(/page=1.*name=rick/u),
      expect.anything(),
    );
  });

  it('shows error and Reset link on 404, resetting to /characters?page=1', async () => {
    const user = userEvent.setup();
    vi.stubGlobal('fetch', vi.fn(mockSearchResponse));

    render(
      <MemoryRouter initialEntries={['/characters?page=1&name=unknown']}>
        <CharactersPage />
      </MemoryRouter>,
    );

    expect(await screen.findByText(/no characters found/iu)).toBeInTheDocument();
    const resetLink = screen.getByRole('link', { name: /reset/iu });
    expect(resetLink).toHaveAttribute('href', '/characters?page=1');

    await user.click(resetLink);
    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
  });
});
