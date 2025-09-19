'use server';

/**
 * @fileOverview Simulates the impact of different learning choices on a student's future employability using an AI Career Twin.
 *
 * - simulateCareerImpact - A function that takes a student's current skills, desired career path, and potential learning choices, and returns an analysis of how those choices would impact their employability.
 * - SimulateCareerImpactInput - The input type for the simulateCareerImpact function.
 * - SimulateCareerImpactOutput - The return type for the simulateCareerImpact function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SimulateCareerImpactInputSchema = z.object({
  currentSkills: z
    .string()
    .describe('A comma-separated list of the student\'s current skills.'),
  desiredCareerPath: z
    .string()
    .describe('The student\'s desired career path or job title.'),
  potentialLearningChoices: z
    .string()
    .describe(
      'A comma-separated list of potential learning choices, such as certifications, projects, or courses.'
    ),
});
export type SimulateCareerImpactInput = z.infer<
  typeof SimulateCareerImpactInputSchema
>;

const SimulateCareerImpactOutputSchema = z.object({
  employabilityAnalysis: z.string().describe(
    'An analysis of how the potential learning choices would impact the student\'s employability in their desired career path, including specific metrics and recommendations.'
  ),
});
export type SimulateCareerImpactOutput = z.infer<
  typeof SimulateCareerImpactOutputSchema
>;

export async function simulateCareerImpact(
  input: SimulateCareerImpactInput
): Promise<SimulateCareerImpactOutput> {
  return simulateCareerImpactFlow(input);
}

const prompt = ai.definePrompt({
  name: 'simulateCareerImpactPrompt',
  input: {schema: SimulateCareerImpactInputSchema},
  output: {schema: SimulateCareerImpactOutputSchema},
  prompt: `You are a career advisor AI. Your task is to analyze how different learning choices impact a student's employability in their desired career path.

Current Skills: {{{currentSkills}}}
Desired Career Path: {{{desiredCareerPath}}}
Potential Learning Choices: {{{potentialLearningChoices}}}

Analyze how the potential learning choices would impact the student's employability in their desired career path. Provide specific metrics and recommendations.
`, config: {safetySettings: [
    {
      category: 'HARM_CATEGORY_HATE_SPEECH',
      threshold: 'BLOCK_ONLY_HIGH',
    },
    {
      category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
      threshold: 'BLOCK_NONE',
    },
    {
      category: 'HARM_CATEGORY_HARASSMENT',
      threshold: 'BLOCK_MEDIUM_AND_ABOVE',
    },
    {
      category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
      threshold: 'BLOCK_LOW_AND_ABOVE',
    },
  ]}
});

const simulateCareerImpactFlow = ai.defineFlow(
  {
    name: 'simulateCareerImpactFlow',
    inputSchema: SimulateCareerImpactInputSchema,
    outputSchema: SimulateCareerImpactOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

