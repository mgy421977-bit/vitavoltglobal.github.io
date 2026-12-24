# TEST VALIDATION RESULTS

`js/vita-engine.js` ve `database/calculations.json` değiştirilmedi.

## `node --check`

`main` üzerinde, exit 0: `js/vita-engine.js`, `js/forms.js`, `js/script.js`, `js/vita-intelligence-studio.js`, `js/quick-calculation.js`, `js/home-calculator.js`, `js/vita-unified-form.js`, `js/vita-selection.js`, `tests/e2e/services.spec.js` (düzeltme dalında). Sınıf: VERIFIED.

## Playwright — FIXED, ayrı dal

Dal: `fix/playwright-homepage-expectation` @ `6bea72479d8dd414c9fff8ce30ec6fe9e899969d`  
PR: https://github.com/mgy421977-bit/vitavoltglobal.github.io/pull/26

Tek değişiklik: `tests/e2e/services.spec.js` satır 106.  
Eski: `Enerjiden karara`. Yeni beklenti: `Enerjiden Veriye. Veriden Değere.`  
Kaynak: `index.html` H1 ve `a6f21e49`. Sayfa metni değiştirilmedi.

Yerel `npx playwright test`, 12 passed, 0 failed, 14.0s:

1. calculates a deterministic preliminary PV scenario and shows the limits
2. does not invent payback when investment cost is not provided
3. rejects missing consumption and area inputs
4. calculator is responsive at 320x800
5. calculator is responsive at 375x812
6. calculator is responsive at 390x844
7. calculator is responsive at 768x1024
8. calculator is responsive at 1440x900
9. Quick Calculation transfers inputs into VITA Intelligence Studio
10. homepage and Intelligence page link to Quick Calculation
11. mobile navigation opens and closes
12. public routes respond successfully

GitHub Actions, PR #26, run 51572432399: Chromium responsive QA pass, 35s. Yerel 12/12 ile aynı. `main` hâlâ eski testi taşır.

## Energy demonstrator — FIXED, ayrı dal

Dal: `fix/energy-demonstrator-line-parsing` @ `f277786c17b4dbf62d3c01f49951b1e9eada3e81`  
PR: https://github.com/mgy421977-bit/vitavoltglobal.github.io/pull/27

`main` üzerinde test hâlâ düşer: tek parça okuma, `INTERVAL_COUNT,NO_PV_GENERATION,NO_BESS_CHARGING,NO_BESS_DISCHARGING`.

Dalda yalnız `split(/\r?\n/)`. CSV aynı. Koşu:

| Senaryo | Sonuç |
|---|---|
| S2 taban veri | PASS |
| S3 eksik aralık | PASS |
| S4 enerji dengesi +10 kW | PASS |
| S5 SOC 95 | PASS |
| S6 yinelenen zaman | PASS |
| Aralık | 672 (test assertion) |
| Enerji dengesi artığı | 0.001 kW |
| Azami BESS güç | 138.14 kW, limit 250 |
| SOC | 48.739 – 90, limit 10–90 |

Sınıf: FIXED bu dalda. `main` üzerinde UNRESOLVED, merge yok.

PR #27 Playwright, run 51572436550: fail. Beklenen `Enerjiden karara`, gelen `Enerjiden Veriye. Veriden Değere.` Node testi bu dalda geçti. Tarayıcı hatası CSV değişikliğinden değil.

## VITA Engine fiyat testi — REQUIRES HUMAN APPROVAL, commit yok

`main` koşusu hâlâ satır 49: actual `9612.26`, expected `8736.45`.

Bağımsız yeniden hesap (`calculations.json`, motor fonksiyonunun kopyası, sonra motor çıktısıyla aynı):

| Kalem | Değer |
|---|---:|
| Panel 10 × 655 × 0.18 | 1179.00 |
| İnverter | 8 kW × 1 × 1250, `market_indicative_2026`, `smallest_catalog_unit_covering_dc_kwp` |
| BESS | 6 × 800 = 4800 |
| İşçilik | 200 |
| BOS | round2(6.55 × 241.07855208 + 604.19354839) = 2183.26 |
| Proje | **9612.26** |

Eski 8736.45, aynı kalemlerle inverter 374.19 iken çıkıyor. Fark 875.81. Katalog kaynağı commit `8ed0b5c` (18 Eylül 2026), `source: market_indicative_2026`. Formül hatası değil.

Diğer eski beklentiler, aynı bağımsız iz:

- 50 kW katalog fiyatı 4300, kaynak `market_indicative_2026`. Test 3000 diyor.
- `proportional_model.battery_usd_per_kwh` JSON’da yok. 800 / 2.4 = 333.33333333 hâlâ modül fiyatından türer. BOS katsayıları duruyor: 241.07855208 ve 604.19354839.
- İstenen 6.2 kW katalogda yok. Seçim 8 kW × 1 × 1250’ye düşer. Batarya 2.4 kWh için 800 durur.
- 100.22 kWp: 2×50 kW = 100, `dc > 80` kuralında 100.17 eşiğinin altında kaldığı için elenir. Kalan teknik aday 3×40 kW, birim 3900, gerekçe `technical_dc_ac_fit`.

Fiyat satırları doğrulandı. Commit yok. Aynı dosyanın satır 92’si, fiyat düzeltilince görünür hale geliyor:

`assessment.mitos.proposal` yok. `anne-core.js` `runPipeline` `mitos.status = 'INPUTS_ONLY'` yazar ve `propose` çağırmaz. ANNE testi kendisi geçiyor (`ANNE_VITA_VALIDATED`, `test.ok` true, inverter kuralı 35.34 kWp / 33 kW AC). `MitosCore.propose` doğrudan çağrılınca 3 senaryo döner: BASELINE, SOLAR_HEADROOM, EFFICIENCY.

Bu, VITA hesap hatası değil. Testi “senaryo yok” diye gevşetmek assertion zayıflatmak olur. ANNE’yi senaryo değerlendirecek şekilde değiştirmek üretim davranışı olur. İkisi de bu turda yapılmadı. Sınıf: UNRESOLVED, REQUIRES HUMAN APPROVAL.

## İç link

`main` ve PR #25 canlı ağaç: 1112 çözülen `href` / `src` / CSS `url()`, 0 kırık. Harici host’lar sayılmadı. Sınıf: VERIFIED. Düzeltme dalları HTML silmez.
