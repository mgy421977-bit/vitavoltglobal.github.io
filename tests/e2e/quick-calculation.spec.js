const { test, expect } = require('@playwright/test');

test('VITA Quick Calculation produces validated technical and economic results', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  await page.goto('/quick-calculation.html');
  await expect(page.getByRole('heading', { name: /Enerji verinizi yatırım ön değerlendirmesine dönüştürün/i })).toBeVisible();

  await page.getByLabel('Tesis ili *').fill('İzmir');
  await page.getByLabel('Tesis türü *').selectOption('factory');
  await page.getByLabel('Kullanılabilir çatı alanı (m²)').fill('500');
  await page.getByLabel('Aylık elektrik tüketimi (kWh) *').fill('10000');
  await page.getByLabel('Pik talep (kW)').fill('60');
  await page.getByLabel('Gece tüketim payı (%)').fill('50');
  await page.getByLabel('Elektrik birim bedeli (TL/kWh) *').fill('4.5');
  await page.getByLabel('GES üretiminde öz tüketim oranı (%)').fill('70');
  await page.getByLabel('Teklif / yatırım bedeli (TL, KDV durumu aynı bazda)').fill('2500000');
  const invalidFields = await page.locator('#vitaQuickForm').evaluate(form => Array.from(form.elements).filter(el => el.willValidate && !el.checkValidity()).map(el => ({ id: el.id, value: el.value, message: el.validationMessage })));
  expect(invalidFields, 'all entered calculator inputs should satisfy browser validation').toEqual([]);
  expect(pageErrors, 'calculator scripts should load without uncaught errors').toEqual([]);

  await page.getByRole('button', { name: 'ÖN FİZİBİLİTEYİ HESAPLA' }).click();
  await expect(page.locator('#formStatus')).toContainText('Hesaplama tamamlandı', { timeout: 15000 });
  await expect(page.locator('#results')).toBeVisible();
  await expect(page.locator('#resultMetrics')).toContainText('kWp');
  await expect(page.locator('#resultMetrics')).toContainText('TL/yıl');
  await expect(page.locator('#resultMetrics')).toContainText('Basit geri ödeme süresi');
  await expect(page.locator('#validationLine')).toContainText('VITA PASS');
  await expect(page.locator('#validationLine')).toContainText('ANNE PASSED');
});

test('Quick Calculation remains usable on a mobile viewport', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/quick-calculation.html');
  await expect(page.getByRole('button', { name: 'ÖN FİZİBİLİTEYİ HESAPLA' })).toBeVisible();
  await expect(page.locator('#vitaQuickForm')).toBeVisible();
});