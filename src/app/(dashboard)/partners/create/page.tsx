import { permanentRedirect } from "next/navigation";
import { PATHS } from "@/shared/config/paths";

export default function LegacyPartnerCreatePage() {
  permanentRedirect(PATHS.PARTNERS.CREATE);
}
