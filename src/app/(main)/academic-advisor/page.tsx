import { Header } from '@/components/layout/header';
import { AcademicAdvisorForm } from '@/components/tools/academic-advisor-form';

export default function AcademicAdvisorPage() {
  return (
    <>
      <Header title="AI Academic Advisor" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <AcademicAdvisorForm />
      </main>
    </>
  );
}
