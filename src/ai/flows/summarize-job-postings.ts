'use server';

/**
 * @fileOverview Summarizes job postings to highlight skills and suggest resume tailoring.
 *
 * - summarizeJobPosting - A function that takes a job posting URL and suggests resume improvements.
 * - SummarizeJobPostingInput - The input type for the summarizeJobPosting function.
 * - SummarizeJobPostingOutput - The return type for the summarizeJobPosting function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeJobPostingInputSchema = z.object({
  jobPostingUrl: z
    .string()
    .url()
    .describe('The URL of the job posting to summarize.'),
});
export type SummarizeJobPostingInput = z.infer<typeof SummarizeJobPostingInputSchema>;

const SummarizeJobPostingOutputSchema = z.object({
  suggestedSkills: z.array(z.string()).describe('Skills mentioned in the job posting that the user should highlight in their resume.'),
  resumeSuggestions: z.string().describe('Suggestions on how to tailor the resume based on the job posting.'),
});
export type SummarizeJobPostingOutput = z.infer<typeof SummarizeJobPostingOutputSchema>;

export async function summarizeJobPosting(input: SummarizeJobPostingInput): Promise<SummarizeJobPostingOutput> {
  return summarizeJobPostingFlow(input);
}

const summarizeJobPostingPrompt = ai.definePrompt({
  name: 'summarizeJobPostingPrompt',
  input: {schema: SummarizeJobPostingInputSchema},
  output: {schema: SummarizeJobPostingOutputSchema},
  prompt: `You are a career advisor reviewing a job posting to suggest resume improvements.

  Analyze the job posting at the following URL: {{{jobPostingUrl}}}

  Based on the job posting, identify the key skills and experiences the candidate should highlight on their resume.

  Provide specific suggestions on how to tailor the resume to match the requirements of the job posting.

  Specifically, suggest skills that need to be added to the resume to match the job posting.

  Make sure that the skills you suggest are present in the job posting.

  Skills: {{output.suggestedSkills}}
  Suggestions: {{output.resumeSuggestions}}`,
});

const summarizeJobPostingFlow = ai.defineFlow(
  {
    name: 'summarizeJobPostingFlow',
    inputSchema: SummarizeJobPostingInputSchema,
    outputSchema: SummarizeJobPostingOutputSchema,
  },
  async input => {
    const {output} = await summarizeJobPostingPrompt(input);
    return output!;
  }
);
