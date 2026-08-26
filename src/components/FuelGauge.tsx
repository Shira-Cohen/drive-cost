import { Fuel } from 'lucide-react';
import { formatWholeCurrency } from '../utils/format';
import './FuelGauge.css';

interface FuelGaugeProps {
  /** אחוז חלקו של הדלק/חשמל מהעלות הכוללת (0-100) - זה מה שהמד מציג, לא "כמה דלק נשאר". */
  percent: number;
  annualFuelCost: number;
  isActive: boolean;
}

const CENTER_X = 100;
const CENTER_Y = 104;
const ARC_RADIUS = 82;
const NEEDLE_LENGTH = 62;
/** גבול האזור הכתום (E, "אזור נמוך") כאחוז מהקשת. */
const LOW_ZONE_PERCENT = 16;

/** נקודה על המד לפי אחוז 0-100 (0=E בצד שמאל הקשת, 100=F בצד ימין). */
function pointAtPercent(percent: number, radius: number) {
  const angleDeg = 180 - (percent / 100) * 180;
  const angleRad = (angleDeg * Math.PI) / 180;
  return {
    x: CENTER_X + radius * Math.cos(angleRad),
    y: CENTER_Y - radius * Math.sin(angleRad),
  };
}

function arcPath(fromPercent: number, toPercent: number, radius: number) {
  const from = pointAtPercent(fromPercent, radius);
  const to = pointAtPercent(toPercent, radius);
  return `M ${from.x} ${from.y} A ${radius} ${radius} 0 0 1 ${to.x} ${to.y}`;
}

const TICKS = [0, 12.5, 25, 37.5, 50, 62.5, 75, 87.5, 100];

/**
 * מד דלק גרפי (SVG טהור, בלי תמונה) - מטאפורה, לא מדידת "כמה דלק נשאר".
 * מיקום המחוג נגזר מהאחוז שהדלק/חשמל מהווה מתוך העלות הכוללת, כך שאפשר
 * להזין לו בעתיד ערך דינמי אחר בלי לשנות את הרכיב.
 */
export function FuelGauge({ percent, annualFuelCost, isActive }: FuelGaugeProps) {
  const clampedPercent = Math.min(100, Math.max(0, percent));
  const needleTip = pointAtPercent(clampedPercent, NEEDLE_LENGTH);

  return (
    <div className={`fuel-gauge${isActive ? '' : ' fuel-gauge--inactive'}`}>
      <svg className="fuel-gauge__svg" viewBox="0 0 200 118" aria-hidden="true">
        <path
          className="fuel-gauge__track"
          d={arcPath(0, 100, ARC_RADIUS)}
          fill="none"
          strokeLinecap="round"
        />
        <path
          className="fuel-gauge__zone-low"
          d={arcPath(0, LOW_ZONE_PERCENT, ARC_RADIUS)}
          fill="none"
          strokeLinecap="round"
        />
        <path
          className="fuel-gauge__zone-main"
          d={arcPath(LOW_ZONE_PERCENT, 100, ARC_RADIUS)}
          fill="none"
          strokeLinecap="round"
        />

        {TICKS.map((tick) => {
          const inner = pointAtPercent(tick, ARC_RADIUS - 9);
          const outer = pointAtPercent(tick, ARC_RADIUS - 2);
          return (
            <line
              key={tick}
              className="fuel-gauge__tick"
              x1={inner.x}
              y1={inner.y}
              x2={outer.x}
              y2={outer.y}
            />
          );
        })}

        <line
          className="fuel-gauge__needle"
          x1={CENTER_X}
          y1={CENTER_Y}
          x2={needleTip.x}
          y2={needleTip.y}
          strokeLinecap="round"
        />
        <circle className="fuel-gauge__pivot" cx={CENTER_X} cy={CENTER_Y} r="5" />
      </svg>

      <Fuel className="fuel-gauge__icon" size={20} strokeWidth={1.8} aria-hidden="true" />

      {/* סדר ה-DOM הפוך בכוונה: ב-RTL הפריט הראשון נופל מימין, ואנחנו רוצים
          F מימין ו-E משמאל (תואם לגיאומטריה ב-pointAtPercent). */}
      <div className="fuel-gauge__labels">
        <span className="fuel-gauge__label fuel-gauge__label--f">F</span>
        <span className="fuel-gauge__label fuel-gauge__label--e">E</span>
      </div>

      <p className="fuel-gauge__caption">
        <span className="fuel-gauge__caption-title">הוצאות דלק בשנה</span>
        <span className="fuel-gauge__caption-value">
          {isActive ? formatWholeCurrency(annualFuelCost) : '—'}
          {isActive && <span className="fuel-gauge__caption-percent"> ({Math.round(clampedPercent)}%)</span>}
        </span>
      </p>
    </div>
  );
}
