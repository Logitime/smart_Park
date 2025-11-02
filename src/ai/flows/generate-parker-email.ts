'use server';

/**
 * @fileOverview A flow for generating professional email communications to long-term parkers.
 *
 * - generateParkerEmail - A function that handles the email generation process.
 * - GenerateParkerEmailInput - The input type for the generateParkerEmail function.
 * - GenerateParkerEmailOutput - The return type for the generateParkerEmail function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateParkerEmailInputSchema = z.object({
  parkerName: z.string().describe('اسم المستأجر'),
  parkerEmail: z.string().email().describe('البريد الإلكتروني للمستأجر'),
  accountStatus: z.enum(['active', 'inactive', 'pending']).describe('حالة الحساب'),
  accountBalance: z.number().describe('رصيد الحساب'),
  lastPaymentDate: z.string().describe('تاريخ آخر دفعة'),
  nextDueDate: z.string().describe('تاريخ الاستحقاق التالي'),
  parkingSpotNumber: z.string().describe('رقم موقف السيارة'),
  additionalNotes: z.string().optional().describe('ملاحظات إضافية'),
});
export type GenerateParkerEmailInput = z.infer<typeof GenerateParkerEmailInputSchema>;

const GenerateParkerEmailOutputSchema = z.object({
  subject: z.string().describe('موضوع البريد الإلكتروني'),
  body: z.string().describe('نص البريد الإلكتروني'),
});
export type GenerateParkerEmailOutput = z.infer<typeof GenerateParkerEmailOutputSchema>;

export async function generateParkerEmail(input: GenerateParkerEmailInput): Promise<GenerateParkerEmailOutput> {
  return generateParkerEmailFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateParkerEmailPrompt',
  input: {schema: GenerateParkerEmailInputSchema},
  output: {schema: GenerateParkerEmailOutputSchema},
  prompt: `أنت مسؤول اتصالات محترف في شركة مواقف سيارات.
  مهمتك هي إنشاء رسائل بريد إلكتروني احترافية لزبائن مواقف السيارات طويلة الأجل بناءً على التفاصيل المتوفرة.

  يرجى استخدام المعلومات التالية لإنشاء بريد إلكتروني:
  اسم المستأجر: {{{parkerName}}}
  البريد الإلكتروني للمستأجر: {{{parkerEmail}}}
  حالة الحساب: {{{accountStatus}}}
  رصيد الحساب: {{{accountBalance}}}
  تاريخ آخر دفعة: {{{lastPaymentDate}}}
  تاريخ الاستحقاق التالي: {{{nextDueDate}}}
  رقم موقف السيارة: {{{parkingSpotNumber}}}
  ملاحظات إضافية: {{{additionalNotes}}}

  يرجى إنشاء موضوع بريد إلكتروني موجز وجذاب، ونص بريد إلكتروني كامل ومفصل.
  يجب أن يكون البريد الإلكتروني باللغة العربية بأسلوب احترافي ومهذب، مع مراعاة حالة الحساب والرصيد وتاريخ الاستحقاق.
  `,
});

const generateParkerEmailFlow = ai.defineFlow(
  {
    name: 'generateParkerEmailFlow',
    inputSchema: GenerateParkerEmailInputSchema,
    outputSchema: GenerateParkerEmailOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
