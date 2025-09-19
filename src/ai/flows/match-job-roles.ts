'use server';

/**
 * @fileOverview This file defines a Genkit flow to calculate the fit score between a student's resume and job requirements.
 *
 * - matchJobRoles - A function that calculates the fit score between a resume and job description.
 * - MatchJobRolesInput - The input type for the matchJobRoles function.
 * - MatchJobRolesOutput - The return type for the matchJobRoles function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MatchJobRolesInputSchema = z.object({
  resume: z
    .string()
    .describe('The student\'s resume in plain text format.'),
  jobDescription: z
    .string()
    .describe('The job description in plain text format.'),
});
export type MatchJobRolesInput = z.infer<typeof MatchJobRolesInputSchema>;

const MatchJobRolesOutputSchema = z.object({
  fitScore: z
    .number()
    .describe('The fit score between the resume and job description as a percentage (0-100).'),
  missingSkills: z
    .array(z.string())
    .describe('A list of skills present in the job description but not found in the resume.'),
});
export type MatchJobRolesOutput = z.infer<typeof MatchJobRolesOutputSchema>;

export async function matchJobRoles(input: MatchJobRolesInput): Promise<MatchJobRolesOutput> {
  return matchJobRolesFlow(input);
}

const matchJobRolesPrompt = ai.definePrompt({
  name: 'matchJobRolesPrompt',
  input: {schema: MatchJobRolesInputSchema},
  output: {schema: MatchJobRolesOutputSchema},
  prompt: `You are an AI-powered career advisor. 
You will receive a resume and a job description. 
Your goal is to calculate a fit score (percentage) indicating how well the resume matches the job description.
Also, identify the key skills that are present in the job description but missing from the resume.

Resume:
{{resume}}

Job Description:
{{jobDescription}}

Fit Score (0-100): 
Missing Skills:`, // Ensure the LLM outputs the fit score and missing skills
});

const matchJobRolesFlow = ai.defineFlow(
  {
    name: 'matchJobRolesFlow',
    inputSchema: MatchJobRolesInputSchema,
    outputSchema: MatchJobRolesOutputSchema,
  },
  async input => {
    const {output} = await matchJobRolesPrompt(input);
    return output!;
  }
);
