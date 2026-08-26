// ערכי ברירת מחדל למחשבון עלות הק"מ.
// כל הערכים כאן ניתנים לשינוי ידני על ידי המשתמש במסך - זו רק נקודת פתיחה סבירה.
// מרוכזים בקובץ אחד כדי שיהיה קל לעדכן אותם כשמחירי האנרגיה בשוק משתנים.

import type { FuelType } from '../types';

/** מחיר ברירת מחדל לליטר דלק, לפי סוג ההנעה (₪ לליטר). */
export const DEFAULT_FUEL_PRICE_PER_LITER: Record<
  Exclude<FuelType, 'electric'>,
  number
> = {
  gasoline: 7.2,
  diesel: 6.5,
  hybrid: 7.2,
};

/** מחיר ברירת מחדל לקוט"ש חשמל (₪ לקוט"ש). */
export const DEFAULT_ELECTRICITY_PRICE_PER_KWH = 0.62;

/** אחוז ירידת הערך השנתי המשוער, כברירת מחדל. */
export const DEFAULT_DEPRECIATION_PERCENT = 10;

/** אפשרויות מהירות לבחירת ק"מ שנתי. */
export const ANNUAL_KM_PRESETS = [10_000, 20_000, 30_000, 50_000] as const;
