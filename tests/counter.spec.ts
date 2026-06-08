import { test, expect } from '@playwright/test';

test.describe('Counter', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display initial count of 0', async ({ page }) => {
    const counter = page.getByTestId('counter-value');
    await expect(counter).toHaveText('0');
  });

  test('should increment count when increment button is clicked', async ({ page }) => {
    const counter = page.getByTestId('counter-value');
    const incrementBtn = page.getByTestId('increment-btn');
    
    await incrementBtn.click();
    await expect(counter).toHaveText('1');
    
    await incrementBtn.click();
    await expect(counter).toHaveText('2');
  });

  test('should decrement count when decrement button is clicked', async ({ page }) => {
    const counter = page.getByTestId('counter-value');
    const decrementBtn = page.getByTestId('decrement-btn');
    
    await decrementBtn.click();
    await expect(counter).toHaveText('-1');
    
    await decrementBtn.click();
    await expect(counter).toHaveText('-2');
  });

  test('should reset count when reset button is clicked', async ({ page }) => {
    const counter = page.getByTestId('counter-value');
    const incrementBtn = page.getByTestId('increment-btn');
    const resetBtn = page.getByTestId('reset-btn');
    
    await incrementBtn.click();
    await incrementBtn.click();
    await expect(counter).toHaveText('2');
    
    await resetBtn.click();
    await expect(counter).toHaveText('0');
  });

  test('should handle multiple increments and decrements', async ({ page }) => {
    const counter = page.getByTestId('counter-value');
    const incrementBtn = page.getByTestId('increment-btn');
    const decrementBtn = page.getByTestId('decrement-btn');
    
    await incrementBtn.click();
    await incrementBtn.click();
    await incrementBtn.click();
    await expect(counter).toHaveText('3');
    
    await decrementBtn.click();
    await expect(counter).toHaveText('2');
    
    await decrementBtn.click();
    await decrementBtn.click();
    await expect(counter).toHaveText('0');
  });
});