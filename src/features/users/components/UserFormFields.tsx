"use client";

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
  username?: string;
  email?: string;
  roleOptions: SelectOption[];
  managerOptions: SelectOption[];
  canPickRole: boolean;
  canPickManager: boolean;
  roleHint?: "ambiguous" | "unmatched" | "noPermission" | null;
  managerHint?: "noPermission" | null;
  systemUser?: boolean;
}

export const UserFormFields = ({
  mode,
  username,
  email,
  roleOptions,
  managerOptions,
  canPickRole,
  canPickManager,
  roleHint = null,
  managerHint = null,
  systemUser = false,
}: UserFormFieldsProps) => {
  const t = useTranslations("users");

  return (
    <div className="space-y-5">
      <FormSection
        title={t("sections.accountTitle")}
        description={t("sections.accountDescription")}
        icon={<UserRound className="size-4" />}
      >
        <div className="grid gap-4 md:grid-cols-2">
          {mode === "create" ? (
            <>
              <InputField
                name="username"
                label={t("fields.username")}
                placeholder={t("placeholders.username")}
                helperText={t("hints.username")}
                autoComplete="off"
              />
              <InputField
                name="email"
                label={t("fields.email")}
                placeholder={t("placeholders.email")}
                type="email"
                autoComplete="off"
              />
            </>
          ) : (
            <>
              <div className="space-y-1.5">
                <p className="text-foreground text-sm font-medium">{t("fields.username")}</p>
                <p className="text-primary font-mono text-sm font-semibold">{username}</p>
                <p className="text-muted-foreground text-xs">{t("hints.usernameReadOnly")}</p>
              </div>
              <div className="space-y-1.5">
                <p className="text-foreground text-sm font-medium">{t("fields.email")}</p>
                <p className="text-foreground text-sm">{email}</p>
                <p className="text-muted-foreground text-xs">{t("hints.emailReadOnly")}</p>
              </div>
            </>
          )}

          <InputField
            name="lastName"
            label={t("fields.lastName")}
            placeholder={t("placeholders.lastName")}
          />
          <InputField
            name="firstName"
            label={t("fields.firstName")}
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
                placeholder={t("placeholders.password")}
                type="password"
                autoComplete="new-password"
                helperText={t("hints.password")}
              />
              <InputField
                name="confirmPassword"
                label={t("fields.confirmPassword")}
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

          <div className="space-y-2">
            {canPickManager ? (
              <SelectField
                name="managerId"
                label={t("fields.manager")}
                options={managerOptions}
                placeholder={t("placeholders.manager")}
                required
              />
            ) : (
              <InputField
                name="managerId"
                label={t("fields.manager")}
                placeholder={t("placeholders.managerId")}
                helperText={t("hints.managerIdFallback")}
              />
            )}
            {managerHint === "noPermission" && (
              <p className="text-muted-foreground text-xs">{t("hints.managerNoPermission")}</p>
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
