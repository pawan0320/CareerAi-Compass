import { Header } from '@/components/layout/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

export default function NewProjectPage() {
  return (
    <>
      <Header title="Create a New Project" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <Card>
          <CardHeader>
            <CardTitle>Submit Your Project</CardTitle>
            <CardDescription>Fill out the details below to add your project to the showcase.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Project Title</Label>
              <Input id="title" placeholder="My Awesome Project" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="summary">Summary</Label>
              <Textarea id="summary" placeholder="A short, catchy summary of your project." />
            </div>
             <div className="space-y-2">
              <Label htmlFor="problem">Problem Statement</Label>
              <Textarea id="problem" placeholder="What problem does your project solve?" />
            </div>
             <div className="spacey-y-2">
                <Label htmlFor="approach">Approach</Label>
                <Textarea id="approach" placeholder="How did you solve the problem?" />
            </div>
             <div className="space-y-2">
              <Label htmlFor="tech-stack">Tech Stack (comma-separated)</Label>
              <Input id="tech-stack" placeholder="e.g., Next.js, Tailwind CSS, Genkit" />
            </div>
             <div className="space-y-2">
              <Label htmlFor="outcomes">Outcomes / Metrics</Label>
              <Textarea id="outcomes" placeholder="What were the results of your project?" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="repo-link">Repository Link</Label>
              <Input id="repo-link" placeholder="https://github.com/user/repo" />
            </div>
             <div className="space-y-2">
              <Label htmlFor="demo-link">Demo Link</Label>
              <Input id="demo-link" placeholder="https://my-project-demo.com" />
            </div>
            <Button>Submit Project</Button>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
