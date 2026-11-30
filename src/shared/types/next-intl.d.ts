import type viMessages from "../../messages/vi.json";
import type { overviewMessages } from "../../messages/overview";

declare module "next-intl" {
  interface AppConfig {
    Messages: typeof viMessages & { overview: (typeof overviewMessages)["vi"] };
  }
}
