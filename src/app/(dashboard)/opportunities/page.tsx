import { redirect } from "next/navigation";
import { PATHS } from "@/shared/config/paths";

export default function OpportunitiesManagePage() {
  redirect(PATHS.CRM.OPPORTUNITIES);
}
