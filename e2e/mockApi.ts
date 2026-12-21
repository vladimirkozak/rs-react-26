import type { Page } from '@playwright/test';

const RICK = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  gender: 'Male',
  origin: { name: 'Earth (C-137)' },
  location: { name: 'Citadel of Ricks' },
  image: 'https://rickandmortyapi.com',
};

const MORTY = { ...RICK, id: 2, name: 'Morty Smith' };

export async function mockCharactersApi(page: Page) {
  await page.route('**/api/character**', async (route) => {
    const url = new URL(route.request().url());

    if (/\/api\/character\/\d+$/u.test(url.pathname)) {
      await route.fulfill({ json: RICK });
      return;
    }

    if (url.searchParams.get('name')) {
      await route.fulfill({ json: { info: { pages: 1 }, results: [RICK] } });
      return;
    }

    const isPageTwo = url.searchParams.get('page') === '2';
    await route.fulfill({
      json: { info: { pages: 2 }, results: [isPageTwo ? MORTY : RICK] },
    });
  });
}
