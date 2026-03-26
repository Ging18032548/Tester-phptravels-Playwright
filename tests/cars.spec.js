// @ts-check
const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://phptravels.net';

test.describe('Cars Booking', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE_URL}/cars`);
    await page.waitForLoadState('networkidle');
  });

  test('TC-CAR-001: หน้า Cars โหลดได้', async ({ page }) => {
    await expect(page).toHaveURL(/cars/);
  });

  test('TC-CAR-002: แบบฟอร์มมีปุ่ม Search', async ({ page }) => {
    const searchBtn = page.locator('button:has-text("Search"), button:has-text("Search Cars")').first();
    await expect(searchBtn).toBeVisible();
  });

  test('TC-CAR-003: ค้นหารถที่ Dubai (Car Rental)', async ({ page }) => {
    const carRentalOption = page.locator('text=Car Rental').first();
    if (await carRentalOption.count() > 0) await carRentalOption.click();

    const pickupInput = page.locator('input[placeholder*="Pick"], input[placeholder*="Location"], input[placeholder*="pickup"]').first();
    if (await pickupInput.count() > 0) {
      await pickupInput.click();
      await pickupInput.fill('Dubai');
      await page.waitForTimeout(1500);
      const suggestion = page.locator('[class*="suggestion"], [class*="autocomplete"] li, [class*="dropdown-item"]').first();
      if (await suggestion.isVisible()) await suggestion.click();
    }

    const searchBtn = page.locator('button:has-text("Search"), button:has-text("Search Cars")').first();
    await searchBtn.click();
    await page.waitForLoadState('networkidle');
    console.log('Car search URL:', page.url());
  });

  test('TC-CAR-004: ค้นหารถที่ Bangkok (Airport Transfer)', async ({ page }) => {
    const airportTransfer = page.locator('text=Airport Transfer').first();
    if (await airportTransfer.count() > 0) await airportTransfer.click();

    const pickupInput = page.locator('input[placeholder*="Pick"], input[placeholder*="Location"]').first();
    if (await pickupInput.count() > 0) {
      await pickupInput.click();
      await pickupInput.fill('Bangkok');
      await page.waitForTimeout(1500);
      const suggestion = page.locator('[class*="suggestion"], [class*="autocomplete"] li').first();
      if (await suggestion.isVisible()) await suggestion.click();
    }
    console.log('Bangkok airport transfer filled');
  });

  test('TC-CAR-005: เปลี่ยน Driver Age เป็น 25+', async ({ page }) => {
    const driverAgeBtn = page.locator('button:has-text("30+"), [placeholder*="Driver Age"]').first();
    if (await driverAgeBtn.count() > 0) {
      await driverAgeBtn.click();
      await page.waitForTimeout(500);
      const ageOption = page.locator('text=25+').first();
      if (await ageOption.count() > 0) {
        await ageOption.click();
        console.log('Driver age changed to 25+');
      }
    }
  });

  test('TC-CAR-006: เพิ่มจำนวน Travellers', async ({ page }) => {
    const travellersBtn = page.locator('button:has-text("Traveller"), [placeholder*="Traveller"]').first();
    if (await travellersBtn.count() > 0) {
      await travellersBtn.click();
      await page.waitForTimeout(500);
      const addBtn = page.locator('button:has-text("+")').first();
      if (await addBtn.count() > 0) await addBtn.click();
    }
  });

  test('TC-CAR-007: สลับ Service Type ระหว่าง Car Rental และ Airport Transfer', async ({ page }) => {
    const carRental = page.locator('text=Car Rental').first();
    if (await carRental.count() > 0) { await carRental.click(); await page.waitForTimeout(500); }
    const airportTransfer = page.locator('text=Airport Transfer').first();
    if (await airportTransfer.count() > 0) { await airportTransfer.click(); await page.waitForTimeout(500); }
    console.log('Service type toggled');
  });

  test('TC-CAR-008: ดูรายละเอียดรถจาก Featured Cars', async ({ page }) => {
    await page.goto(`${BASE_URL}/`);
    const bookNowBtn = page.locator('a:has-text("Book Now"), button:has-text("Book Now")').first();
    if (await bookNowBtn.count() > 0) {
      await bookNowBtn.click();
      await page.waitForLoadState('networkidle');
      console.log('Car detail URL:', page.url());
    }
  });

  test('TC-CAR-009: Featured Cars แสดง Mazda 6 บน Homepage', async ({ page }) => {
    await page.goto(`${BASE_URL}/`);
    await expect(page.locator('text=Featured Cars')).toBeVisible();
    await expect(page.locator('text=Mazda 6')).toBeVisible();
  });

  test('TC-CAR-010: เปิด Cars page จาก Navigation', async ({ page }) => {
    await page.goto(`${BASE_URL}/`);
    await page.locator('a[href*="/cars"]').first().click();
    await expect(page).toHaveURL(/cars/);
  });
});