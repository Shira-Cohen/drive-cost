import './Hero.css';

/**
 * ה-Hero הראשי: כותרת + תמונת כביש. סדר ה-DOM הוא כותרת ואז תמונה - כך שבמובייל
 * (שם הכל נערם בעמודה אחת) הכותרת מופיעה לפני התמונה, כמו שהתבקש. בדסקטופ,
 * CSS grid מציב את הכותרת מימין ואת התמונה משמאל בלי תלות בסדר ה-DOM.
 */
export function Hero() {
  return (
    <section className="hero">
      <div className="hero__text">
        <svg className="hero__scribble" viewBox="0 0 60 44" aria-hidden="true">
          <path d="M4 40 L14 26" />
          <path d="M16 14 L22 2" />
          <path d="M30 20 L40 10" />
        </svg>

        <h1 className="hero__title">
          כמה הרכב שלך
          <br />
          <span className="hero__title-accent-line">
            עולה לך{' '}
            <span className="hero__highlight">
              באמת
              <svg className="hero__underline" viewBox="0 0 160 22" preserveAspectRatio="none" aria-hidden="true">
                <path d="M4 8 Q 42 17, 80 9 T 156 11" />
                <path d="M6 15 Q 46 21, 82 14 T 150 17" />
              </svg>
            </span>
            ?
          </span>
        </h1>

        <p className="hero__subtitle">
          הזן כמה פרטים ונחשב את העלות האמיתית של הרכב שלך, לק״מ ולשנה.
        </p>
      </div>

      <div className="hero__image-wrap">
        <img className="hero__image" src="/road-hero.png" alt="" />
      </div>
    </section>
  );
}
