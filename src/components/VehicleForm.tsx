import type { VehicleCostFormActions } from '../hooks/useVehicleCostForm';
import type { VehicleCostFormState } from '../types';
import { AdvancedSettingsSection } from './AdvancedSettingsSection';
import { AnnualExpensesSection } from './AnnualExpensesSection';
import { AnnualKmSection } from './AnnualKmSection';
import { DepreciationSection } from './DepreciationSection';
import { FormActions } from './FormActions';
import { FuelSection } from './FuelSection';
import './VehicleForm.css';

interface VehicleFormProps {
  form: VehicleCostFormState;
  actions: VehicleCostFormActions;
}

/** הטופס המלא של מסך 1 - נתוני הרכב וההוצאות. */
export function VehicleForm({ form, actions }: VehicleFormProps) {
  return (
    <div className="vehicle-form">
      <FuelSection form={form} actions={actions} />
      <AnnualKmSection form={form} actions={actions} />
      <AnnualExpensesSection form={form} actions={actions} />
      <DepreciationSection form={form} actions={actions} />
      <div className="vehicle-form__advanced">
        <AdvancedSettingsSection form={form} actions={actions} />
      </div>
      <FormActions onReset={actions.resetForm} />
    </div>
  );
}
