import { useId } from 'react';
import type { NumericInput } from '../../types';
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

/** שדה מספרי גדול וברור, עם יחידה (₪ / ק"מ / ליטר וכו') וטקסט עזרה אופציונלי. */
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
      <div className="number-field__label-row">
        <label className="number-field__label" htmlFor={inputId}>
          {label}
        </label>
        {unit && <span className="number-field__unit">{unit}</span>}
      </div>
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
      />
      {helperText && <p className="number-field__helper">{helperText}</p>}
    </div>
  );
}
