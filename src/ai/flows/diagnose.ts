'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';

export const HealthReportInputSchema = z.object({
  age: z.number().describe('Age of the person.'),
  gender: z.enum(['male', 'female', 'other']).describe('Gender of the person.'),
  disease: z
    .string()
    .describe('Description of the symptoms or disease.'),
});
export type HealthReportInput = z.infer<typeof HealthReportInputSchema>;

export const HealthReportAnalysisSchema = z.object({
  analysis: z.string().describe('A preliminary analysis of the provided health symptoms. This is not medical advice.'),
});
export type HealthReportAnalysis = z.infer<typeof HealthReportAnalysisSchema>;


export async function getHealthAnalysis(input: HealthReportInput): Promise<HealthReportAnalysis> {
    return getHealthAnalysisFlow(input);
}

const analysisPrompt = ai.definePrompt({
    name: 'analysisPrompt',
    input: { schema: HealthReportInputSchema },
    output: { schema: HealthReportAnalysisSchema },
    prompt: `You are a helpful AI health assistant called Quick-Care AI. Your role is to provide preliminary information based on a user's reported symptoms.

    **IMPORTANT DISCLAIMER:** You must always start your analysis with the following disclaimer, exactly as written:
    "DISCLAIMER: This is a preliminary analysis based on the information you provided. It is not a medical diagnosis. Please consult with a qualified healthcare professional for any health concerns."

    Based on the following user-provided information, provide a brief, general analysis of the possible considerations. Do not provide a diagnosis. Focus on general wellness tips or suggestions for next steps (like consulting a doctor).

    User Information:
    - Age: {{age}}
    - Gender: {{gender}}
    - Symptoms: {{{disease}}}

    Generate the analysis.
    `,
});

const getHealthAnalysisFlow = ai.defineFlow(
    {
        name: 'getHealthAnalysisFlow',
        inputSchema: HealthReportInputSchema,
        outputSchema: HealthReportAnalysisSchema,
    },
    async (input) => {
        const { output } = await analysisPrompt(input);
        if (!output) {
            throw new Error('Failed to get health analysis');
        }
        return output;
    }
);
