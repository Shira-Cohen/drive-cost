import { COST_GROUP_COLOR_VAR } from '../constants/breakdownGroups';
import type { CostBreakdownGroup } from '../types';
import './CostBreakdownBar.css';

interface CostBreakdownBarProps {
  groups: CostBreakdownGroup[];
  totalPerKm: number;
}

/**
 * פס פירוק העלות - החתימה החזותית של הכרטיס: מראה בבת-אחת שהמספר הגדול
 * מורכב מכמה חלקים, ולא נבחר משום מקום. כל מקטע הוא קבוצת-על אחת; הפרדה
 * בין המקטעים היא רווח בצבע הרקע (לא מסגרת) - כך שהמקטעים נשארים ברי-הפרדה
 * גם בעיוורון צבעים.
 */
export function CostBreakdownBar({ groups, totalPerKm }: CostBreakdownBarProps) {
  const visibleGroups = groups.filter((group) => group.amountPerKm > 0);

  if (totalPerKm <= 0 || visibleGroups.length === 0) return null;

  return (
    <div className="cost-bar" role="img" aria-label="פירוק העלות האמיתית לק״מ לפי קבוצות">
      {visibleGroups.map((group) => (
        <span
          key={group.key}
          className="cost-bar__segment"
          style={{
            flexBasis: `${(group.amountPerKm / totalPerKm) * 100}%`,
            backgroundColor: COST_GROUP_COLOR_VAR[group.key],
          }}
          title={`${group.label}`}
        />
      ))}
    </div>
  );
}
