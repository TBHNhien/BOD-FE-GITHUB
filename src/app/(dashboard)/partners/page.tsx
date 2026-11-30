import { permanentRedirect } from "next/navigation";
import { PATHS } from "@/shared/config/paths";

export default function LegacyPartnersPage() {
  permanentRedirect(PATHS.PARTNERS.ROOT);
}
