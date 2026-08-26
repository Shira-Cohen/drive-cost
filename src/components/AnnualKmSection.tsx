import { ANNUAL_KM_PRESETS } from '../constants/defaults';
import type { VehicleCostFormActions } from '../hooks/useVehicleCostForm';
import type { VehicleCostFormState } from '../types';
import { formatThousands } from '../utils/format';
import { FormSection } from './shared/FormSection';
import { RouteIcon } from './shared/icons';
import { NumberField } from './shared/NumberField';
import './AnnualKmSection.css';

interface AnnualKmSectionProps {
  form: VehicleCostFormState;
  actions: VehicleCostFormActions;
}

/** בחירת ק"מ שנתי - אפשרויות מהירות, או הזנה חופשית תחת "אחר". */
export function AnnualKmSection({ form, actions }: AnnualKmSectionProps) {
  return (
    <FormSection title="כמה ק״מ אתה נוסע בשנה?" icon={RouteIcon}>
      <div className="annual-km__chips" role="group" aria-label="ק״מ שנתי">
        {ANNUAL_KM_PRESETS.map((preset) => {
          const isSelected = !form.isCustomAnnualKm && form.annualKm === preset;
          return (
            <button
              key={preset}
              type="button"
              className={`annual-km__chip${isSelected ? ' annual-km__chip--selected' : ''}`}
              aria-pressed={isSelected}
              onClick={() => actions.selectAnnualKmPreset(preset)}
            >
              {formatThousands(preset)}
            </button>
          );
        })}
        <button
          type="button"
          className={`annual-km__chip${form.isCustomAnnualKm ? ' annual-km__chip--selected' : ''}`}
          aria-pressed={form.isCustomAnnualKm}
          onClick={actions.selectCustomAnnualKm}
        >
          אחר
        </button>
      </div>

      {form.isCustomAnnualKm && (
        <NumberField
          label="ק״מ שנתי מדויק"
          unit='ק"מ'
          placeholder="לדוגמה: 25,000"
          value={form.annualKm}
          onChange={actions.setCustomAnnualKm}
        />
      )}
    </FormSection>
  );
}
