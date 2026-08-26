import { useEffect, useState } from 'react';
import './CtaBanner.css';

const MESSAGE_DURATION_MS = 4000;

/** קריאה לפעולה בתחתית כרטיס התוצאה - עדיין לא מבצעת הרשמה בפועל. */
export function CtaBanner() {
  const [showComingSoon, setShowComingSoon] = useState(false);

  useEffect(() => {
    if (!showComingSoon) return;
    const timeoutId = setTimeout(() => setShowComingSoon(false), MESSAGE_DURATION_MS);
    return () => clearTimeout(timeoutId);
  }, [showComingSoon]);

  return (
    <div className="cta-banner">
      <p className="cta-banner__title">רוצה לדעת כמה עולה לך להגיע ללקוח?</p>
      <button type="button" className="cta-banner__button" onClick={() => setShowComingSoon(true)}>
        שמור את הרכב וחשב נסיעה
      </button>
      <p className={`cta-banner__note${showComingSoon ? ' cta-banner__note--visible' : ''}`} role="status">
        השלב הבא יאפשר שמירת הרכב וחישוב נסיעות.
      </p>
    </div>
  );
}
