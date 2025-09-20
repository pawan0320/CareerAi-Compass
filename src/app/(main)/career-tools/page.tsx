import { Header } from '@/components/layout/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { JobMatcherForm } from '@/components/tools/job-matcher-form';
import { RecommendationsForm } from '@/components/tools/recommendations-form';
import { GitMerge, Award } from 'lucide-react';

export default function CareerToolsPage() {
  return (
    <>
      <Header title="Career Tools" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <Tabs defaultValue="job-matcher">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="job-matcher">
              <GitMerge className="mr-2" />
              Job Fit Score
            </TabsTrigger>
            <TabsTrigger value="recommendations">
              <Award className="mr-2" />
              Recommendations
            </TabsTrigger>
          </TabsList>
          <TabsContent value="job-matcher">
            <JobMatcherForm />
          </TabsContent>
          <TabsContent value="recommendations">
            <RecommendationsForm />
          </TabsContent>
        </Tabs>
      </main>
    </>
  );
}
