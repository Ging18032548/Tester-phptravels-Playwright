// @ts-check
const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://phptravels.net';

test.describe('Tours Booking', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE_URL}/tours`);
    await page.waitForLoadState('networkidle');
  });

  test('TC-TOUR-001: หน้า Tours โหลดได้', async ({ page }) => {
    await expect(page).toHaveURL(/tours/);
  });

  test('TC-TOUR-002: แบบฟอร์มมีช่อง Destination', async ({ page }) => {
    const destInput = page.locator('input[placeholder*="Destination"], input[placeholder*="destination"]').first();
    await expect(destInput).toBeVisible();
  });

  test('TC-TOUR-003: ค้นหา Tour ที่ Dubai', async ({ page }) => {
    const destInput = page.locator('input[placeholder*="Destination"], input[placeholder*="destination"]').first();
    await destInput.click();
    await destInput.fill('Dubai');
    await page.waitForTimeout(1500);
    const suggestion = page.locator('[class*="suggestion"], [class*="autocomplete"] li, [class*="dropdown-item"]').first();
    if (await suggestion.isVisible()) await suggestion.click();

    const searchBtn = page.locator('button:has-text("Search Tours"), button:has-text("Search")').first();
    await searchBtn.click();
    await page.waitForLoadState('networkidle');
    console.log('Tour search URL:', page.url());
  });

  test('TC-TOUR-004: ค้นหา Tour ที่ Tokyo', async ({ page }) => {
    const destInput = page.locator('input[placeholder*="Destination"], input[placeholder*="destination"]').first();
    await destInput.click();
    await destInput.fill('Tokyo');
    await page.waitForTimeout(1500);
    const suggestion = page.locator('[class*="suggestion"], [class*="autocomplete"] li').first();
    if (await suggestion.isVisible()) await suggestion.click();

    const searchBtn = page.locator('button:has-text("Search Tours"), button:has-text("Search")').first();
    await searchBtn.click();
    await page.waitForLoadState('networkidle');
    console.log('Tokyo tour URL:', page.url());
  });

  test('TC-TOUR-005: ค้นหา Tour ที่ Maldives', async ({ page }) => {
    const destInput = page.locator('input[placeholder*="Destination"], input[placeholder*="destination"]').first();
    await destInput.click();
    await destInput.fill('Maldives');
    await page.waitForTimeout(1500);
    const suggestion = page.locator('[class*="suggestion"], [class*="autocomplete"] li').first();
    if (await suggestion.isVisible()) await suggestion.click();

    const searchBtn = page.locator('button:has-text("Search Tours"), button:has-text("Search")').first();
    await searchBtn.click();
    await page.waitForLoadState('networkidle');
    console.log('Maldives tour URL:', page.url());
  });

  test('TC-TOUR-006: เปลี่ยน Tour Type ได้', async ({ page }) => {
    const tourTypeBtn = page.locator('button:has-text("Any Type"), [placeholder*="Tour Type"]').first();
    if (await tourTypeBtn.count() > 0) {
      await tourTypeBtn.click();
      await page.waitForTimeout(500);
      console.log('Tour Type dropdown opened');
    }
  });

  test('TC-TOUR-007: เปลี่ยน Duration ได้', async ({ page }) => {
    const durationBtn = page.locator('button:has-text("Any Duration"), [placeholder*="Duration"]').first();
    if (await durationBtn.count() > 0) {
      await durationBtn.click();
      await page.waitForTimeout(500);
      console.log('Duration dropdown opened');
    }
  });

  test('TC-TOUR-008: เพิ่ม Travelers ได้', async ({ page }) => {
    const addBtn = page.locator('button:has-text("+")').first();
    if (await addBtn.count() > 0) {
      await addBtn.click();
      await page.waitForTimeout(500);
      console.log('Added traveler');
    }
  });

  test('TC-TOUR-009: ดูรายละเอียด Tour จาก Popular Tours', async ({ page }) => {
    await page.goto(`${BASE_URL}/`);
    await expect(page.locator('text=Popular Tours')).toBeVisible();
    const firstTourLink = page.locator('a[href*="/tours/"]').first();
    if (await firstTourLink.count() > 0) {
      await firstTourLink.click();
      await page.waitForLoadState('networkidle');
      console.log('Tour detail URL:', page.url());
    }
  });

  test('TC-TOUR-010: ดูรายละเอียด Dubai Frame Tour', async ({ page }) => {
    await page.goto(`${BASE_URL}/`);
    const dubaiFrame = page.locator('text=Dubai Frame').first();
    if (await dubaiFrame.count() > 0) {
      await dubaiFrame.click();
      await page.waitForLoadState('networkidle');
      await expect(page.locator('text=Dubai Frame')).toBeVisible();
    }
  });

  test('TC-TOUR-011: Filter Tours ตาม City tab Tokyo', async ({ page }) => {
    await page.goto(`${BASE_URL}/`);
    const tokyoTab = page.locator('button:has-text("Tokyo"), a:has-text("Tokyo")').first();
    if (await tokyoTab.count() > 0) {
      await tokyoTab.click();
      await page.waitForTimeout(1000);
      console.log('Switched to Tokyo tours tab');
    }
  });

  test('TC-TOUR-012: เปิด Tours page จาก Navigation', async ({ page }) => {
    await page.goto(`${BASE_URL}/`);
    await page.locator('a[href*="/tours"]').first().click();
    await expect(page).toHaveURL(/tours/);
  });
});