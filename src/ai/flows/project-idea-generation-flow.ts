'use server';
/**
 * @fileOverview A Genkit flow for providing preliminary health information.
 *
 * - healthDiagnosis - A function that handles the health diagnosis process.
 * - HealthDiagnosisInput - The input type for the healthDiagnosis function.
 * - HealthDiagnosisOutput - The return type for the healthDiagnosis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HealthDiagnosisInputSchema = z.object({
  symptoms: z
    .string()
    .describe('A description of the patient\'s symptoms or health concern.'),
});
export type HealthDiagnosisInput = z.infer<
  typeof HealthDiagnosisInputSchema
>;

const HealthDiagnosisOutputSchema = z.object({
  possibleConditions: z
    .array(z.string())
    .describe('A list of possible conditions based on the symptoms. This is not a medical diagnosis.'),
  recommendedTests: z
    .array(z.string())
    .describe('A list of suggested tests a doctor might recommend.'),
  lifestyleSuggestions: z
    .array(z.string())
    .describe('A list of general lifestyle suggestions that might help.'),
});
export type HealthDiagnosisOutput = z.infer<
  typeof HealthDiagnosisOutputSchema
>;

export async function healthDiagnosis(
  input: HealthDiagnosisInput
): Promise<HealthDiagnosisOutput> {
  return healthDiagnosisFlow(input);
}

const healthDiagnosisPrompt = ai.definePrompt({
  name: 'healthDiagnosisPrompt',
  input: {schema: HealthDiagnosisInputSchema},
  output: {schema: HealthDiagnosisOutputSchema},
  prompt: `You are a helpful AI assistant providing preliminary health information. You are not a doctor. Your suggestions are not medical advice.

Given the user's symptoms, your task is to generate:
1. A list of possible conditions.
2. A list of recommended tests a doctor might perform.
3. A list of lifestyle suggestions.

IMPORTANT: Your response should not be considered medical advice. Always consult a professional.

Symptoms: {{{symptoms}}}

Provide your response in JSON format according to the output schema.`,
});

const healthDiagnosisFlow = ai.defineFlow(
  {
    name: 'healthDiagnosisFlow',
    inputSchema: HealthDiagnosisInputSchema,
    outputSchema: HealthDiagnosisOutputSchema,
  },
  async input => {
    const {output} = await healthDiagnosisPrompt(input);
    return output!;
  }
);
