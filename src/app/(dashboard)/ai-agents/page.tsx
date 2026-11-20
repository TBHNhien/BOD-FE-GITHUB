import { permanentRedirect } from "next/navigation";
import { PATHS } from "@/shared/config/paths";

/** Menu "AI Agent" đã gộp vào menu "AI" — giữ đường dẫn cũ cho bookmark/thông báo cũ. */
export default function LegacyAiAgentsPage() {
  permanentRedirect(PATHS.AI.AGENTS);
}
