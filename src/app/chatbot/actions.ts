'use server';

import { chatWithMamaBot } from '@/ai/flows/mama-bot-chat';
import { z } from 'zod';

const MessageSchema = z.object({
  message: z.string().min(1, 'Message is required.'),
  language: z.enum(['en', 'sw']),
  history: z.any(),
});

type State = {
  response?: string;
  error?: string;
};

export async function sendMessage(
  prevState: State | undefined,
  formData: FormData
): Promise<State> {
  let history;
  try {
    history = JSON.parse(formData.get('history') as string);
  } catch (e) {
    history = [];
  }

  const validatedFields = MessageSchema.safeParse({
    message: formData.get('message'),
    language: formData.get('language'),
    history: history,
  });

  if (!validatedFields.success) {
    return {
      error: 'Invalid input.',
    };
  }

  try {
    const { message, language, history } = validatedFields.data;
    const result = await chatWithMamaBot({ message, language, history });
    return { response: result.response };
  } catch (e) {
    console.error(e);
    return { error: 'Failed to get a response from MamaBot. Please try again.' };
  }
}
