import { z } from 'zod';

export const environmentSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  DISCORD_TOKEN: z.string().min(1).optional(),
  DISCORD_CLIENT_ID: z.string().min(1).optional(),
  DISCORD_GUILD_ID: z.string().min(1).optional(),
  GEMINI_API_KEY: z.string().min(1).optional(),
  GROQ_API_KEY: z.string().min(1).optional(),
  CEREBRAS_API_KEY: z.string().min(1).optional(),
  OPENROUTER_API_KEY: z.string().min(1).optional(),
  GEMINI_MODEL: z.string().min(1).optional(),
  GROQ_MODEL: z.string().min(1).optional(),
  CEREBRAS_MODEL: z.string().min(1).optional(),
  OPENROUTER_MODEL: z.string().min(1).optional(),
  DEV_HTTP_PORT: z.coerce.number().int().min(1).max(65535).default(3000),
});
export type Environment = z.infer<typeof environmentSchema>;
