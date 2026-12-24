# DELETION LOG

Branch: `cleanup/obsolete-files`  
Rule: a file was removed only after a full-text search of the live tree (HTML, CSS, JS, JSON, MD, TXT, XML, YML, SVG) found zero references, including URL-encoded names. `vitavolt-global-arsivi/` was not modified. Copies of every removed file still exist there.

## Removed

| Path | Bytes | Reason | Evidence |
|---|---:|---|---|
| `downloads/turkiye-yesil-taksonomisi-137-faaliyet-sirket-kontrol.xlsx.xlsx` | 57 149 | Misnamed duplicate of the public workbook. | Zero references. `yesil-taksonomi.html` and `downloads/README.txt` name the single-extension file only. Valid zip (13 worksheets) was copied onto that public path first. |
| `images/solis-lumen-rd.webp` | 21 | Not an image. File body is the ASCII text `This is an image file`. | Zero references. `research/solis-lumen.html` uses `images/solis-lumen-rd.svg`. |
| `images/cta.jpg` | 1 443 116 | Unreferenced photograph. | Zero `cta.jpg` hits in the live tree and in archive text. Not in `sitemap.xml`. |
| `images/D1479D11-10FC-4F7E-B429-BCE11E6574EA.png` | 2 292 012 | Camera-roll filename, unreferenced. | Zero hits for `D1479D11` in live or archive text. |
| `css/home-inline.css` | 7 643 | Old homepage stylesheet detached from the current home page. | Filename never referenced. Selectors such as `hero-title--modern`, `vv-dual-path` and `vv-positioning` do not occur in any live HTML. The archive homepage inlines those rules itself; it does not link this file. |
| `css/msf.css` | 5 993 | Styles for a multi-step form that is no longer in the DOM. | Filename never referenced. No live HTML contains `msf-panel`, `msf-box` or `msfForm`. |
| `js/msf-form.js` | 7 984 | Script exits immediately unless `#msfForm` exists. | Filename never referenced. No live HTML defines that id. Working inquiries stay on `js/forms.js` and `contact.html`. |
| `js/vita-selection.css` | 689 | Stylesheet stored under `/js`, not loaded by any page. | Filename never referenced. The `/css/vita-selection.css` copy is a different, larger file and was kept. |

## Repaired, not deleted

| Path | Before | After | Reason |
|---|---|---|---|
| `downloads/turkiye-yesil-taksonomisi-137-faaliyet-sirket-kontrol.xlsx` | 252 bytes, `BadZipFile` | 57 149 bytes, valid xlsx, sheets 1–13 | This is the URL `yesil-taksonomi.html` already publishes. The only valid workbook was the double-extension file. The public URL was kept and the broken stub was replaced with those bytes. |

## Explicitly not deleted

See `CLEANUP_AUDIT_REPORT.md`. Unlinked VITA modules, database JSON, `images/logo.PNG`, canonical HTML and the whole archive stay until a human confirms them.
