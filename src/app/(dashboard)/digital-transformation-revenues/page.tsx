import { redirect } from "next/navigation";
import { PATHS } from "@/shared/config/paths";

export default function DigitalTransformationRevenuesPage() {
  redirect(PATHS.GOV_DX.ROOT);
}
