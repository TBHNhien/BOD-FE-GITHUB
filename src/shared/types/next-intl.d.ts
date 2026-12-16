import type viMessages from "../../messages/vi.json";
import type { overviewMessages } from "../../messages/overview";
import type { userGuideMessages } from "../../messages/user-guide";

declare module "next-intl" {
  interface AppConfig {
    Messages: typeof viMessages & {
      overview: (typeof overviewMessages)["vi"];
      userGuide: (typeof userGuideMessages)["vi"];
    };
  }
}
