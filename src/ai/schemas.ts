import { z } from 'zod';

export const HealthReportInputSchema = z.object({
  age: z.number().describe('Age of the person.'),
  gender: z.enum(['male', 'female', 'other']).describe('Gender of the person.'),
  disease: z.string().describe('Description of the symptoms or disease.'),
});
export type HealthReportInput = z.infer<typeof HealthReportInputSchema>;

export const HealthReportAnalysisSchema = z.object({
  analysis: z
    .string()
    .describe(
      'A preliminary analysis of the provided health symptoms. This is not medical advice.'
    ),
});
export type HealthReportAnalysis = z.infer<
  typeof HealthReportAnalysisSchema
>;
