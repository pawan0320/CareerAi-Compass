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
import { recommendInternshipsCerts, RecommendInternshipsCertsOutput } from '@/ai/flows/recommend-internships-certs';
import { Loader2, Sparkles, ExternalLink } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { FormResultDisplay } from './form-result-display';
import Link from 'next/link';
import { Input } from '../ui/input';

const formSchema = z.object({
  resumeText: z.any().refine(file => file?.length == 1, 'File is required.'),
  careerGoals: z.string().min(10, { message: 'Please describe your career goals.' }),
  currentSkillGaps: z.string().min(5, { message: 'Please list your known skill gaps.' }),
});

export function RecommendationsForm() {
  const [result, setResult] = useState<RecommendInternshipsCertsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      resumeText: undefined,
      careerGoals: '',
      currentSkillGaps: '',
    },
  });
  
  const resumeRef = form.register("resumeText");

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    
    const file = values.resumeText[0];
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
        const response = await recommendInternshipsCerts({
          resumeText: resumeText,
          careerGoals: values.careerGoals,
          currentSkillGaps: values.currentSkillGaps,
        });
        setResult(response);
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Failed to get recommendations. Please try again.',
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
          <CardTitle>Internship & Certification Recommendations</CardTitle>
          <CardDescription>
            Get AI-powered recommendations to fill your skill gaps and boost your resume score.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="resumeText"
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
                name="careerGoals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Career Goals</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Become a Senior Cloud Architect at a FAANG company" {...field} rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="currentSkillGaps"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Skill Gaps</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Lack of experience with Kubernetes, advanced SQL knowledge" {...field} rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Finding opportunities...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Get Recommendations
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {(isLoading || result) && (
        <FormResultDisplay title="Your Recommended Next Steps" isLoading={isLoading}>
          {result && result.recommendations && (
             <div className="space-y-4">
              {result.recommendations.map((rec, index) => (
                <Card key={index} className="bg-background">
                  <CardHeader>
                    <CardTitle className='text-lg'>{rec.title}</CardTitle>
                    <CardDescription>{rec.provider}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <p className="text-sm">{rec.reason}</p>
                    <div className="flex items-center justify-between">
                      <div className="text-sm">
                        <span className="font-semibold text-primary">+{rec.boostScore}%</span>
                        <span className="text-muted-foreground"> resume score boost</span>
                      </div>
                       <Button asChild size="sm" variant="outline">
                         <Link href={rec.url} target="_blank" rel="noopener noreferrer">
                          View
                          <ExternalLink className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </FormResultDisplay>
      )}
    </div>
  );
}
