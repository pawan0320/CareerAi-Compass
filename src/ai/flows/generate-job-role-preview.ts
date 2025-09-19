// src/ai/flows/generate-job-role-preview.ts
'use server';
/**
 * @fileOverview Generates a narrative preview of a job role, detailing typical tasks and responsibilities.
 *
 * - generateJobRolePreview - A function that generates the job role preview.
 * - GenerateJobRolePreviewInput - The input type for the generateJobRolePreview function.
 * - GenerateJobRolePreviewOutput - The return type for the generateJobRolePreview function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateJobRolePreviewInputSchema = z.object({
  jobRole: z.string().describe('The job role to generate a preview for.'),
});
export type GenerateJobRolePreviewInput = z.infer<typeof GenerateJobRolePreviewInputSchema>;

const GenerateJobRolePreviewOutputSchema = z.object({
  preview: z.string().describe('A narrative preview of the job role, detailing typical tasks and responsibilities.'),
});
export type GenerateJobRolePreviewOutput = z.infer<typeof GenerateJobRolePreviewOutputSchema>;

export async function generateJobRolePreview(input: GenerateJobRolePreviewInput): Promise<GenerateJobRolePreviewOutput> {
  return generateJobRolePreviewFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateJobRolePreviewPrompt',
  input: {schema: GenerateJobRolePreviewInputSchema},
  output: {schema: GenerateJobRolePreviewOutputSchema},
  prompt: `You are an expert career counselor. Generate a narrative preview of the following job role, detailing typical tasks and responsibilities. The preview should be engaging and informative, giving the student a good understanding of what the career entails.

Job Role: {{{jobRole}}}`,
});

const generateJobRolePreviewFlow = ai.defineFlow(
  {
    name: 'generateJobRolePreviewFlow',
    inputSchema: GenerateJobRolePreviewInputSchema,
    outputSchema: GenerateJobRolePreviewOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
