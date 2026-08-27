import { SlidersHorizontal } from 'lucide-react';
import type { VehicleCostFormActions } from '../hooks/useVehicleCostForm';
import type { VehicleCostFormState } from '../types';
import { CollapsibleSection } from './shared/CollapsibleSection';
import { NumberField } from './shared/NumberField';
import { blurOnWheel } from '../utils/dom';
import './AdvancedSettingsSection.css';

interface AdvancedSettingsSectionProps {
  form: VehicleCostFormState;
  actions: VehicleCostFormActions;
}

/** הגדרות נוספות לחישוב מדויק יותר - סגור כברירת מחדל. */
export function AdvancedSettingsSection({ form, actions }: AdvancedSettingsSectionProps) {
  return (
    <CollapsibleSection
      title="רוצה חישוב מדויק יותר?"
      subtitle="צמיגים, מימון, חניה, אגרות והוצאות אישיות"
      icon={SlidersHorizontal}
      isOpen={form.isAdvancedOpen}
      onToggle={actions.toggleAdvancedOpen}
    >
      <div className="advanced-settings__fields">
        <NumberField
          label="צמיגים בשנה"
          unit="₪"
          value={form.tiresAnnual}
          onChange={actions.setTiresAnnual}
        />
        <NumberField
          label="עלות מימון / ריבית בשנה"
          unit="₪"
          value={form.financingAnnual}
          onChange={actions.setFinancingAnnual}
        />
        <NumberField
          label="חניה קבועה בשנה"
          unit="₪"
          value={form.parkingAnnual}
          onChange={actions.setParkingAnnual}
        />
        <NumberField
          label="אגרות וכבישי אגרה בשנה"
          unit="₪"
          value={form.tollsAnnual}
          onChange={actions.setTollsAnnual}
        />
      </div>

      <div className="advanced-settings__custom">
        {form.customExpenses.map((expense) => (
          <div className="advanced-settings__custom-row" key={expense.id}>
            <input
              type="text"
              className="advanced-settings__custom-name"
              placeholder="שם ההוצאה"
              value={expense.name}
              onChange={(event) =>
                actions.updateCustomExpense(expense.id, { name: event.target.value })
              }
            />
            <div className="advanced-settings__custom-amount">
              <input
                type="number"
                inputMode="decimal"
                min={0}
                step="any"
                className="advanced-settings__custom-amount-input"
                placeholder="סכום שנתי"
                value={expense.amount}
                onChange={(event) => {
                  const raw = event.target.value;
                  actions.updateCustomExpense(expense.id, {
                    amount: raw === '' ? '' : Number(raw),
                  });
                }}
                onWheel={blurOnWheel}
              />
              <span className="advanced-settings__custom-amount-unit">₪</span>
            </div>
            <button
              type="button"
              className="advanced-settings__custom-remove"
              aria-label="הסר הוצאה"
              onClick={() => actions.removeCustomExpense(expense.id)}
            >
              ×
            </button>
          </div>
        ))}

        <button
          type="button"
          className="advanced-settings__add-button"
          onClick={actions.addCustomExpense}
        >
          + הוסף הוצאה נוספת
        </button>
      </div>
    </CollapsibleSection>
  );
}
