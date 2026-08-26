import { Car, Fuel, Zap } from 'lucide-react';
import { FUEL_TYPE_LABELS, FUEL_TYPE_ORDER } from '../constants/labels';
import type { VehicleCostFormActions } from '../hooks/useVehicleCostForm';
import type { VehicleCostFormState } from '../types';
import { FormSection } from './shared/FormSection';
import { NumberField } from './shared/NumberField';
import { SegmentedControl } from './shared/SegmentedControl';
import './FuelSection.css';

interface FuelSectionProps {
  form: VehicleCostFormState;
  actions: VehicleCostFormActions;
}

const FUEL_TYPE_OPTIONS = FUEL_TYPE_ORDER.map((value) => ({
  value,
  label: FUEL_TYPE_LABELS[value],
  icon: value === 'electric' ? Zap : Fuel,
}));

/** בחירת סוג הנעה, ולפיה שדות צריכת אנרגיה ומחיר. */
export function FuelSection({ form, actions }: FuelSectionProps) {
  const isElectric = form.fuelType === 'electric';

  return (
    <FormSection title="הרכב שלך" icon={Car}>
      <SegmentedControl
        ariaLabel="סוג הנעה"
        options={FUEL_TYPE_OPTIONS}
        value={form.fuelType}
        onChange={actions.setFuelType}
      />

      {isElectric ? (
        <div className="fuel-section__fields">
          <NumberField
            label="צריכת חשמל"
            unit='קוט"ש ל-100 ק"מ'
            placeholder="לדוגמה: 16"
            value={form.electricityConsumptionPer100Km}
            onChange={actions.setElectricityConsumption}
          />
          <NumberField
            label="מחיר לקוט״ש"
            unit="₪"
            value={form.electricityPricePerKwh}
            onChange={actions.setElectricityPricePerKwh}
          />
        </div>
      ) : (
        <div className="fuel-section__fields">
          <NumberField
            label="צריכת דלק"
            unit='ליטר ל-100 ק"מ'
            placeholder="לדוגמה: 7.5"
            value={form.fuelConsumptionPer100Km}
            onChange={actions.setFuelConsumption}
          />
          <NumberField
            label="מחיר לליטר"
            unit="₪"
            value={form.fuelPricePerLiter}
            onChange={actions.setFuelPricePerLiter}
          />
        </div>
      )}
    </FormSection>
  );
}
