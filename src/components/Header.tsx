import './Header.css';

/**
 * כותרת ראשית של מסך 1. סימן המותג הוא גרסה זעירה של פס פירוק העלות (אותו
 * מוטיב שחוזר בכרטיס התוצאה) - לא pill גנרי, וממוקם בצד ולא במרכז, כדי לשבור
 * קלות את הסימטריה של האזור העליון.
 */
export function Header() {
  return (
    <header className="app-header">
      <div className="app-header__brand">
        <span className="app-header__brand-mark" aria-hidden="true">
          <span className="app-header__brand-tick app-header__brand-tick--energy" />
          <span className="app-header__brand-tick app-header__brand-tick--maintenance" />
          <span className="app-header__brand-tick app-header__brand-tick--insurance" />
          <span className="app-header__brand-tick app-header__brand-tick--depreciation" />
        </span>
        <span className="app-header__brand-word">DriveCost</span>
      </div>
      <h1 className="app-header__title">כמה באמת עולה לך כל ק"מ?</h1>
      <p className="app-header__subtitle">
        הזן כמה פרטים ונחשב את העלות האמיתית של הרכב שלך.
      </p>
    </header>
  );
}
