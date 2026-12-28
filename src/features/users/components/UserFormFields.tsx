"use client";

import type { ReactNode } from "react";
import { UserRound } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  FormSection,
  InputField,
  SelectField,
  SwitchField,
  type SelectOption,
} from "@/shared/components";

interface UserFormFieldsProps {
  mode: "create" | "edit";
  email?: string;
  roleOptions: SelectOption[];
  canPickRole: boolean;
  roleHint?: "ambiguous" | "unmatched" | "noPermission" | null;
  systemUser?: boolean;
  avatar?: ReactNode;
}

export const UserFormFields = ({
  mode,
  email,
  roleOptions,
  canPickRole,
  roleHint = null,
  systemUser = false,
  avatar,
}: UserFormFieldsProps) => {
  const t = useTranslations("users");
  const tTip = useTranslations("fieldTooltips");

  return (
    <div className="space-y-5">
      <FormSection
        title={t("sections.accountTitle")}
        description={t("sections.accountDescription")}
        icon={<UserRound className="size-4" />}
      >
        {avatar}
        <div className="grid gap-4 md:grid-cols-2">
          {mode === "create" ? (
            <InputField
              name="email"
              label={t("fields.email")}
              required
              placeholder={t("placeholders.email")}
              type="email"
              autoComplete="off"
            />
          ) : (
            <div className="space-y-1.5">
              <p className="text-foreground text-sm font-medium">{t("fields.email")}</p>
              <p className="text-foreground text-sm">{email}</p>
              <p className="text-muted-foreground text-xs">{t("hints.emailReadOnly")}</p>
            </div>
          )}

          <InputField
            name="lastName"
            label={t("fields.lastName")}
            placeholder={t("placeholders.lastName")}
          />
          <InputField
            name="firstName"
            label={t("fields.firstName")}
            required
            placeholder={t("placeholders.firstName")}
          />
          <InputField
            name="phoneNumber"
            label={t("fields.phoneNumber")}
            placeholder={t("placeholders.phoneNumber")}
            helperText={t("hints.phoneNumber")}
          />

          {mode === "create" && (
            <>
              <InputField
                name="password"
                label={t("fields.password")}
                required
                placeholder={t("placeholders.password")}
                type="password"
                autoComplete="new-password"
                helperText={t("hints.password")}
              />
              <InputField
                name="confirmPassword"
                label={t("fields.confirmPassword")}
                required
                placeholder={t("placeholders.confirmPassword")}
                type="password"
                autoComplete="new-password"
              />
            </>
          )}
        </div>
      </FormSection>

      <FormSection
        title={t("sections.accessTitle")}
        description={t("sections.accessDescription")}
        icon={<UserRound className="size-4" />}
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            {canPickRole ? (
              <SelectField
                name="roleId"
                tooltip={tTip("catalog.userRole")}
                label={t("fields.role")}
                options={roleOptions}
                placeholder={t("placeholders.role")}
                required
              />
            ) : (
              <p className="text-muted-foreground text-sm">{t("hints.roleNoPermission")}</p>
            )}
            {roleHint === "ambiguous" && (
              <p className="text-warning text-xs">{t("hints.roleAmbiguous")}</p>
            )}
            {roleHint === "unmatched" && (
              <p className="text-warning text-xs">{t("hints.roleUnmatched")}</p>
            )}
          </div>

          {!systemUser && (
            <div className="md:col-span-2">
              <SwitchField
                name="status"
                label={t("fields.status")}
                description={t("hints.status")}
              />
            </div>
          )}
        </div>
      </FormSection>
    </div>
  );
};
