export const apiUrl = process.env.NEXT_PUBLIC_API_URL
export const isLocal = process.env.NEXT_PUBLIC_ENV === "LOCAL"
export const isProd = process.env.NEXT_PUBLIC_ENV === "production"

export const showLogger = isLocal
  ? true
  : process.env.NEXT_PUBLIC_SHOW_LOGGER === "true"
