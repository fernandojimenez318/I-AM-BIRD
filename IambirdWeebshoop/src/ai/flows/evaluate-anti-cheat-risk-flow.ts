'use server';
/**
 * @fileOverview An AI tool for evaluating the risk of anti-cheat detection for game usage scenarios.
 *
 * - evaluateAntiCheatRisk - A function that handles the anti-cheat risk assessment process.
 * - EvaluateAntiCheatRiskInput - The input type for the evaluateAntiCheatRisk function.
 * - EvaluateAntiCheatRiskOutput - The return type for the evaluateAntiCheatRisk function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EvaluateAntiCheatRiskInputSchema = z.object({
  productName: z
    .string()
    .describe('The name of the purchased product (e.g., "Inyector VIP BloodStrike (Aim 30)").'),
  productFeatures: z
    .string()
    .describe(
      'Key features of the product (e.g., "AimBot Inteligente, No Recoil, Visuales ESP, Optimizado para Pentium").'
    ),
  gameUsageScenario: z
    .string()
    .describe(
      'A detailed description of how the user intends to use the product in the game, including frequency, intensity, and specific actions.'
    ),
});
export type EvaluateAntiCheatRiskInput = z.infer<
  typeof EvaluateAntiCheatRiskInputSchema
>;

const EvaluateAntiCheatRiskOutputSchema = z.object({
  riskLevel: z
    .enum(['Low', 'Medium', 'High', 'Very High'])
    .describe('The estimated risk level of anti-cheat detection.'),
  assessmentDetails: z
    .string()
    .describe(
      'A detailed explanation of the anti-cheat detection risk based on the provided scenario.'
    ),
  recommendations: z
    .string()
    .describe(
      'Recommendations and tips to mitigate the identified risks and avoid detection.'
    ),
});
export type EvaluateAntiCheatRiskOutput = z.infer<
  typeof EvaluateAntiCheatRiskOutputSchema
>;

export async function evaluateAntiCheatRisk(
  input: EvaluateAntiCheatRiskInput
): Promise<EvaluateAntiCheatRiskOutput> {
  return evaluateAntiCheatRiskFlow(input);
}

const prompt = ai.definePrompt({
  name: 'evaluateAntiCheatRiskPrompt',
  input: {schema: EvaluateAntiCheatRiskInputSchema},
  output: {schema: EvaluateAntiCheatRiskOutputSchema},
  prompt: `You are an expert in anti-cheat systems for online competitive games like BloodStrike and Warzone. Your task is to evaluate the risk of detection for a user's specific game usage scenario when using a described product.

Product Name: {{{productName}}}
Product Features: {{{productFeatures}}}
User's Game Usage Scenario: {{{gameUsageScenario}}}

Based on the product features and the user's intended usage scenario, provide a detailed risk assessment regarding anti-cheat detection.

Your assessment should include:
1.  **riskLevel**: An estimated risk level (Low, Medium, High, or Very High).
2.  **assessmentDetails**: A detailed explanation of why this risk level is assigned, considering how anti-cheat systems might detect the described usage. Highlight specific features or behaviors that increase or decrease risk.
3.  **recommendations**: Actionable recommendations for the user to mitigate the identified risks and reduce the likelihood of detection.`,
});

const evaluateAntiCheatRiskFlow = ai.defineFlow(
  {
    name: 'evaluateAntiCheatRiskFlow',
    inputSchema: EvaluateAntiCheatRiskInputSchema,
    outputSchema: EvaluateAntiCheatRiskOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
