import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z.string().min(1).default("mysql://root:password@localhost:3306/mm_fraud_platform"),
  API_PORT: z.coerce.number().default(4000),
  ML_SERVICE_URL: z.string().url().default("http://localhost:8000"),
  JWT_ACCESS_SECRET: z.string().min(24).default("development_access_secret_change_me"),
  JWT_REFRESH_SECRET: z.string().min(24).default("development_refresh_secret_change_me"),
  HASH_SECRET: z.string().min(24).default("development_hash_secret_change_me"),
  ALLOWED_ORIGINS: z.string().default("http://localhost:3000"),
  MAX_UPLOAD_BYTES: z.coerce.number().default(5 * 1024 * 1024)
});

export const env = envSchema.parse(process.env);
