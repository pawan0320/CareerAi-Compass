import { Header } from '@/components/layout/header';
import { ResumeBuilderForm } from '@/components/tools/resume-builder-form';

export default function ResumeBuilderPage() {
  return (
    <>
      <Header title="AI Resume Generator" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <ResumeBuilderForm />
      </main>
    </>
  );
}
