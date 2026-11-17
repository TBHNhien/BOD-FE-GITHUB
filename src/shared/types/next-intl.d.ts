import type viMessages from "../../messages/vi.json";

declare module "next-intl" {
  interface AppConfig {
    Messages: typeof viMessages;
  }
}
