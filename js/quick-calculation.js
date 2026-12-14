(function () {
  'use strict';

  const form = document.getElementById('quickCalcForm');
  if (!form) return;

  const byId = (id) => document.getElementById(id);
  const status = byId('calcStatus');
  const results = byId('calcResults');

  const number = (value) => {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
  };
  const fmt = (value, digits = 0) => new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  }).format(value);
  const money = (value) => new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
    maximumFractionDigits: 0
  }).format(value);
  const put = (id, value) => { byId(id).textContent = value; };

  function readInputs() {
    const monthlyKwh = number(byId('monthlyConsumption').value);
    const monthlyBill = number(byId('monthlyBill').value);
    const roofArea = number(byId('roofArea').value);
    const landArea = number(byId('landArea').value);
    const annualConsumption = monthlyKwh * 12;
    const investment = number(byId('investmentCost').value);
    const selfUsePct = number(byId('selfUse').value);
    const nightPct = number(byId('nightShare').value);
    const yieldValue = number(byId('specificYield').value);

    if (monthlyKwh <= 0 || monthlyBill <= 0) {
      throw new Error('Aylık tüketim ve aylık fatura tutarı sıfırdan büyük olmalıdır.');
    }
    if (roofArea <= 0 && !(byId('landAvailable').checked && landArea > 0)) {
      throw new Error('En az bir kullanılabilir çatı alanı veya dahil edilen arazi alanı girilmelidir.');
    }
    if (selfUsePct < 10 || selfUsePct > 100) {
      throw new Error('Eş zamanlı tüketim oranı %10 ile %100 arasında olmalıdır.');
    }
    if (nightPct < 0 || nightPct > 100) {
      throw new Error('Gece tüketim payı %0 ile %100 arasında olmalıdır.');
    }
    if (yieldValue < 300 || yieldValue > 2200) {
      throw new Error('Özgül üretim girdisi 300–2.200 kWh/kWp-yıl aralığında olmalıdır.');
    }
    if (investment < 0) throw new Error('Yatırım bütçesi negatif olamaz.');

    return {
      monthlyKwh,
      monthlyBill,
      annualConsumption,
      annualTariff: monthlyBill / monthlyKwh,
      roofArea,
      landArea,
      investment,
      selfUseRatio: selfUsePct / 100,
      nightShare: nightPct / 100,
      yieldValue
    };
  }

  function calculate() {
    if (!window.VitaEngine || typeof window.VitaEngine.calculate !== 'function') {
      throw new Error('VITA Engine yüklenemedi. Sayfayı yenileyip tekrar deneyin.');
    }

    const data = readInputs();
    const engineInput = {
      roofAreaM2: data.roofArea,
      landAreaM2: data.landArea,
      landAvailable: byId('landAvailable').checked,
      annualConsumptionKwh: data.annualConsumption,
      panelPowerWp: number(byId('panelPower').value),
      specificYieldKwhKwp: data.yieldValue,
      nighttimeShare: data.nightShare,
      peakDemandKw: number(byId('peakDemand').value)
    };

    const result = window.VitaEngine.calculate(engineInput);
    if (!result || !result.validation || result.validation.ok !== true) {
      const details = result && result.validation && result.validation.issues
        ? result.validation.issues.map((item) => item.check).join(', ')
        : 'sonuç doğrulama verisi yok';
      throw new Error('Hesaplama doğrulama kontrolünden geçemedi: ' + details + '. Girdileri kontrol edin.');
    }

    const production = number(result.solar.annualProductionKwh);
    const selfConsumption = Math.min(data.annualConsumption, production * data.selfUseRatio);
    const annualSavings = selfConsumption * data.annualTariff;
    const co2Tonnes = number(result.solar.co2ReductionKg) / 1000;
    const bessKwh = number(result.bess && result.bess.suggestedCapacityKwh);
    const areaLimited = Boolean(result.sizing && result.sizing.areaLimited);
    const paybackYears = data.investment > 0 && annualSavings > 0
      ? data.investment / annualSavings
      : null;

    const summary = {
      input: data,
      result,
      production,
      selfConsumption,
      annualSavings,
      co2Tonnes,
      bessKwh,
      areaLimited,
      paybackYears
    };

    put('outKwp', fmt(number(result.solar.dcCapacityKwp), 2) + ' kWp');
    put('outPanels', fmt(number(result.solar.panelCount)) + ' panel · ' + fmt(number(result.solar.estimatedAreaM2), 1) + ' m² modül alanı');
    put('outProduction', fmt(production));
    put('outSelfUse', fmt(selfConsumption));
    put('outSavings', money(annualSavings));
    put('outCo2', fmt(co2Tonnes, 2));
    put('outBess', bessKwh > 0 ? fmt(bessKwh, 1) + ' kWh' : 'İlk aşamada önerilmedi');
    put('outBessNote', bessKwh > 0
      ? 'Yük profiliyle doğrulanması gereken ön boyutlandırma'
      : 'Gece payı ve pik talep girdilerine göre');
    put('outPayback', paybackYears !== null ? fmt(paybackYears, 1) + ' yıl' : 'Hesaplanmadı');
    put('outPaybackNote', paybackYears !== null
      ? 'Girilen yatırım bütçesi / yıllık tahmini tasarruf'
      : 'Geri ödeme için toplam yatırım bütçesi girin');
    put('outArea', areaLimited ? 'Alan sınırlı' : 'Alan sınırı aşılmadı');
    put('outAreaNote', areaLimited
      ? 'Tüketim hedefi mevcut kullanılabilir alanı aşıyor.'
      : 'Tüketim ve alan girdileri birlikte değerlendirildi.');
    put('outAnnualConsumption', fmt(data.annualConsumption) + ' kWh/yıl');
    put('outTariff', money(data.annualTariff) + ' / kWh');
    put('outRatio', '%' + fmt(data.selfUseRatio * 100));
    put('outYield', fmt(data.yieldValue) + ' kWh/kWp-yıl');
    put('outEngine', 'VITA Engine ' + result.engine.version + ' · ' + result.engine.build);
    put('outAssumptions',
      'Varsayımlar: panel alanı ' + fmt(result.assumptions.panelAreaM2, 2) +
      ' m²; sistem kayıp katsayısı ' + fmt(result.assumptions.systemLossFactor * 100, 0) +
      '%; performans oranı ' + fmt(result.assumptions.performanceRatio * 100, 0) +
      '%; emisyon faktörü ' + fmt(result.assumptions.co2FactorKgPerKwh, 2) +
      ' kgCO₂/kWh. Faturadan türetilen efektif birim bedel, tarife kalemlerinin ayrıştırılmış analizi değildir.'
    );

    const studioParams = new URLSearchParams({
      source: 'quick-calculation',
      annualConsumption: String(data.annualConsumption),
      roofArea: String(data.roofArea),
      landArea: String(data.landArea),
      landAvailable: String(byId('landAvailable').checked),
      panelPower: String(number(byId('panelPower').value)),
      peakDemand: String(number(byId('peakDemand').value)),
      nightShare: String(data.nightShare),
      specificYield: String(data.yieldValue)
    });
    byId('sendToStudio').href = '/vita-intelligence.html?' + studioParams.toString();

    results.hidden = false;
    status.textContent = 'Hesaplama tamamlandı. Sonuçlar ön fizibilite niteliğindedir; doğrulama kontrolü başarılı.';
    status.style.borderColor = 'rgba(74,222,128,.28)';
    status.style.background = 'rgba(74,222,128,.05)';
    results.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return summary;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    try {
      const summary = calculate();
      window.__vitaQuickCalculation = summary;
    } catch (error) {
      results.hidden = true;
      status.textContent = error && error.message ? error.message : 'Hesaplama sırasında beklenmeyen bir hata oluştu.';
      status.style.borderColor = 'rgba(248,113,113,.35)';
      status.style.background = 'rgba(248,113,113,.06)';
    }
  });

  form.addEventListener('reset', () => {
    results.hidden = true;
    status.textContent = 'Girdiler sıfırlandı. Yeni bir ön hesaplama çalıştırabilirsiniz.';
    status.style.borderColor = '';
    status.style.background = '';
    window.__vitaQuickCalculation = null;
  });

  byId('copyResults').addEventListener('click', async () => {
    const data = window.__vitaQuickCalculation;
    if (!data) return;
    const text = [
      'VITA QUICK CALCULATION · ÖN FİZİBİLİTE',
      'GES kapasitesi: ' + fmt(number(data.result.solar.dcCapacityKwp), 2) + ' kWp',
      'Panel adedi: ' + fmt(number(data.result.solar.panelCount)),
      'Yıllık üretim: ' + fmt(data.production) + ' kWh',
      'Tahmini öz tüketim: ' + fmt(data.selfConsumption) + ' kWh',
      'Yıllık enerji maliyeti etkisi: ' + money(data.annualSavings),
      'CO2 azaltım potansiyeli: ' + fmt(data.co2Tonnes, 2) + ' tCO2/yıl',
      'BESS ön boyutlandırma: ' + (data.bessKwh > 0 ? fmt(data.bessKwh, 1) + ' kWh' : 'İlk aşamada önerilmedi'),
      'Basit geri ödeme: ' + (data.paybackYears !== null ? fmt(data.paybackYears, 1) + ' yıl' : 'Yatırım bütçesi girilmedi'),
      'Not: Ön fizibilite çıktısıdır; nihai mühendislik veya ticari teklif değildir.'
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      status.textContent = 'Hesaplama özeti panoya kopyalandı.';
    } catch (error) {
      status.textContent = 'Pano erişimi sağlanamadı. Sonuçları ekrandan görüntüleyebilirsiniz.';
    }
  });

  if (window.VitaEngine && typeof window.VitaEngine.loadMarketData === 'function') {
    window.VitaEngine.loadMarketData().catch(() => {
      status.textContent = 'VITA Engine yerel referans varsayımlarıyla hazır. Hesaplama için devam edebilirsiniz.';
    });
  }
})();