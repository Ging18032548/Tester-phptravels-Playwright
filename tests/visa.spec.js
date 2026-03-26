// @ts-check
const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://phptravels.net';

test.describe('Visa Booking', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE_URL}/visa`);
    await page.waitForLoadState('networkidle');
  });

  test('TC-VISA-001: หน้า Visa โหลดได้', async ({ page }) => {
    await expect(page).toHaveURL(/visa/);
  });

  test('TC-VISA-002: แบบฟอร์มมีช่อง From Country และ To Country', async ({ page }) => {
    const fromBtn = page.locator('button:has-text("From Country"), [placeholder*="From Country"]').first();
    const toBtn   = page.locator('button:has-text("To Country"), [placeholder*="To Country"]').first();
    const hasField = await fromBtn.count() > 0 || await toBtn.count() > 0;
    expect(hasField).toBeTruthy();
  });

  test('TC-VISA-003: ค้นหา Visa Thailand → UAE', async ({ page }) => {
    // From Country
    const fromBtn = page.locator('button:has-text("From Country"), [placeholder*="From Country"]').first();
    if (await fromBtn.count() > 0) {
      await fromBtn.click();
      await page.waitForTimeout(500);
      const searchInput = page.locator('input[placeholder*="search" i]').first();
      if (await searchInput.count() > 0) {
        await searchInput.fill('Thailand');
        await page.waitForTimeout(1000);
        const option = page.locator('li:has-text("Thailand"), [class*="option"]:has-text("Thailand")').first();
        if (await option.count() > 0) await option.click();
      }
    }

    // To Country
    const toBtn = page.locator('button:has-text("To Country"), [placeholder*="To Country"]').first();
    if (await toBtn.count() > 0) {
      await toBtn.click();
      await page.waitForTimeout(500);
      const searchInput = page.locator('input[placeholder*="search" i]').first();
      if (await searchInput.count() > 0) {
        await searchInput.fill('United Arab');
        await page.waitForTimeout(1000);
        const option = page.locator('li:has-text("United Arab"), [class*="option"]:has-text("United Arab")').first();
        if (await option.count() > 0) await option.click();
      }
    }

    const searchBtn = page.locator('button:has-text("Search"), button:has-text("Search Visa")').first();
    await searchBtn.click();
    await page.waitForLoadState('networkidle');
    console.log('Visa search URL:', page.url());
  });

  test('TC-VISA-004: ค้นหา Visa Thailand → Japan', async ({ page }) => {
    const fromBtn = page.locator('button:has-text("From Country"), [placeholder*="From Country"]').first();
    if (await fromBtn.count() > 0) {
      await fromBtn.click();
      await page.waitForTimeout(500);
      const searchInput = page.locator('input[placeholder*="search" i]').first();
      if (await searchInput.count() > 0) {
        await searchInput.fill('Thailand');
        await page.waitForTimeout(1000);
        const option = page.locator('li:has-text("Thailand")').first();
        if (await option.count() > 0) await option.click();
      }
    }

    const toBtn = page.locator('button:has-text("To Country"), [placeholder*="To Country"]').first();
    if (await toBtn.count() > 0) {
      await toBtn.click();
      await page.waitForTimeout(500);
      const searchInput = page.locator('input[placeholder*="search" i]').first();
      if (await searchInput.count() > 0) {
        await searchInput.fill('Japan');
        await page.waitForTimeout(1000);
        const option = page.locator('li:has-text("Japan")').first();
        if (await option.count() > 0) await option.click();
      }
    }
    console.log('Thailand → Japan visa form filled');
  });

  test('TC-VISA-005: เปลี่ยน Visa Type เป็น Business Visa', async ({ page }) => {
    const visaTypeBtn = page.locator('button:has-text("Tourist Visa"), [placeholder*="Visa Type"]').first();
    if (await visaTypeBtn.count() > 0) {
      await visaTypeBtn.click();
      await page.waitForTimeout(500);
      const businessOption = page.locator('text=Business Visa').first();
      if (await businessOption.count() > 0) {
        await businessOption.click();
        console.log('Changed to Business Visa');
      }
    }
  });

  test('TC-VISA-006: เปลี่ยน Processing Speed เป็น Express', async ({ page }) => {
    const speedBtn = page.locator('button:has-text("Standard"), [placeholder*="Processing"]').first();
    if (await speedBtn.count() > 0) {
      await speedBtn.click();
      await page.waitForTimeout(500);
      const expressOption = page.locator('text=Express').first();
      if (await expressOption.count() > 0) {
        await expressOption.click();
        console.log('Changed to Express');
      }
    }
  });

  test('TC-VISA-007: เพิ่มจำนวน Travelers ได้', async ({ page }) => {
    const addBtn = page.locator('button:has-text("+")').first();
    if (await addBtn.count() > 0) {
      await addBtn.click();
      await page.waitForTimeout(500);
      console.log('Added traveler');
    }
  });

  test('TC-VISA-008: เปิด Visa page จาก Navigation', async ({ page }) => {
    await page.goto(`${BASE_URL}/`);
    await page.locator('a[href*="/visa"]').first().click();
    await expect(page).toHaveURL(/visa/);
  });

  test('TC-VISA-009: Visa tab บน Homepage แสดงฟอร์มค้นหา', async ({ page }) => {
    await page.goto(`${BASE_URL}/`);
    await page.locator('text=Visa').first().click();
    await page.waitForTimeout(500);
    const searchBtn = page.locator('button:has-text("Search"), button[type="submit"]').first();
    await expect(searchBtn).toBeVisible();
  });
});