import { ApiRouters } from "@/shared/api/api-routes";

export const computeInitials = (fullName: string): string => {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return "MB";
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  const firstChar = parts[0][0] ?? "";
  const lastChar = parts[parts.length - 1][0] ?? "";
  return `${firstChar}${lastChar}`.toUpperCase();
};

/** `?v=` đổi theo file nên thay ảnh là trình duyệt tải ảnh mới ngay. */
export const getUserAvatarUrl = (
  userId: string | number | null | undefined,
  avatarFileId: number | null | undefined,
): string | null =>
  userId != null && avatarFileId != null
    ? `${ApiRouters.USERS.AVATAR(userId)}?v=${avatarFileId}`
    : null;
