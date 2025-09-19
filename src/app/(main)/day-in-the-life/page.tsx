import { Header } from '@/components/layout/header';
import { DayInTheLifeForm } from '@/components/tools/day-in-the-life-form';

export default function DayInTheLifePage() {
  return (
    <>
      <Header title="Day in the Life" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <DayInTheLifeForm />
      </main>
    </>
  );
}
