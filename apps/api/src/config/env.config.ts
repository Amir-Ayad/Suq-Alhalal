import { z } from "zod"

const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  JWT_SECRET: z.string(),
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
})

const env = envSchema.safeParse(process.env)

if (!env.success) {
  console.error("❌ Invalid environment variables:", env.error.format())
  process.exit(1)
}

export const ENV = env.data
