'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Header } from '@/components/layout/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { submitProject, SubmitProjectOutput } from '@/ai/flows/submit-project';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';

const formSchema = z.object({
  title: z.string().min(5, { message: 'Title must be at least 5 characters.' }),
  summary: z.string().min(10, { message: 'Summary must be at least 10 characters.' }),
  problemStatement: z.string().min(20, { message: 'Problem statement must be at least 20 characters.' }),
  approach: z.string().min(20, { message: 'Approach must be at least 20 characters.' }),
  techStack: z.string().min(2, { message: 'Please list at least one technology.' }),
  outcomes: z.string().min(10, { message: 'Outcomes must be at least 10 characters.' }),
  repoLink: z.string().url({ message: 'Please enter a valid URL.' }).optional().or(z.literal('')),
  demoLink: z.string().url({ message: 'Please enter a valid URL.' }).optional().or(z.literal('')),
});

export default function NewProjectPage() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      summary: '',
      problemStatement: '',
      approach: '',
      techStack: '',
      outcomes: '',
      repoLink: '',
      demoLink: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    try {
      const input = {
        ...values,
        techStack: values.techStack.split(',').map((s) => s.trim()),
      };
      const result = await submitProject(input);
      toast({
        title: 'Project Submitted!',
        description: `Your project "${values.title}" is now pending review. Project ID: ${result.projectId}`,
      });
      router.push('/project-showcase');
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error Submitting Project',
        description: 'There was an issue submitting your project. Please try again.',
      });
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <Header title="Create a New Project" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
        <Card>
          <CardHeader>
            <CardTitle>Submit Your Project</CardTitle>
            <CardDescription>Fill out the details below to add your project to the showcase.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Project Title</FormLabel>
                      <FormControl>
                        <Input placeholder="My Awesome Project" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="summary"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Summary</FormLabel>
                      <FormControl>
                        <Textarea placeholder="A short, catchy summary of your project." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="problemStatement"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Problem Statement</FormLabel>
                      <FormControl>
                        <Textarea id="problem" placeholder="What problem does your project solve?" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="approach"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Approach</FormLabel>
                      <FormControl>
                        <Textarea placeholder="How did you solve the problem?" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="techStack"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tech Stack</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Next.js, Tailwind CSS, Genkit" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="outcomes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Outcomes / Metrics</FormLabel>
                      <FormControl>
                        <Textarea placeholder="What were the results of your project?" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="repoLink"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Repository Link</FormLabel>
                      <FormControl>
                        <Input placeholder="https://github.com/user/repo" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="demoLink"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Demo Link</FormLabel>
                      <FormControl>
                        <Input placeholder="https://my-project-demo.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" />
                      Submit Project
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
