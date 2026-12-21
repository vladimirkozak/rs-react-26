import { expect, test } from '@playwright/test';
import { mockCharactersApi } from './mockApi';

test.describe('Character details and 404', () => {
  test('opens and closes character details beside the list', async ({ page }) => {
    await mockCharactersApi(page);
    await page.goto('/characters?page=1');

    await page.getByRole('link', { name: 'Rick Sanchez' }).click();
    await expect(page).toHaveURL(/\/characters\/1\?page=1/u);
    const heading = page.getByRole('heading', { name: 'Rick Sanchez' });
    await expect(heading).toBeVisible();

    await page.getByRole('link', { name: /close/iu }).click();
    await expect(page).toHaveURL(/\/characters\?page=1/u);
    await expect(heading).toBeHidden();
  });

  test('renders 404 page and handles direct nested URLs', async ({ page }) => {
    await mockCharactersApi(page);
    await page.goto('/nope');

    await expect(page.getByText(/404/u)).toBeVisible();
    await page.getByRole('link', { name: /back/iu }).click();
    await expect(page).toHaveURL(/\/characters\?page=1/u);

    await page.goto('/characters/1?page=1');
    await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();
  });
});
