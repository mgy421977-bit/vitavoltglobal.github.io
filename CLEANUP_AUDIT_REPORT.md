# CLEANUP AUDIT REPORT

Repository: `mgy421977-bit/vitavoltglobal.github.io`  
Branch: `cleanup/obsolete-files` (not merged)  
Base: `main` @ `291e4bb4ca248ad23f9f4eabadbaf8ce6f8a434b`  
Date: 2026-12-24  
Scope: live site tree. `vitavolt-global-arsivi/` was inventoried and then excluded from deletion.

## Method

1. Full file inventory of the shallow `main` tree (286 files, 82 MB including the protected archive).
2. Reference scan of every live HTML, CSS, JS, JSON, XML, MD, TXT, YML and SVG file for path, basename and URL-encoded basename (`%20`).
3. HTML `href` / `src` extraction, CSS `url()`, and dynamic `script.src` / `fetch()` strings.
4. Class-name cross-check: unused stylesheets were deleted only when their selectors do not appear in any live HTML.
5. Sitemap, `robots.txt`, `llms.txt`, geo JSON, GitHub workflows, Playwright spec and Node tests were treated as entry points, not as unused files.
6. Archive text was searched so a live file used only by the historical mirror would not be removed. The mirror itself was not edited.

Classification rule: if a file could still be a VITA/ANNE calculation module, a canonical URL, a form, a workflow, or a brand asset with off-site value, it was marked KEEP even with zero in-repo references.

## Inventory

| Area | Live files | Decision |
|---|---|---|
| HTML pages | 74 | KEEP. Several are orphaned from navigation but have canonical URLs. |
| CSS | 6 | DELETE 2 proven-dead stylesheets. KEEP `style.css` and the unwired VITA visual set. |
| JS | 23 | DELETE 1 dead form script and 1 CSS file misplaced in `/js`. KEEP all VITA/ANNE/form engines. |
| Images | 12 | DELETE 3 unreferenced assets. KEEP every image named by HTML, CSS or JSON. |
| Downloads | 3 | Repair the public `.xlsx`, delete the misnamed duplicate. |
| Data / database / geo / investment JSON | present | KEEP. Several have no `fetch()` yet. |
| `vitavolt-global-arsivi/` | mirror of the older tree | KEEP. `robots.txt` already disallows it. |
| `CNAME`, workflows, `package.json`, tests | present | KEEP. Not modified. |

## What changed

Eight live paths removed. One public download repaired in place. No HTML page, canonical URL, redirect, form endpoint, sitemap entry or DNS file was removed.

Net effect is about 3.7 MB off the live tree. Historical copies of the deleted files remain inside `vitavolt-global-arsivi/`.

## KEEP — do not treat silence as permission

These are unused or only self-referenced, and were deliberately left in place:

| Path | Class | Why it stays |
|---|---|---|
| `konut-kucuk-isletme.html` | KEEP | Canonical `https://vitavoltglobal.com/konut-kucuk-isletme.html`. Not in the sitemap and not linked from other live pages. |
| `sustainability-carbon-advisory.html` | KEEP | Canonical consulting URL. Live nav no longer points at it; archive pages still describe it. |
| `research/real-world-applications.html` | KEEP | Research surface. `robots.txt` disallows `/research/`, but the page is part of the protected research set. |
| `templates/vita-teklif-sablonu.html` | KEEP | Loads `js/vita-offer-renderer.js`. Offer tool, not an orphan asset. |
| `anne-ai.html` | KEEP | Live redirect to `anne.html` (`noindex`, canonical on the destination). |
| `css/vita-portfolio.css` | UPDATE | Not linked. Looks like an unwired commercial portfolio skin. |
| `css/vita-selection.css` | UPDATE | Not linked. Imports `css/vitavolt-visual.css`. |
| `css/vitavolt-visual.css` | UPDATE | Only imported by the unwired selection stylesheet. Global theme; linking it would restyle the site. |
| `js/vita-selection.js` | KEEP | VITA selection bridge. No page loads it. Removing it would touch an intelligence integration. |
| `js/rainwater-data.js` | KEEP | 81-province rainfall layer. Not loaded. Live path is `js/rainfall-data.js` via `js/forms.js`. |
| `js/home-calculator.js` | KEEP | VITA UI adapter. Referenced by `docs/VITA_ENGINE_WEB_INTEGRATION.md`, not by a page. |
| `js/vita-unified-form.js` | KEEP | Same. Documented pipeline member, not currently script-tagged. |
| `database/products.json` | KEEP | Vendor catalog. No runtime `fetch`. |
| `database/vendors.json` | KEEP | Same. |
| `database/rainfall-by-province.json` | KEEP | Engine data. No runtime `fetch`. |
| `database/price-intelligence/price-registry.json` | KEEP | Price intelligence input. |
| `database/regulatory/regulatory-registry.json` | KEEP | Regulatory index. ETS and taxonomy JSON files are fetched and stay. |
| `data/simulated/simulation-metrics.json` | KEEP | Simulation evidence. |
| `investment/investor-map.json` | KEEP | Investment material. |
| `images/logo.PNG` | KEEP | 1.2 MB, zero in-repo references. Brand file; not deleted on filename silence alone. |
| `sitemap.xml` | UPDATE | Only 15 URLs. Many live commercial and blog URLs are absent. Not edited in this pass. |

## Pages that are active

`index.html`, `vita.html`, `vita-home.html`, `vita-m75.html`, `vita-energy-intelligence.html`, `vita-intelligence.html`, `quick-calculation.html`, `services.html`, `contact.html`, `about.html`, regional GES/BESS/EPC/water landings, `blog/**`, `investment/**`, `research/**`, `anne.html`, `edcs.html`, `privacy.html`, `404.html`.

VITA runtime actually loaded by pages: `js/vita-engine.js`, `js/vita-engine-sizing.js`, `js/quick-calculation.js`, `js/vita-intelligence-studio.js`, `js/vita-price-intelligence.js`, `js/vita-regulatory-engine.js`, `js/vita-anne-review.js`, plus `js/forms.js` which injects `js/anne-core.js`, `js/mitos-core.js`, `js/rainfall-data.js`, `js/excel-mail.js`.

## Not done

- No merge to `main`.
- No DNS, `CNAME`, or workflow edits.
- No new packages.
- No sitemap expansion.
- No deletion of anything listed as uncertain above.
