import { getRandomSubset, randomInt, uniqueSuffix } from "@/shared/utils/autofill.utils";
import type { RoleFormValues } from "../schemas/role.schema";

const ROLE_NAME_VI = [
  "Ban Điều hành – Chỉ xem",
  "Quản trị Dự án",
  "Điều phối Sản phẩm",
  "Giám sát Đối tác",
] as const;

const ROLE_NAME_EN = [
  "BOD Viewer",
  "Project Operator",
  "Product Coordinator",
  "Partner Supervisor",
] as const;

export const buildRoleAutofillValues = (policyIds: number[]): RoleFormValues => {
  const index = randomInt(0, ROLE_NAME_VI.length - 1);
  return {
    code: `ROLE_${uniqueSuffix()}`.slice(0, 20),
    name: ROLE_NAME_VI[index] ?? "Vai trò mẫu",
    nameEn: ROLE_NAME_EN[index] ?? "Sample Role",
    description: "Vai trò mẫu tạo bằng autofill local — chỉ dùng trên môi trường phát triển.",
    isActive: true,
    selectedPolicyIds:
      policyIds.length > 0 ? getRandomSubset(policyIds, Math.min(3, policyIds.length)) : [],
  };
};
