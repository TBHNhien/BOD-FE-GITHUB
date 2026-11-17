import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_APP_ENV: z.enum(["local", "develop", "staging", "production"]).default("local"),
  NEXT_PUBLIC_APP_URL: z.string().default("http://localhost:3008"),
  NEXT_PUBLIC_API_URL: z.string().default("/api/mock"),
});

const parsed = envSchema.safeParse({
  NEXT_PUBLIC_APP_ENV: process.env.NEXT_PUBLIC_APP_ENV,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL,
});

const rawEnv = parsed.success
  ? parsed.data
  : {
      NEXT_PUBLIC_APP_ENV: "local" as const,
      NEXT_PUBLIC_APP_URL: "http://localhost:3008",
      NEXT_PUBLIC_API_URL: "/api/mock",
    };

export const ENV = {
  APP_ENV: rawEnv.NEXT_PUBLIC_APP_ENV,
  APP_URL: rawEnv.NEXT_PUBLIC_APP_URL,
  API_BASE_URL: rawEnv.NEXT_PUBLIC_API_URL,
  IS_LOCAL: rawEnv.NEXT_PUBLIC_APP_ENV === "local",
  IS_PROD: rawEnv.NEXT_PUBLIC_APP_ENV === "production",
} as const;
