import { z } from "zod";

const stripTrailingSlash = (url: string): string => url.replace(/\/+$/, "");

const publicEnvSchema = z.object({
  NEXT_PUBLIC_APP_ENV: z.enum(["local", "develop", "staging", "production"]).default("local"),
  NEXT_PUBLIC_APP_URL: z.string().default("http://localhost:3008"),
  NEXT_PUBLIC_API_URL: z.string().default("/api/mock"),
  // Mặc định bật chat stream (BE `/api/ai/chat/stream`); đặt "false" để quay về màn chat cũ chỉ nhận ảnh.
  NEXT_PUBLIC_AI_AGUI_ENABLED: z.enum(["true", "false"]).default("true"),
  // AI viết thẻ bằng OpenUI Lang ngay trong câu trả lời; đặt "false" để quay về gọi tool `ui_*` cho từng thẻ.
  NEXT_PUBLIC_AI_OPENUI_ENABLED: z.enum(["true", "false"]).default("true"),
});

const parsedPublic = publicEnvSchema.safeParse({
  NEXT_PUBLIC_APP_ENV: process.env.NEXT_PUBLIC_APP_ENV,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL,
  NEXT_PUBLIC_AI_AGUI_ENABLED: process.env.NEXT_PUBLIC_AI_AGUI_ENABLED,
  NEXT_PUBLIC_AI_OPENUI_ENABLED: process.env.NEXT_PUBLIC_AI_OPENUI_ENABLED,
});

const rawPublic = parsedPublic.success
  ? parsedPublic.data
  : {
      NEXT_PUBLIC_APP_ENV: "local" as const,
      NEXT_PUBLIC_APP_URL: "http://localhost:3008",
      NEXT_PUBLIC_API_URL: "/api/mock",
      NEXT_PUBLIC_AI_AGUI_ENABLED: "true" as const,
      NEXT_PUBLIC_AI_OPENUI_ENABLED: "true" as const,
    };

export const ENV = {
  APP_ENV: rawPublic.NEXT_PUBLIC_APP_ENV,
  APP_URL: stripTrailingSlash(rawPublic.NEXT_PUBLIC_APP_URL),
  API_BASE_URL: stripTrailingSlash(rawPublic.NEXT_PUBLIC_API_URL),
  IS_LOCAL: rawPublic.NEXT_PUBLIC_APP_ENV === "local",
  IS_PROD: rawPublic.NEXT_PUBLIC_APP_ENV === "production",
  /** Bật luồng CopilotKit + AG-UI SSE + GenUI trên màn 5.2 Tương Tác AI khi BE đã mở endpoint AG-UI. */
  AI_AGUI_ENABLED: rawPublic.NEXT_PUBLIC_AI_AGUI_ENABLED === "true",
  /** Thẻ trong câu trả lời AI dùng OpenUI Lang (`openui.library.ts`) thay cho các tool `ui_*` chỉ để hiển thị. */
  AI_OPENUI_ENABLED: rawPublic.NEXT_PUBLIC_AI_OPENUI_ENABLED === "true",
} as const;

const serverEnvSchema = z.object({
  BACKEND_API_URL: z.string().url().default("https://bod-api.mebisoft.vn"),
  /** Ghi đè URL upstream AG-UI (tuỳ chọn) nếu BE/ai-agents chạy ở path/host riêng ngoài `BACKEND_API_URL`. */
  AI_AGUI_UPSTREAM_URL: z.string().url().optional(),
});

export const getServerEnv = () => {
  const parsedServer = serverEnvSchema.safeParse({
    BACKEND_API_URL: process.env.BACKEND_API_URL || undefined,
    AI_AGUI_UPSTREAM_URL: process.env.AI_AGUI_UPSTREAM_URL || undefined,
  });

  const data = parsedServer.success
    ? parsedServer.data
    : {
        BACKEND_API_URL: "https://bod-api.mebisoft.vn",
        AI_AGUI_UPSTREAM_URL: undefined,
      };

  return {
    BACKEND_API_URL: stripTrailingSlash(data.BACKEND_API_URL),
    AI_AGUI_UPSTREAM_URL: data.AI_AGUI_UPSTREAM_URL
      ? stripTrailingSlash(data.AI_AGUI_UPSTREAM_URL)
      : undefined,
  } as const;
};
