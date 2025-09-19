import { Header } from '@/components/layout/header';
import { CareerTwinForm } from '@/components/tools/career-twin-form';

export default function CareerTwinPage() {
  return (
    <>
      <Header title="AI Career Twin" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <CareerTwinForm />
      </main>
    </>
  );
}
