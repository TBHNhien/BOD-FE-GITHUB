import { runtimeEnv } from "@/lib/runtime-env";

export const apiUrl = runtimeEnv.apiUrl;
export const isLocal = process.env.NEXT_PUBLIC_ENV === "LOCAL"
export const isProd = process.env.NEXT_PUBLIC_ENV === "production"

export const showLogger = isLocal
  ? true
  : process.env.NEXT_PUBLIC_SHOW_LOGGER === "true"
