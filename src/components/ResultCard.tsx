import { useState } from 'react';
import { getCostBreakdown } from '../utils/calculations';
import { formatCostPerKm } from '../utils/format';
import type { CostResult, FuelType } from '../types';
import { CtaBanner } from './CtaBanner';
import { ResultBreakdown } from './ResultBreakdown';
import './ResultCard.css';

interface ResultCardProps {
  result: CostResult;
  fuelType: FuelType;
}

/** כרטיס התוצאה - האלמנט החשוב ביותר במסך, מתעדכן בזמן אמת. */
export function ResultCard({ result, fuelType }: ResultCardProps) {
  const [isBreakdownOpen, setIsBreakdownOpen] = useState(false);

  if (!result.isValid) {
    return (
      <aside className="result-card result-card--empty">
        <div className="result-card__empty-icon" aria-hidden="true">
          🚗
        </div>
        <p className="result-card__empty-title">התוצאה תופיע כאן</p>
        <p className="result-card__empty-text">
          התחילו מבחירת סוג ההנעה, צריכת האנרגיה והק״מ השנתי - והעלות לק״מ תתעדכן אוטומטית.
        </p>
      </aside>
    );
  }

  const breakdownItems = getCostBreakdown(result, fuelType);

  return (
    <aside className="result-card">
      <div className="result-card__stat">
        <span className="result-card__value">{formatCostPerKm(result.directCostPerKm)}</span>
        <span className="result-card__label">עלות ישירה לק״מ</span>
        <span className="result-card__hint">דלק/חשמל + טיפולים ותחזוקה</span>
      </div>

      <div className="result-card__stat result-card__stat--hero">
        <span className="result-card__value result-card__value--hero">
          {formatCostPerKm(result.fullCostPerKm)}
        </span>
        <span className="result-card__label result-card__label--hero">העלות האמיתית שלך לק״מ</span>
        <span className="result-card__hint">
          כולל דלק, תחזוקה, ביטוח, רישוי, ירידת ערך והוצאות נוספות
        </span>
      </div>

      <button
        type="button"
        className="result-card__breakdown-toggle"
        aria-expanded={isBreakdownOpen}
        onClick={() => setIsBreakdownOpen((open) => !open)}
      >
        {isBreakdownOpen ? 'הסתר פירוט' : 'הצג פירוט'}
        <svg
          className={`result-card__breakdown-chevron${isBreakdownOpen ? ' result-card__breakdown-chevron--open' : ''}`}
          width="16"
          height="16"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5 7.5L10 12.5L15 7.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div className={`result-card__breakdown-body${isBreakdownOpen ? ' result-card__breakdown-body--open' : ''}`}>
        <div className="result-card__breakdown-inner">
          <ResultBreakdown items={breakdownItems} />
        </div>
      </div>

      <CtaBanner />
    </aside>
  );
}
