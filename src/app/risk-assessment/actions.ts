'use server';

import { assistWithPregnancyRiskScoring } from '@/ai/flows/assist-with-pregnancy-risk-scoring';
import type { AssistWithPregnancyRiskScoringOutput } from '@/ai/flows/assist-with-pregnancy-risk-scoring';
import { z } from 'zod';

const RiskAssessmentSchema = z.object({
  patientHistory: z.string().min(10, 'Patient history is too short.'),
  currentSymptoms: z.string().min(10, 'Current symptoms are too short.'),
  lifestyleFactors: z.string().min(10, 'Lifestyle factors are too short.'),
  relevantTests: z.string().min(10, 'Relevant tests information is too short.'),
});

type State = {
  result?: AssistWithPregnancyRiskScoringOutput;
  error?: string;
  errors?: {
    patientHistory?: string[];
    currentSymptoms?: string[];
    lifestyleFactors?: string[];
    relevantTests?: string[];
  };
};

export async function getRiskAssessment(
  prevState: State | undefined,
  formData: FormData
): Promise<State> {
  const validatedFields = RiskAssessmentSchema.safeParse({
    patientHistory: formData.get('patientHistory'),
    currentSymptoms: formData.get('currentSymptoms'),
    lifestyleFactors: formData.get('lifestyleFactors'),
    relevantTests: formData.get('relevantTests'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      error: "Please fill out all fields with sufficient detail."
    };
  }

  try {
    const result = await assistWithPregnancyRiskScoring(validatedFields.data);
    return { result };
  } catch (e) {
    console.error(e);
    return { error: 'Failed to perform risk assessment. Please try again.' };
  }
}
