import { permanentRedirect } from "next/navigation";
import { PATHS } from "@/shared/config/paths";

interface LegacyPartnerDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function LegacyPartnerDetailPage({ params }: LegacyPartnerDetailPageProps) {
  const { id } = await params;
  permanentRedirect(PATHS.PARTNERS.DETAIL(id));
}
