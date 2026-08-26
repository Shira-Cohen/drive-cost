import './App.css';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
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
      <Hero />
      <main className="layout">
        <div className="layout__form">
          <VehicleForm form={form} actions={actions} />
        </div>
        <div className="layout__result">
          <ResultCard result={result} form={form} />
        </div>
      </main>
    </div>
  );
}

export default App;
