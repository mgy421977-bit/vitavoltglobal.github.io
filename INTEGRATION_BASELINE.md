# INTEGRATION BASELINE

Okuma: 2026-12-24, yazmadan önce. `main` kaymamış.

| Ref | SHA | Durum |
|---|---|---|
| `main` | `291e4bb4ca248ad23f9f4eabadbaf8ce6f8a434b` | 2026-12-16 13:14:50Z. Beklenen baseline ile aynı. |
| PR #25 `cleanup/obsolete-files` | `27f79ebab7df6b7bba3607cbf882a651d5ed0fd0` | OPEN, merge yok. 14 dosya, 1 commit. |
| PR #26 `fix/playwright-homepage-expectation` | `6bea72479d8dd414c9fff8ce30ec6fe9e899969d` | OPEN. +1 / −1, tek dosya. |
| PR #27 `fix/energy-demonstrator-line-parsing` | `f277786c17b4dbf62d3c01f49951b1e9eada3e81` | OPEN. +1 / −1, tek dosya. |
| PR #28 `audit/pr25-controlled-remediation` | `bd0c0471b103d429996d42512a8e0a7e6d1e813e` | OPEN, draft. 6 markdown, net +293. |

Hepsinin base’i `291e4bb`. Hiçbiri merge değil.

## Actions, bu okuma anı

| PR | Run | Sonuç | Açıklama |
|---|---|---|---|
| #25 | [51567590960](https://github.com/mgy421977-bit/vitavoltglobal.github.io/actions/runs/51567590960) | FAILURE | H1 hâlâ `Enerjiden karara` bekliyor. Silinen dosyayla ilgisi yok. |
| #26 | [51572432399](https://github.com/mgy421977-bit/vitavoltglobal.github.io/actions/runs/51572432399) | SUCCESS | 35s, Chromium responsive QA. |
| #27 | [51572436550](https://github.com/mgy421977-bit/vitavoltglobal.github.io/actions/runs/51572436550) | FAILURE | Aynı eski H1. CSV testi bu workflow’da yok. |
| #28 | [51572660508](https://github.com/mgy421977-bit/vitavoltglobal.github.io/actions/runs/51572660508) | FAILURE | Aynı eski H1. Raporlar HTML değiştirmedi. |

Canlı H1, `https://vitavoltglobal.com/`: `Enerjiden Veriye. Veriden Değere.`

Bu belgeden sonraki dokümantasyon commit’i PR #28’de yeni bir Actions koşusu açar. O koşu da aynı H1 assertion’ında düşer. Bu, yeni bir hata sınıfı değildir.
