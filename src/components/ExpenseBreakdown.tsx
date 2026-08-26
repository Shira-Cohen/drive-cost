import { Fuel, ReceiptText, Shield, TrendingDown, Wrench, Zap } from 'lucide-react';
import type { ComponentType } from 'react';
import { COST_GROUP_COLOR_VAR } from '../constants/breakdownGroups';
import type { CostBreakdownGroup, CostGroupKey, FuelType } from '../types';
import { formatWholeCurrency } from '../utils/format';
import './ExpenseBreakdown.css';

interface ExpenseBreakdownProps {
  groups: CostBreakdownGroup[];
  totalPerKm: number;
  annualKm: number;
  fuelType: FuelType;
}

const GROUP_ICONS: Record<CostGroupKey, ComponentType<{ size?: number; strokeWidth?: number }>> = {
  energy: Fuel,
  depreciation: TrendingDown,
  insurance: Shield,
  maintenance: Wrench,
  licensing: ReceiptText,
};

/**
 * פירוט העלויות השנתיות - שורת אריחים קומפקטית (אייקון + תווית + סכום שנתי +
 * אחוז), לא רשימה נסתרת. הסכום השנתי הוא עלות-לק"מ × ק"מ שנתי - חשבון תצוגה
 * פשוט, לא נגזרת חדשה של חישוב עסקי.
 */
export function ExpenseBreakdown({ groups, totalPerKm, annualKm, fuelType }: ExpenseBreakdownProps) {
  return (
    <ul className="expense-breakdown">
      {groups.map((group) => {
        const Icon = group.key === 'energy' && fuelType === 'electric' ? Zap : GROUP_ICONS[group.key];
        const percent = totalPerKm > 0 ? (group.amountPerKm / totalPerKm) * 100 : 0;
        const annualAmount = group.amountPerKm * annualKm;
        const color = COST_GROUP_COLOR_VAR[group.key];

        return (
          <li className="expense-breakdown__item" key={group.key}>
            <span className="expense-breakdown__icon" style={{ color }}>
              <Icon size={18} strokeWidth={1.7} />
            </span>
            <span className="expense-breakdown__label">{group.label}</span>
            <span className="expense-breakdown__price">{formatWholeCurrency(annualAmount)}</span>
            <span className="expense-breakdown__percent" style={{ color }}>
              {Math.round(percent)}%
            </span>
          </li>
        );
      })}
    </ul>
  );
}
