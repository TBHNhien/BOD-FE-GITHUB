import { z } from "zod";

const stripTrailingSlash = (url: string): string => url.replace(/\/+$/, "");

const publicEnvSchema = z.object({
  NEXT_PUBLIC_APP_ENV: z.enum(["local", "develop", "staging", "production"]).default("local"),
  NEXT_PUBLIC_APP_URL: z.string().default("http://localhost:3008"),
  NEXT_PUBLIC_API_URL: z.string().default("/api/mock"),
});

const parsedPublic = publicEnvSchema.safeParse({
  NEXT_PUBLIC_APP_ENV: process.env.NEXT_PUBLIC_APP_ENV,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL,
});

const rawPublic = parsedPublic.success
  ? parsedPublic.data
  : {
      NEXT_PUBLIC_APP_ENV: "local" as const,
      NEXT_PUBLIC_APP_URL: "http://localhost:3008",
      NEXT_PUBLIC_API_URL: "/api/mock",
    };

export const ENV = {
  APP_ENV: rawPublic.NEXT_PUBLIC_APP_ENV,
  APP_URL: stripTrailingSlash(rawPublic.NEXT_PUBLIC_APP_URL),
  API_BASE_URL: stripTrailingSlash(rawPublic.NEXT_PUBLIC_API_URL),
  IS_LOCAL: rawPublic.NEXT_PUBLIC_APP_ENV === "local",
  IS_PROD: rawPublic.NEXT_PUBLIC_APP_ENV === "production",
} as const;

const serverEnvSchema = z.object({
  BACKEND_API_URL: z.string().url().default("https://bod-api.mebisoft.vn"),
  AUTH_MODE: z.enum(["mock", "backend"]).default("backend"),
});

export const getServerEnv = () => {
  const parsedServer = serverEnvSchema.safeParse({
    BACKEND_API_URL: process.env.BACKEND_API_URL || undefined,
    AUTH_MODE: process.env.AUTH_MODE || undefined,
  });

  const data = parsedServer.success
    ? parsedServer.data
    : {
        BACKEND_API_URL: "https://bod-api.mebisoft.vn",
        AUTH_MODE: "backend" as const,
      };

  return {
    BACKEND_API_URL: stripTrailingSlash(data.BACKEND_API_URL),
    AUTH_MODE: data.AUTH_MODE,
    IS_BACKEND_AUTH: data.AUTH_MODE === "backend",
  } as const;
};
