"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Eye, Save, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { handleApiResponse } from "@/shared/api/handle-api";
import { useResourcePermissions } from "@/shared/auth/use-resource-permissions";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  DetailFormSkeleton,
  ErrorState,
  Page,
  StatusBadge,
  useConfirm,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import { PartnerFormFields } from "../components/PartnerFormFields";
import { PartnerUsagePanel } from "../components/PartnerUsagePanel";
import {
  resolvePartnerStatusLabel,
  resolvePartnerStatusTone,
  resolvePartnerTypeLabel,
} from "../configs/partner.columns";
import { partnerKeys, partnerQueries } from "../queries/partner.queries";
import { partnerSchema, type PartnerFormValues } from "../schemas/partner.schema";
import { deletePartner, updatePartner } from "../services/partner.service";
import {
  PARTNER_FORM_DEFAULTS,
  toPartnerFormValues,
  toPartnerUpsertPayload,
} from "../utils/partner.form";

export type PartnerDetailMode = "view" | "manage";

export const PartnerDetailView = ({
  id,
  mode = "view",
}: {
  id: string;
  mode?: PartnerDetailMode;
}) => {
  const router = useRouter();
  // Danh sách cần Partner.ReadAll — thiếu quyền thì không có chỗ để "quay lại".
  const { canList } = useResourcePermissions("Partner");
  const queryClient = useQueryClient();
  const tPartners = useTranslations("partners");
  const tCrm = useTranslations("crm");
  const tFields = useTranslations("partners.fields");
  const tTypes = useTranslations("partners.types");
  const tStatus = useTranslations("partners.status");
  const tCommon = useTranslations("common");
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();

  const canManage = mode === "manage";
  const listHref = canManage ? PATHS.PARTNERS.ROOT : PATHS.CRM.PARTNERS;
  const canUpdate = canManage && can("Partner.Update");
  const canDelete = canManage && can("Partner.Delete");

  const query = useQuery(partnerQueries.detail(id));
  const partner = query.data;

  const form = useForm<PartnerFormValues>({
    resolver: zodResolver(partnerSchema),
    disabled: !canUpdate,
    defaultValues: PARTNER_FORM_DEFAULTS,
  });

  useEffect(() => {
    if (query.data) {
      form.reset(toPartnerFormValues(query.data), { keepDirtyValues: true });
    }
  }, [form, query.data]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => updatePartner(id, toPartnerUpsertPayload(values)),
    successMessage: tPartners("updatedSuccess"),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: partnerKeys.all });
    },
  });

  const handleDelete = () => {
    confirmDestructive({
      onConfirm: async () => {
        const res = await deletePartner(id);
        if (handleApiResponse(res, { successMessage: tPartners("deletedSuccess") })) {
          await queryClient.invalidateQueries({ queryKey: partnerKeys.all });
          router.push(canList ? listHref : PATHS.HOME);
        }
      },
    });
  };

  const summaryItems = partner
    ? [
        {
          label: tFields("partnerType"),
          value: (
            <span className="text-foreground text-sm font-semibold">
              {resolvePartnerTypeLabel(partner.partnerType, tTypes)}
            </span>
          ),
        },
        {
          label: tFields("status"),
          value: (
            <StatusBadge tone={resolvePartnerStatusTone(partner.status)}>
              {resolvePartnerStatusLabel(partner.status, tStatus)}
            </StatusBadge>
          ),
        },
        {
          label: tFields("createdAt"),
          value: (
            <span className="text-foreground text-sm font-semibold tabular-nums">
              {formatDisplayDate(partner.createdAt)}
            </span>
          ),
        },
        {
          label: tFields("updatedAt"),
          value: (
            <span className="text-foreground text-sm font-semibold tabular-nums">
              {formatDisplayDate(partner.updatedAt ?? partner.createdAt)}
            </span>
          ),
        },
      ]
    : [];

  return (
    <Page
      title={partner?.name ?? tPartners("title")}
      subtitle={partner ? tPartners("detailSubtitle", { code: partner.code }) : undefined}
      breadcrumb={[
        ...(canList && !canManage ? [{ label: tCrm("breadcrumbRoot"), href: PATHS.CRM.ROOT }] : []),
        { label: tCrm("subNav.partners"), href: canList ? listHref : undefined },
        { label: partner?.code ?? id },
      ]}
      actions={
        <>
          {canList && (
            <AppButton
              type="button"
              variant="outline"
              leftIcon={<ArrowLeft className="size-4" />}
              onClick={() => router.push(listHref)}
            >
              {tCommon("back")}
            </AppButton>
          )}
          {Boolean(partner && canDelete) && (
            <AppButton
              type="button"
              variant="destructive"
              leftIcon={<Trash2 className="size-4" />}
              onClick={handleDelete}
            >
              {tCommon("delete")}
            </AppButton>
          )}
          {Boolean(partner && canUpdate) && (
            <AppButton
              type="button"
              loading={isPending}
              leftIcon={<Save className="size-4" />}
              onClick={() => submitForm()}
            >
              {tCommon("save")}
            </AppButton>
          )}
        </>
      }
    >
      {query.isLoading && <DetailFormSkeleton />}
      {!query.isLoading && Boolean(query.error) && (
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      )}
      {!query.isLoading && !query.error && Boolean(partner) && (
        <div className="space-y-4">
          {!canUpdate && (
            <div className="border-primary/25 bg-accent/70 text-accent-foreground flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-xs font-medium">
              <Eye className="size-4 shrink-0" />
              <span>{tCommon("readOnlyBanner")}</span>
            </div>
          )}

          <dl className="border-border bg-card divide-border grid grid-cols-2 gap-4 rounded-2xl border px-5 py-4 shadow-2xs sm:grid-cols-4 sm:gap-0 sm:divide-x">
            {summaryItems.map((item) => (
              <div key={item.label} className="sm:px-5 sm:first:pl-0 sm:last:pr-0">
                <dt className="text-muted-foreground text-xs font-medium">{item.label}</dt>
                <dd className="mt-1">{item.value}</dd>
              </div>
            ))}
          </dl>

          <FormProvider {...form}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (canUpdate) submitForm();
              }}
            >
              <PartnerFormFields mode="edit" />
            </form>
          </FormProvider>

          <PartnerUsagePanel partner={partner!} />
        </div>
      )}
    </Page>
  );
};
