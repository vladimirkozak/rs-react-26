import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CharactersPage } from './CharactersPage';
import userEvent from '@testing-library/user-event';

function createPaginatedFetchMock() {
  return vi.fn((input: string | URL | Request) => {
    const url = String(input);
    const isPageTwo = url.includes('page=2');

    return Promise.resolve({
      ok: true,
      status: 200,
      json: () =>
        Promise.resolve({
          info: { pages: 2 },
          results: [isPageTwo ? { id: 2, name: 'Morty Smith' } : { id: 1, name: 'Rick Sanchez' }],
        }),
    });
  });
}

describe('CharactersPage pagination', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('navigates from page 1 to page 2 and updates button states', async () => {
    const fetchMock = createPaginatedFetchMock();
    vi.stubGlobal('fetch', fetchMock);
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/characters?page=1']}>
        <CharactersPage />
      </MemoryRouter>,
    );

    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
    expect(screen.getByText(/1\s*\/\s*2/u)).toBeInTheDocument();

    const prevButton = screen.getByRole('button', { name: /prev/iu });
    const nextButton = screen.getByRole('button', { name: /next/iu });

    expect(prevButton).toBeDisabled();
    expect(nextButton).toBeEnabled();

    await user.click(nextButton);

    expect(await screen.findByText('Morty Smith')).toBeInTheDocument();
    expect(fetchMock).toHaveBeenLastCalledWith(
      expect.stringContaining('page=2'),
      expect.anything(),
    );
    expect(screen.getByText(/2\s*\/\s*2/u)).toBeInTheDocument();
    expect(prevButton).toBeEnabled();
    expect(nextButton).toBeDisabled();
  });
});
