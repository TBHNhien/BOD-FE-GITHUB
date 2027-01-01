"use client";

import { formatUserDisplayName } from "@/shared/types/user-salutation";

import { useWatch } from "react-hook-form";
import type { UserUpdateFormValues } from "../schemas/user.schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { crmKeys } from "@/features/crm";
import { handleApiResponse } from "@/shared/api/handle-api";
import { useAuthStore } from "@/shared/auth/use-auth-store";
import { LogoUploadField, toast, useConfirm, UserAvatar } from "@/shared/components";
import { getUserAvatarUrl } from "@/shared/utils/user-avatar";
import { userKeys } from "../queries/user.queries";
import { deleteUserAvatar, uploadUserAvatar } from "../services/user.service";
import type { UserDetail } from "../types/user.type";

/** Ảnh đại diện: chọn ảnh là lưu ngay, không chờ nút Lưu của form. */
export const UserAvatarSection = ({ user, canEdit }: { user: UserDetail; canEdit: boolean }) => {
  const t = useTranslations("users.avatar");
  const client = useQueryClient();
  const { confirmDestructive } = useConfirm();
  const salutation = useWatch<UserUpdateFormValues, "salutation">({ name: "salutation" });
  const url = getUserAvatarUrl(user.id, user.avatarFileId);
  const mutation = useMutation({
    mutationFn: async (file: File | null) => {
      const result = file ? await uploadUserAvatar(user.id, file) : await deleteUserAvatar(user.id);
      if (!handleApiResponse(result, { successMessage: t(file ? "saved" : "removed") })) return;
      const signedIn = useAuthStore.getState().user;
      if (signedIn?.id === String(user.id)) {
        const avatarUrl = getUserAvatarUrl(user.id, result.data?.logoFileId);
        useAuthStore.setState({ user: { ...signedIn, avatarUrl } });
      }
      await Promise.all([
        client.invalidateQueries({ queryKey: userKeys.all }),
        client.invalidateQueries({ queryKey: crmKeys.all }),
      ]);
    },
    onError: (error) => toast.error(error.message),
  });
  const preview = (
    <UserAvatar
      name={formatUserDisplayName(user)}
      src={url}
      salutation={salutation}
      className="size-14 text-base"
    />
  );

  if (!canEdit) return preview;
  return (
    <LogoUploadField
      label={t("title")}
      hint={t("hint")}
      currentUrl={url}
      preview={preview}
      alt={formatUserDisplayName(user)}
      loading={mutation.isPending}
      uploadLabel={t("upload")}
      replaceLabel={t("replace")}
      removeLabel={t("remove")}
      invalidTypeMessage={t("invalidType")}
      tooLargeMessage={t("tooLarge")}
      onSelectFile={(file) => mutation.mutate(file)}
      onRemove={() =>
        confirmDestructive({
          title: t("deleteTitle"),
          onConfirm: () => mutation.mutateAsync(null),
        })
      }
    />
  );
};
