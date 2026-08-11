import { z } from 'zod';
export const knowledgeRecordSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9]+(?:[._-][a-z0-9]+)*$/),
    type: z.enum(['fact', 'faq', 'policy']),
    topic: z.string().min(1),
    content: z.string().min(1),
    question: z.string().min(1).optional(),
    answer: z.string().min(1).optional(),
  })
  .superRefine((record, ctx) => {
    if (record.type === 'faq' && (!record.question || !record.answer))
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'FAQ requires question and answer' });
  });
