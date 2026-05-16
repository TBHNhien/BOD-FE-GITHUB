export const runtimeEnv = {
  get apiUrl() {
    if (typeof window !== "undefined") {
      return window.__ENV__?.NEXT_PUBLIC_API_URL || "";
    }

    return process.env.NEXT_PUBLIC_API_URL || "";
  },
};