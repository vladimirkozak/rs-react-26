import { expect, test } from '@playwright/test';
import { mockCharactersApi } from './mockApi';

test.describe('Catalog list: pagination and search', () => {
  test('paginates through list and updates URL', async ({ page }) => {
    await mockCharactersApi(page);
    await page.goto('/');

    await expect(page).toHaveURL(/\/characters\?page=1/u);
    const prev = page.getByRole('button', { name: /prev/iu });
    const next = page.getByRole('button', { name: /next/iu });
    await expect(prev).toBeDisabled();

    await next.click();
    await expect(page).toHaveURL(/\/characters\?page=2/u);
    await expect(page.getByRole('link', { name: 'Morty Smith' })).toBeVisible();
    await expect(page.getByText(/2\s*\/\s*2/u)).toBeVisible();
    await expect(next).toBeDisabled();
  });

  test('searches characters and resets page to 1', async ({ page }) => {
    await mockCharactersApi(page);
    await page.goto('/characters?page=2');

    await page.getByPlaceholder(/search by name/iu).fill('rick');
    await page.getByRole('button', { name: /search/iu }).click();

    await expect(page).toHaveURL(/\/characters\?page=1&name=rick/u);
    await expect(page.getByRole('link', { name: 'Rick Sanchez' })).toBeVisible();
  });
});
