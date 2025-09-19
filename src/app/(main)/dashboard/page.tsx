import { Header } from '@/components/layout/header';
import { NextStepCard } from '@/components/dashboard/next-step-card';
import { ReadinessCard } from '@/components/dashboard/readiness-card';
import { ScheduleCard } from '@/components/dashboard/schedule-card';
import { JobMarketCard } from '@/components/dashboard/job-market-card';
import { NewsFeedCard } from '@/components/dashboard/news-feed-card';

export default function DashboardPage() {
  return (
    <>
      <Header title="Dashboard" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="lg:col-span-1 space-y-6">
            <ReadinessCard />
            <NextStepCard />
          </div>
          <div className="lg:col-span-2 space-y-6">
            <JobMarketCard />
            <div className="grid gap-6 md:grid-cols-2">
              <ScheduleCard />
              <NewsFeedCard />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
