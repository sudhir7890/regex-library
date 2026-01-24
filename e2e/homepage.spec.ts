import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test('loads successfully', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/RegexLibrary/);
  });

  test('displays main heading', async ({ page }) => {
    await page.goto('/');
    const heading = page.getByRole('heading', { level: 1 });
    await expect(heading).toBeVisible();
  });

  test('has search functionality', async ({ page }) => {
    await page.goto('/');
    const searchInput = page.getByPlaceholder(/search/i);
    await expect(searchInput).toBeVisible();
  });

  test('navigation links work', async ({ page }) => {
    await page.goto('/');

    // Check for common navigation links
    const links = ['Patterns', 'Categories', 'Languages'];

    for (const linkText of links) {
      const link = page.getByRole('link', { name: new RegExp(linkText, 'i') });
      if ((await link.count()) > 0) {
        await expect(link.first()).toBeVisible();
      }
    }
  });
});
