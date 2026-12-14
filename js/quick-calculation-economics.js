/* VITA Quick Calculation — transparent economic layer; no tariff or CAPEX is fabricated. */
(function (root) {
  'use strict';
  function finite(value, label) {
    var n = Number(value);
    if (!Number.isFinite(n) || n < 0) throw new Error(label + ' sıfır veya pozitif bir sayı olmalıdır.');
    return n;
  }
  function calculate(input) {
    input = input || {};
    var annualConsumption = finite(input.annualConsumptionKwh, 'Yıllık tüketim');
    var annualProduction = finite(input.annualProductionKwh, 'Yıllık üretim');
    var tariff = finite(input.tariffTryPerKwh, 'Elektrik birim bedeli');
    var share = finite(input.selfConsumptionPct, 'Öz tüketim oranı');
    var capex = input.investmentCostTry == null || input.investmentCostTry === '' ? null : finite(input.investmentCostTry, 'Yatırım bedeli');
    if (annualConsumption <= 0) throw new Error('Yıllık tüketim sıfırdan büyük olmalıdır.');
    if (tariff <= 0) throw new Error('Elektrik birim bedeli sıfırdan büyük olmalıdır.');
    if (share > 100) throw new Error('Öz tüketim oranı %100 değerini aşamaz.');
    if (capex !== null && capex <= 0) throw new Error('Yatırım bedeli girildiyse sıfırdan büyük olmalıdır.');
    var selfConsumed = Math.min(annualConsumption, annualProduction * share / 100);
    var annualBill = annualConsumption * tariff;
    var annualSavings = selfConsumed * tariff;
    var payback = capex !== null && annualSavings > 0 ? capex / annualSavings : null;
    return {
      annualConsumptionKwh: annualConsumption,
      annualProductionKwh: annualProduction,
      selfConsumptionPct: share,
      selfConsumedKwh: Math.round(selfConsumed),
      gridImportKwh: Math.round(Math.max(0, annualConsumption - selfConsumed)),
      surplusProductionKwh: Math.round(Math.max(0, annualProduction - selfConsumed)),
      tariffTryPerKwh: tariff,
      estimatedAnnualBillTry: Math.round(annualBill * 100) / 100,
      estimatedAnnualSavingsTry: Math.round(annualSavings * 100) / 100,
      estimatedBillReductionPct: annualBill > 0 ? Math.round(annualSavings / annualBill * 10000) / 100 : 0,
      investmentCostTry: capex,
      simplePaybackYears: payback === null ? null : Math.round(payback * 100) / 100,
      exportRevenueIncluded: false,
      financialModel: 'self_consumed_solar_kwh_x_user_tariff_simple_static_estimate'
    };
  }
  root.VitaQuickEconomics = { calculate: calculate };
})(typeof window !== 'undefined' ? window : globalThis);