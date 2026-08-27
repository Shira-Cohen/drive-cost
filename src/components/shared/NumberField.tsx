import { useId } from 'react';
import type { NumericInput } from '../../types';
import { blurOnWheel } from '../../utils/dom';
import './NumberField.css';

interface NumberFieldProps {
  label: string;
  value: NumericInput;
  onChange: (value: NumericInput) => void;
  unit?: string;
  helperText?: string;
  placeholder?: string;
  min?: number;
  step?: number;
}

/**
 * שדה מספרי גדול וברור. היחידה (₪ / ק"מ / ליטר ל-100 ק"מ וכו') יושבת כ-suffix
 * מחובר בתוך אותו wrapper של השדה - לא pill נפרד מעליו. הגבול/הרקע/ה-focus
 * ring יושבים על ה-wrapper, וה-input עצמו שקוף בלי גבול משלו - כך שהיחידה
 * לא "עולה" על טקסט הערך (ה-input הוא sibling ב-flex, לא overlay).
 */
export function NumberField({
  label,
  value,
  onChange,
  unit,
  helperText,
  placeholder,
  min = 0,
  step = 'any' as unknown as number,
}: NumberFieldProps) {
  const inputId = useId();

  return (
    <div className="number-field">
      <label className="number-field__label" htmlFor={inputId}>
        {label}
      </label>
      <div className="number-field__control">
        <input
          id={inputId}
          className="number-field__input"
          type="number"
          inputMode="decimal"
          min={min}
          step={step}
          placeholder={placeholder}
          value={value}
          onChange={(event) => {
            const raw = event.target.value;
            onChange(raw === '' ? '' : Number(raw));
          }}
          onWheel={blurOnWheel}
        />
        {unit && <span className="number-field__unit">{unit}</span>}
      </div>
      {helperText && <p className="number-field__helper">{helperText}</p>}
    </div>
  );
}
