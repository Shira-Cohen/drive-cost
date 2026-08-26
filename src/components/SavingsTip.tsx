import { Lightbulb } from 'lucide-react';
import { formatWholeCurrency } from '../utils/format';
import './SavingsTip.css';

interface SavingsTipProps {
  /** עלות מלאה לק"מ - כבר מחושבת; הטיפ רק מכפיל אותה ב-1,000 ק"מ לתצוגה. */
  fullCostPerKm: number;
}

/** טיפ לחיסכון קטן ועדין - לא alert. משתמש בעלות הקיימת, לא בכלל עסקי חדש. */
export function SavingsTip({ fullCostPerKm }: SavingsTipProps) {
  const savingsPer1000Km = formatWholeCurrency(fullCostPerKm * 1000);

  return (
    <div className="savings-tip">
      <Lightbulb className="savings-tip__icon" size={20} strokeWidth={1.7} aria-hidden="true" />
      <div className="savings-tip__text">
        <p className="savings-tip__title">טיפ לחיסכון</p>
        <p className="savings-tip__body">
          נהיגה של 1,000 ק״מ פחות בשנה יכולה לחסוך לך כ-{savingsPer1000Km}.
        </p>
      </div>
    </div>
  );
}
