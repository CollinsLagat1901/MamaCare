'use server';
/**
 * @fileOverview Generates patient-friendly health messages and tips.
 *
 * - generatePatientFriendlyHealthMessages - A function that generates patient-friendly health messages.
 * - GeneratePatientFriendlyHealthMessagesInput - The input type for the generatePatientFriendlyHealthMessages function.
 * - GeneratePatientFriendlyHealthMessagesOutput - The return type for the generatePatientFriendlyHealthMessages function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePatientFriendlyHealthMessagesInputSchema = z.object({
  topic: z.string().describe('The health topic to generate a message for.'),
  language: z.enum(['en', 'sw']).describe('The language of the message (en for English, sw for Swahili).'),
});
export type GeneratePatientFriendlyHealthMessagesInput = z.infer<
  typeof GeneratePatientFriendlyHealthMessagesInputSchema
>;

const GeneratePatientFriendlyHealthMessagesOutputSchema = z.object({
  message: z.string().describe('The generated patient-friendly health message.'),
});
export type GeneratePatientFriendlyHealthMessagesOutput = z.infer<
  typeof GeneratePatientFriendlyHealthMessagesOutputSchema
>;

export async function generatePatientFriendlyHealthMessages(
  input: GeneratePatientFriendlyHealthMessagesInput
): Promise<GeneratePatientFriendlyHealthMessagesOutput> {
  return generatePatientFriendlyHealthMessagesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePatientFriendlyHealthMessagesPrompt',
  input: {schema: GeneratePatientFriendlyHealthMessagesInputSchema},
  output: {schema: GeneratePatientFriendlyHealthMessagesOutputSchema},
  prompt: `You are a helpful AI assistant specializing in creating patient-friendly health messages.
  Generate a message about the following topic in the specified language:

  Topic: {{{topic}}}
  Language: {{language}}

  Message:`,
});

const generatePatientFriendlyHealthMessagesFlow = ai.defineFlow(
  {
    name: 'generatePatientFriendlyHealthMessagesFlow',
    inputSchema: GeneratePatientFriendlyHealthMessagesInputSchema,
    outputSchema: GeneratePatientFriendlyHealthMessagesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
