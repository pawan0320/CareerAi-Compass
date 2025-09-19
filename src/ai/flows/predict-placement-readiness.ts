'use server';

/**
 * @fileOverview Predicts placement readiness percentage based on student's skill tests, project completions, and interview simulations.
 *
 * - predictPlacementReadiness - A function that calculates and returns the placement readiness percentage.
 * - PredictPlacementReadinessInput - The input type for the predictPlacementReadiness function.
 * - PredictPlacementReadinessOutput - The return type for the predictPlacementReadiness function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictPlacementReadinessInputSchema = z.object({
  skillTestScores: z
    .array(z.number())
    .describe('List of scores from skill tests (0-100).'),
  projectCompletionRate: z
    .number()
    .describe(
      'Percentage of projects completed on time and to satisfactory quality (0-100).'
    ),
  interviewSimulationScores: z
    .array(z.number())
    .describe('List of scores from interview simulations (0-100).'),
  desiredReadiness: z
    .number()
    .describe('Target placement readiness percentage the student wishes to achieve (0-100).'),
});
export type PredictPlacementReadinessInput = z.infer<
  typeof PredictPlacementReadinessInputSchema
>;

const PredictPlacementReadinessOutputSchema = z.object({
  placementReadinessPercentage: z
    .number()
    .describe(
      'The calculated placement readiness percentage based on the input data (0-100).'
    ),
  improvementAreas: z
    .string()
    .describe(
      'Specific areas the student should focus on to improve their placement readiness. ' +
        'Include potential actions to take and estimated impact on the placement readiness score.'
    ),
});
export type PredictPlacementReadinessOutput = z.infer<
  typeof PredictPlacementReadinessOutputSchema
>;

export async function predictPlacementReadiness(
  input: PredictPlacementReadinessInput
): Promise<PredictPlacementReadinessOutput> {
  return predictPlacementReadinessFlow(input);
}

const predictPlacementReadinessPrompt = ai.definePrompt({
  name: 'predictPlacementReadinessPrompt',
  input: {schema: PredictPlacementReadinessInputSchema},
  output: {schema: PredictPlacementReadinessOutputSchema},
  prompt: `You are a career advisor who helps students predict their placement readiness and suggest areas of improvement.

  Calculate the placement readiness percentage based on the following factors:

  Skill Test Scores: {{{skillTestScores}}}
  Project Completion Rate: {{{projectCompletionRate}}}
  Interview Simulation Scores: {{{interviewSimulationScores}}}

  The desired readiness percentage is {{{desiredReadiness}}}.

  Provide the placement readiness percentage (0-100) and suggest specific areas the student should focus on to improve their readiness.
  Include potential actions to take and an estimate of how much each action will increase their score.
  Be encouraging and supportive.
  `,
});

const predictPlacementReadinessFlow = ai.defineFlow(
  {
    name: 'predictPlacementReadinessFlow',
    inputSchema: PredictPlacementReadinessInputSchema,
    outputSchema: PredictPlacementReadinessOutputSchema,
  },
  async input => {
    const {output} = await predictPlacementReadinessPrompt(input);
    return output!;
  }
);
