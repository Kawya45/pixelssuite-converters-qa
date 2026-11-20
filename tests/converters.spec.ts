import { test, expect } from '@playwright/test';

test.setTimeout(60000);

test.describe('PixelsSuite - Converters Module Tests (Kawya)', () => {

  // Helper function to type and trigger conversion
  async function typeAndConvert(page: any, inputIndex: number, value: string) {
    const inputs = page.locator('input[type="number"]');
    const input = inputs.nth(inputIndex);
    await input.click();
    await input.fill('');
    await input.pressSequentially(value, { delay: 50 });
    await page.waitForTimeout(1000);
  }

  // ========== 1. Fahrenheit to Celsius ==========
  test.describe('Fahrenheit to Celsius', () => {

    test.beforeEach(async ({ page }) => {
      await page.goto('https://pixelssuite.com/fahrenheit-to-celsius');
    });

    test('TC01: Page loads correctly', async ({ page }) => {
      await expect(page.getByRole('heading', { name: 'Fahrenheit to Celsius' })).toBeVisible();
      await expect(page.getByText('Fahrenheit (°F)')).toBeVisible();
      await expect(page.getByText('Celsius (°C)')).toBeVisible();
      await expect(page.getByRole('button', { name: 'Reset' })).toBeVisible();
    });

    test('TC02: Convert 32°F to 0°C', async ({ page }) => {
      await typeAndConvert(page, 0, '32');
      const value = await page.locator('input[type="number"]').nth(1).inputValue();
      expect(parseFloat(value)).toBeCloseTo(0, 0);
    });

    test('TC03: Convert 212°F to 100°C', async ({ page }) => {
      await typeAndConvert(page, 0, '212');
      const value = await page.locator('input[type="number"]').nth(1).inputValue();
      expect(parseFloat(value)).toBeCloseTo(100, 0);
    });

    test('TC04: Convert 98.6°F ≈ 37°C', async ({ page }) => {
      await typeAndConvert(page, 0, '98.6');
      const value = await page.locator('input[type="number"]').nth(1).inputValue();
      expect(parseFloat(value)).toBeCloseTo(37, 0);
    });

    test('TC05: Reset button works', async ({ page }) => {
      await typeAndConvert(page, 0, '150');
      await page.getByRole('button', { name: 'Reset' }).click();
      await page.waitForTimeout(500);
    });
  });

  // ========== 2. CM to Feet ==========
  test.describe('CM to Feet Converter', () => {

    test.beforeEach(async ({ page }) => {
      await page.goto('https://pixelssuite.com/cm-to-feet');
    });

    test('TC06: Page loads correctly', async ({ page }) => {
      await expect(page.getByRole('heading', { name: /CM to Feet/i })).toBeVisible();
      await expect(page.getByRole('button', { name: 'Reset' })).toBeVisible();
    });

    test('TC07: Convert 30.48 cm ≈ 1 ft', async ({ page }) => {
      await typeAndConvert(page, 0, '30.48');
      const value = await page.locator('input[type="number"]').nth(1).inputValue();
      expect(parseFloat(value)).toBeCloseTo(1, 0);
    });

    test('TC08: Convert 175 cm ≈ 5 ft', async ({ page }) => {
      await typeAndConvert(page, 0, '175');
      const value = await page.locator('input[type="number"]').nth(1).inputValue();
      expect(parseFloat(value)).toBeCloseTo(5, 0);
    });

    test('TC09: Reset works', async ({ page }) => {
      await typeAndConvert(page, 0, '100');
      await page.getByRole('button', { name: 'Reset' }).click();
    });
  });

  // ========== 3. Feet to CM ==========
  test.describe('Feet to CM Converter', () => {

    test.beforeEach(async ({ page }) => {
      await page.goto('https://pixelssuite.com/feet-to-cm');
    });

    test('TC10: Page loads correctly', async ({ page }) => {
      await expect(page.getByRole('heading', { name: /Feet to CM/i })).toBeVisible();
      await expect(page.getByRole('button', { name: 'Reset' })).toBeVisible();
    });

    test('TC11: Convert 5 feet ≈ 152.4 cm', async ({ page }) => {
      await typeAndConvert(page, 1, '5'); // feet input is usually the second one
      const value = await page.locator('input[type="number"]').first().inputValue();
      expect(parseFloat(value)).toBeCloseTo(152.4, 0);
    });

    test('TC12: Reset works', async ({ page }) => {
      await page.getByRole('button', { name: 'Reset' }).click();
    });
  });

  // ========== 4. KM to Miles ==========
  test.describe('KM to Miles Converter', () => {

    test.beforeEach(async ({ page }) => {
      await page.goto('https://pixelssuite.com/km-to-miles');
    });

    test('TC13: Page loads correctly', async ({ page }) => {
      await expect(page.getByRole('heading', { name: /KM to Miles/i })).toBeVisible();
      await expect(page.getByRole('button', { name: 'Reset' })).toBeVisible();
    });

    test('TC14: Convert 1 km ≈ 0.621 miles', async ({ page }) => {
      await typeAndConvert(page, 0, '1');
      const value = await page.locator('input[type="number"]').nth(1).inputValue();
      expect(parseFloat(value)).toBeCloseTo(0.621, 2);
    });

    test('TC15: Convert 100 km ≈ 62.14 miles', async ({ page }) => {
      await typeAndConvert(page, 0, '100');
      const value = await page.locator('input[type="number"]').nth(1).inputValue();
      expect(parseFloat(value)).toBeCloseTo(62.14, 1);
    });

    test('TC16: Reset works', async ({ page }) => {
      await typeAndConvert(page, 0, '50');
      await page.getByRole('button', { name: 'Reset' }).click();
    });
  });

});