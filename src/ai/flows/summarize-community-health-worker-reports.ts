'use server';

/**
 * @fileOverview A flow to summarize Community Health Worker (CHW) reports.
 *
 * - summarizeChwReport - A function that summarizes CHW reports.
 * - SummarizeChwReportInput - The input type for the summarizeChwReport function.
 * - SummarizeChwReportOutput - The return type for the summarizeChwReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeChwReportInputSchema = z.object({
  reportText: z
    .string()
    .describe('The text of the Community Health Worker report to summarize.'),
});

export type SummarizeChwReportInput = z.infer<typeof SummarizeChwReportInputSchema>;

const SummarizeChwReportOutputSchema = z.object({
  summary: z.string().describe('A short summary of the CHW report.'),
});

export type SummarizeChwReportOutput = z.infer<typeof SummarizeChwReportOutputSchema>;

export async function summarizeChwReport(
  input: SummarizeChwReportInput
): Promise<SummarizeChwReportOutput> {
  return summarizeChwReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeChwReportPrompt',
  input: {schema: SummarizeChwReportInputSchema},
  output: {schema: SummarizeChwReportOutputSchema},
  prompt: `You are an AI assistant helping to summarize Community Health Worker reports.

  Please provide a concise summary of the following report, highlighting key information and trends:

  Report:
  {{reportText}}`,
});

const summarizeChwReportFlow = ai.defineFlow(
  {
    name: 'summarizeChwReportFlow',
    inputSchema: SummarizeChwReportInputSchema,
    outputSchema: SummarizeChwReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
