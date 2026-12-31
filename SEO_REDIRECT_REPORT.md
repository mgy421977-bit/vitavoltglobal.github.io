# SEO REDIRECT REPORT

No indexable HTML URL was deleted. No redirect file was added, because nothing that already ranks needed a new target.

## Preserved on purpose

| URL | Status |
|---|---|
| `https://vitavoltglobal.com/` and every URL in `sitemap.xml` | Untouched. Sitemap still lists 15 URLs, lastmod values unchanged. |
| `https://vitavoltglobal.com/anne-ai.html` | Existing redirect kept: meta refresh + `location.replace('anne.html')`, `noindex`, canonical `https://vitavoltglobal.com/anne.html`. |
| `https://vitavoltglobal.com/downloads/turkiye-yesil-taksonomisi-137-faaliyet-sirket-kontrol.xlsx` | Same URL. Body replaced with the valid workbook so the button on `yesil-taksonomi.html` stops serving a truncated zip. |
| Canonical orphans `konut-kucuk-isletme.html`, `sustainability-carbon-advisory.html`, `research/real-world-applications.html` | Kept. Deleting them would drop URLs that already declare themselves canonical. |
| `vitavolt-global-arsivi/` | Kept. Already `Disallow` in `robots.txt` for `*`, Googlebot and OAI bots. |

## Removed URLs and why no redirect was added

GitHub Pages has no `_redirects` / `netlify.toml` redirect layer in this repo. A redirect for a deleted binary would mean leaving a file at that path, which defeats the removal. None of these paths are in `sitemap.xml` or linked from the live site:

| Removed URL | Replacement | Redirect |
|---|---|---|
| `/downloads/turkiye-yesil-taksonomisi-137-faaliyet-sirket-kontrol.xlsx.xlsx` | `/downloads/turkiye-yesil-taksonomisi-137-faaliyet-sirket-kontrol.xlsx` | Not added. Zero internal links. The real file now lives at the linked URL. |
| `/images/cta.jpg` | none | Not added. Zero references. Copy remains at `/vitavolt-global-arsivi/images/cta.jpg` (disallowed). |
| `/images/D1479D11-10FC-4F7E-B429-BCE11E6574EA.png` | none | Same. |
| `/images/solis-lumen-rd.webp` | `/images/solis-lumen-rd.svg` | Not added. The webp was a 21-byte text stub, not a ranked asset. SVG already used by the research page. |
| `/css/home-inline.css`, `/css/msf.css`, `/js/msf-form.js`, `/js/vita-selection.css` | none | Styles and a dead form script. Not documents, not in the sitemap. |

If Search Console later shows the `.xlsx.xlsx` typo URL, the right follow-up is a small HTML redirect or a Pages function. It should not be guessed now.

## Sitemap gap (not changed)

`sitemap.xml` does not list the blog, regional landings (`izmir-ges.html`, `bodrum-ges.html`, `cesme-gunes-enerjisi.html`, `marmaris-ges.html`, water pages), `yesil-taksonomi.html`, or `vaka-calismalari.html`.  
`robots.txt` disallows `/research/` while `llms.txt` still advertises research URLs. That is an existing policy tension, not something this cleanup should silently flip.

Human decision needed before any sitemap edit: which commercial URLs should be added, and whether research stays out of the sitemap on purpose.
