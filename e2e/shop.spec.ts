import { expect, test } from '@playwright/test';

const mockProducts = [
  {
    id: 1,
    title: 'Test Backpack',
    price: 25.5,
    description: 'Durable everyday backpack',
    category: 'bags',
    image: 'https://example.com',
  },
  {
    id: 2,
    title: 'Running Shoes',
    price: 50,
    description: 'Lightweight running shoes',
    category: 'shoes',
    image: 'https://example.com',
  },
];

test.describe('Mini-shop cart and navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.route('**/products', async (route) => {
      await route.fulfill({ json: mockProducts });
    });
    await page.goto('/');
  });

  test('adds product to cart and updates summary', async ({ page }) => {
    await page.getByRole('button', { name: 'add to cart' }).first().click();

    const summary = page.getByLabel('Cart summary');
    await expect(summary).toContainText('Items: 1');
    await expect(summary).toContainText('25.50');
  });

  test('changes quantity and removes item on /cart', async ({ page }) => {
    await page.getByRole('button', { name: 'add to cart' }).first().click();
    await page.getByRole('link', { name: 'Cart' }).click();

    await expect(page.getByText('Test Backpack')).toBeVisible();
    await page.getByRole('button', { name: 'Increase quantity' }).click();
    await expect(page.getByLabel('Cart summary')).toContainText('Items: 2');

    await page.getByRole('button', { name: 'Decrease quantity' }).click();
    await expect(page.getByLabel('Cart summary')).toContainText('Items: 1');

    await page.getByRole('button', { name: 'Remove' }).click();
    await expect(page.getByText('Your cart is empty')).toBeVisible();
  });
});

test.describe('Mini-shop persistence and theme', () => {
  test.beforeEach(async ({ page }) => {
    await page.route('**/products', async (route) => {
      await route.fulfill({ json: mockProducts });
    });
    await page.goto('/');
  });

  test('persists cart across navigation and page reload', async ({ page }) => {
    await page.getByRole('button', { name: 'add to cart' }).first().click();
    await page.getByRole('link', { name: 'Cart' }).click();
    await expect(page.getByText('Test Backpack')).toBeVisible();

    await page.reload();
    await expect(page.getByText('Test Backpack')).toBeVisible();
    await expect(page.getByLabel('Cart summary')).toContainText('Items: 1');

    await page.getByRole('link', { name: 'Products' }).click();
    await expect(page.getByLabel('Cart summary')).toContainText('Items: 1');
  });

  test('toggles theme and saves it to localStorage', async ({ page }) => {
    const html = page.locator('html');
    const initialTheme = await html.getAttribute('data-theme');

    await page.getByRole('button', { name: /dark|light/iu }).click();

    const expectedTheme = initialTheme === 'dark' ? 'light' : 'dark';
    await expect(html).toHaveAttribute('data-theme', expectedTheme);

    const savedTheme = await page.evaluate(() => localStorage.getItem('app-theme'));
    expect(savedTheme).toBe(expectedTheme);
  });
});
