# REMEDIATION BASELINE

Kayıt, düzeltme dallarından önce alındı. `main` ve PR #25 bu turda değiştirilmedi.

| Alan | Değer | Sınıf |
|---|---|---|
| `main` SHA | `291e4bb4ca248ad23f9f4eabadbaf8ce6f8a434b` | VERIFIED |
| Son `main` commit | 2026-12-16 13:14:50Z, “Show Vitavolt Global as active corporate site” | VERIFIED |
| PR #25 | açık, merge edilmedi | VERIFIED |
| PR #25 head | `cleanup/obsolete-files` @ `27f79ebab7df6b7bba3607cbf882a651d5ed0fd0` | VERIFIED |
| PR #25 base | `main` @ `291e4bb4ca248ad23f9f4eabadbaf8ce6f8a434b` | VERIFIED |
| Değişen dosya | 14 (+261 / −483), 1 commit | VERIFIED |
| `mergeable_state` | `unstable` | VERIFIED |
| Playwright, PR #25 | run 51567590960, conclusion failure | VERIFIED |
| Pages, `main` | run 49805245196, conclusion success | VERIFIED |

## PR #25 dosya listesi

Eklenen raporlar: `CLEANUP_AUDIT_REPORT.md`, `DELETION_LOG.md`, `DEPENDENCY_VERIFICATION.md`, `SEO_REDIRECT_REPORT.md`, `FINAL_TEST_RESULTS.md`.

Silinen sekiz yol, başka silme yok:

1. `downloads/turkiye-yesil-taksonomisi-137-faaliyet-sirket-kontrol.xlsx.xlsx`
2. `images/solis-lumen-rd.webp`
3. `images/cta.jpg`
4. `images/D1479D11-10FC-4F7E-B429-BCE11E6574EA.png`
5. `css/home-inline.css`
6. `css/msf.css`
7. `js/msf-form.js`
8. `js/vita-selection.css`

Onarılan, silinmeyen: `downloads/turkiye-yesil-taksonomisi-137-faaliyet-sirket-kontrol.xlsx`.

## Çalışma kitabı, baseline

| Kopya | Bayt | SHA-256 | Zip |
|---|---:|---|---|
| `main` public `.xlsx` | 252 | `9570fe12a3dab4063758727e32dc4010e3c05a3999855bf68a272b353b74afac` | `BadZipFile` |
| `main` `….xlsx.xlsx` | 57149 | `fc656ef6e1312405c6e4f43192925483ad1fcfa9726cf22c82e64b5c877f4ce1` | geçerli, 13 sayfa |
| PR #25 public `.xlsx` | 57149 | aynı `fc656ef6…` | geçerli, `testzip` boş |

Ayrıntı: `TAXONOMY_WORKBOOK_VALIDATION.md`.

## Korunanlar, bu turda boyutu değişmedi

`js/vita-engine.js` 24630, `database/calculations.json` 3436, `CNAME` 18, `anne-ai.html` 601, `js/home-calculator.js` 13027, `js/vita-unified-form.js` 10332, `js/vita-selection.js` 3113. Public xlsx `main` üzerinde 252 bayt kaldı.
