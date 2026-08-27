import { TrendingDown } from 'lucide-react';
import type { VehicleCostFormActions } from '../hooks/useVehicleCostForm';
import type { VehicleCostFormState } from '../types';
import { blurOnWheel } from '../utils/dom';
import { formatWholeCurrency } from '../utils/format';
import { FormSection } from './shared/FormSection';
import { NumberField } from './shared/NumberField';
import './DepreciationSection.css';

interface DepreciationSectionProps {
  form: VehicleCostFormState;
  actions: VehicleCostFormActions;
}

/** שווי הרכב ואחוז ירידת הערך השנתית המשוערת. */
export function DepreciationSection({ form, actions }: DepreciationSectionProps) {
  const vehicleValue = form.vehicleValue === '' ? 0 : form.vehicleValue;
  const annualDepreciation = vehicleValue * (form.depreciationPercent / 100);

  return (
    <FormSection title="ירידת ערך" icon={TrendingDown}>
      <NumberField
        label="כמה הרכב שווה היום?"
        unit="₪"
        placeholder="לדוגמה: 90,000"
        value={form.vehicleValue}
        onChange={actions.setVehicleValue}
      />

      <div className="depreciation__rate-row">
        {form.isEditingDepreciation ? (
          <div className="depreciation__rate-edit">
            <input
              type="number"
              inputMode="decimal"
              min={0}
              max={100}
              step="any"
              className="depreciation__rate-input"
              value={form.depreciationPercent}
              onChange={(event) => {
                const raw = event.target.value;
                actions.setDepreciationPercent(raw === '' ? 0 : Number(raw));
              }}
              onWheel={blurOnWheel}
              autoFocus
            />
            <span>% בשנה</span>
            <button
              type="button"
              className="depreciation__rate-toggle"
              onClick={actions.toggleDepreciationEdit}
            >
              שמור
            </button>
          </div>
        ) : (
          <p className="depreciation__rate-text">
            ירידת ערך משוערת: <strong>{form.depreciationPercent}% בשנה</strong>
            <button
              type="button"
              className="depreciation__rate-toggle"
              onClick={actions.toggleDepreciationEdit}
            >
              שינוי
            </button>
          </p>
        )}
      </div>

      {vehicleValue > 0 && (
        <p className="depreciation__amount">
          ירידת ערך שנתית משוערת: <strong>{formatWholeCurrency(annualDepreciation)}</strong>
        </p>
      )}
    </FormSection>
  );
}
