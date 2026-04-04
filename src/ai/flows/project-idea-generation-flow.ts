'use server';
/**
 * @fileOverview A Genkit flow for generating project ideas, features, and technology stacks.
 *
 * - projectIdeaGeneration - A function that handles the project idea generation process.
 * - ProjectIdeaGenerationInput - The input type for the projectIdeaGeneration function.
 * - ProjectIdeaGenerationOutput - The return type for the projectIdeaGeneration function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProjectIdeaGenerationInputSchema = z.object({
  prompt: z
    .string()
    .describe('A brief description or prompt about the project idea.'),
});
export type ProjectIdeaGenerationInput = z.infer<
  typeof ProjectIdeaGenerationInputSchema
>;

const ProjectIdeaGenerationOutputSchema = z.object({
  projectConcepts: z
    .array(z.string())
    .describe('A list of initial project concepts based on the prompt.'),
  featureSuggestions: z
    .array(z.string())
    .describe('A list of suggested features for the project.'),
  technologyStack: z
    .array(z.string())
    .describe('A list of recommended technology stacks for the project.'),
});
export type ProjectIdeaGenerationOutput = z.infer<
  typeof ProjectIdeaGenerationOutputSchema
>;

export async function projectIdeaGeneration(
  input: ProjectIdeaGenerationInput
): Promise<ProjectIdeaGenerationOutput> {
  return projectIdeaGenerationFlow(input);
}

const projectIdeaGenerationPrompt = ai.definePrompt({
  name: 'projectIdeaGenerationPrompt',
  input: {schema: ProjectIdeaGenerationInputSchema},
  output: {schema: ProjectIdeaGenerationOutputSchema},
  prompt: `You are an expert project planner and technology consultant.

Given the user's project idea, your task is to generate:
1. Several distinct project concepts.
2. Key feature suggestions for these projects.
3. Appropriate technology stacks to implement these projects.

Project Idea: {{{prompt}}}

Provide your response in JSON format according to the output schema.`,
});

const projectIdeaGenerationFlow = ai.defineFlow(
  {
    name: 'projectIdeaGenerationFlow',
    inputSchema: ProjectIdeaGenerationInputSchema,
    outputSchema: ProjectIdeaGenerationOutputSchema,
  },
  async input => {
    const {output} = await projectIdeaGenerationPrompt(input);
    return output!;
  }
);
