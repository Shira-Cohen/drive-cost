import './Header.css';

/**
 * סרגל עליון מינימלי. שים לב לסדר ה-DOM: הניווט מגיע ראשון והלוגו שני - כך
 * שבזרימת RTL הטבעית (ללא טריקים של order) הניווט נופל מימין והלוגו נשאר
 * בצד שמאל, כמו שהתבקש במפורש.
 */
export function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <nav className="site-header__links" aria-label="ניווט עליון">
          <a className="site-header__link" href="#how-it-works">
            איך זה עובד
          </a>
          <a className="site-header__link" href="#faq">
            שאלות נפוצות
          </a>
        </nav>
        <img className="site-header__logo" src="/logo-al-haderech.png" alt="על הדרך" />
      </div>
    </header>
  );
}
