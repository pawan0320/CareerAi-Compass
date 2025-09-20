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
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { generateResume, GenerateResumeOutput } from '@/ai/flows/generate-resume';
import { Loader2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { FormResultDisplay } from './form-result-display';

const formSchema = z.object({
  careerInterests: z.string().min(2, { message: 'Please enter your career interests.' }),
  skills: z.string().min(2, { message: 'Please enter your skills.' }),
  certifications: z.string(),
  projects: z.string(),
});

export function ResumeBuilderForm() {
  const [result, setResult] = useState<GenerateResumeOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      careerInterests: '',
      skills: '',
      certifications: '',
      projects: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const input = {
        ...values,
        skills: values.skills.split(',').map((s) => s.trim()),
        certifications: values.certifications ? values.certifications.split(',').map((s) => s.trim()) : [],
        projects: values.projects ? values.projects.split(',').map((s) => s.trim()) : [],
      };
      const response = await generateResume(input);
      setResult(response);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to generate resume. Please try again.',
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
          <CardTitle>AI-Powered Resume Generator</CardTitle>
          <CardDescription>
            Generate a tailored resume based on your verified certifications, projects, and skills.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="careerInterests"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Career Interests</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Machine Learning Engineer, Full-Stack Developer" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="skills"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Skills</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Python, JavaScript, TensorFlow, Docker" {...field} />
                    </FormControl>
                    <FormDescription>Enter your skills, separated by commas.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="projects"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Projects</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Real-time chat application, E-commerce website" {...field} />
                    </FormControl>
                    <FormDescription>Briefly describe your projects, separated by commas.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="certifications"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Certifications (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., AWS Certified Developer, Google Data Analytics" {...field} />
                    </FormControl>
                    <FormDescription>Enter your certifications, separated by commas.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Resume
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {(isLoading || result) && (
        <FormResultDisplay title="Generated Resume" isLoading={isLoading}>
          {result && <pre className="whitespace-pre-wrap font-body text-sm">{result.resume}</pre>}
        </FormResultDisplay>
      )}
    </div>
  );
}
