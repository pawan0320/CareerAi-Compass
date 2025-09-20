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
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { matchJobRoles, MatchJobRolesOutput } from '@/ai/flows/match-job-roles';
import { Loader2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { FormResultDisplay } from './form-result-display';
import { Badge } from '@/components/ui/badge';
import { Input } from '../ui/input';

const formSchema = z.object({
  resume: z.any().refine(file => file?.length == 1, 'File is required.'),
  jobDescription: z.string().min(50, { message: 'Please paste the job description.' }),
});

export function JobMatcherForm() {
  const [result, setResult] = useState<MatchJobRolesOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      resume: undefined,
      jobDescription: '',
    },
  });

  const resumeRef = form.register("resume");

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);

    const file = values.resume[0];
    const reader = new FileReader();

    reader.onload = async (e) => {
      const resumeText = e.target?.result as string;
      if (!resumeText) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Could not read the resume file.',
        });
        setIsLoading(false);
        return;
      }

      try {
        const response = await matchJobRoles({
          resume: resumeText,
          jobDescription: values.jobDescription,
        });
        setResult(response);
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Failed to calculate fit score. Please try again.',
        });
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    
    reader.onerror = () => {
       toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Failed to read file.',
        });
       setIsLoading(false);
    }

    reader.readAsText(file);
  }

  return (
    <div className="space-y-6">
      <Card className="border-0 shadow-none">
        <CardHeader>
          <CardTitle>Job Fit Score Calculator</CardTitle>
          <CardDescription>
            Upload your resume and a job description to see how well you match.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="resume"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Resume</FormLabel>
                    <FormControl>
                      <Input type="file" {...resumeRef} />
                    </FormControl>
                     <FormDescription>Upload your resume file (e.g., .txt).</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="jobDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Job Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Paste the full job description here..." {...field} rows={10} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Calculate Fit Score
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {(isLoading || result) && (
        <FormResultDisplay title="Match Analysis" isLoading={isLoading}>
          {result && (
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg">Fit Score</h3>
                <p className="text-3xl font-bold text-primary">{result.fitScore}%</p>
                <p className="text-sm text-muted-foreground">
                  You match {result.fitScore}% for this role.
                </p>
              </div>
              {result.missingSkills && result.missingSkills.length > 0 && (
                <div>
                  <h3 className="font-semibold text-lg">Missing Skills</h3>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {result.missingSkills.map((skill) => (
                      <Badge key={skill} variant="destructive">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </FormResultDisplay>
      )}
    </div>
  );
}
