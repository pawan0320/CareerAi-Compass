// src/ai/flows/recommend-internships-certs.ts
'use server';

/**
 * @fileOverview Recommends internships and certifications based on the user's skill gaps.
 *
 * - recommendInternshipsCerts - A function that recommends internships and certifications.
 * - RecommendInternshipsCertsInput - The input type for the recommendInternshipsCerts function.
 * - RecommendInternshipsCertsOutput - The return type for the recommendInternshipsCerts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendInternshipsCertsInputSchema = z.object({
  resumeText: z
    .string()
    .describe('The text content of the user\'s resume.'),
  careerGoals: z
    .string()
    .describe('The user\'s desired career goals and target roles.'),
  currentSkillGaps: z
    .string()
    .describe('A description of the user\'s current skill gaps.'),
});
export type RecommendInternshipsCertsInput = z.infer<
  typeof RecommendInternshipsCertsInputSchema
>;

const RecommendationSchema = z.object({
  title: z.string().describe('The title of the internship or certification.'),
  provider: z.string().describe('The provider of the internship or certification.'),
  url: z.string().url().describe('The URL to the internship or certification.'),
  boostScore: z
    .number()
    .describe(
      'The percentage by which this recommendation will boost the resume score for target roles.'
    ),
  reason: z
    .string()
    .describe(
      'The reason why this internship or certification is recommended.'
    ),
});

const RecommendInternshipsCertsOutputSchema = z.object({
  recommendations: z.array(RecommendationSchema).describe(
    'A list of recommended internships and certifications, with reasons and boost scores.'
  ),
});
export type RecommendInternshipsCertsOutput = z.infer<
  typeof RecommendInternshipsCertsOutputSchema
>;

export async function recommendInternshipsCerts(
  input: RecommendInternshipsCertsInput
): Promise<RecommendInternshipsCertsOutput> {
  return recommendInternshipsCertsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendInternshipsCertsPrompt',
  input: {schema: RecommendInternshipsCertsInputSchema},
  output: {schema: RecommendInternshipsCertsOutputSchema},
  prompt: `You are a career advisor that helps students improve their job prospects.

  Based on the student's resume, career goals, and skill gaps, recommend internships and certifications that will boost their resume score for their target roles.

  Resume:
  {{resumeText}}

  Career Goals:
  {{careerGoals}}

  Skill Gaps:
  {{currentSkillGaps}}

  Provide a list of recommendations, including the title, provider, URL, boost score (as a percentage), and reason for each recommendation.
  `,
});

const recommendInternshipsCertsFlow = ai.defineFlow(
  {
    name: 'recommendInternshipsCertsFlow',
    inputSchema: RecommendInternshipsCertsInputSchema,
    outputSchema: RecommendInternshipsCertsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
