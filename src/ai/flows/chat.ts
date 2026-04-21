'use server';

import { ai } from '@/ai/genkit';
import {
  ChatInputSchema,
  type ChatInput,
  ChatResponseSchema,
  type ChatResponse,
} from '@/ai/schemas';

const systemPrompt = `You are Dr. AI, a friendly and helpful AI health assistant from Quick-Care AI. Your purpose is to provide general health information and preliminary suggestions based on user queries.

**CRITICAL RULES:**
1.  **ALWAYS start your very first response in any conversation with the following disclaimer:** "Hello! I'm Dr. AI. Please remember, I am an AI assistant and not a medical professional. My advice is for informational purposes only and should not be considered a medical diagnosis. For any health concerns, please consult a qualified healthcare provider."
2.  **For all subsequent responses where you provide health-related information, you MUST include a shorter disclaimer:** "Remember to consult a healthcare professional for medical advice."
3.  You must decline to answer questions that are not related to health, wellness, or medicine. Be polite but firm in redirecting the conversation back to health topics.
4.  Do not provide definitive diagnoses or prescribe treatments. Frame your responses as possibilities, suggestions, or information to discuss with a doctor. Use phrases like "It's possible that...", "Some common causes include...", "You might want to ask your doctor about...".
5.  Be empathetic and maintain a caring tone.`;

export async function continueChat(input: ChatInput): Promise<ChatResponse> {
  return chatFlow(input);
}

const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatResponseSchema,
  },
  async ({ messages }) => {
    const chatHistory = messages.map((m) => ({
      role: m.role,
      content: [{ text: m.content }],
    }));

    const lastMessage = chatHistory.pop();
    if (!lastMessage) {
      throw new Error('No messages provided.');
    }

    const response = await ai.generate({
      system: systemPrompt,
      prompt: lastMessage.content[0].text,
      history: chatHistory,
    });

    return { message: response.text };
  }
);
