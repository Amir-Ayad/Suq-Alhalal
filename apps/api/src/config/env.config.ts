import { z } from "zod"

const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  JWT_SECRET: z.string(),
  JWT_EXPIRES_IN: z.string(),
  JWT_ISSUER: z.string(),
  JWT_AUDIENCE: z.string(),
  JWT_EXPIRE: z.string(),
  JWT_REFRESH_EXPIRE: z.string(),
  PORT: z.string().optional(),
  CORS_ORIGINS: z
    .string()
    .transform((value) =>
      value
        .split(",")
        .map((origin) => origin.trim())
        .filter(Boolean)
    )
    .pipe(z.array(z.string().url()).min(1))
    .transform((origins) => origins.map((origin) => new URL(origin).origin)),
  NODE_ENV: z
    .enum(["development", "production"])
    .default("development")
    .optional(),
})

const parsedEnv = envSchema.safeParse(process.env)

if (!parsedEnv.success) {
  console.error("❌ Invalid environment variables:", parsedEnv.error.format())
  process.exit(1)
}

export const env = parsedEnv.data
