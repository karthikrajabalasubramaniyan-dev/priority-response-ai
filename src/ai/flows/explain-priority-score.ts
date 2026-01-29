'use server';

/**
 * @fileOverview This file defines a Genkit flow to explain the priority score of an emergency case.
 *
 * - explainPriorityScore - A function that takes emergency details as input and returns an explanation of the priority score.
 * - ExplainPriorityScoreInput - The input type for the explainPriorityScore function.
 * - ExplainPriorityScoreOutput - The return type for the explainPriorityScore function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainPriorityScoreInputSchema = z.object({
  severity: z
    .enum(['life-threatening', 'critical', 'moderate', 'low'])
    .describe('The severity level of the emergency.'),
  incidentType: z
    .enum(['medical', 'fire', 'accident', 'disaster', 'crime'])
    .describe('The type of incident.'),
  distance: z.number().describe('The distance to the nearest unit in miles.'),
  timeSensitivity: z
    .enum(['golden hour', 'trapped victims', 'fire spread', 'normal'])
    .describe('The time sensitivity of the emergency.'),
  trafficCondition: z.enum(['normal', 'heavy']).describe('The traffic condition.'),
  historicalRisk: z.enum(['high', 'normal']).describe('The historical risk of the location.'),
  priorityScore: z.number().describe('The calculated priority score for the emergency.'),
});

export type ExplainPriorityScoreInput = z.infer<typeof ExplainPriorityScoreInputSchema>;

const ExplainPriorityScoreOutputSchema = z.object({
  explanation: z
    .string()
    .describe('A clear and concise explanation of why the emergency case has the given priority score.'),
});

export type ExplainPriorityScoreOutput = z.infer<typeof ExplainPriorityScoreOutputSchema>;

export async function explainPriorityScore(
  input: ExplainPriorityScoreInput
): Promise<ExplainPriorityScoreOutput> {
  return explainPriorityScoreFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainPriorityScorePrompt',
  input: {schema: ExplainPriorityScoreInputSchema},
  output: {schema: ExplainPriorityScoreOutputSchema},
  prompt: `You are an AI assistant that explains why an emergency case has a certain priority score.

  Given the following information about an emergency case, explain in a clear and concise manner why it has a priority score of {{priorityScore}}.

  Severity: {{severity}}
  Incident Type: {{incidentType}}
  Distance to Nearest Unit: {{distance}} miles
  Time Sensitivity: {{timeSensitivity}}
  Traffic Condition: {{trafficCondition}}
  Historical Risk: {{historicalRisk}}

  Explanation:`,
});

const explainPriorityScoreFlow = ai.defineFlow(
  {
    name: 'explainPriorityScoreFlow',
    inputSchema: ExplainPriorityScoreInputSchema,
    outputSchema: ExplainPriorityScoreOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
