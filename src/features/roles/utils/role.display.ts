import type { RolePolicyDisplayMeta } from "../types/role.type";

export const formatPolicyDescription = (value: string | null | undefined): string => {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : "—";
};

const pick = (value: string | null | undefined): string | undefined => {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
};

/** Tên quyền theo ngôn ngữ: tiếng Anh dùng `nameEn` của BE, thiếu thì dùng `name`. */
export const policyDisplayName = (
  policy: RolePolicyDisplayMeta & { name: string },
  locale: string,
): string => (locale === "en" ? (pick(policy.nameEn) ?? policy.name) : policy.name);

/**
 * Tên phân hệ theo ngôn ngữ lấy từ BE (`moduleName` / `moduleNameEn`).
 * BE cũ chưa trả → `fallback()` (file dịch FE hoặc mã phân hệ).
 */
export const moduleDisplayName = (
  policy: RolePolicyDisplayMeta | undefined,
  locale: string,
  fallback: () => string,
): string => {
  const vi = pick(policy?.moduleName);
  const label = locale === "en" ? (pick(policy?.moduleNameEn) ?? vi) : vi;
  return label ?? fallback();
};
