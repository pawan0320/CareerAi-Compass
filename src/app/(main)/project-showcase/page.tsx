import { Header } from '@/components/layout/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ProjectShowcasePage() {
  return (
    <>
      <Header title="Project Showcase" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-semibold">Community Projects</h1>
            <Button asChild>
                <Link href="/project-showcase/new">Create Project</Link>
            </Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Projects</CardTitle>
            <CardDescription>Browse projects from the community.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Project list coming soon...</p>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
