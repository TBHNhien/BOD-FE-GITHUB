import type { PolicyCode } from "@/shared/config/policies";

export const CTA_GATED_POLICIES: readonly PolicyCode[] = [
  "Project.Create",
  "Project.Update",
  "Project.Delete",
  "Project.Export",
  "Product.Create",
  "Product.Update",
  "Product.Delete",
  "AiAgent.Update",
  "Partner.Create",
  "Partner.Update",
  "Partner.Delete",
  "Industry.Create",
  "Industry.Update",
  "Industry.Delete",
  "Role.Create",
  "Role.Update",
  "Role.Delete",
  "User.Create",
  "User.Update",
  "User.Delete",
] as const;
