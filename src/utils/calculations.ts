// לוגיקת החישוב של עלות הק"מ.
// כל הפונקציות כאן טהורות (pure) ומגנות על חלוקה באפס - לעולם לא מחזירות NaN / Infinity.

import type { CostBreakdownItem, CostResult, VehicleCostFormState } from '../types';

/** הופך שדה מספרי ריק ל-0, כדי שיהיה בטוח לחשב איתו. */
function toNumber(value: number | ''): number {
  return value === '' ? 0 : value;
}

/** חילוק בטוח - מחזיר 0 אם המכנה הוא 0 (או שלילי), במקום NaN/Infinity. */
function safeDivide(numerator: number, denominator: number): number {
  if (!denominator || denominator <= 0) return 0;
  return numerator / denominator;
}

/**
 * מחשב את כל תוצאת העלות לק"מ מתוך מצב הטופס.
 * isValid=false כאשר אין עדיין מספיק נתונים (ק"מ שנתי ונתוני אנרגיה) - במקרה כזה
 * שאר הערכים הם 0 ואין להציג אותם כתוצאה סופית.
 */
export function calculateDriveCost(form: VehicleCostFormState): CostResult {
  const annualKm = toNumber(form.annualKm);
  const hasAnnualKm = annualKm > 0;

  const energyConsumptionPer100Km =
    form.fuelType === 'electric'
      ? toNumber(form.electricityConsumptionPer100Km)
      : toNumber(form.fuelConsumptionPer100Km);
  const energyPricePerUnit =
    form.fuelType === 'electric'
      ? toNumber(form.electricityPricePerKwh)
      : toNumber(form.fuelPricePerLiter);
  const hasEnergyData = energyConsumptionPer100Km > 0 && energyPricePerUnit > 0;

  const energyCostPerKm = hasEnergyData
    ? (energyConsumptionPer100Km * energyPricePerUnit) / 100
    : 0;

  const maintenanceCostPerKm = safeDivide(toNumber(form.maintenanceAnnual), annualKm);
  const tiresCostPerKm = safeDivide(toNumber(form.tiresAnnual), annualKm);

  const directCostPerKm = energyCostPerKm + maintenanceCostPerKm + tiresCostPerKm;

  const annualDepreciationAmount =
    toNumber(form.vehicleValue) * (form.depreciationPercent / 100);

  const insuranceCostPerKm = safeDivide(toNumber(form.insuranceAnnual), annualKm);
  const licenseCostPerKm = safeDivide(toNumber(form.licenseAnnual), annualKm);
  const depreciationCostPerKm = safeDivide(annualDepreciationAmount, annualKm);
  const financingCostPerKm = safeDivide(toNumber(form.financingAnnual), annualKm);
  const parkingTollsCostPerKm = safeDivide(
    toNumber(form.parkingAnnual) + toNumber(form.tollsAnnual),
    annualKm,
  );
  const customExpensesAnnualTotal = form.customExpenses.reduce(
    (sum, expense) => sum + toNumber(expense.amount),
    0,
  );
  const customExpensesCostPerKm = safeDivide(customExpensesAnnualTotal, annualKm);

  const fixedCostPerKm =
    insuranceCostPerKm +
    licenseCostPerKm +
    depreciationCostPerKm +
    financingCostPerKm +
    parkingTollsCostPerKm +
    customExpensesCostPerKm;

  const fullCostPerKm = directCostPerKm + fixedCostPerKm;

  return {
    isValid: hasAnnualKm && hasEnergyData,
    energyCostPerKm,
    maintenanceCostPerKm,
    tiresCostPerKm,
    directCostPerKm,
    insuranceCostPerKm,
    licenseCostPerKm,
    depreciationCostPerKm,
    financingCostPerKm,
    parkingTollsCostPerKm,
    customExpensesCostPerKm,
    fixedCostPerKm,
    fullCostPerKm,
    annualDepreciationAmount,
  };
}

/** בונה את רשימת הפירוט להצגה מתחת לתוצאה, לפי סדר הופעה קבוע. */
export function getCostBreakdown(
  result: CostResult,
  fuelType: VehicleCostFormState['fuelType'],
): CostBreakdownItem[] {
  return [
    {
      key: 'energy',
      label: fuelType === 'electric' ? 'חשמל' : 'דלק',
      amountPerKm: result.energyCostPerKm,
    },
    { key: 'maintenance', label: 'טיפולים ותיקונים', amountPerKm: result.maintenanceCostPerKm },
    { key: 'tires', label: 'צמיגים', amountPerKm: result.tiresCostPerKm },
    { key: 'insurance', label: 'ביטוחים', amountPerKm: result.insuranceCostPerKm },
    { key: 'license', label: 'טסט ורישוי', amountPerKm: result.licenseCostPerKm },
    { key: 'depreciation', label: 'ירידת ערך', amountPerKm: result.depreciationCostPerKm },
    { key: 'financing', label: 'מימון', amountPerKm: result.financingCostPerKm },
    { key: 'parkingTolls', label: 'חניה ואגרות', amountPerKm: result.parkingTollsCostPerKm },
    { key: 'custom', label: 'הוצאות נוספות', amountPerKm: result.customExpensesCostPerKm },
  ];
}
