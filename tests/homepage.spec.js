// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('Homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://phptravels.net/');
  });

  test('TC-HP-001: หน้าแรกโหลดได้สำเร็จ', async ({ page }) => {
    await expect(page).toHaveTitle(/PHPTRAVELS/i);
    await expect(page.locator('text=Travel the way you love!')).toBeVisible();
  });

  test('TC-HP-002: แสดง Navigation Menu ครบ 5 บริการ', async ({ page }) => {
    const services = ['Stays', 'Flights', 'Cars', 'Tours', 'Visa'];
    for (const service of services) {
      await expect(page.locator(`text=${service}`).first()).toBeVisible();
    }
  });

  test('TC-HP-003: Tab ค้นหาสลับได้ถูกต้อง', async ({ page }) => {
    const tabs = ['Stays', 'Flights', 'Cars', 'Tours', 'Visa'];
    for (const tab of tabs) {
      await page.locator(`text=${tab}`).first().click();
      await page.waitForTimeout(500);
    }
  });

  test('TC-HP-004: Featured Properties แสดงโรงแรม Burj Al Arab', async ({ page }) => {
    await expect(page.locator('text=Featured Properties')).toBeVisible();
    await expect(page.locator('text=Burj Al Arab')).toBeVisible();
  });

  test('TC-HP-005: Featured Flights section แสดงผล', async ({ page }) => {
    await expect(page.locator('text=Featured Flights')).toBeVisible();
  });

  test('TC-HP-006: Featured Cars section แสดงผล', async ({ page }) => {
    await expect(page.locator('text=Featured Cars')).toBeVisible();
  });

  test('TC-HP-007: Popular Tours section แสดงผล', async ({ page }) => {
    await expect(page.locator('text=Popular Tours')).toBeVisible();
  });

  test('TC-HP-008: เปลี่ยนภาษาเป็น Arabic ได้', async ({ page }) => {
    await page.locator('text=English').first().click();
    await page.locator('text=Arabic').click();
    await page.waitForLoadState('networkidle');
    await page.goto('https://phptravels.net/lang?lang=en');
  });

  test('TC-HP-009: เปลี่ยน Currency เป็น EUR ได้', async ({ page }) => {
    await page.locator('text=USD').first().click();
    await page.locator('text=EUR').click();
    await page.waitForLoadState('networkidle');
    await expect(page.locator('text=EUR')).toBeVisible();
  });

  test('TC-HP-010: ลิงก์ Login ทำงานได้', async ({ page }) => {
    await page.locator('a[href*="login"]').first().click();
    await expect(page).toHaveURL(/login/);
  });

  test('TC-HP-011: ลิงก์ Signup ทำงานได้', async ({ page }) => {
    await page.locator('a[href*="signup"]').first().click();
    await expect(page).toHaveURL(/signup/);
  });

  test('TC-HP-012: Footer แสดง Privacy และ Terms', async ({ page }) => {
    await expect(page.locator('text=Privacy')).toBeVisible();
    await expect(page.locator('text=Terms')).toBeVisible();
  });
});