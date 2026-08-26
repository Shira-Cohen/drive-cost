import { getCostBreakdownGroups } from '../utils/calculations';
import { formatCostPerKm, formatThousands, formatWholeCurrency } from '../utils/format';
import type { CostResult, VehicleCostFormState } from '../types';
import { CostBreakdownBar } from './CostBreakdownBar';
import { ExpenseBreakdown } from './ExpenseBreakdown';
import { FuelGauge } from './FuelGauge';
import { SavingsTip } from './SavingsTip';
import './ResultCard.css';

interface ResultCardProps {
  result: CostResult;
  form: VehicleCostFormState;
}

/**
 * כרטיס התוצאה - "לוח מחוונים" קטן של הרכב, לא output box. תמיד מציג את אותו
 * מבנה; לפני שיש חישוב מלא ותקין (result.isFullValid) המספרים מוצגים כ"—"
 * ומד הדלק במצב עדין/לא פעיל, כדי לא להציג תוצאה סופית מטעה מוקדם מדי.
 */
export function ResultCard({ result, form }: ResultCardProps) {
  const { isFullValid, fullCostPerKm, energyCostPerKm } = result;
  const annualKm = form.annualKm === '' ? 0 : form.annualKm;
  const fuelPercent = fullCostPerKm > 0 ? (energyCostPerKm / fullCostPerKm) * 100 : 0;
  const breakdownGroups = getCostBreakdownGroups(result, form.fuelType);

  return (
    <aside className="result-card" id="result">
      <h2 className="result-card__title">העלות המשוערת שלך</h2>

      <div className="result-card__top">
        <div className={`result-card__hero${isFullValid ? '' : ' result-card__hero--pending'}`}>
          <div className="result-card__hero-main">
            <span className="result-card__hero-value">
              {isFullValid ? formatCostPerKm(fullCostPerKm) : '—'}
            </span>
            <span className="result-card__hero-unit">לק״מ</span>
          </div>
          {isFullValid ? (
            <p className="result-card__hero-annual">
              כ-{formatWholeCurrency(fullCostPerKm * annualKm)} בשנה
              <span className="result-card__hero-annual-note">
                {' '}
                ({formatThousands(annualKm)} ק״מ)
              </span>
            </p>
          ) : (
            <p className="result-card__hero-hint">התוצאה תתעדכן כאן תוך כדי מילוי הפרטים</p>
          )}
        </div>

        <FuelGauge
          percent={fuelPercent}
          annualFuelCost={energyCostPerKm * annualKm}
          isActive={isFullValid}
        />
      </div>

      {isFullValid && (
        <>
          <h3 className="result-card__section-title">פירוט העלויות השנתיות</h3>
          <ExpenseBreakdown
            groups={breakdownGroups}
            totalPerKm={fullCostPerKm}
            annualKm={annualKm}
            fuelType={form.fuelType}
          />
          <CostBreakdownBar groups={breakdownGroups} totalPerKm={fullCostPerKm} />
          <SavingsTip fullCostPerKm={fullCostPerKm} />
        </>
      )}
    </aside>
  );
}
