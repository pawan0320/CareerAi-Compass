import { Header } from '@/components/layout/header';
import { PlacementPredictorForm } from '@/components/tools/placement-predictor-form';

export default function PlacementPredictorPage() {
  return (
    <>
      <Header title="Placement Predictor" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <PlacementPredictorForm />
      </main>
    </>
  );
}
