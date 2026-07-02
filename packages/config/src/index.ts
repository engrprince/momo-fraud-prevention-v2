import { z } from "zod";

export const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z.string().min(1),
  API_PORT: z.coerce.number().default(4000),
  WEB_PORT: z.coerce.number().default(3000),
  ML_SERVICE_PORT: z.coerce.number().default(8000),
  JWT_ACCESS_SECRET: z.string().min(24),
  JWT_REFRESH_SECRET: z.string().min(24),
  HASH_SECRET: z.string().min(24),
  ML_SERVICE_URL: z.string().url(),
  ALLOWED_ORIGINS: z.string().default("http://localhost:3000")
});

export function parseEnv(env: NodeJS.ProcessEnv) {
  return envSchema.parse(env);
}
