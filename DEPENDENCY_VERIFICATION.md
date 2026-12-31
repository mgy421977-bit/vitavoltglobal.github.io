# DEPENDENCY VERIFICATION

Checked before each removal. "Live corpus" means every text file outside `vitavolt-global-arsivi/` and `.git/`.

## Search patterns

For each candidate: full relative path, basename, and basename with spaces encoded as `%20`.  
Also scanned: `href` / `src`, CSS `url()`, `createElement('script').src`, `fetch('/database/...')`, sitemap `<loc>`, `robots.txt`, `llms.txt`, `llms/investor-discovery.txt`, `geo/*.json`, workflow YAML, `package.json`, `playwright.config.js`, and test files.

Dynamic loads that are easy to miss, and were therefore kept:

| Loader | Loads |
|---|---|
| `js/forms.js` | `js/excel-mail.js`, `js/anne-core.js`, `js/mitos-core.js`, `js/vita-engine-sizing.js`, `js/rainfall-data.js` |
| `js/vita-engine.js` | `fetch('/database/calculations.json')` |
| `js/vita-regulatory-engine.js` | `fetch('/database/regulatory/ets-2026.json')`, `fetch('/database/regulatory/turkiye-green-taxonomy-2026.json')` |
| `templates/vita-teklif-sablonu.html` | `js/vita-offer-renderer.js` |
| `vita-intelligence.html` | studio, price intelligence, regulatory engine, ANNE review, VITA engine |

`js/rainwater-data.js` is **not** in that chain. It was still kept because it is a VITA rainfall table, not a stray asset.

## Per-file evidence

### `downloads/...xlsx.xlsx`

- Live corpus count of `xlsx.xlsx`: 0.
- Archive text count: 0.
- Not in sitemap, robots, or llms files.
- Different MD5 from the 252-byte stub (`ab4e1943…` vs `8620a0ed…`).
- `zipfile` opens the 57 KB file and rejects the 252-byte file.
- Public link that must keep working: `/downloads/turkiye-yesil-taksonomisi-137-faaliyet-sirket-kontrol.xlsx` in `yesil-taksonomi.html` line 43.

### `images/solis-lumen-rd.webp`

- Corpus count: 0.
- 21 bytes, not a RIFF/WEBP payload.
- Replacement already referenced: `../images/solis-lumen-rd.svg` from `research/solis-lumen.html`.

### `images/cta.jpg` and `images/D1479D11-10FC-4F7E-B429-BCE11E6574EA.png`

- Corpus count: 0.
- Archive HTML/CSS/JS/JSON does not name either file. The archive only stores duplicate copies of the binaries.
- Not used as `og:image`. Live pages that do use images point at `hero.jpg`, `carbon.jpg`, `office.jpg`, `epc.jpg`, `consulting.jpg`, `bess.PNG`, `solar%20panels.jpg`, or the SOLIS SVG.

### `css/home-inline.css`, `css/msf.css`, `js/msf-form.js`, `js/vita-selection.css`

- Filename count in the live corpus, excluding the file itself: 0.
- `msfForm` / `msf-panel` / `msf-box`: only inside the two MSF files.
- Homepage modern/dual-path selectors from `home-inline.css`: not present in live `index.html`. They survive only as inlined CSS inside the protected archive homepage.
- No workflow, test, or JSON names these files.

## Internal link check after the edit

1 101 same-host `href` / `src` targets resolve. 0 broken.  
External URLs were not treated as site dependencies.  
`https://github.com/mgy421977-bit/vitavoltglobal.github.io` is an external link and still valid; an early scanner false-flagged it because the repo name contains `vitavoltglobal.github.io`.

## Protected paths confirmed present after the edit

`CNAME`, `robots.txt`, `sitemap.xml`, `.github/workflows/playwright.yml`, `.github/workflows/deploy-price-intelligence.yml`, `js/vita-engine.js`, `js/quick-calculation.js`, `js/vita-intelligence-studio.js`, `anne.html`, `anne-ai.html`, `vitavolt-global-arsivi/`, `contact.html`, `database/calculations.json`.

## Indexed-URL check

Web search did not show the deleted filenames on `vitavoltglobal.com`. The public taxonomy download URL was not removed. No HTML canonical was removed. That is not a guarantee that a crawler never saw a direct asset URL; see `SEO_REDIRECT_REPORT.md`.
