import { redirect } from "next/navigation";
import { PATHS } from "@/shared/config/paths";

export default async function OpportunityManageDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  redirect(PATHS.CRM.OPPORTUNITY_DETAIL(id));
}
