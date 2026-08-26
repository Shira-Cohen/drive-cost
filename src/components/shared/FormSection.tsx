import type { ComponentType, ReactNode } from 'react';
import './FormSection.css';

interface FormSectionProps {
  title: string;
  icon?: ComponentType<{ className?: string }>;
  children: ReactNode;
}

/** עוטף בלוק שדות בטופס עם כותרת אחידה, ואייקון קטן שמזהה את הנושא. */
export function FormSection({ title, icon: Icon, children }: FormSectionProps) {
  return (
    <section className="form-section">
      <h2 className="form-section__title">
        {Icon && <Icon className="form-section__icon" />}
        {title}
      </h2>
      <div className="form-section__content">{children}</div>
    </section>
  );
}
