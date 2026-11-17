import type { PolicyCode } from "@/shared/config/policies";

export const CTA_GATED_POLICIES: readonly PolicyCode[] = [
  "Project.Create",
  "Project.Update",
  "Project.Delete",
  "Project.Export",
  "Product.Update",
  "AiAgent.Update",
  "Partner.Create",
  "Partner.Update",
] as const;
