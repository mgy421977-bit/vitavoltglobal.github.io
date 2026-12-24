# FINAL TEST RESULTS

Date: 2026-12-24  
Branch: `cleanup/obsolete-files`  
Environment: local Node v22.24.0 against the branch worktree. Playwright Chromium was not installed here. The workflow file was not changed, so the existing GitHub Action still runs on a pull request into `main`.

## Passed

| Check | Result |
|---|---|
| `node --check js/vita-engine.js` | pass |
| `node --check js/forms.js` | pass |
| `node --check js/script.js` | pass |
| `node --check js/vita-intelligence-studio.js` | pass |
| `node --check js/quick-calculation.js` | pass |
| Same-host link audit (74 live HTML files) | 1 101 targets resolve, 0 broken |
| Deleted-name rescan | `home-inline.css`, `msf.css`, `msf-form.js`, `js/vita-selection.css`, `solis-lumen-rd.webp`, `cta.jpg`, `D1479D11`, `xlsx.xlsx` each have 0 remaining live references |
| Taxonomy workbook | `zipfile` reads the public `.xlsx`; sheets `sheet1.xml` through `sheet13.xml` present |
| Protected files | `CNAME`, VITA engine, quick calculation, intelligence studio, ANNE pages, archive, workflows still on disk |
| Diff does not touch | `js/vita-engine.js`, `database/calculations.json`, `data/simulated/*.csv`, test files, `sitemap.xml`, `CNAME` |

## Pre-existing failures (not caused by this cleanup)

Both failures reproduce from modules this branch did not edit.

### `node tests/vita-engine.test.js`

Fails at `tests/vita-engine.test.js:49`:

- expected `packageCalc.projectCost.usd` `8736.45`
- actual `9612.26`

Assertions before that line, including the Kuşadası water and panel-count checks, were not the failure point. Pricing JSON and `js/vita-engine.js` are unchanged. The expected number is stale relative to the current engine. It was not "fixed" here, because changing the engine would violate the VITA calculation freeze.

### `node tests/energy-demonstrator.test.js`

Fails immediately: `base dataset must pass: INTERVAL_COUNT,NO_PV_GENERATION,NO_BESS_CHARGING,NO_BESS_DISCHARGING`.

The CSV was not modified. The test splits the file with the regex `/\\r?\\n/` (literal backslash-n, not a newline), so the 7-day series is read as one row. That is a pre-existing test bug. The dataset was not rewritten to satisfy it.

### `npm run test:e2e`

Not executed in this environment (Playwright browser download not run).  
`.github/workflows/playwright.yml` is unchanged and still runs Chromium against `/quick-calculation.html` on pull requests to `main`. Deleted files are not referenced by `tests/e2e/services.spec.js`.

## Acceptance against the brief

| Criterion | This branch |
|---|---|
| No broken internal links | Met (0 broken after the edit). |
| No missing CSS/JS/images that pages request | Met. Removed files had no requesters. |
| Forms and navigation | Untouched. `contact.html` and `js/forms.js` kept. |
| VITA calculations | Source not modified. |
| ANNE integrations | Source not modified. `anne-ai.html` redirect kept. |
| Indexed HTML URLs | None removed. |
| GitHub Pages config | `CNAME` untouched. This branch was not deployed and was not merged. |
| Automated tests | Syntax, link and zip checks pass. Two Node tests already fail on current `main` logic. Playwright left to CI. |
