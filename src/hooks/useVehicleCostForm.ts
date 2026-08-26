// הוק שמנהל את כל מצב הטופס של מסך 1, כולל הפעולות (actions) לשינוי שלו.

import { useMemo, useState } from 'react';
import {
  DEFAULT_DEPRECIATION_PERCENT,
  DEFAULT_ELECTRICITY_PRICE_PER_KWH,
  DEFAULT_FUEL_PRICE_PER_LITER,
} from '../constants/defaults';
import type { CustomExpense, FuelType, NumericInput, VehicleCostFormState } from '../types';

function createInitialState(): VehicleCostFormState {
  return {
    fuelType: 'gasoline',
    fuelConsumptionPer100Km: '',
    fuelPricePerLiter: DEFAULT_FUEL_PRICE_PER_LITER.gasoline,
    isFuelPriceCustom: false,
    electricityConsumptionPer100Km: '',
    electricityPricePerKwh: DEFAULT_ELECTRICITY_PRICE_PER_KWH,

    annualKm: '',
    isCustomAnnualKm: false,

    maintenanceAnnual: '',
    insuranceAnnual: '',
    licenseAnnual: '',

    vehicleValue: '',
    depreciationPercent: DEFAULT_DEPRECIATION_PERCENT,
    isEditingDepreciation: false,

    isAdvancedOpen: false,
    tiresAnnual: '',
    financingAnnual: '',
    parkingAnnual: '',
    tollsAnnual: '',
    customExpenses: [],
  };
}

let customExpenseCounter = 0;
/** מזהה פשוט וייחודי מספיק לצורך key/ניהול רשימה בצד הלקוח בלבד. */
function nextCustomExpenseId(): string {
  customExpenseCounter += 1;
  return `custom-expense-${customExpenseCounter}`;
}

export function useVehicleCostForm() {
  const [form, setForm] = useState<VehicleCostFormState>(createInitialState);

  const actions = useMemo(
    () => ({
      setFuelType(fuelType: FuelType) {
        setForm((prev) => {
          if (fuelType === 'electric' || prev.isFuelPriceCustom) {
            return { ...prev, fuelType };
          }
          // עדכון מחיר הדלק לברירת המחדל של הסוג החדש, רק אם המשתמש לא שינה אותו ידנית.
          return {
            ...prev,
            fuelType,
            fuelPricePerLiter: DEFAULT_FUEL_PRICE_PER_LITER[fuelType],
          };
        });
      },

      setFuelConsumption(value: NumericInput) {
        setForm((prev) => ({ ...prev, fuelConsumptionPer100Km: value }));
      },

      setFuelPricePerLiter(value: NumericInput) {
        setForm((prev) => ({ ...prev, fuelPricePerLiter: value, isFuelPriceCustom: true }));
      },

      setElectricityConsumption(value: NumericInput) {
        setForm((prev) => ({ ...prev, electricityConsumptionPer100Km: value }));
      },

      setElectricityPricePerKwh(value: NumericInput) {
        setForm((prev) => ({ ...prev, electricityPricePerKwh: value }));
      },

      selectAnnualKmPreset(value: number) {
        setForm((prev) => ({ ...prev, annualKm: value, isCustomAnnualKm: false }));
      },

      selectCustomAnnualKm() {
        setForm((prev) => ({ ...prev, annualKm: '', isCustomAnnualKm: true }));
      },

      setCustomAnnualKm(value: NumericInput) {
        setForm((prev) => ({ ...prev, annualKm: value }));
      },

      setMaintenanceAnnual(value: NumericInput) {
        setForm((prev) => ({ ...prev, maintenanceAnnual: value }));
      },

      setInsuranceAnnual(value: NumericInput) {
        setForm((prev) => ({ ...prev, insuranceAnnual: value }));
      },

      setLicenseAnnual(value: NumericInput) {
        setForm((prev) => ({ ...prev, licenseAnnual: value }));
      },

      setVehicleValue(value: NumericInput) {
        setForm((prev) => ({ ...prev, vehicleValue: value }));
      },

      setDepreciationPercent(value: number) {
        setForm((prev) => ({ ...prev, depreciationPercent: value }));
      },

      toggleDepreciationEdit() {
        setForm((prev) => ({ ...prev, isEditingDepreciation: !prev.isEditingDepreciation }));
      },

      toggleAdvancedOpen() {
        setForm((prev) => ({ ...prev, isAdvancedOpen: !prev.isAdvancedOpen }));
      },

      setTiresAnnual(value: NumericInput) {
        setForm((prev) => ({ ...prev, tiresAnnual: value }));
      },

      setFinancingAnnual(value: NumericInput) {
        setForm((prev) => ({ ...prev, financingAnnual: value }));
      },

      setParkingAnnual(value: NumericInput) {
        setForm((prev) => ({ ...prev, parkingAnnual: value }));
      },

      setTollsAnnual(value: NumericInput) {
        setForm((prev) => ({ ...prev, tollsAnnual: value }));
      },

      addCustomExpense() {
        setForm((prev) => ({
          ...prev,
          customExpenses: [
            ...prev.customExpenses,
            { id: nextCustomExpenseId(), name: '', amount: '' } satisfies CustomExpense,
          ],
        }));
      },

      updateCustomExpense(id: string, patch: Partial<Omit<CustomExpense, 'id'>>) {
        setForm((prev) => ({
          ...prev,
          customExpenses: prev.customExpenses.map((expense) =>
            expense.id === id ? { ...expense, ...patch } : expense,
          ),
        }));
      },

      removeCustomExpense(id: string) {
        setForm((prev) => ({
          ...prev,
          customExpenses: prev.customExpenses.filter((expense) => expense.id !== id),
        }));
      },

      /** "נקה הכל" - מאפס את הטופס למצב ההתחלתי. לא נוגע בשום נוסחת חישוב. */
      resetForm() {
        setForm(createInitialState());
      },
    }),
    [],
  );

  return { form, actions };
}

export type VehicleCostFormActions = ReturnType<typeof useVehicleCostForm>['actions'];
