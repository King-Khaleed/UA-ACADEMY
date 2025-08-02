'use server';
/**
 * @fileOverview A contact form processing AI agent.
 *
 * - processContactRequest - A function that handles the contact form submission.
 * - ContactRequestInput - The input type for the processContactRequest function.
 * - ContactRequestOutput - The return type for the processContactRequest function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const ContactRequestInputSchema = z.object({
  name: z.string().describe('The full name of the person making the inquiry.'),
  email: z.string().email().describe('The email address of the person.'),
  subject: z.string().describe('The subject line of the inquiry.'),
  message: z.string().describe('The full message content of the inquiry.'),
});
export type ContactRequestInput = z.infer<typeof ContactRequestInputSchema>;

export const ContactRequestOutputSchema = z.object({
    isValidInquiry: z.boolean().describe('Whether the message is a legitimate inquiry for a school. Spam or nonsensical messages should be false.'),
    category: z.enum(['Admissions', 'Feedback', 'Complaint', 'General Inquiry', 'Urgent', 'Other']).describe('The category of the inquiry.'),
    summary: z.string().describe('A one-sentence summary of the user\'s message.'),
    responseSuggestion: z.string().describe('A suggested professional and helpful response to the user.'),
});
export type ContactRequestOutput = z.infer<typeof ContactRequestOutputSchema>;

export async function processContactRequest(input: ContactRequestInput): Promise<ContactRequestOutput> {
  return await contactFlow(input);
}

const contactFlowPrompt = ai.definePrompt({
    name: 'contactFlowPrompt',
    input: { schema: ContactRequestInputSchema },
    output: { schema: ContactRequestOutputSchema },
    prompt: `You are an administrative assistant for a school named UA Academy. Your task is to process an incoming contact form submission.

Analyze the user's message to determine if it is a valid, legitimate inquiry for a school. Mark it as invalid if it is clearly spam, nonsensical, or completely unrelated to a school's operations.

If it is a valid inquiry, categorize it, provide a concise one-sentence summary, and draft a polite, professional response suggestion.

Inquiry Details:
- Name: {{name}}
- Email: {{email}}
- Subject: {{subject}}
- Message:
{{{message}}}
`,
});


const contactFlow = ai.defineFlow(
  {
    name: 'contactFlow',
    inputSchema: ContactRequestInputSchema,
    outputSchema: ContactRequestOutputSchema,
  },
  async (input) => {
    const { output } = await contactFlowPrompt(input);
    
    // Here you would typically email the summary to the admin, e.g., using a service like Resend or SendGrid.
    // For this prototype, we'll just log it to the console.
    if (output?.isValidInquiry) {
        console.log('--- NEW VALID INQUIRY ---');
        console.log(`Category: ${output.category}`);
        console.log(`Summary: ${output.summary}`);
        console.log(`From: ${input.name} <${input.email}>`);
        console.log('-------------------------');
    }

    return output!;
  }
);
