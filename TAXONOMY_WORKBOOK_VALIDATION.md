# TAXONOMY WORKBOOK VALIDATION

İndirme yolu değişmedi: `/downloads/turkiye-yesil-taksonomisi-137-faaliyet-sirket-kontrol.xlsx`  
Sayfa: `yesil-taksonomi.html`.

Kitabın içeriği değiştirilmedi.

## Karşılaştırma

| | `main` public | `main` çift uzantı | PR #25 public |
|---|---|---|---|
| Bayt | 252 | 57149 | 57149 |
| SHA-256 | `9570fe12a3dab4063758727e32dc4010e3c05a3999855bf68a272b353b74afac` | `fc656ef6e1312405c6e4f43192925483ad1fcfa9726cf22c82e64b5c877f4ce1` | aynı `fc656ef6…` |
| Zip | kesik PK, `BadZipFile` | `testzip` boş | `testzip` boş |
| Sayfa | açılamaz | 13 | 13 |

PR kopyası, `main` üzerindeki geçerli çift uzantılı dosyanın bayt bayt aynıdır. Canlı URL hâlâ 252 bayt servis eder, çünkü PR merge edilmedi.

## Sayfalar

Hiçbiri boş değil. Formüllerdeki sayfa adlarının hepsi kitapta var. Kırık sayfa referansı: 0. `definedNames`: yok. `styles.xml` ve `theme/theme1.xml` var.

| Sayfa | Satır | Hücre | Formül | Aralık |
|---|---:|---:|---:|---|
| BAŞLANGIÇ | 22 | 9 | 0 | A1:H22 |
| DASHBOARD | 13 | 51 | 22 | A1:R13 |
| 137 EKONOMİK FAALİYET | 139 | 2899 | 0 | A1:U139 |
| 16 SEKTÖR | 22 | 158 | 18 | A1:I22 |
| 6 ÇEVRESEL HEDEF | 8 | 43 | 0 | A1:F8 |
| ŞİRKETİMİ KONTROL ET | 24 | 63 | 3 | A1:H24 |
| _LISTELER | 137 | 153 | 0 | A1:B137 |
| HAZIRLIK CHECKLIST | 23 | 68 | 0 | A1:D23 |
| KANIT BELGE ENVANTERİ | 32 | 71 | 0 | A1:J32 |
| FAALİYET EŞLEŞTİRME | 16 | 16 | 3 | A1:H16 |
| RAPORLAMA TAKVİMİ | 5 | 21 | 0 | A1:E5 |
| KAYNAKLAR | 14 | 26 | 0 | A1:D14 |
| KALİTE KONTROL | 9 | 33 | 10 | A1:D9 |

## Kapsam

- Faaliyet tablosu: satır 1 başlık, satır 2 kolon adları (`Sıra No` … `Ekonomik Faaliyet Adı`). Veri satırları 3–139 = **137**. Sıra 1 “Ağaçlandırma”, sıra 137 “Oteller, Tatil, Kamp Alanları ve Benzeri”. Kolon C’de **16** ayrı sektör. Kolon E’nin 137 satırı da dolu.
- Sektör sayfası B3:B18: **16** ad, Ormancılık Faaliyetleri’nden Konaklama Faaliyetleri’ne. Her satırın COUNTIF’i faaliyet tablosunun C3:C139 aralığına bakıyor.
- `_LISTELER`: 137 dolu satır, başlıksız eşleşme listesi. İlk satır Ormancılık / Ağaçlandırma.
- DASHBOARD formülleri faaliyet, sektör, şirket kontrol, checklist ve kanıt sayfalarına gidiyor. Örnek: `COUNTIF('137 EKONOMİK FAALİYET'!H3:H139,N3)`.

Sınıf: içerik VERIFIED. `main` ve canlı dosya hâlâ bozuk: UNRESOLVED, onarım PR #25’te, insan onayı bekliyor.
