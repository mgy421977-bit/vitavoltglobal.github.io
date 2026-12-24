# PR #27 REVIEW

Karar: **BLOCKED.** Node testi geçer. Tam workflow geçmez. Merge yok. Rebase yok.

| | |
|---|---|
| URL | https://github.com/mgy421977-bit/vitavoltglobal.github.io/pull/27 |
| Head | `f277786c17b4dbf62d3c01f49951b1e9eada3e81` |
| Base | `291e4bb` |
| Diff | yalnız `tests/energy-demonstrator.test.js` |
| CSV blob | `main` ve bu dal: `67664ca2d37f6de080d3bb01d1d905ed2c5bdf45` |

Düzeltme, istenen ifade:

```
split(/\r?\n/)
```

Eski ifade literal ters eğik çizgi + n arıyordu.

## Bu oturumda koşulan komut

`node tests/energy-demonstrator.test.js`, PR dalındaki test dosyasıyla, aynı CSV blob’una karşı. Exit 0.

| Kontrol | Sonuç |
|---|---|
| Satır | 673. Başlık + 672 aralık. CR yok, yalnız LF. |
| S2 taban veri | PASS |
| S3 eksik aralık | PASS. Bozuk kopya beklenen şekilde düşer. |
| S4 enerji dengesi | PASS |
| S5 SOC sınırı | PASS |
| S6 yinelenen zaman | PASS |
| Artık | 0.001 kW |
| Azami BESS güç | 138.14 kW |
| SOC | 48.739 – 90 |

## Neden blocked

Actions run 51572436550 FAILURE. Log: beklenen `Enerjiden karara`, gelen `Enerjiden Veriye. Veriden Değere.` Bu dal homepage testini değiştirmez. Protokol, #26 bir insan tarafından merge edilmeden #27’nin rebase edilmesini istemiyor. #26 açık. Rebase yapılmadı.

#26 `main`’e girdikten sonra bu dal güncellenip workflow yeniden koşulmadan merge edilmez.
