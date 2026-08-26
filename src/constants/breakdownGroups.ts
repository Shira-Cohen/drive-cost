// הגדרת 5 קבוצות-העל של פירוק העלות - משמשות גם בפס הפירוק וגם באריחי הפירוט.
// זו קיבוץ/תיוג תצוגתי בלבד: אותם שדות מספריים מ-CostResult, מקובצים מחדש
// כדי להתאים ל-5 הקטגוריות שהתבקשו (דלק, ירידת ערך, ביטוח, טיפולים, רישוי ואגרות).
// שום נוסחת חישוב לא משתנה.

import type { CostGroupKey } from '../types';

export const COST_GROUP_LABELS: Record<CostGroupKey, string> = {
  energy: 'דלק',
  depreciation: 'ירידת ערך',
  insurance: 'ביטוח',
  maintenance: 'טיפולים ותיקונים',
  licensing: 'רישוי ואגרות',
};

/** משתני צבע ה-CSS שמייצגים כל קבוצה (מאומתים על משטח בהיר - ראו index.css). */
export const COST_GROUP_COLOR_VAR: Record<CostGroupKey, string> = {
  energy: 'var(--chart-fuel)',
  depreciation: 'var(--chart-depreciation)',
  insurance: 'var(--chart-insurance)',
  maintenance: 'var(--chart-maintenance)',
  licensing: 'var(--chart-licensing)',
};

/** סדר קבוע להצגה - זהה בפס הפירוק ובאריחי הפירוט. */
export const COST_GROUP_ORDER: CostGroupKey[] = [
  'energy',
  'depreciation',
  'insurance',
  'maintenance',
  'licensing',
];
