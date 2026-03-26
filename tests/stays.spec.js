// @ts-check
const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://phptravels.net';

test.describe('Stays (Hotel) Booking', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE_URL}/stays`);
    await page.waitForLoadState('networkidle');
  });

  test('TC-STAY-001: หน้า Stays โหลดได้', async ({ page }) => {
    await expect(page).toHaveURL(/stays/);
  });

  test('TC-STAY-002: Search Form มีช่อง Destination', async ({ page }) => {
    const destInput = page.locator('input[placeholder*="Destination"], input[placeholder*="Hotel"], input[placeholder*="destination"]').first();
    await expect(destInput).toBeVisible();
  });

  test('TC-STAY-003: ค้นหาโรงแรมใน Dubai', async ({ page }) => {
    const destInput = page.locator('input[placeholder*="Destination"], input[placeholder*="Hotel"], input[placeholder*="destination"]').first();
    await destInput.click();
    await destInput.fill('Dubai');
    await page.waitForTimeout(1500);
    const suggestion = page.locator('[class*="suggestion"], [class*="autocomplete"] li, [class*="dropdown-item"]').first();
    if (await suggestion.isVisible()) await suggestion.click();

    const searchBtn = page.locator('button:has-text("Search Hotels"), button:has-text("Search")').first();
    await searchBtn.click();
    await page.waitForLoadState('networkidle');
    console.log('Hotel search URL:', page.url());
  });

  test('TC-STAY-004: ค้นหาโรงแรมใน Bangkok', async ({ page }) => {
    const destInput = page.locator('input[placeholder*="Destination"], input[placeholder*="Hotel"], input[placeholder*="destination"]').first();
    await destInput.click();
    await destInput.fill('Bangkok');
    await page.waitForTimeout(1500);
    const suggestion = page.locator('[class*="suggestion"], [class*="autocomplete"] li, [class*="dropdown-item"]').first();
    if (await suggestion.isVisible()) await suggestion.click();

    const searchBtn = page.locator('button:has-text("Search Hotels"), button:has-text("Search")').first();
    await searchBtn.click();
    await page.waitForLoadState('networkidle');
    console.log('Bangkok hotel URL:', page.url());
  });

  test('TC-STAY-005: ดูรายละเอียดโรงแรม Burj Al Arab', async ({ page }) => {
    await page.goto(`${BASE_URL}/`);
    await page.locator('text=Burj Al Arab').first().click();
    await page.waitForLoadState('networkidle');
    await expect(page.locator('text=Burj Al Arab')).toBeVisible();
    console.log('Hotel detail URL:', page.url());
  });

  test('TC-STAY-006: ปรับจำนวน Guests ได้', async ({ page }) => {
    const guestBtn = page.locator('text=Guests & Rooms, button:has-text("Guest")').first();
    if (await guestBtn.count() > 0) {
      await guestBtn.click();
      await page.waitForTimeout(500);
      const addBtn = page.locator('button:has-text("+")').first();
      if (await addBtn.count() > 0) await addBtn.click();
    }
  });

  test('TC-STAY-007: Stays Tab บน Homepage แสดงฟอร์มค้นหา', async ({ page }) => {
    await page.goto(`${BASE_URL}/`);
    await page.locator('text=Stays').first().click();
    await page.waitForTimeout(500);
    await expect(page.locator('button:has-text("Search Hotels"), button:has-text("Search")').first()).toBeVisible();
  });

  test('TC-STAY-008: Featured Properties แสดงโรงแรมในหน้า Home', async ({ page }) => {
    await page.goto(`${BASE_URL}/`);
    await expect(page.locator('text=Featured Properties')).toBeVisible();
    await expect(page.locator('text=Burj Al Arab')).toBeVisible();
  });
});