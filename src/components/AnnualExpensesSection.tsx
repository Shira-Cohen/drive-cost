import { ReceiptText } from 'lucide-react';
import type { VehicleCostFormActions } from '../hooks/useVehicleCostForm';
import type { VehicleCostFormState } from '../types';
import { FormSection } from './shared/FormSection';
import { NumberField } from './shared/NumberField';

interface AnnualExpensesSectionProps {
  form: VehicleCostFormState;
  actions: VehicleCostFormActions;
}

/** הוצאות שנתיות עיקריות: טיפולים, ביטוחים, טסט ורישוי. */
export function AnnualExpensesSection({ form, actions }: AnnualExpensesSectionProps) {
  return (
    <FormSection title="הוצאות שנתיות" icon={ReceiptText}>
      <NumberField
        label="טיפולים ותיקונים בשנה"
        unit="₪"
        helperText="טיפולים תקופתיים, מוסך ותיקונים שוטפים."
        value={form.maintenanceAnnual}
        onChange={actions.setMaintenanceAnnual}
      />
      <NumberField
        label="ביטוחים בשנה"
        unit="₪"
        helperText="חובה, צד ג' ומקיף - יחד."
        value={form.insuranceAnnual}
        onChange={actions.setInsuranceAnnual}
      />
      <NumberField
        label="טסט ורישוי בשנה"
        unit="₪"
        value={form.licenseAnnual}
        onChange={actions.setLicenseAnnual}
      />
    </FormSection>
  );
}
