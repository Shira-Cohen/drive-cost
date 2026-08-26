// סט אייקונים קטן, גיאומטרי ומינימליסטי - שפה חזותית עקבית של "דרך / ק"מ / עלות"
// לאורך המסך (כותרות סעיפים, שורות פירוט, סימן המותג). כל אייקון הוא SVG פשוט,
// currentColor, בלי פרטים עודפים.

interface IconProps {
  className?: string;
}

const BASE_PROPS = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

/** דלק (בנזין/סולר/היברידי) - טיפת דלק. */
export function FuelIcon({ className }: IconProps) {
  return (
    <svg {...BASE_PROPS} className={className}>
      <path d="M12 3c0 0-6.5 7.2-6.5 11.2a6.5 6.5 0 0013 0C18.5 10.2 12 3 12 3z" />
    </svg>
  );
}

/** חשמל - ברק. */
export function BoltIcon({ className }: IconProps) {
  return (
    <svg {...BASE_PROPS} className={className}>
      <path d="M12.5 3 5 14h5.5l-1 7L19 10h-5.5l1-7z" strokeLinejoin="round" />
    </svg>
  );
}

/** תחזוקה וטיפולים - מפתח פשוט (שני "אומים" מחוברים בקו אלכסוני). */
export function WrenchIcon({ className }: IconProps) {
  return (
    <svg {...BASE_PROPS} className={className}>
      <circle cx="7" cy="17" r="2.6" />
      <circle cx="17" cy="7" r="2.6" />
      <line x1="9" y1="15" x2="15" y2="9" />
    </svg>
  );
}

/** ביטוח ורישוי - מגן פשוט. */
export function ShieldIcon({ className }: IconProps) {
  return (
    <svg {...BASE_PROPS} className={className}>
      <path d="M12 3.2 19 6v6c0 5-4 8.3-7 9.8-3-1.5-7-4.8-7-9.8V6l7-2.8z" />
    </svg>
  );
}

/** ירידת ערך - חץ יורד. */
export function TrendDownIcon({ className }: IconProps) {
  return (
    <svg {...BASE_PROPS} className={className}>
      <polyline points="4 8 10 14 13.5 10.5 20 17" />
      <polyline points="20 11.5 20 17 14.5 17" />
    </svg>
  );
}

/** ק"מ שנתי / מסלול - קו מקווקו עם שתי נקודות דרך. */
export function RouteIcon({ className }: IconProps) {
  return (
    <svg {...BASE_PROPS} className={className}>
      <circle cx="4.5" cy="12" r="1.8" fill="currentColor" stroke="none" />
      <line x1="7.5" y1="12" x2="16.5" y2="12" strokeDasharray="2.8 3.2" />
      <circle cx="19.5" cy="12" r="1.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** הוצאות שנתיות / רשימה - שלושה קווים. */
export function ListIcon({ className }: IconProps) {
  return (
    <svg {...BASE_PROPS} className={className}>
      <line x1="4.5" y1="7" x2="19.5" y2="7" />
      <line x1="4.5" y1="12" x2="15.5" y2="12" />
      <line x1="4.5" y1="17" x2="19.5" y2="17" />
    </svg>
  );
}

/** הגדרות נוספות - סליידרים. */
export function SlidersIcon({ className }: IconProps) {
  return (
    <svg {...BASE_PROPS} className={className}>
      <line x1="4.5" y1="7" x2="19.5" y2="7" />
      <circle cx="9" cy="7" r="1.8" fill="currentColor" stroke="none" />
      <line x1="4.5" y1="14" x2="19.5" y2="14" />
      <circle cx="16" cy="14" r="1.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** הוצאות נוספות / שונות - פלוס בתוך עיגול. */
export function PlusCircleIcon({ className }: IconProps) {
  return (
    <svg {...BASE_PROPS} className={className}>
      <circle cx="12" cy="12" r="8" />
      <line x1="12" y1="9" x2="12" y2="15" />
      <line x1="9" y1="12" x2="15" y2="12" />
    </svg>
  );
}
