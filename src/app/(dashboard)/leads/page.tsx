import { redirect } from "next/navigation";
import { PATHS } from "@/shared/config/paths";

export default function LeadsManagePage() {
  redirect(PATHS.CRM.LEADS);
}
