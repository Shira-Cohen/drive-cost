// לוגיקת החישוב של עלות הק"מ.
// כל הפונקציות כאן טהורות (pure) ומגנות על חלוקה באפס - לעולם לא מחזירות NaN / Infinity.

import { COST_GROUP_LABELS, COST_GROUP_ORDER } from '../constants/breakdownGroups';
import type {
  CostBreakdownGroup,
  CostBreakdownItem,
  CostResult,
  VehicleCostFormState,
} from '../types';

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

  // הוצאות החובה שבלעדיהן "העלות האמיתית" עדיין חלקית ומטעה - שווה '' (טרם הוזן),
  // ולא 0, כדי שערך 0 שהוזן במפורש עדיין יחשב כ"הוזן".
  const hasMandatoryFixedData =
    form.maintenanceAnnual !== '' &&
    form.insuranceAnnual !== '' &&
    form.licenseAnnual !== '' &&
    form.vehicleValue !== '';

  return {
    isValid: hasAnnualKm && hasEnergyData,
    isFullValid: hasAnnualKm && hasEnergyData && hasMandatoryFixedData,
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

/**
 * בונה את רשימת הפירוט המפורטת (9 שורות) להצגה תחת "הצג פירוט", לפי סדר קבוע.
 * לכל שורה יש קבוצת-על (group) שקובעת את צבעה - זהה לצבע המקטע שלה בפס הקומפקטי.
 */
export function getCostBreakdown(
  result: CostResult,
  fuelType: VehicleCostFormState['fuelType'],
): CostBreakdownItem[] {
  return [
    {
      key: 'energy',
      label: fuelType === 'electric' ? 'חשמל' : 'דלק',
      amountPerKm: result.energyCostPerKm,
      group: 'energy',
    },
    {
      key: 'maintenance',
      label: 'טיפולים ותיקונים',
      amountPerKm: result.maintenanceCostPerKm,
      group: 'maintenance',
    },
    { key: 'tires', label: 'צמיגים', amountPerKm: result.tiresCostPerKm, group: 'maintenance' },
    {
      key: 'insurance',
      label: 'ביטוחים',
      amountPerKm: result.insuranceCostPerKm,
      group: 'insurance',
    },
    {
      key: 'depreciation',
      label: 'ירידת ערך',
      amountPerKm: result.depreciationCostPerKm,
      group: 'depreciation',
    },
    {
      key: 'license',
      label: 'טסט ורישוי',
      amountPerKm: result.licenseCostPerKm,
      group: 'licensing',
    },
    {
      key: 'financing',
      label: 'מימון',
      amountPerKm: result.financingCostPerKm,
      group: 'licensing',
    },
    {
      key: 'parkingTolls',
      label: 'חניה ואגרות',
      amountPerKm: result.parkingTollsCostPerKm,
      group: 'licensing',
    },
    {
      key: 'custom',
      label: 'הוצאות נוספות',
      amountPerKm: result.customExpensesCostPerKm,
      group: 'licensing',
    },
  ];
}

/**
 * מקבץ את הפירוט המפורט ל-5 קבוצות-על עבור פס הפירוק הקומפקטי בכרטיס התוצאה.
 * סכום 5 הקבוצות שווה בדיוק לעלות המלאה לק"מ.
 */
export function getCostBreakdownGroups(
  result: CostResult,
  fuelType: VehicleCostFormState['fuelType'],
): CostBreakdownGroup[] {
  const items = getCostBreakdown(result, fuelType);

  return COST_GROUP_ORDER.map((groupKey) => ({
    key: groupKey,
    label: COST_GROUP_LABELS[groupKey],
    amountPerKm: items
      .filter((item) => item.group === groupKey)
      .reduce((sum, item) => sum + item.amountPerKm, 0),
  }));
}
