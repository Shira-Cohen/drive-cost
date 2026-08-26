import { COST_GROUP_COLOR_VAR } from '../constants/breakdownGroups';
import type { CostBreakdownItem } from '../types';
import { formatCostPerKm } from '../utils/format';
import './ResultBreakdown.css';

interface ResultBreakdownProps {
  items: CostBreakdownItem[];
}

/**
 * פירוט מרכיבי העלות לק"מ - כמה כל רכיב מוסיף לעלות של ק"מ אחד. לכל שורה נקודת
 * צבע שמזהה את קבוצת-העל שלה - אותו צבע כמו המקטע שלה בפס הפירוק הקומפקטי.
 */
export function ResultBreakdown({ items }: ResultBreakdownProps) {
  return (
    <ul className="result-breakdown">
      {items.map((item) => (
        <li className="result-breakdown__row" key={item.key}>
          <span className="result-breakdown__label">
            <span
              className="result-breakdown__dot"
              style={{ backgroundColor: COST_GROUP_COLOR_VAR[item.group] }}
              aria-hidden="true"
            />
            {item.label}
          </span>
          <span className="result-breakdown__value">{formatCostPerKm(item.amountPerKm)}</span>
        </li>
      ))}
    </ul>
  );
}
