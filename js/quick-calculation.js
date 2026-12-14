/* VITA Quick Calculation UI — ANNE orchestrates, MITOS completes inputs, VITA owns engineering math. */
(function (window, document) {
  'use strict';
  var form = document.getElementById('vitaQuickForm');
  if (!form) return;
  var button = document.getElementById('calculateButton');
  var status = document.getElementById('formStatus');
  var results = document.getElementById('results');
  var metrics = document.getElementById('resultMetrics');
  var warnings = document.getElementById('resultWarnings');
  var validationLine = document.getElementById('validationLine');
  var cityList = document.getElementById('cityList');
  if (cityList && window.MitosCore && Array.isArray(window.MitosCore.cityNames)) {
    window.MitosCore.cityNames.forEach(function (city) {
      var option = document.createElement('option');
      option.value = city;
      cityList.appendChild(option);
    });
  }
  function value(name) { var field = form.elements[name]; return field ? field.value : ''; }
  function number(name) { var v = Number(value(name)); return Number.isFinite(v) ? v : 0; }
  function fmt(value, digits) { return Number(value || 0).toLocaleString('tr-TR', { maximumFractionDigits: digits == null ? 0 : digits }); }
  function money(value) { return fmt(value, 0) + ' TL/yıl'; }
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c];
    });
  }
  function metric(label, val, primary) {
    return '<div class="qc-metric' + (primary ? ' primary' : '') + '"><small>' + esc(label) + '</small><strong>' + esc(val) + '</strong></div>';
  }
  function setStatus(message, isError) {
    status.textContent = message;
    status.classList.toggle('error', !!isError);
  }
  document.getElementById('printButton').addEventListener('click', function () {
    if (results.style.display === 'block') window.print();
    else setStatus('Önce hesaplamayı çalıştırın; ardından sonuç yazdırılabilir.', true);
  });
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    var roof = number('roofArea'), land = number('landArea');
    var landAvailable = form.elements.landAvailable.checked;
    if (roof <= 0 && !(landAvailable && land > 0)) {
      setStatus('Hesaplama için kullanılabilir çatı alanı veya proje için uygun arazi alanı girin.', true);
      return;
    }
    var monthly = number('monthlyConsumption'), tariff = number('tariff'), share = number('selfConsumption');
    if (monthly <= 0 || tariff <= 0 || share < 0 || share > 100) {
      setStatus('Aylık tüketim, elektrik birim bedeli ve öz tüketim oranını kontrol edin.', true);
      return;
    }
    button.disabled = true;
    button.textContent = 'HESAPLANIYOR…';
    setStatus('MITOS girdi tamamlama → VITA deterministik hesaplama → ANNE doğrulama zinciri çalışıyor…', false);
    results.style.display = 'none';
    warnings.innerHTML = '';
    Promise.all([window.VitaEngine.loadMarketData(), window.AnneCore.ensureMitos()]).then(function () {
      var input = {
        city: String(value('city')).trim(),
        facilityType: value('facilityType'),
        tesisTipi: value('facilityType'),
        roofAreaM2: roof,
        landAreaM2: land,
        landAvailable: landAvailable,
        monthlyConsumptionKwh: monthly,
        annualConsumptionKwh: monthly * 12,
        nighttimeShare: number('nightShare') / 100,
        peakDemandKw: number('peakDemand') || undefined,
        monthlyWaterM3: number('monthlyWater'),
        greywaterSelected: number('monthlyWater') > 0,
        rainwaterSelected: roof > 0
      };
      var calc = window.AnneCore.runPipeline(input);
      if (!calc || !calc.solar || !calc.anne || !calc.anne.test) throw new Error('ANNE / VITA doğrulama çıktısı eksik.');
      if (!(calc.solar.dcCapacityKwp > 0)) throw new Error('Girilen çatı/arazi alanında en az bir panel yerleşmiyor. Kullanılabilir alanı kontrol edin.');
      if (!calc.validation || !calc.validation.ok || !calc.anne.test.ok) {
        var failed = (calc.anne.test.checks || []).filter(function (x) { return !x.ok; }).map(function (x) { return x.id; });
        throw new Error('Deterministik doğrulama başarısız. Sonuç yayımlanmadı. Kontroller: ' + (failed.join(', ') || 'VITA validation'));
      }
      var eco = window.VitaQuickEconomics.calculate({
        annualConsumptionKwh: monthly * 12,
        annualProductionKwh: calc.solar.annualProductionKwh,
        tariffTryPerKwh: tariff,
        selfConsumptionPct: share,
        investmentCostTry: value('investmentCost').trim() ? number('investmentCost') : null
      });
      var p = calc.pricing || {}, inv = p.inverter || {};
      metrics.innerHTML =
        metric('Önerilen GES DC gücü', fmt(calc.solar.dcCapacityKwp, 2) + ' kWp', true) +
        metric('Panel adedi', fmt(calc.solar.panelCount) + ' adet') +
        metric('İnverter', inv.configuration || (fmt(inv.powerKw) + ' kW × ' + fmt(inv.count))) +
        metric('Tahmini yıllık üretim', fmt(calc.solar.annualProductionKwh) + ' kWh') +
        metric('Tahmini öz tüketim', fmt(eco.selfConsumedKwh) + ' kWh/yıl') +
        metric('Tahmini yıllık değişken fatura', money(eco.estimatedAnnualBillTry)) +
        metric('Yıllık fatura tasarrufu', money(eco.estimatedAnnualSavingsTry), true) +
        metric('Şebekeden tahmini enerji', fmt(eco.gridImportKwh) + ' kWh/yıl') +
        metric('Tahmini değişken fatura azalımı', fmt(eco.estimatedBillReductionPct, 1) + '%') +
        metric('CO₂ azaltım potansiyeli', fmt(calc.solar.co2ReductionKg) + ' kg/yıl') +
        metric('BESS ön taraması', calc.bess.recommended ? fmt(calc.bess.suggestedCapacityKwh, 1) + ' kWh aday kapasite' : 'Bu girdilerle tetiklenmedi');
      metrics.innerHTML += eco.simplePaybackYears !== null
        ? metric('Basit geri ödeme süresi', fmt(eco.simplePaybackYears, 2) + ' yıl', true)
        : metric('Geri ödeme süresi', 'Yatırım bedeli girilmedi');
      var warningHtml = '';
      if (calc.sizing && calc.sizing.areaLimited) {
        warningHtml += '<div class="qc-warning"><strong>Alan sınırı:</strong> Tüketim hedefi yaklaşık ' + esc(fmt(calc.sizing.requiredKwpBeforeAreaCap, 2)) + ' kWp gerektiriyor; girilen kullanılabilir alan yaklaşık ' + esc(fmt(calc.sizing.maximumAreaKwp, 2)) + ' kWp kapasite sağlıyor. Hesaplanan sistem fiziksel alanla sınırlandırıldı.</div>';
      }
      var citySource = calc.mitos && calc.mitos.complete && calc.mitos.complete.sources ? calc.mitos.complete.sources.city : 'UNKNOWN';
      if (citySource === 'DEFAULT_FALLBACK') {
        warningHtml += '<div class="qc-warning"><strong>Şehir verisi bulunamadı:</strong> MITOS genel varsayılan güneş/yağış referansını kullandı. Daha doğru sonuç için Türkiye il adlarından birini seçin.</div>';
      }
      warningHtml += '<div class="qc-warning">Ekonomik model; kullanıcı tarifesi ve öz tüketim oranıyla hesaplanır. Fazla üretime satış geliri yazılmaz. Saatlik/15 dakikalık yük profili olmadan BESS tasarrufu ve arbitraj geliri hesaplanmaz.</div>';
      warnings.innerHTML = warningHtml;
      validationLine.textContent = 'Doğrulama: VITA ' + (calc.validation.ok ? 'PASS' : 'CHECK') + ' · ANNE ' + (calc.anne.test.status || 'TESTED') + ' · MITOS ' + ((calc.mitos && calc.mitos.complete && calc.mitos.complete.version) || 'INPUT COMPLETION') + ' · Şehir veri kaynağı: ' + citySource;
      results.style.display = 'block';
      setStatus('Hesaplama tamamlandı. Bu çıktı ön fizibilitedir; nihai mühendislik tasarımı değildir.', false);
      results.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }).catch(function (error) {
      setStatus(error && error.message ? error.message : 'Hesaplama tamamlanamadı. Lütfen girdileri kontrol edip tekrar deneyin.', true);
    }).finally(function () {
      button.disabled = false;
      button.textContent = 'ÖN FİZİBİLİTEYİ HESAPLA';
    });
  });
})(window, document);