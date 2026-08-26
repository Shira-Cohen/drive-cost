import type { ReactNode } from 'react';
import './FormSection.css';

interface FormSectionProps {
  title: string;
  children: ReactNode;
}

/** עוטף בלוק שדות בטופס עם כותרת אחידה. */
export function FormSection({ title, children }: FormSectionProps) {
  return (
    <section className="form-section">
      <h2 className="form-section__title">{title}</h2>
      <div className="form-section__content">{children}</div>
    </section>
  );
}
