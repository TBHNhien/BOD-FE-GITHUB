import { permanentRedirect } from "next/navigation";
import { PATHS } from "@/shared/config/paths";

export default function LegacyCrmPartnerCreatePage() {
  permanentRedirect(PATHS.PARTNERS.CREATE);
}
