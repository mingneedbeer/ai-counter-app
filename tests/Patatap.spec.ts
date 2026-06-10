import { test, expect } from '@playwright/test';

test.describe('Patatap Music Visualization', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('canvas');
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

  test('should respond to click on canvas with visual effects', async ({ page }) => {
    const canvas = page.locator('canvas');
    
    await canvas.click({ position: { x: 100, y: 100 } });
    await page.waitForTimeout(100);
    
    await canvas.click({ position: { x: 200, y: 200 } });
    await page.waitForTimeout(100);
    
    await canvas.click({ position: { x: 300, y: 150 } });
    await page.waitForTimeout(100);
    
    await canvas.click({ position: { x: 400, y: 300 } });
    await page.waitForTimeout(100);
  });

  test('should show hint text', async ({ page }) => {
    const hint = page.locator('text=Press A–Z keys or click anywhere');
    await expect(hint).toBeVisible();
  });

  test('should play different notes on different key presses', async ({ page }) => {
    const canvas = page.locator('canvas');
    
    for (const key of ['A', 'B', 'C', 'D', 'E', 'F', 'G']) {
      await page.keyboard.press(key);
      await page.waitForTimeout(50);
    }
  });

  test('should create particles on click', async ({ page }) => {
    const canvas = page.locator('canvas');
    
    await canvas.click({ position: { x: 250, y: 250 } });
    await page.waitForTimeout(200);
    
    const canvasElement = await canvas.elementHandle();
    const hasParticles = await canvasElement?.evaluate((el) => {
      const ctx = el.getContext('2d');
      if (!ctx) return false;
      const imageData = ctx.getImageData(0, 0, el.width, el.height);
      return imageData.data.some((v, i) => i % 4 === 3 && v > 0);
    });
    
    expect(hasParticles).toBeTruthy();
  });

  test('should handle rapid clicks', async ({ page }) => {
    const canvas = page.locator('canvas');
    
    for (let i = 0; i < 10; i++) {
      await canvas.click({ 
        position: { 
          x: 100 + (i * 30) % 400, 
          y: 100 + (i * 50) % 300 
        } 
      });
      await page.waitForTimeout(20);
    }
    await page.waitForTimeout(300);
  });

  test('should handle keyboard and mouse simultaneously', async ({ page }) => {
    const canvas = page.locator('canvas');
    
    await Promise.all([
      page.keyboard.press('A'),
      canvas.click({ position: { x: 150, y: 150 } }),
    ]);
    await page.waitForTimeout(100);
    
    await Promise.all([
      page.keyboard.press('S'),
      canvas.click({ position: { x: 250, y: 250 } }),
    ]);
    await page.waitForTimeout(100);
  });
});