// טיפוסים משותפים למחשבון עלות הק"מ.

/** סוג ההנעה של הרכב. */
export type FuelType = 'gasoline' | 'diesel' | 'hybrid' | 'electric';

/** שדה מספרי שיכול להיות גם ריק (המשתמש עדיין לא הזין ערך). */
export type NumericInput = number | '';

/** הוצאה שנתית אישית שהמשתמש מוסיף בעצמו. */
export interface CustomExpense {
  id: string;
  name: string;
  amount: NumericInput;
}

/** מצב הטופס המלא של מסך 1. */
export interface VehicleCostFormState {
  // סוג הנעה וצריכת אנרגיה
  fuelType: FuelType;
  fuelConsumptionPer100Km: NumericInput; // ליטר ל-100 ק"מ
  fuelPricePerLiter: NumericInput; // ₪ לליטר
  isFuelPriceCustom: boolean; // האם המשתמש שינה ידנית את מחיר הדלק
  electricityConsumptionPer100Km: NumericInput; // קוט"ש ל-100 ק"מ
  electricityPricePerKwh: NumericInput; // ₪ לקוט"ש

  // ק"מ שנתי
  annualKm: NumericInput;
  isCustomAnnualKm: boolean;

  // הוצאות שנתיות עיקריות
  maintenanceAnnual: NumericInput;
  insuranceAnnual: NumericInput;
  licenseAnnual: NumericInput;

  // ירידת ערך
  vehicleValue: NumericInput;
  depreciationPercent: number;
  isEditingDepreciation: boolean;

  // הגדרות נוספות
  isAdvancedOpen: boolean;
  tiresAnnual: NumericInput;
  financingAnnual: NumericInput;
  parkingAnnual: NumericInput;
  tollsAnnual: NumericInput;
  customExpenses: CustomExpense[];
}

/** פריט בפירוט העלות לק"מ. */
export interface CostBreakdownItem {
  key: string;
  label: string;
  amountPerKm: number;
}

/** תוצאת החישוב המלאה. */
export interface CostResult {
  /** האם יש מספיק נתונים כדי להציג תוצאה משמעותית. */
  isValid: boolean;

  energyCostPerKm: number;
  maintenanceCostPerKm: number;
  tiresCostPerKm: number;
  directCostPerKm: number;

  insuranceCostPerKm: number;
  licenseCostPerKm: number;
  depreciationCostPerKm: number;
  financingCostPerKm: number;
  parkingTollsCostPerKm: number;
  customExpensesCostPerKm: number;
  fixedCostPerKm: number;

  fullCostPerKm: number;
  annualDepreciationAmount: number;
}
