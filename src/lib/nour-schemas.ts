import { z } from 'zod';
const opt = (max: number) => z.string().trim().max(max).default('');
export const inquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(255),
  kind: z.enum(['contact', 'certification', 'subscription']),
  language: z.enum(['es', 'fr', 'en']),
  company: opt(150), phone: opt(30), country: opt(100), subject: opt(150),
  message: z.string().trim().min(5).max(3000),
  address: opt(300), activity: opt(100), certType: opt(150), products: opt(500), workers: opt(30), description: opt(2000),
  consent: z.literal(true),
  website: z.string().max(0),
  startedAt: z.number(),
});
export type InquiryInput = z.input<typeof inquirySchema>;

export const certificateSearchSchema = z.object({
  certificateNumber: z.string().trim().max(80).default(''),
  companyName: z.string().trim().max(150).default(''),
  product: z.string().trim().max(150).default(''),
});
export type CertificateSearchInput = z.input<typeof certificateSearchSchema>;

export const assistantQuestionSchema = z.object({
  question: z.string().trim().min(3).max(600),
  language: z.enum(['es', 'fr', 'en']),
  certificateNumber: z.string().trim().max(80).default(''),
});
export type AssistantQuestionInput = z.input<typeof assistantQuestionSchema>;
