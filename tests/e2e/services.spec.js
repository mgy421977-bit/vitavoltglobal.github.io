const { test, expect } = require('@playwright/test');

const viewports = [
  { width: 320, height: 800 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 }
];

test.describe('VITA Quick Calculation', () => {
  test('calculates a deterministic preliminary PV scenario and shows the limits', async ({ page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/quick-calculation.html', { waitUntil: 'networkidle' });

    await expect(page.locator('h1')).toContainText('Enerji verinizi');
    await expect(page.locator('#quickCalcForm')).toBeVisible();
    await page.locator('#investmentCost').fill('2000000');
    await page.locator('#quickCalcForm button[type="submit"]').click();

    await expect(page.locator('#calcResults')).toBeVisible();
    await expect(page.locator('#outKwp')).toContainText('kWp');
    await expect(page.locator('#outProduction')).not.toHaveText('—');
    await expect(page.locator('#outSavings')).toContainText('₺');
    await expect(page.locator('#outPayback')).toContainText('yıl');
    await expect(page.locator('#outEngine')).toContainText('VITA Engine');
    await expect(page.locator('#outAssumptions')).toContainText('emisyon faktörü');
    await expect(page.locator('#calcStatus')).toContainText('doğrulama kontrolü başarılı');
    expect(errors, 'calculator should not emit uncaught JavaScript errors').toEqual([]);
  });

  test('does not invent payback when investment cost is not provided', async ({ page }) => {
    await page.goto('/quick-calculation.html', { waitUntil: 'networkidle' });
    await page.locator('#quickCalcForm button[type="submit"]').click();
    await expect(page.locator('#calcResults')).toBeVisible();
    await expect(page.locator('#outPayback')).toHaveText('Hesaplanmadı');
    await expect(page.locator('#outPaybackNote')).toContainText('yatırım bütçesi girin');
  });

  test('rejects missing consumption and area inputs', async ({ page }) => {
    await page.goto('/quick-calculation.html', { waitUntil: 'networkidle' });
    await page.locator('#monthlyConsumption').fill('0');
    await page.locator('#quickCalcForm button[type="submit"]').click();
    await expect(page.locator('#calcStatus')).toContainText('Aylık tüketim');
    await expect(page.locator('#calcResults')).toBeHidden();

    await page.locator('#monthlyConsumption').fill('10000');
    await page.locator('#roofArea').fill('0');
    await page.locator('#landArea').fill('0');
    await page.locator('#quickCalcForm button[type="submit"]').click();
    await expect(page.locator('#calcStatus')).toContainText('çatı alanı veya dahil edilen arazi alanı');
  });

  for (const viewport of viewports) {
    test(`calculator is responsive at ${viewport.width}x${viewport.height}`, async ({ page }) => {
      const pageErrors = [];
      const failedLocalRequests = [];
      const badLocalResponses = [];
      await page.setViewportSize(viewport);
      page.on('pageerror', error => pageErrors.push(error.message));
      page.on('requestfailed', request => {
        const url = new URL(request.url());
        if (url.origin === 'http://127.0.0.1:4173') {
          failedLocalRequests.push(`${request.method()} ${url.pathname}: ${request.failure()?.errorText || 'request failed'}`);
        }
      });
      page.on('response', response => {
        const url = new URL(response.url());
        if (url.origin === 'http://127.0.0.1:4173' && response.status() >= 400) {
          badLocalResponses.push(`${response.status()} ${url.pathname}`);
        }
      });

      await page.goto('/quick-calculation.html', { waitUntil: 'networkidle' });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
      expect(overflow, 'calculator should not overflow horizontally').toBe(false);
      expect(pageErrors).toEqual([]);
      expect(failedLocalRequests).toEqual([]);
      expect(badLocalResponses).toEqual([]);
    });
  }
});

test.describe('VITA website entry points', () => {
  test('Quick Calculation transfers inputs into VITA Intelligence Studio', async ({ page }) => {
    await page.goto('/vita-intelligence.html?source=quick-calculation&annualConsumption=120000&roofArea=650&landArea=300&landAvailable=true&panelPower=655&peakDemand=85&nightShare=0.4&specificYield=1500', { waitUntil: 'networkidle' });
    await expect.poll(() => page.evaluate(() => window.__vitaStudioReady === true)).toBe(true);
    await expect(page.locator('#annualConsumption')).toHaveValue('120000');
    await expect(page.locator('#roofArea')).toHaveValue('650');
    await expect(page.locator('#landArea')).toHaveValue('300');
    await expect(page.locator('#peakDemand')).toHaveValue('85');
    await expect(page.locator('#bomPanelSelect')).toHaveValue('655');
    await expect(page.locator('#analysisStatus')).toContainText('Quick Calculation');
    await expect.poll(() => page.evaluate(() => window.__vitaQuickImport && window.__vitaQuickImport.specificYieldKwhKwp)).toBe(1500);
    await expect.poll(() => page.evaluate(() => window.__vitaQuickImport && window.__vitaQuickImport.nighttimeShare)).toBe(0.4);
    await page.locator('#runAnalysis').click();
    await expect(page.locator('#analysisStatus')).toContainText('Hesaplama tamamlandı');
    await expect(page.locator('#metrics')).toContainText('kWp');
  });


  test('homepage and Intelligence page link to Quick Calculation', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.locator('h1')).toContainText('Enerjiden Veriye. Veriden Değere.');
    await expect(page.locator('a[href="/quick-calculation.html"]').first()).toBeVisible();

    await page.goto('/vita-energy-intelligence.html', { waitUntil: 'networkidle' });
    await expect(page.locator('main a[href="/quick-calculation.html"]')).toContainText('Hızlı hesaplamayı başlat');

    await page.goto('/vita-m75.html', { waitUntil: 'networkidle' });
    await expect(page.locator('h1')).toHaveText('VITA M75');
    await expect(page.locator('main')).toContainText('15,36 kWh');
    await expect(page.locator('main')).toContainText('Deye');
  });

  test('mobile navigation opens and closes', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/quick-calculation.html', { waitUntil: 'networkidle' });
    const toggle = page.locator('#menuToggle');
    const menu = page.locator('#navMenu');

    await expect(menu.locator('a[href="/quick-calculation.html"]')).toContainText('HIZLI HESAPLAMA');
    await toggle.click();
    await expect(menu).toHaveClass(/active/);
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await toggle.click();
    await expect(menu).not.toHaveClass(/active/);
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  test('public routes respond successfully', async ({ request }) => {
    for (const path of ['/', '/vita.html', '/quick-calculation.html', '/vita-energy-intelligence.html', '/contact.html', '/services.html']) {
      const response = await request.get(path);
      expect(response.status(), path + ' should return a successful response').toBeLessThan(400);
    }
  });
});
