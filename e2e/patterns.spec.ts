import { test, expect } from '@playwright/test';

test.describe('Pattern Pages', () => {
  test('patterns list page loads', async ({ page }) => {
    await page.goto('/patterns');
    await expect(page).toHaveURL(/\/patterns/);
  });

  test('categories page loads', async ({ page }) => {
    await page.goto('/categories');
    await expect(page).toHaveURL(/\/categories/);
  });

  test('languages page loads', async ({ page }) => {
    await page.goto('/languages');
    await expect(page).toHaveURL(/\/languages/);
  });

  test('about page loads', async ({ page }) => {
    await page.goto('/about');
    await expect(page).toHaveURL(/\/about/);
  });
});
