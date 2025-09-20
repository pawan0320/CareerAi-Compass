'use server';
/**
 * @fileOverview Provides academic improvement strategies based on performance and career goals.
 *
 * - getAcademicAdvice - A function that returns academic advice.
 * - GetAcademicAdviceInput - The input type for the getAcademicAdvice function.
 * - GetAcademicAdviceOutput - The return type for the getAcademicAdvice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetAcademicAdviceInputSchema = z.object({
  subjectScores: z.string().describe("A comma-separated list of subjects and scores, e.g., 'Data Structures: 55, DBMS: 62'"),
  attendancePercentage: z.number().min(0).max(100).describe("The student's overall attendance percentage."),
  careerGoal: z.string().describe("The student's desired career goal, e.g., 'Data Engineer'."),
});
export type GetAcademicAdviceInput = z.infer<typeof GetAcademicAdviceInputSchema>;

const GetAcademicAdviceOutputSchema = z.object({
  advice: z.string().describe("Personalized advice to improve academic performance, including learning playlists or quizzes."),
  careerAlignment: z.string().describe("Suggestions on how academic performance aligns with career goals."),
});
export type GetAcademicAdviceOutput = z.infer<typeof GetAcademicAdviceOutputSchema>;

export async function getAcademicAdvice(input: GetAcademicAdviceInput): Promise<GetAcademicAdviceOutput> {
  return getAcademicAdviceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getAcademicAdvicePrompt',
  input: {schema: GetAcademicAdviceInputSchema},
  output: {schema: GetAcademicAdviceOutputSchema},
  prompt: `You are an expert academic advisor. A student needs guidance on how to improve their academic performance to meet their career goals.

Student's Performance:
- Subject Scores: {{{subjectScores}}}
- Attendance: {{{attendancePercentage}}}%

Student's Career Goal: {{{careerGoal}}}

Analyze the student's performance. If any score is low (below 70), provide a concrete improvement strategy for that subject. This could include suggesting curated learning playlists, mini-quizzes, or specific topics to focus on.

Then, provide advice on how their academic performance, particularly in relevant subjects, aligns with their stated career goal. For example, if they want to be a Data Engineer but are weak in DBMS, emphasize the importance of improving in that area.

Generate a comprehensive response covering both direct academic advice and career alignment.`,
});

const getAcademicAdviceFlow = ai.defineFlow(
  {
    name: 'getAcademicAdviceFlow',
    inputSchema: GetAcademicAdviceInputSchema,
    outputSchema: GetAcademicAdviceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
