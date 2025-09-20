// src/ai/flows/submit-project.ts
'use server';

/**
 * @fileOverview A Genkit flow for submitting a new project to the showcase.
 *
 * This file defines the flow for handling new project submissions. It takes project details
 * as input and will eventually handle validation, storage, and other processing.
 *
 * @exports submitProject - The main function to trigger the project submission flow.
 * @exports SubmitProjectInput - The input type for the submitProject function.
 * @exports SubmitProjectOutput - The output type for the submitProject function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema for the project submission flow
const SubmitProjectInputSchema = z.object({
  title: z.string().describe('The title of the project.'),
  summary: z.string().describe('A short summary of the project.'),
  problemStatement: z.string().describe('The problem the project solves.'),
  approach: z.string().describe('The approach taken to solve the problem.'),
  techStack: z.array(z.string()).describe('The technologies used in the project.'),
  outcomes: z.string().describe('The outcomes or metrics of the project.'),
  repoLink: z.string().url().optional().describe('The URL to the project repository.'),
  demoLink: z.string().url().optional().describe('The URL to a live demo of the project.'),
});
export type SubmitProjectInput = z.infer<typeof SubmitProjectInputSchema>;

// Define the output schema for the project submission flow
const SubmitProjectOutputSchema = z.object({
  projectId: z.string().describe('The unique ID of the submitted project.'),
  status: z.string().describe('The status of the submission (e.g., "pending_review").'),
});
export type SubmitProjectOutput = z.infer<typeof SubmitProjectOutputSchema>;

// Exported function to trigger the project submission flow
export async function submitProject(input: SubmitProjectInput): Promise<SubmitProjectOutput> {
  return submitProjectFlow(input);
}

// Define the Genkit flow for submitting a project
const submitProjectFlow = ai.defineFlow(
  {
    name: 'submitProjectFlow',
    inputSchema: SubmitProjectInputSchema,
    outputSchema: SubmitProjectOutputSchema,
  },
  async (input) => {
    // For now, we'll just simulate a project submission and return a dummy ID.
    // In the future, this is where you would:
    // 1. Validate the input
    // 2. Save the project to a database
    // 3. Perform any AI-based analysis (keyword extraction, plagiarism check)
    // 4. Return the real project ID and status.
    console.log('Project Submitted:', input);
    
    const projectId = `proj_${new Date().getTime()}`;
    
    return {
      projectId,
      status: 'pending_review',
    };
  }
);
