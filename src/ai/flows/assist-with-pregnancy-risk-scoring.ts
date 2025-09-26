'use server';
/**
 * @fileOverview Assists healthcare workers with pregnancy risk scoring.
 *
 * - assistWithPregnancyRiskScoring - A function that helps in pregnancy risk assessment.
 * - AssistWithPregnancyRiskScoringInput - The input type for the assistWithPregnancyRiskScoring function.
 * - AssistWithPregnancyRiskScoringOutput - The return type for the assistWithPregnancyRiskScoring function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssistWithPregnancyRiskScoringInputSchema = z.object({
  patientHistory: z
    .string()
    .describe('Detailed medical history of the patient, including past pregnancies and health conditions.'),
  currentSymptoms: z
    .string()
    .describe('Description of the patient’s current symptoms and concerns.'),
  lifestyleFactors: z
    .string()
    .describe('Information about the patient’s lifestyle, such as diet, exercise, and smoking habits.'),
  relevantTests: z
    .string()
    .describe('Results from relevant medical tests, such as blood pressure, glucose levels, etc.'),
});
export type AssistWithPregnancyRiskScoringInput = z.infer<
  typeof AssistWithPregnancyRiskScoringInputSchema
>;

const AssistWithPregnancyRiskScoringOutputSchema = z.object({
  riskScore: z.number().describe('The calculated risk score for the pregnancy.'),
  riskFactors: z
    .string()
    .describe('A summary of the key risk factors identified based on the input data.'),
  recommendations: z
    .string()
    .describe('Actionable recommendations for managing and mitigating identified risks.'),
});
export type AssistWithPregnancyRiskScoringOutput = z.infer<
  typeof AssistWithPregnancyRiskScoringOutputSchema
>;

export async function assistWithPregnancyRiskScoring(
  input: AssistWithPregnancyRiskScoringInput
): Promise<AssistWithPregnancyRiskScoringOutput> {
  return assistWithPregnancyRiskScoringFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assistWithPregnancyRiskScoringPrompt',
  input: {schema: AssistWithPregnancyRiskScoringInputSchema},
  output: {schema: AssistWithPregnancyRiskScoringOutputSchema},
  prompt: `You are an AI assistant that helps healthcare workers assess pregnancy risks.
  Based on the provided patient history, current symptoms, lifestyle factors, and test results,
  calculate a risk score, identify key risk factors, and provide recommendations for managing those risks.

  Patient History: {{{patientHistory}}}
Current Symptoms: {{{currentSymptoms}}}
Lifestyle Factors: {{{lifestyleFactors}}}
Relevant Tests: {{{relevantTests}}}

  Please provide the risk score, a summary of risk factors, and actionable recommendations.
  Ensure the output is well-structured and easy to understand.
  Remember to use clear and concise language, avoiding technical jargon where possible, so that the healthcare worker can communicate the information effectively to the patient.
  Output should be in JSON format.
  `,
});

const assistWithPregnancyRiskScoringFlow = ai.defineFlow(
  {
    name: 'assistWithPregnancyRiskScoringFlow',
    inputSchema: AssistWithPregnancyRiskScoringInputSchema,
    outputSchema: AssistWithPregnancyRiskScoringOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
