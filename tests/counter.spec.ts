import { test, expect } from '@playwright/test';

test.describe('Patatap Music Visualization', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should load canvas and respond to key presses', async ({ page }) => {
    const canvas = page.locator('canvas');
    await expect(canvas).toBeVisible();

    await page.keyboard.press('A');
    await page.waitForTimeout(100);
    await page.keyboard.press('S');
    await page.waitForTimeout(100);
    await page.keyboard.press('D');
    await page.waitForTimeout(100);
  });

  test('should respond to click on canvas', async ({ page }) => {
    const canvas = page.locator('canvas');
    await canvas.click({ position: { x: 100, y: 100 } });
    await page.waitForTimeout(100);
    await canvas.click({ position: { x: 200, y: 200 } });
    await page.waitForTimeout(100);
  });

  test('should show hint text', async ({ page }) => {
    const hint = page.locator('text=Press A–Z keys or click anywhere');
    await expect(hint).toBeVisible();
  });
});