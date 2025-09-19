'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { simulateCareerImpact, SimulateCareerImpactOutput } from '@/ai/flows/simulate-career-impact';
import { Loader2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { FormResultDisplay } from './form-result-display';

const formSchema = z.object({
  currentSkills: z.string().min(2, { message: 'Please enter your current skills.' }),
  desiredCareerPath: z.string().min(2, { message: 'Please enter a desired career.' }),
  potentialLearningChoices: z.string().min(2, { message: 'Please enter potential learning choices.' }),
});

export function CareerTwinForm() {
  const [result, setResult] = useState<SimulateCareerImpactOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      currentSkills: '',
      desiredCareerPath: '',
      potentialLearningChoices: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await simulateCareerImpact(values);
      setResult(response);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to get simulation from AI. Please try again.',
      });
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Simulate Your Career Path</CardTitle>
          <CardDescription>
            Enter your skills, desired career, and what you plan to learn. The AI Career Twin will analyze the impact on your employability.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="currentSkills"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Skills</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Python, React, SQL" {...field} />
                    </FormControl>
                    <FormDescription>Enter your skills, separated by commas.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="desiredCareerPath"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Desired Career Path</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Data Analyst, Cloud Engineer" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="potentialLearningChoices"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Potential Learning Choices</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Google Cloud Certification, AI/ML project" {...field} />
                    </FormControl>
                    <FormDescription>Courses, certifications, or projects you are considering.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Simulating...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Simulate Impact
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {(isLoading || result) && (
        <FormResultDisplay title="Employability Analysis" isLoading={isLoading}>
          {result && <p>{result.employabilityAnalysis}</p>}
        </FormResultDisplay>
      )}
    </div>
  );
}
