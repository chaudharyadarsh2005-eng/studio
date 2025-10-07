'use server';
/**
 * @fileOverview Generates a motivational sales summary message based on the player's performance.
 *
 * - generateMotivationalSummary - A function that generates a motivational sales summary.
 * - MotivationalSummaryInput - The input type for the generateMotivationalSummary function.
 * - MotivationalSummaryOutput - The return type for the generateMotivationalSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MotivationalSummaryInputSchema = z.object({
  dealsClosed: z.number().describe('The number of deals closed during the sales run.'),
  obstaclesAvoided: z.number().describe('The number of obstacles avoided during the sales run.'),
  distanceTravelled: z.number().describe('The distance travelled during the sales run.'),
});
export type MotivationalSummaryInput = z.infer<typeof MotivationalSummaryInputSchema>;

const MotivationalSummaryOutputSchema = z.object({
  message: z.string().describe('A motivational message based on the sales run performance.'),
});
export type MotivationalSummaryOutput = z.infer<typeof MotivationalSummaryOutputSchema>;

export async function generateMotivationalSummary(input: MotivationalSummaryInput): Promise<MotivationalSummaryOutput> {
  return motivationalSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'motivationalSummaryPrompt',
  input: {schema: MotivationalSummaryInputSchema},
  output: {schema: MotivationalSummaryOutputSchema},
  prompt: `You are a motivational sales coach. Generate a short, congratulatory message to encourage the sales representative based on their performance.

Deals Closed: {{{dealsClosed}}}
Obstacles Avoided: {{{obstaclesAvoided}}}
Distance Travelled: {{{distanceTravelled}}}

Message:`,
});

const motivationalSummaryFlow = ai.defineFlow(
  {
    name: 'motivationalSummaryFlow',
    inputSchema: MotivationalSummaryInputSchema,
    outputSchema: MotivationalSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
