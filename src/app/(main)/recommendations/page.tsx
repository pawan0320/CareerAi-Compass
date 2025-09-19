import { Header } from '@/components/layout/header';
import { RecommendationsForm } from '@/components/tools/recommendations-form';

export default function RecommendationsPage() {
  return (
    <>
      <Header title="Recommendations" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <RecommendationsForm />
      </main>
    </>
  );
}
