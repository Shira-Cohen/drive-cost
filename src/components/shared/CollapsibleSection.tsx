import type { ComponentType, ReactNode } from 'react';
import './CollapsibleSection.css';

interface CollapsibleSectionProps {
  title: string;
  subtitle?: string;
  icon?: ComponentType<{ className?: string }>;
  isOpen: boolean;
  onToggle: () => void;
  children: ReactNode;
  variant?: 'card' | 'plain';
}

/** אזור מתקפל עם מעבר עדין - משמש גם ל"הגדרות נוספות" וגם ל"הצג פירוט". */
export function CollapsibleSection({
  title,
  subtitle,
  icon: Icon,
  isOpen,
  onToggle,
  children,
  variant = 'card',
}: CollapsibleSectionProps) {
  return (
    <div className={`collapsible collapsible--${variant}`}>
      <button
        type="button"
        className="collapsible__trigger"
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        <span className="collapsible__trigger-text">
          <span className="collapsible__title">
            {Icon && <Icon className="collapsible__icon" />}
            {title}
          </span>
          {subtitle && <span className="collapsible__subtitle">{subtitle}</span>}
        </span>
        <svg
          className={`collapsible__chevron${isOpen ? ' collapsible__chevron--open' : ''}`}
          width="18"
          height="18"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5 7.5L10 12.5L15 7.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <div className={`collapsible__body${isOpen ? ' collapsible__body--open' : ''}`}>
        <div className="collapsible__body-inner">{children}</div>
      </div>
    </div>
  );
}
