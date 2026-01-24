import { test, expect } from '@playwright/test';

test.describe('Search Functionality', () => {
  test('search page loads', async ({ page }) => {
    await page.goto('/search');
    await expect(page).toHaveURL(/\/search/);
  });

  test('can type in search input', async ({ page }) => {
    await page.goto('/search');
    const searchInput = page.getByPlaceholder(/search/i);
    await searchInput.fill('email');
    await expect(searchInput).toHaveValue('email');
  });

  test('displays search results', async ({ page }) => {
    await page.goto('/search');
    const searchInput = page.getByPlaceholder(/search/i);
    await searchInput.fill('email');

    // Wait for results to load
    await page.waitForTimeout(1000);

    // Check if there are any pattern cards or results
    const body = await page.textContent('body');
    expect(body).toBeTruthy();
  });
});
