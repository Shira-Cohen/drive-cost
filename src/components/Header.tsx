import './Header.css';

/** כותרת ראשית של מסך 1. */
export function Header() {
  return (
    <header className="app-header">
      <span className="app-header__brand">DriveCost</span>
      <h1 className="app-header__title">כמה באמת עולה לך כל ק"מ?</h1>
      <p className="app-header__subtitle">
        הזן כמה פרטים על הרכב ונחשב את העלות הישירה והעלות המלאה שלך לק"מ.
      </p>
    </header>
  );
}
