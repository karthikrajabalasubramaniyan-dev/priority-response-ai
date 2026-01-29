'use server';

/**
 * @fileOverview A dispatch recommendation AI agent.
 *
 * - recommendDispatchUnit - A function that handles the dispatch recommendation process.
 * - RecommendDispatchUnitInput - The input type for the recommendDispatchUnit function.
 * - RecommendDispatchUnitOutput - The return type for the recommendDispatchUnit function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendDispatchUnitInputSchema = z.object({
  incidentType: z.string().describe('The type of incident (e.g., medical, fire, accident, crime).'),
  location: z.string().describe('The location of the incident.'),
  distanceToNearestUnits: z
    .number()
    .describe('The distance to the nearest available emergency units.'),
  availableUnits: z
    .array(z.string())
    .describe('A list of available emergency units and their current status.'),
  etaOfNearestUnits: z
    .array(z.number())
    .describe('A list of estimated time of arrival of nearest units'),
});
export type RecommendDispatchUnitInput = z.infer<typeof RecommendDispatchUnitInputSchema>;

const RecommendDispatchUnitOutputSchema = z.object({
  recommendedUnit: z.string().describe('The best emergency unit to dispatch.'),
  estimatedTimeOfArrival: z.number().describe('The estimated time of arrival (ETA) for the recommended unit.'),
  backupUnitSuggestion: z.string().describe('A backup emergency unit suggestion.'),
  reasoning: z.string().describe('The reasoning behind the unit recommendation.'),
});
export type RecommendDispatchUnitOutput = z.infer<typeof RecommendDispatchUnitOutputSchema>;

export async function recommendDispatchUnit(
  input: RecommendDispatchUnitInput
): Promise<RecommendDispatchUnitOutput> {
  return recommendDispatchUnitFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendDispatchUnitPrompt',
  input: {schema: RecommendDispatchUnitInputSchema},
  output: {schema: RecommendDispatchUnitOutputSchema},
  prompt: `You are an expert emergency dispatch assistant. Given the following information, recommend the best emergency unit to dispatch, including an estimated time of arrival (ETA) and a backup suggestion.

Incident Type: {{{incidentType}}}
Location: {{{location}}}
Distance to Nearest Units: {{{distanceToNearestUnits}}} 
Available Units: {{#each availableUnits}}{{{this}}}, {{/each}}
ETA of Nearest Units: {{#each etaOfNearestUnits}}{{{this}}}, {{/each}}

Consider the incident type, location, distance, unit availability, and ETA to make your recommendation. Provide a brief explanation for your reasoning.

Output MUST follow the schema, including providing the unit name, ETA, backup unit, and reasoning.`,
});

const recommendDispatchUnitFlow = ai.defineFlow(
  {
    name: 'recommendDispatchUnitFlow',
    inputSchema: RecommendDispatchUnitInputSchema,
    outputSchema: RecommendDispatchUnitOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
