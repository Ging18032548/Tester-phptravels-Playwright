// @ts-check
const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://phptravels.net';

test.describe('Login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE_URL}/login`);
  });

  test('TC-AUTH-001: หน้า Login โหลดได้', async ({ page }) => {
    await expect(page).toHaveURL(/login/);
    await expect(page.locator('input[type="email"], input[name*="email"]').first()).toBeVisible();
    await expect(page.locator('input[type="password"]').first()).toBeVisible();
  });

  test('TC-AUTH-002: Login ด้วย Demo Account', async ({ page }) => {
    await page.locator('input[type="email"], input[name*="email"]').first().fill('user@phptravels.com');
    await page.locator('input[type="password"]').first().fill('demouser');
    await page.locator('button[type="submit"], input[type="submit"]').first().click();
    await page.waitForLoadState('networkidle');
    console.log('After login URL:', page.url());
  });

  test('TC-AUTH-003: Login ด้วย Password ผิด แสดง Error', async ({ page }) => {
    await page.locator('input[type="email"], input[name*="email"]').first().fill('test@example.com');
    await page.locator('input[type="password"]').first().fill('wrongpassword123');
    await page.locator('button[type="submit"], input[type="submit"]').first().click();
    await page.waitForTimeout(2000);
    const stillOnLogin = page.url().includes('login');
    const hasError = await page.locator('[class*="error"], [class*="alert"], [class*="danger"]').count() > 0;
    expect(stillOnLogin || hasError).toBeTruthy();
  });

  test('TC-AUTH-004: Login โดยไม่กรอก Email แสดง Validation', async ({ page }) => {
    await page.locator('input[type="password"]').first().fill('somepassword');
    await page.locator('button[type="submit"], input[type="submit"]').first().click();
    await page.waitForTimeout(1000);
    await expect(page).toHaveURL(/login/);
  });

  test('TC-AUTH-005: Login โดยไม่กรอก Password แสดง Validation', async ({ page }) => {
    await page.locator('input[type="email"], input[name*="email"]').first().fill('test@example.com');
    await page.locator('button[type="submit"], input[type="submit"]').first().click();
    await page.waitForTimeout(1000);
    await expect(page).toHaveURL(/login/);
  });

  test('TC-AUTH-006: Email รูปแบบไม่ถูกต้อง แสดง Validation', async ({ page }) => {
    await page.locator('input[type="email"], input[name*="email"]').first().fill('notanemail');
    await page.locator('input[type="password"]').first().fill('somepassword');
    await page.locator('button[type="submit"], input[type="submit"]').first().click();
    await page.waitForTimeout(1000);
    await expect(page).toHaveURL(/login/);
  });

  test('TC-AUTH-007: ลิงก์ไป Signup มีในหน้า Login', async ({ page }) => {
    const signupLink = page.locator('a[href*="signup"]').first();
    await expect(signupLink).toBeVisible();
    await signupLink.click();
    await expect(page).toHaveURL(/signup/);
  });
});

test.describe('Signup', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE_URL}/signup`);
  });

  test('TC-AUTH-008: หน้า Customer Signup โหลดได้', async ({ page }) => {
    await expect(page).toHaveURL(/signup/);
  });

  test('TC-AUTH-009: Signup ฟอร์มกรอกข้อมูลได้', async ({ page }) => {
    const ts = Date.now();
    const emailInput = page.locator('input[type="email"], input[name*="email"]').first();
    if (await emailInput.count() > 0) {
      await emailInput.fill(`testuser${ts}@example.com`);
    }
    const passwordInputs = page.locator('input[type="password"]');
    if (await passwordInputs.count() >= 1) await passwordInputs.first().fill('Test@12345');
    if (await passwordInputs.count() >= 2) await passwordInputs.nth(1).fill('Test@12345');
    console.log('Signup form filled');
  });

  test('TC-AUTH-010: Signup ไม่กรอกข้อมูล แสดง Validation', async ({ page }) => {
    await page.locator('button[type="submit"], input[type="submit"]').first().click();
    await page.waitForTimeout(1000);
    await expect(page).toHaveURL(/signup/);
  });

  test('TC-AUTH-011: Agent Signup page โหลดได้', async ({ page }) => {
    await page.goto(`${BASE_URL}/agent-signup`);
    await expect(page).toHaveURL(/agent-signup/);
  });
});