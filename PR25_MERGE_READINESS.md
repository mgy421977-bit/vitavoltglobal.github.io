# PR #25 MERGE READINESS

PR: https://github.com/mgy421977-bit/vitavoltglobal.github.io/pull/25  
Head: `27f79ebab7df6b7bba3607cbf882a651d5ed0fd0`  
Karar: **merge edilmedi. İnsan onayı için hazır değil.**

## Sekiz silme

Yeni silme eklenmedi. Canlı metin ağacında dosya adı ve, MSF / eski ana sayfa için, seçici araması 0. Arşiv kopyaları duruyor. Workflow, test ve `fetch` bu adları anmıyor.

| Yol | Hüküm |
|---|---|
| `css/home-inline.css` | Geri yükleme gerekmiyor. Canlı HTML seçicileri kullanmıyor. |
| `css/msf.css` | Geri yükleme gerekmiyor. `#msfForm` yok. |
| `js/msf-form.js` | Geri yükleme gerekmiyor. |
| `js/vita-selection.css` | Geri yükleme gerekmiyor. Ayrı `css/vita-selection.css` duruyor. |
| `images/solis-lumen-rd.webp` | Geri yükleme gerekmiyor. 21 bayt sahte dosya. Sayfa SVG kullanıyor. |
| `images/cta.jpg` | Repoda referans yok. Dış hotlink UNKNOWN. Geri yükleme şart değil. |
| `images/D1479D11-….png` | Aynı. Kamera adı, metin referansı yok. |
| `….xlsx.xlsx` | Yalnız PR’deki public kopya duruyorsa silinebilir. Public SHA-256 özdeşliği VERIFIED. Tek başına silmek veri kaybı olurdu; PR sırası doğru. |

Üç VITA JS dosyası, `logo.PNG`, `CNAME`, arşiv, `anne-ai.html` duruyor.

## Neden merge yok

1. PR başının Playwright kontrolü kırmızı. Sebep silinen dosya değil. `tests/e2e/services.spec.js:106` eski H1’i arıyor. Düzeltme PR #25’e karıştırılmadı; PR #26’da.
2. PR #25 kendi head’ini koşar. PR #26 `main`’e gelmeden ve bir insan o commit’i temizlik dalına almadan PR #25’in tarayıcı kontrolü yeşile dönmez. Bu güncelleme bu turda yapılmadı.
3. Canlı Excel hâlâ kırık. Onarım yalnız bu PR’de ve içerik olarak geçerli. Merge, kırmızı kontrol dururken yapılmamalı.
4. `node tests/vita-engine.test.js` bu PR’de de `main` ile aynı düşer. CI bu dosyayı koşmuyor. Ayrı insan kararı.

## Öneri

PR #25’i merge etme. Önce PR #26’nın GitHub Actions sonucuna bak. Yeşilse onu ayrıca kabul et. Sonra, istersen, temizlik dalını güncelleyip PR #25’i yeniden değerlendir. Excel onarımı teknik olarak kabul edilebilir. Silmeler geri yükleme gerektirmiyor. İkisi de bu belgenin merge emri değildir.
