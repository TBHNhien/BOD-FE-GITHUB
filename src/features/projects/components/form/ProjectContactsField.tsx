"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { useFormContext, useWatch } from "react-hook-form";
import { usePermissions } from "@/shared/auth/use-permissions";
import { CompanyContactFormDrawer, type PartnerContact } from "@/features/partners";
import { AppButton, ErrorState, MultiSelectField } from "@/shared/components";
import { projectKeys, projectQueries } from "../../queries/project.queries";
import type { ProjectFormValues } from "../../schemas/project.schema";
import type { ProjectDetail } from "../../types/project.type";

export const ProjectContactsField = ({ project }: { project?: ProjectDetail }) => {
  const { control, getValues, formState } = useFormContext<ProjectFormValues>();
  const customerId = Number(useWatch({ control, name: "customerPartnerId" }));
  return (
    <ProjectContactPicker
      customerId={customerId}
      project={project}
      disabled={formState.disabled}
      isCurrentCustomer={(id) => Number(getValues("customerPartnerId")) === id}
    />
  );
};

/** Shared by project forms and the Close Won drawer; the provider owns contactIds. */
export const ProjectContactPicker = ({
  customerId,
  project,
  disabled = false,
  isCurrentCustomer,
}: {
  customerId: number;
  project?: ProjectDetail;
  disabled?: boolean;
  isCurrentCustomer?: (id: number) => boolean;
}) => {
  const t = useTranslations("projects.contacts");
  const { can } = usePermissions();
  const { formState, getValues, setValue } = useFormContext<{ contactIds: number[] }>();
  const queryClient = useQueryClient();
  const [addingForCustomer, setAddingForCustomer] = useState<number | null>(null);
  const hasCustomer = Number.isInteger(customerId) && customerId > 0;
  const canRead = can("Project.Read");
  const createScope = can("CrmCustomer.Update")
    ? "customer"
    : can("Partner.Update")
      ? "partner"
      : null;
  const canAdd = !disabled && !formState.disabled && hasCustomer && canRead && createScope !== null;
  const query = useQuery({
    ...projectQueries.customerContacts(customerId),
    enabled: hasCustomer && canRead,
  });
  // Chưa tải được danh bạ: giữ nhãn người liên hệ đã được phép xem trong chi tiết dự án.
  const contacts =
    query.data ?? (customerId === project?.customerPartnerId ? project.contacts : []) ?? [];

  return (
    <div className="space-y-2">
      <MultiSelectField<{ contactIds: number[] }>
        name="contactIds"
        label={t("label")}
        tooltip={t("tooltip")}
        options={contacts.map((contact) => ({
          value: contact.id,
          label: [contact.name, contact.title, contact.phone].filter(Boolean).join(" · "),
        }))}
        disabled={
          disabled ||
          formState.disabled ||
          !hasCustomer ||
          !canRead ||
          query.isPending ||
          query.isError
        }
        loading={hasCustomer && canRead && query.isPending}
        placeholder={hasCustomer ? t("placeholder") : t("selectCustomerFirst")}
        searchPlaceholder={t("search")}
        emptyText={t("empty")}
        helperText={hasCustomer && !canRead ? t("needRead") : undefined}
      />
      {hasCustomer && canRead && query.isSuccess && contacts.length === 0 && (
        <p className="text-muted-foreground text-xs">{t("empty")}</p>
      )}
      {canAdd && (
        <AppButton
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setAddingForCustomer(customerId)}
        >
          <Plus aria-hidden className="size-4" />
          {t("addQuick")}
        </AppButton>
      )}
      {hasCustomer && canRead && query.isError && (
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      )}
      {addingForCustomer === customerId && canAdd && createScope && (
        <CompanyContactFormDrawer
          key={customerId}
          scope={createScope}
          companyId={customerId}
          contact={null}
          canWrite
          onClose={() => setAddingForCustomer(null)}
          onSaved={(contact) => {
            queryClient.setQueryData<PartnerContact[]>(
              projectKeys.customerContacts(customerId),
              (previous) =>
                [...(previous ?? []).filter((item) => item.id !== contact.id), contact].sort(
                  (a, b) => a.name.localeCompare(b.name),
                ),
            );
            // Company creation is immediate; linking still waits for Save Project.
            if (isCurrentCustomer && !isCurrentCustomer(customerId)) return;
            setValue("contactIds", [...new Set([...getValues("contactIds"), contact.id])], {
              shouldDirty: true,
              shouldValidate: true,
            });
          }}
        />
      )}
    </div>
  );
};
