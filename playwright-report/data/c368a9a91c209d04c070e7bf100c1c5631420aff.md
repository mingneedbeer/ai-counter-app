# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: counter.spec.ts >> Counter >> should decrement count when decrement button is clicked
- Location: tests/counter.spec.ts:24:3

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  getByTestId('counter-value')
Expected: "-1"
Received: "0"
Timeout:  5000ms

Call log:
  - Expect "toHaveText" with timeout 5000ms
  - waiting for getByTestId('counter-value')
    14 × locator resolved to <h1 data-testid="counter-value">0</h1>
       - unexpected value "0"

```

```yaml
- heading "0" [level=1]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Counter', () => {
  4  |   test.beforeEach(async ({ page }) => {
  5  |     await page.goto('/');
  6  |   });
  7  | 
  8  |   test('should display initial count of 0', async ({ page }) => {
  9  |     const counter = page.getByTestId('counter-value');
  10 |     await expect(counter).toHaveText('0');
  11 |   });
  12 | 
  13 |   test('should increment count when increment button is clicked', async ({ page }) => {
  14 |     const counter = page.getByTestId('counter-value');
  15 |     const incrementBtn = page.getByTestId('increment-btn');
  16 |     
  17 |     await incrementBtn.click();
  18 |     await expect(counter).toHaveText('1');
  19 |     
  20 |     await incrementBtn.click();
  21 |     await expect(counter).toHaveText('2');
  22 |   });
  23 | 
  24 |   test('should decrement count when decrement button is clicked', async ({ page }) => {
  25 |     const counter = page.getByTestId('counter-value');
  26 |     const decrementBtn = page.getByTestId('decrement-btn');
  27 |     
  28 |     await decrementBtn.click();
> 29 |     await expect(counter).toHaveText('-1');
     |                           ^ Error: expect(locator).toHaveText(expected) failed
  30 |     
  31 |     await decrementBtn.click();
  32 |     await expect(counter).toHaveText('-2');
  33 |   });
  34 | 
  35 |   test('should reset count when reset button is clicked', async ({ page }) => {
  36 |     const counter = page.getByTestId('counter-value');
  37 |     const incrementBtn = page.getByTestId('increment-btn');
  38 |     const resetBtn = page.getByTestId('reset-btn');
  39 |     
  40 |     await incrementBtn.click();
  41 |     await incrementBtn.click();
  42 |     await expect(counter).toHaveText('2');
  43 |     
  44 |     await resetBtn.click();
  45 |     await expect(counter).toHaveText('0');
  46 |   });
  47 | 
  48 |   test('should handle multiple increments and decrements', async ({ page }) => {
  49 |     const counter = page.getByTestId('counter-value');
  50 |     const incrementBtn = page.getByTestId('increment-btn');
  51 |     const decrementBtn = page.getByTestId('decrement-btn');
  52 |     
  53 |     await incrementBtn.click();
  54 |     await incrementBtn.click();
  55 |     await incrementBtn.click();
  56 |     await expect(counter).toHaveText('3');
  57 |     
  58 |     await decrementBtn.click();
  59 |     await expect(counter).toHaveText('2');
  60 |     
  61 |     await decrementBtn.click();
  62 |     await decrementBtn.click();
  63 |     await expect(counter).toHaveText('0');
  64 |   });
  65 | });
```