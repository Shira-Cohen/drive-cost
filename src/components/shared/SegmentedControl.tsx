import type { ComponentType } from 'react';
import './SegmentedControl.css';

interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  icon?: ComponentType<{ size?: number; strokeWidth?: number }>;
}

interface SegmentedControlProps<T extends string> {
  options: SegmentedOption<T>[];
  value: T | null;
  onChange: (value: T) => void;
  ariaLabel: string;
}

/** קבוצת כפתורי בחירה מהירה (chips) - לבחירת סוג הנעה, ק"מ שנתי וכו'. */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: SegmentedControlProps<T>) {
  return (
    <div className="segmented-control" role="group" aria-label={ariaLabel}>
      {options.map((option) => {
        const isSelected = option.value === value;
        const Icon = option.icon;
        return (
          <button
            key={option.value}
            type="button"
            className={`segmented-control__option${isSelected ? ' segmented-control__option--selected' : ''}`}
            aria-pressed={isSelected}
            onClick={() => onChange(option.value)}
          >
            {Icon && <Icon size={16} strokeWidth={1.8} />}
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
