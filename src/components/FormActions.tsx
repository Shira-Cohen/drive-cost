import { Calculator, Lock, RotateCcw } from 'lucide-react';
import './FormActions.css';

interface FormActionsProps {
  onReset: () => void;
}

/**
 * פעולות הטופס - כפתור ראשי "חשב את העלות" וכפתור משני "נקה הכל". החישוב
 * עצמו נשאר חי (מתעדכן תוך כדי הקלדה) בדיוק כמו קודם - הכפתור לא מוסיף לוגיקה
 * חדשה, רק מגלגל למובייל אל התוצאה וממחיש שהחישוב הושלם.
 */
export function FormActions({ onReset }: FormActionsProps) {
  return (
    <div className="form-actions">
      <button
        type="button"
        className="form-actions__primary"
        onClick={() => {
          document.getElementById('result')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      >
        <Calculator size={20} strokeWidth={1.8} aria-hidden="true" />
        חשב את העלות
      </button>

      <button type="button" className="form-actions__secondary" onClick={onReset}>
        <RotateCcw size={16} strokeWidth={1.8} aria-hidden="true" />
        נקה הכל
      </button>

      <p className="form-actions__note">
        <Lock size={13} strokeWidth={1.8} aria-hidden="true" />
        המידע נשמר בדפדפן בלבד
      </p>
    </div>
  );
}
