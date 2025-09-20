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
import { getAcademicAdvice, GetAcademicAdviceOutput } from '@/ai/flows/get-academic-advice';
import { Loader2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { FormResultDisplay } from './form-result-display';

const formSchema = z.object({
  subjectScores: z.string().min(2, { message: 'Please enter at least one subject and score.' }),
  attendancePercentage: z.coerce.number().min(0).max(100),
  careerGoal: z.string().min(2, { message: 'Please enter a career goal.' }),
});

export function AcademicAdvisorForm() {
  const [result, setResult] = useState<GetAcademicAdviceOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      subjectScores: 'Data Structures: 55, DBMS: 62, Algorithms: 75',
      attendancePercentage: 80,
      careerGoal: 'Data Engineer',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await getAcademicAdvice(values);
      setResult(response);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to get academic advice. Please check your inputs and try again.',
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
          <CardTitle>AI Academic Advisor</CardTitle>
          <CardDescription>
            Get personalized advice to improve your grades and align your studies with your career goals.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="subjectScores"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Subject Scores</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Data Structures: 55, DBMS: 62" {...field} />
                    </FormControl>
                    <FormDescription>Enter subjects and scores, separated by commas.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="attendancePercentage"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Overall Attendance (%)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 85" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="careerGoal"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Career Goal</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Data Engineer" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Getting Advice...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Get Academic Advice
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {(isLoading || result) && (
        <FormResultDisplay title="Your Personalized Academic Plan" isLoading={isLoading}>
          {result && (
             <div className="space-y-4">
             <div>
               <h3 className="font-semibold text-lg">Improvement Strategies</h3>
               <p className="text-sm">{result.advice}</p>
             </div>
             <div>
               <h3 className="font-semibold text-lg">Career Goal Alignment</h3>
               <p className="text-sm">{result.careerAlignment}</p>
             </div>
           </div>
          )}
        </FormResultDisplay>
      )}
    </div>
  );
}
