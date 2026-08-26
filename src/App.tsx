import './App.css';
import { Header } from './components/Header';
import { ResultCard } from './components/ResultCard';
import { VehicleForm } from './components/VehicleForm';
import { useVehicleCostForm } from './hooks/useVehicleCostForm';
import { calculateDriveCost } from './utils/calculations';

function App() {
  const { form, actions } = useVehicleCostForm();
  const result = calculateDriveCost(form);

  return (
    <div className="page">
      <Header />
      <main className="layout">
        <div className="layout__result">
          <ResultCard result={result} fuelType={form.fuelType} />
        </div>
        <div className="layout__form">
          <VehicleForm form={form} actions={actions} />
        </div>
      </main>
    </div>
  );
}

export default App;
