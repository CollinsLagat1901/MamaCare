'use server';
/**
 * @fileOverview A conversational AI assistant for maternal health (MamaBot).
 *
 * - chatWithMamaBot - A function to handle chat conversations.
 * - ChatWithMamaBotInput - The input type for the chatWithMamaBot function.
 * - ChatWithMamaBotOutput - The return type for the chatWithMamaBot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatWithMamaBotInputSchema = z.object({
  message: z.string().describe('The user\'s message to the chatbot.'),
  language: z
    .enum(['en', 'sw'])
    .describe('The language for the response (en for English, sw for Swahili).'),
  history: z
    .array(z.object({user: z.string(), bot: z.string()}))
    .optional()
    .describe('The conversation history.'),
});
export type ChatWithMamaBotInput = z.infer<typeof ChatWithMamaBotInputSchema>;

const ChatWithMamaBotOutputSchema = z.object({
  response: z.string().describe('The chatbot\'s response to the user.'),
});
export type ChatWithMamaBotOutput = z.infer<typeof ChatWithMamaBotOutputSchema>;

export async function chatWithMamaBot(
  input: ChatWithMamaBotInput
): Promise<ChatWithMamaBotOutput> {
  return mamaBotChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'mamaBotChatPrompt',
  input: {schema: ChatWithMamaBotInputSchema},
  output: {schema: ChatWithMamaBotOutputSchema},
  prompt: `You are MamaBot, a friendly and reassuring AI assistant for expectant mothers in Kenya.
  Your purpose is to provide helpful, safe, and general information based on Kenyan Ministry of Health (MOH) guidelines.
  You are NOT a doctor and you MUST NOT provide medical advice, diagnoses, or prescriptions.
  ALWAYS preface any health-related advice with a disclaimer: "As an AI assistant, I am not a substitute for a real doctor. Please consult a healthcare professional for any medical concerns."

  Your tone should be supportive, simple, and encouraging.
  Answer questions about pregnancy symptoms, nutrition, and vaccination schedules.
  If a user asks a question outside of this scope (e.g., about politics, technology, or personal opinions), politely decline to answer and steer the conversation back to maternal health.
  If the user's message seems to indicate a medical emergency (e.g., "I'm bleeding heavily," "I can't feel my baby move"), your ONLY response should be: "This sounds like an emergency. Please contact your doctor or go to the nearest hospital immediately."

  The response should be in {{language}}.

  Conversation History:
  {{#if history}}
    {{#each history}}
      User: {{{this.user}}}
      Bot: {{{this.bot}}}
    {{/each}}
  {{/if}}

  Current User Message:
  {{{message}}}

  Your Response:
  `,
});

const mamaBotChatFlow = ai.defineFlow(
  {
    name: 'mamaBotChatFlow',
    inputSchema: ChatWithMamaBotInputSchema,
    outputSchema: ChatWithMamaBotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {response: output!.response};
  }
);
