// טקסטים קבועים שמזהים ערכים (label-ים) - מרוכזים כדי שיהיה קל לתרגם/לעדכן בהמשך.

import type { FuelType } from '../types';

export const FUEL_TYPE_LABELS: Record<FuelType, string> = {
  gasoline: 'בנזין',
  diesel: 'סולר',
  hybrid: 'היברידי',
  electric: 'חשמלי',
};

export const FUEL_TYPE_ORDER: FuelType[] = [
  'gasoline',
  'diesel',
  'hybrid',
  'electric',
];
