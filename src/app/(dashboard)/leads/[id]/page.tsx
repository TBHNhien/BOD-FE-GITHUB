import { redirect } from "next/navigation";
import { PATHS } from "@/shared/config/paths";

export default async function LeadManageDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  redirect(PATHS.CRM.LEAD_DETAIL(id));
}
