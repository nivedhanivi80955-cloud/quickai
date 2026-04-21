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

export const ChatMessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});
export type ChatMessage = z.infer<typeof ChatMessageSchema>;

export const ChatInputSchema = z.object({
  messages: z.array(ChatMessageSchema).describe("The conversation history."),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

export const ChatResponseSchema = z.object({
  message: z.string().describe("The AI's response."),
});
export type ChatResponse = z.infer<typeof ChatResponseSchema>;
