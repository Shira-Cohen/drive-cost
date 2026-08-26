// הגדרת 5 קבוצות-העל של פירוק העלות - משמשות גם בפס הקומפקטי בכרטיס התוצאה
// וגם לצביעת השורות ברשימת "הצג פירוט", כך שאותו צבע מזהה את אותה קבוצה בכל מקום.

import type { CostGroupKey } from '../types';

export const COST_GROUP_LABELS: Record<CostGroupKey, string> = {
  energy: 'דלק / חשמל',
  maintenance: 'תחזוקה',
  insurance: 'ביטוח ורישוי',
  depreciation: 'ירידת ערך',
  other: 'הוצאות נוספות',
};

/** משתני צבע ה-CSS שמייצגים כל קבוצה (מאומתים על רקע כרטיס התוצאה - ראו index.css). */
export const COST_GROUP_COLOR_VAR: Record<CostGroupKey, string> = {
  energy: 'var(--chart-energy)',
  maintenance: 'var(--chart-maintenance)',
  insurance: 'var(--chart-insurance)',
  depreciation: 'var(--chart-depreciation)',
  other: 'var(--chart-other)',
};

/** סדר קבוע להצגה - זהה בפס הקומפקטי וברשימה המפורטת. */
export const COST_GROUP_ORDER: CostGroupKey[] = [
  'energy',
  'maintenance',
  'insurance',
  'depreciation',
  'other',
];
