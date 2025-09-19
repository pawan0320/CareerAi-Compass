// src/ai/flows/generate-resume.ts
'use server';

/**
 * @fileOverview AI-powered resume generation flow.
 *
 * This file defines a Genkit flow that takes a student's certifications, projects, and skills as input,
 * and generates a tailored resume highlighting their strengths.
 *
 * @exports generateResume - The main function to trigger the resume generation flow.
 * @exports GenerateResumeInput - The input type for the generateResume function.
 * @exports GenerateResumeOutput - The output type for the generateResume function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema for the resume generation flow
const GenerateResumeInputSchema = z.object({
  certifications: z
    .array(z.string())
    .describe('List of certifications the student has.'),
  projects: z.array(z.string()).describe('List of projects the student has completed.'),
  skills: z.array(z.string()).describe('List of skills the student possesses.'),
  careerInterests: z
    .string()
    .describe("The student's career interests to tailor the resume."),
});
export type GenerateResumeInput = z.infer<typeof GenerateResumeInputSchema>;

// Define the output schema for the resume generation flow
const GenerateResumeOutputSchema = z.object({
  resume: z.string().describe('The generated resume in text format.'),
});
export type GenerateResumeOutput = z.infer<typeof GenerateResumeOutputSchema>;

// Exported function to trigger the resume generation flow
export async function generateResume(input: GenerateResumeInput): Promise<GenerateResumeOutput> {
  return generateResumeFlow(input);
}

// Define the prompt for generating the resume
const resumePrompt = ai.definePrompt({
  name: 'resumePrompt',
  input: {schema: GenerateResumeInputSchema},
  output: {schema: GenerateResumeOutputSchema},
  prompt: `You are an expert resume writer. Given the following information about a student, generate a tailored resume that highlights their strengths and aligns with their career interests.

Career Interests: {{{careerInterests}}}
Certifications: {{#if certifications}}{{#each certifications}}- {{{this}}}{{/each}}{{else}}None{{/if}}
Projects: {{#if projects}}{{#each projects}}- {{{this}}}{{/each}}{{else}}None{{/if}}
Skills: {{#if skills}}{{#each skills}}- {{{this}}}{{/each}}{{else}}None{{/if}}

Ensure the resume is well-structured, professional, and optimized for readability. Focus on showcasing the student's achievements and skills relevant to their career interests.`,
});

// Define the Genkit flow for generating the resume
const generateResumeFlow = ai.defineFlow(
  {
    name: 'generateResumeFlow',
    inputSchema: GenerateResumeInputSchema,
    outputSchema: GenerateResumeOutputSchema,
  },
  async input => {
    const {output} = await resumePrompt(input);
    return output!;
  }
);
