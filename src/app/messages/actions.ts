'use server';

import { generatePatientFriendlyHealthMessages } from '@/ai/flows/generate-patient-friendly-health-messages';
import { z } from 'zod';

const MessageSchema = z.object({
  topic: z.string().min(3, { message: 'Topic must be at least 3 characters long.' }),
  language: z.enum(['en', 'sw']),
});

type State = {
  message?: string;
  error?: string;
};

export async function generateMessage(
  prevState: State | undefined,
  formData: FormData
): Promise<State> {
  const validatedFields = MessageSchema.safeParse({
    topic: formData.get('topic'),
    language: formData.get('language'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.topic?.[0] || 'Invalid input.',
    };
  }

  try {
    const { topic, language } = validatedFields.data;
    const result = await generatePatientFriendlyHealthMessages({ topic, language });
    return { message: result.message };
  } catch (e) {
    console.error(e);
    return { error: 'Failed to generate message. Please try again.' };
  }
}
