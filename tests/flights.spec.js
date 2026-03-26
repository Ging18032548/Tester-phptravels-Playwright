// @ts-check
const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://phptravels.net';

test.describe('Flights Booking', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE_URL}/flights`);
    await page.waitForLoadState('networkidle');
  });

  test('TC-FLT-001: หน้า Flights โหลดได้', async ({ page }) => {
    await expect(page).toHaveURL(/flights/);
  });

  test('TC-FLT-002: Search Form มีช่อง From/To', async ({ page }) => {
    const fromInput = page.locator('input[placeholder*="Departure"], input[placeholder*="From"], input[placeholder*="departure"]').first();
    await expect(fromInput).toBeVisible();
  });

  test('TC-FLT-003: ค้นหาเที่ยวบิน Dubai → London', async ({ page }) => {
    const fromInput = page.locator('input[placeholder*="Departure From"], input[placeholder*="From"]').first();
    await fromInput.click();
    await fromInput.fill('Dubai');
    await page.waitForTimeout(1500);
    const fromSug = page.locator('[class*="suggestion"], [class*="autocomplete"] li, [class*="dropdown-item"]').first();
    if (await fromSug.isVisible()) await fromSug.click();

    const toInput = page.locator('input[placeholder*="Arrival To"], input[placeholder*="To"]').first();
    await toInput.click();
    await toInput.fill('London');
    await page.waitForTimeout(1500);
    const toSug = page.locator('[class*="suggestion"], [class*="autocomplete"] li, [class*="dropdown-item"]').first();
    if (await toSug.isVisible()) await toSug.click();

    const searchBtn = page.locator('button:has-text("Search Flights"), button:has-text("Search")').first();
    await searchBtn.click();
    await page.waitForLoadState('networkidle');
    console.log('Flight search URL:', page.url());
  });

  test('TC-FLT-004: ค้นหาเที่ยวบิน Bangkok → Tokyo', async ({ page }) => {
    const fromInput = page.locator('input[placeholder*="Departure From"], input[placeholder*="From"]').first();
    await fromInput.click();
    await fromInput.fill('Bangkok');
    await page.waitForTimeout(1500);
    const fromSug = page.locator('[class*="suggestion"], [class*="autocomplete"] li').first();
    if (await fromSug.isVisible()) await fromSug.click();

    const toInput = page.locator('input[placeholder*="Arrival To"], input[placeholder*="To"]').first();
    await toInput.click();
    await toInput.fill('Tokyo');
    await page.waitForTimeout(1500);
    const toSug = page.locator('[class*="suggestion"], [class*="autocomplete"] li').first();
    if (await toSug.isVisible()) await toSug.click();

    console.log('Bangkok → Tokyo form filled');
  });

  test('TC-FLT-005: เปลี่ยน Flight Class เป็น Business', async ({ page }) => {
    const classBtn = page.locator('button:has-text("Economy"), [placeholder*="Class"]').first();
    if (await classBtn.count() > 0) {
      await classBtn.click();
      const businessOption = page.locator('text=Business').first();
      if (await businessOption.count() > 0) await businessOption.click();
      console.log('Changed to Business class');
    }
  });

  test('TC-FLT-006: เปลี่ยน Flight Type เป็น Round Trip', async ({ page }) => {
    const oneWayBtn = page.locator('button:has-text("One Way"), text=One Way').first();
    if (await oneWayBtn.count() > 0) {
      await oneWayBtn.click();
      await page.waitForTimeout(500);
      const roundTrip = page.locator('text=Round Trip').first();
      if (await roundTrip.count() > 0) {
        await roundTrip.click();
        console.log('Changed to Round Trip');
      }
    }
  });

  test('TC-FLT-007: เพิ่มจำนวน Passengers', async ({ page }) => {
    const passengerBtn = page.locator('button:has-text("Passenger"), [placeholder*="Passenger"]').first();
    if (await passengerBtn.count() > 0) {
      await passengerBtn.click();
      await page.waitForTimeout(500);
      const addBtn = page.locator('button:has-text("+")').first();
      if (await addBtn.count() > 0) await addBtn.click();
    }
  });

  test('TC-FLT-008: เปลี่ยนเป็น Multi-city Flight', async ({ page }) => {
    const multiCity = page.locator('text=Multi City, text=Multi-city').first();
    if (await multiCity.count() > 0) {
      await multiCity.click();
      await page.waitForTimeout(500);
      console.log('Multi-city selected');
    }
  });

  test('TC-FLT-009: เปิด Featured Flight DXB → LHR', async ({ page }) => {
    await page.goto(`${BASE_URL}/flights/dxb/lhr/oneway/economy/10-03-2026/1/0/0`);
    await page.waitForLoadState('networkidle');
    console.log('Featured flight URL:', page.url());
  });

  test('TC-FLT-010: Featured Flights บน Homepage มีลิงก์', async ({ page }) => {
    await page.goto(`${BASE_URL}/`);
    await expect(page.locator('text=Featured Flights')).toBeVisible();
    const flightLinks = page.locator('a[href*="/flights/"]');
    const count = await flightLinks.count();
    expect(count).toBeGreaterThan(0);
    console.log(`Found ${count} featured flight links`);
  });
});