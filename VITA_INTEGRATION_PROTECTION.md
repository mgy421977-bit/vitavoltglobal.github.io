# VITA INTEGRATION PROTECTION

Üç dosya silinmedi, yeniden adlandırılmadı, yeniden yazılmadı, devre dışı bırakılmadı. `main` üzerindeki boyutlar baseline ile aynı.

## `js/home-calculator.js`

| | |
|---|---|
| Rol | Eski ana sayfa formu için UI adaptörü. Hesabı kendisi yapmaz. `loadMarketData` sonra `AnneCore.runPipeline` veya `assess` çağırır. |
| Olay | `#vitaHizliForm` `submit`. Form yoksa fonksiyon hemen döner. |
| Depolama | `localStorage` kullanmaz. Sonucu `VitavoltForms.submitPayload` ile göndermeye çalışır. |
| Canlı sayfa | Hiçbir canlı HTML script olarak yüklemez. `#vitaHizliForm` hiçbir HTML’de yok. |
| Arşiv | `vitavolt-global-arsivi/index.html` göreli `js/home-calculator.js` yükler. Bu, arşivin kendi kopyasıdır. Arşiv sayfasında form yoktur; script no-op. |
| Belge | `docs/VITA_ENGINE_WEB_INTEGRATION.md` |
| Risk | UNRESOLVED: canlıda bağlı değil. Silinirse belge ve olası elle script kırılır. Dosya duruyor. |

## `js/vita-unified-form.js`

| | |
|---|---|
| Rol | `#vitaIntelligenceForm` için ANNE → MITOS → VITA formu. |
| Olay | `DOMContentLoaded`, `storage`, form `submit`. |
| Depolama | Okur: `localStorage['vitavolt_vita_selection']`. Yazar: `sessionStorage['vitavolt_vita_payload']`. |
| Canlı sayfa | Script etiketi yok. `#vitaIntelligenceForm` yok. |
| Risk | UNRESOLVED: belgede var, sayfada yok. `services.html` üzerinden seçim bekler; seçim köprüsü de yüklü değil. Dosya duruyor. |

## `js/vita-selection.js`

| | |
|---|---|
| Rol | Hizmet kartı → birleşik form köprüsü. `window.VitaSelection`. |
| Olay | `[data-vita-select]` `change`, tepsi “Temizle”. |
| Depolama | `localStorage['vitavolt_vita_selection']`. Eski anahtar `vv_vita_selection` bir kez taşınır. |
| Canlı sayfa | Script etiketi yok. `data-vita-select` hiçbir HTML’de yok. |
| Risk | UNRESOLVED: sözleşme duruyor, tüketici sayfa yok. Dosya duruyor. |

## Bilinçli olarak yapılmayan

ANNE `runPipeline` artık `MitosCore.propose` çağırmıyor ve `mitos.status = 'INPUTS_ONLY'` yazıyor. Bu bir entegrasyon farkı. Bu turda `js/anne-core.js` değiştirilmedi. Ayrıntı `TEST_VALIDATION_RESULTS.md`.
