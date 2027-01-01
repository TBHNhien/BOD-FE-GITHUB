/** Complete BE contract; the current account form offers only Anh and Chi. */
export const USER_SALUTATIONS = ["Anh", "Chi", "Ong", "Ba"] as const;
export type UserSalutation = (typeof USER_SALUTATIONS)[number];

export const USER_SALUTATION_LABELS: Record<UserSalutation, string> = {
  Anh: "Anh",
  Chi: "Chị",
  Ong: "Ông",
  Ba: "Bà",
};

export const normalizeUserSalutation = (value: unknown): UserSalutation | null =>
  typeof value === "string" && USER_SALUTATIONS.some((item) => item === value)
    ? (value as UserSalutation)
    : null;

export const getSalutationAvatarGender = (value: unknown): "male" | "female" | null => {
  const salutation = normalizeUserSalutation(value);
  if (salutation === "Anh" || salutation === "Ong") return "male";
  if (salutation === "Chi" || salutation === "Ba") return "female";
  return null;
};

/** Keep fullName raw in API/form data; add the BE's Vietnamese label only for display. */
export const formatUserDisplayName = (user: {
  fullName?: string | null;
  username?: string | null;
  salutation?: UserSalutation | null;
}): string => {
  const name = user.fullName?.trim() || user.username?.trim() || "";
  const salutation = normalizeUserSalutation(user.salutation);
  return name && salutation ? `${USER_SALUTATION_LABELS[salutation]} ${name}` : name;
};
