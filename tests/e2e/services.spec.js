const { test, expect } = require('@playwright/test');

const viewports = [
  { width: 320, height: 800 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 }
];

test.describe('VITA advisory portfolio responsive QA', () => {
  for (const viewport of viewports) {
    test(`VITA service portfolio at ${viewport.width}x${viewport.height}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      const pageErrors = [];
      const failedLocalRequests = [];
      const badLocalResponses = [];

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

      await page.goto('/vita.html', { waitUntil: 'networkidle' });
      await expect(page.locator('h1')).toContainText('İşletmenizin enerji yatırımını');
      for (const id of ['vita-energy', 'vita-business', 'vita-home', 'vita-consulting', 'vita-concept', 'vita-intelligence']) {
        await expect(page.locator(`#${id}`)).toHaveCount(1);
        await expect(page.locator(`#${id} h2`)).toBeVisible();
      }
      await expect(page.locator('.vita-legal-note')).toContainText('EPC taahhüdü içermez');
      await expect(page.locator('#navMenu a[href="/research/"]')).toHaveCount(1);

      const hasHorizontalOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      expect(hasHorizontalOverflow, 'VITA service page should not overflow horizontally').toBe(false);
      expect(pageErrors, 'VITA service page should not emit uncaught JavaScript errors').toEqual([]);
      expect(failedLocalRequests, 'local asset requests should not fail').toEqual([]);
      expect(badLocalResponses, 'local assets should not return HTTP errors').toEqual([]);
    });
  }

  test('mobile navigation opens and closes', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/vita.html', { waitUntil: 'networkidle' });
    const toggle = page.locator('#menuToggle');
    const menu = page.locator('#navMenu');

    await expect(toggle).toBeVisible();
    await toggle.click();
    await expect(menu).toHaveClass(/active/);
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');

    await toggle.click();
    await expect(menu).not.toHaveClass(/active/);
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });
});

test.describe('VITA homepage and enquiry flow QA', () => {
  test('homepage presents Vita Energy brand and independent advisory scope', async ({ page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/', { waitUntil: 'networkidle' });

    await expect(page.locator('h1')).toHaveText('Enerji yatırımınızda daha doğru kararlar alın.');
    await expect(page.locator('.vita-hero')).toContainText('By M.yılm@z');
    await expect(page.locator('.logo .logo-text')).toContainText('Vita Energy');
    await expect(page.locator('body')).not.toContainText('7.264 kWp');
    await expect(page.locator('body')).not.toContainText('7.160 MWh');
    await expect(page.locator('body')).not.toContainText('Anonimleştirilmiş teknik çalışma');
    await expect(page.locator('#hizmetler')).toBeVisible();
    await expect(page.locator('#enerji-altyapisi')).toBeVisible();
    await expect(page.locator('#enerji-altyapisi')).toContainText('Aden Solar');
    await expect(page.locator('#enerji-altyapisi')).toContainText('ENERJİ ALTYAPISI ÇÖZÜM ORTAĞI');
    await expect(page.locator('#enerji-altyapisi')).toContainText('VITA\'nın rolü bağımsız danışmanlık ve yatırım karar desteğiyle sınırlıdır.');
    await expect(page.locator('#prefabrik-yapi')).toBeVisible();
    await expect(page.locator('#prefabrik-yapi')).toContainText('Asia Prefabrik');
    await expect(page.locator('#prefabrik-yapi')).toContainText('PREFABRİK YAPI ÇÖZÜM ORTAĞI');
    await expect(page.locator('#navMenu a[href="/research/"]')).toContainText('ARAŞTIRMA');

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(overflow, 'homepage should not overflow horizontally on mobile').toBe(false);
    expect(errors, 'homepage should not emit uncaught JavaScript errors').toEqual([]);
    await page.screenshot({ path: 'test-results/homepage-vita-390x844.png', fullPage: true, animations: 'disabled' });
  });

  test('contact form is structured for advisory enquiries', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/contact.html', { waitUntil: 'networkidle' });
    await expect(page.locator('h1')).toContainText('Birlikte değerlendirelim');
    await expect(page.locator('#commercial-lead-form')).toBeVisible();
    await expect(page.locator('#lead-service option')).toContainText(['VITA Energy', 'VITA Business', 'VITA Home', 'VITA Konsept']);
    await expect(page.locator('#lead-name')).toHaveAttribute('required', '');
    await expect(page.locator('#lead-email')).toHaveAttribute('required', '');
  });

  test('Asia Prefabrik feasibility enquiries are routed through VITA first', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/?test=asia-prefabrik', { waitUntil: 'networkidle' });
    const cta = page.locator('#prefabrik-yapi a[href="/contact.html?service=asia-prefabrik#ticari-talep"]');
    await expect(cta).toContainText('ÖN FİZİBİLİTE TALEBİNİ VITA\'YA İLET');
    await cta.click();
    await expect(page).toHaveURL(/contact\.html\?service=asia-prefabrik#ticari-talep/);
    await expect(page.locator('#lead-service')).toHaveValue('VITA HOME — Asia Prefabrik ön fizibilite');
    await expect(page.locator('#lead-message')).toContainText('Asia Prefabrik ile prefabrik yapı çözümü için ön fizibilite talep ediyorum.');
  });

  test('Research hub loads and preserves its language controls', async ({ page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/research/', { waitUntil: 'networkidle' });
    await expect(page.locator('h1')).toContainText('VITA Research & Innovation');
    await expect(page.locator('.grid .card')).toHaveCount(8);
    await expect(page.locator('p[data-lang="en"]').first()).toBeVisible();
    await page.locator('[data-lang-btn="tr"]').click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
    await expect(page.locator('p[data-lang="tr"]').first()).toBeVisible();
    await expect(page.locator('p[data-lang="en"]').first()).toBeHidden();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(overflow, 'Research page should not overflow horizontally on mobile').toBe(false);
    expect(errors, 'Research page should not emit uncaught JavaScript errors').toEqual([]);
  });

  test('VITA, contact and Research routes respond successfully', async ({ request }) => {
    for (const path of ['/', '/vita.html', '/contact.html', '/services.html', '/research/', '/research/anne-ai.html']) {
      const response = await request.get(path);
      expect(response.status(), path + ' should return a successful response').toBeLessThan(400);
    }
  });
});
