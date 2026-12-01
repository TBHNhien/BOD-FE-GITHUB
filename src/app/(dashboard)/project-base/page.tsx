import { redirect } from "next/navigation";
import { PATHS } from "@/shared/config/paths";

export default function ProjectBaseIndexPage() {
  redirect(PATHS.PROJECT_BASE.PORTFOLIO);
}
