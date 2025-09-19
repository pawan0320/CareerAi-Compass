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
import { predictPlacementReadiness, PredictPlacementReadinessOutput } from '@/ai/flows/predict-placement-readiness';
import { Loader2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { FormResultDisplay } from './form-result-display';

const formSchema = z.object({
  skillTestScores: z.string().min(1, { message: 'Please enter at least one skill test score.' }),
  projectCompletionRate: z.coerce.number().min(0).max(100),
  interviewSimulationScores: z.string().min(1, { message: 'Please enter at least one interview score.' }),
  desiredReadiness: z.coerce.number().min(0).max(100),
});

export function PlacementPredictorForm() {
  const [result, setResult] = useState<PredictPlacementReadinessOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      skillTestScores: '85, 90, 78',
      projectCompletionRate: 95,
      interviewSimulationScores: '80, 88',
      desiredReadiness: 90,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const input = {
        skillTestScores: values.skillTestScores.split(',').map(s => Number(s.trim())),
        projectCompletionRate: values.projectCompletionRate,
        interviewSimulationScores: values.interviewSimulationScores.split(',').map(s => Number(s.trim())),
        desiredReadiness: values.desiredReadiness,
      }
      const response = await predictPlacementReadiness(input);
      setResult(response);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to predict readiness. Please check your inputs and try again.',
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
          <CardTitle>AI Placement Predictor</CardTitle>
          <CardDescription>
            Calculate your placement readiness based on skill tests, project work, and interview simulations.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="skillTestScores"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Skill Test Scores</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 85, 90, 78" {...field} />
                    </FormControl>
                    <FormDescription>Enter scores (0-100), separated by commas.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="projectCompletionRate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Completion Rate (%)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 95" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="interviewSimulationScores"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Interview Simulation Scores</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 80, 88" {...field} />
                    </FormControl>
                     <FormDescription>Enter scores (0-100), separated by commas.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="desiredReadiness"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Desired Readiness Score (%)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 90" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Calculating...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Predict Readiness
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {(isLoading || result) && (
        <FormResultDisplay title="Readiness Analysis" isLoading={isLoading}>
          {result && (
             <div className="space-y-4">
             <div>
               <h3 className="font-semibold text-lg">Placement Readiness Score</h3>
               <p className="text-3xl font-bold text-primary">{result.placementReadinessPercentage}%</p>
             </div>
             <div>
               <h3 className="font-semibold text-lg">Areas for Improvement</h3>
               <p className="text-sm">{result.improvementAreas}</p>
             </div>
           </div>
          )}
        </FormResultDisplay>
      )}
    </div>
  );
}
