# ANNE / MITOS CONTRACT ANALYSIS

Üretim kodu değiştirilmedi. Test assertion’ı silinmedi veya gevşetilmedi. Bu bir uygulama değil.

Sınıf: **UNRESOLVED. REQUIRES HUMAN APPROVAL.**

## 1. Şimdiki akış

`js/anne-core.js`, build `2026-09-19-anne-v5-1-inv`, `main` üzerinde son hali commit `4ed5fa166f` (18 Eylül 2026, “fix placeholder”).

`runPipeline`:

1. `analyzeSystem`
2. Varsa `MitosCore.completeInputs`. Girdi onun `input` alanı ile birleşir.
3. `VitaEngine.calculate` bir kez.
4. `test()` deterministik elek.
5. `result.mitos = { status: 'INPUTS_ONLY', complete: pack }`
6. `result.flow = ['SYSTEM_ANALYZE','MITOS_COMPLETE_INPUTS','VITA_DETERMINISTIC_CALC','ANNE_DETERMINISTIC_TEST','HUMAN_APPROVAL']`
7. `contracts.mitos.role = 'complete_inputs'`

`var mitosProposal=null, evaluated=[]` yazılıyor ve bir daha kullanılmıyor. `MitosCore.propose` çağrılmıyor. `proposal` ve `evaluatedScenarioCount` atanmıyor.

Doğrudan `MitosCore.propose`, Konya örneğinde üç senaryo döndürür: `BASELINE`, `SOLAR_HEADROOM`, `EFFICIENCY`. Gece payı yoksa `LOAD_SHIFT` eklenmez. Dönüş `status: 'PROPOSALS_ONLY'`. MITOS mühendislik sayısı yazmaz.

## 2. Sözleşmeler

| Katman | Testin beklediği | v4’ün yazdığı | v5.1’in yazdığı |
|---|---|---|---|
| Sahip | ANNE sonucu üzerinde `mitos.proposal.scenarios` | `proposal: mitosProposal` | alan yok |
| Sayı | `evaluatedScenarioCount >= 1` | `evaluated.length`, `scenarios.slice(1)` VITA ile hesaplanır | alan yok |
| Durum | dolaylı olarak senaryo var | `INPUTS_COMPLETED_AND_SCENARIOS_EVALUATED` | `INPUTS_ONLY` |
| Rol | senaryo değerlendirmesi | `complete_inputs_and_propose_scenarios` | `complete_inputs` |

Test satırları `tests/vita-engine.test.js:82-83`. Bu iki satır 17 Eylül commit `c072e24bad` ile girdi. O saat, v4 boru hattından sonra ve 0.5.1 kırılmasından önce.

v4 (`b6bc0a4efb`, 17 Eylül 14:51Z) `propose` çağırıyor, senaryo 0’ı ana hesap olarak bırakıp `slice(1)` öğelerini `VitaEngine.calculate` ile değerlendiriyordu.

## 3. Kasıtlı kapatma mı, kopma mı

Kasıtlı bir anahtar yok. Yorum da yok.

Sıra:

1. `3936bea7d4` senaryo değerlendirmesini ANNE v3’e bağladı.
2. `b6bc0a4efb` bunu v4’te `completeInputs` ile birlikte tuttu.
3. `545381ac1c` dosyayı 18 bayta indirdi. Gövde: `LOAD_FROM_SURGICAL`.
4. `4ed5fa166f` placeholder’ı kısa bir çekirdekle değiştirdi. Inverter eleği `AC/DC >= 0.65` duruyor. Senaryo döngüsü geri gelmedi. Ölü `mitosProposal` ve `evaluated` değişkenleri kaldı.

Bu, belgelenmiş bir “senaryoları kapat” kararı değil. Cerrahi geri yüklemede kopmuş bir bağ.

MITOS kendi başlığında hâlâ “INPUTS” diyor ve `propose` ayrı duruyor. Üretme durmuyor. ANNE onu çağırmıyor.

## 4. Sahip

| İş | Sahip |
|---|---|
| Senaryo girdisini üretmek | `MitosCore.propose` |
| Hangi senaryonun VITA’ya gideceğine karar vermek | ANNE `runPipeline` |
| Sayısal sonuç | yalnız `VitaEngine.calculate` |
| Assertion | `tests/vita-engine.test.js`. v4 sözleşmesini kilitler. |

## 5. Uygulanmayan en küçük bağ

Yalnız `runPipeline` içinde, 0.5.1 `test()` fonksiyonuna dokunmadan:

1. `completeInputs` sonrası, fonksiyon varsa `MitosCore.propose(input)`.
2. `scenarios.slice(1)` için mevcut `VitaEngine.calculate`. Baseline zaten ana çağrıdır. v4 de böyle yapıyordu.
3. `result.mitos` içine `proposal` ve `evaluatedScenarioCount` koymak.
4. Durum ve `contracts.mitos.role` metnini v4 ile hizalamak.

Bu, VITA matematiğini, `calculations.json` ve test assertion’larını değiştirmez. Konya girdisinde `slice(1)` iki senaryo verir, yani `>= 1` sağlanır.

Yapılmayacaklar: tüm v4 dosyasını geri yapıştırmak (0.5.1 inverter eleği gider), testi `INPUTS_ONLY` kabul edecek şekilde gevşetmek, MITOS’un senaryo metinlerini VITA sonucu sanmak.

İnsan onayından önce uygulanmaz. Fiyat testi de aynı dosyada düşüyor. O ayrı bir assertion. Bu bağ onu yeşile çevirmez.
