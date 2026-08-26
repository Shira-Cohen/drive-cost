import { useState } from 'react';
import { getCostBreakdown, getCostBreakdownGroups } from '../utils/calculations';
import { formatCostPerKm } from '../utils/format';
import type { CostResult, FuelType } from '../types';
import { CostBreakdownBar } from './CostBreakdownBar';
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
  const breakdownGroups = getCostBreakdownGroups(result, fuelType);

  return (
    <aside className="result-card">
      <p className="result-card__eyebrow">כל ק״מ שלך עולה באמת</p>

      <div className="result-card__hero">
        <span
          className={`result-card__hero-value${result.isFullValid ? '' : ' result-card__hero-value--pending'}`}
        >
          {result.isFullValid ? formatCostPerKm(result.fullCostPerKm) : '—'}
        </span>
        {result.isFullValid && <span className="result-card__hero-unit">לק״מ</span>}
      </div>

      <p className="result-card__hero-hint">
        {result.isFullValid
          ? 'כולל דלק, תחזוקה, ביטוח, רישוי, ירידת ערך והוצאות נוספות'
          : 'השלם את ההוצאות השנתיות כדי לקבל את העלות האמיתית'}
      </p>

      <div className="result-card__secondary">
        <div className="result-card__secondary-stat">
          <span className="result-card__secondary-value">
            {formatCostPerKm(result.directCostPerKm)}
          </span>
          <span className="result-card__secondary-label">נסיעה שוטפת</span>
        </div>
        <div className="result-card__secondary-divider" aria-hidden="true" />
        <div className="result-card__secondary-stat">
          <span
            className={`result-card__secondary-value${result.isFullValid ? '' : ' result-card__secondary-value--pending'}`}
          >
            {result.isFullValid ? formatCostPerKm(result.fixedCostPerKm) : '—'}
          </span>
          <span className="result-card__secondary-label">אחזקת הרכב</span>
        </div>
      </div>

      {result.isFullValid && (
        <div className="result-card__bar">
          <CostBreakdownBar groups={breakdownGroups} totalPerKm={result.fullCostPerKm} />
        </div>
      )}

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

      {result.isFullValid && <CtaBanner />}
    </aside>
  );
}
