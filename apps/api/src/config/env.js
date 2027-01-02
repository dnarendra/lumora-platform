import 'dotenv/config';
import { z } from 'zod';

const environment = process.env.NODE_ENV ?? 'development';
const host = process.env.HOST ?? 'http://localhost';
const port = process.env.PORT ?? 4000;
const cookieDomain = process.env.COOKIE_DOMAIN ?? '';

const llmConfigurationDefaults = {
  temparature: 0.2,
  stream: false,
  model: "gpt-3.5-turbo",
  max_tokens: 100
};

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default(environment),
  HOST: z.url().optional().default(host),
  PORT: z.coerce.number().int().positive().default(port),
  MONGODB_URI: z.string().min(1),
  WEB_ORIGIN: z.url(),
  COOKIE_DOMAIN: z.string().optional().default(cookieDomain),
  ACCESS_TOKEN_SECRET: z.string().min(32),
  REFRESH_TOKEN_SECRET: z.string().min(32),
  CSRF_SECRET: z.string().min(32),
  ACCESS_TOKEN_TTL: z.string().default('10m'),
  REFRESH_TOKEN_TTL_DAYS: z.coerce.number().int().positive().default(7),
  PASSWORD_RESET_TTL_MINUTES: z.coerce.number().int().positive().default(20),
  OPENAI_API_KEY: z.string()
});

export const env = schema.parse(process.env);
export const isProduction = env.NODE_ENV === 'production';
