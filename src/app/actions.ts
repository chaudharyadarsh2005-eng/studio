'use server';
import { generateMotivationalSummary, type MotivationalSummaryInput } from '@/ai/flows/motivational-sales-summary';

export async function getMotivationalSummary(input: MotivationalSummaryInput) {
  try {
    const result = await generateMotivationalSummary(input);
    return { success: true, message: result.message };
  } catch (error) {
    console.error(error);
    return { success: false, message: 'Failed to generate motivational message. Please try again.' };
  }
}
