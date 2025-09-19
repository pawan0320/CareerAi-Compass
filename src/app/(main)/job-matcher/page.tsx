import { Header } from '@/components/layout/header';
import { JobMatcherForm } from '@/components/tools/job-matcher-form';

export default function JobMatcherPage() {
  return (
    <>
      <Header title="Job Matcher" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <JobMatcherForm />
      </main>
    </>
  );
}
