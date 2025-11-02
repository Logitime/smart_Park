'use server';

/**
 * @fileOverview Predicts parking occupancy rates based on historical data and other factors.
 *
 * - predictParkingOccupancy - A function that handles the prediction of parking occupancy.
 * - PredictParkingOccupancyInput - The input type for the predictParkingOccupancy function.
 * - PredictParkingOccupancyOutput - The return type for the predictParkingOccupancy function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictParkingOccupancyInputSchema = z.object({
  historicalData: z
    .string()
    .describe("Historical parking occupancy data, including timestamps and occupancy rates."),
  weatherConditions: z
    .string()
    .describe("Current and predicted weather conditions, such as temperature, precipitation, and wind speed."),
  events: z.string().describe("Information about any special events that may impact parking occupancy, such as concerts or sports games."),
  dayOfWeek: z.string().describe("The day of the week."),
  timeOfDay: z.string().describe("The time of day."),
});
export type PredictParkingOccupancyInput = z.infer<typeof PredictParkingOccupancyInputSchema>;

const PredictParkingOccupancyOutputSchema = z.object({
  occupancyRate: z.number().describe("The predicted parking occupancy rate as a percentage (0-100)."),
  confidenceLevel: z.string().describe("A qualitative assessment of the confidence level in the prediction (e.g., high, medium, low)."),
  suggestedPricing: z.string().describe("Suggested parking prices based on the predicted occupancy."),
  resourceAllocationStrategy: z
    .string()
    .describe("Recommended resource allocation strategy (e.g., increase staff, open additional gates)."),
});
export type PredictParkingOccupancyOutput = z.infer<typeof PredictParkingOccupancyOutputSchema>;

export async function predictParkingOccupancy(input: PredictParkingOccupancyInput): Promise<PredictParkingOccupancyOutput> {
  return predictParkingOccupancyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictParkingOccupancyPrompt',
  input: {schema: PredictParkingOccupancyInputSchema},
  output: {schema: PredictParkingOccupancyOutputSchema},
  prompt: `You are an AI expert in predicting parking occupancy rates. Consider the following factors to give an accurate prediction.

Historical Data: {{{historicalData}}}
Weather Conditions: {{{weatherConditions}}}
Events: {{{events}}}
Day of Week: {{{dayOfWeek}}}
Time of Day: {{{timeOfDay}}}

Based on this information, predict the parking occupancy rate as a percentage, assess the confidence level in the prediction, suggest parking prices, and recommend a resource allocation strategy.

Respond in Arabic.  The keys must remain in English.
`,
});

const predictParkingOccupancyFlow = ai.defineFlow(
  {
    name: 'predictParkingOccupancyFlow',
    inputSchema: PredictParkingOccupancyInputSchema,
    outputSchema: PredictParkingOccupancyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
