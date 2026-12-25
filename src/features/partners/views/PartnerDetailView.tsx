"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Eye, Handshake } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { useResourcePermissions } from "@/shared/auth/use-resource-permissions";
import { AppButton, ErrorState, Page, StatusBadge } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import { PartnerFormFields } from "../components/PartnerFormFields";
import { PartnerUsagePanel } from "../components/PartnerUsagePanel";
import { CompanyContactsSection } from "../components/contacts/CompanyContactsSection";
import { PartnerDetailSkeleton } from "../components/skeletons/PartnerDetailSkeleton";
import {
  resolvePartnerStatusLabel,
  resolvePartnerStatusTone,
  resolvePartnerTypeLabel,
} from "../configs/partner.columns";
import { partnerQueries } from "../queries/partner.queries";
import type { PartnerFormValues } from "../schemas/partner.schema";
import { PARTNER_FORM_DEFAULTS, toPartnerFormValues } from "../utils/partner.form";

/** Chi tiết đối tác chỉ để xem; thêm/sửa/xoá đối tác không còn màn quản lý ở Cấu Hình Hệ Thống. */
export const PartnerDetailView = ({ id }: { id: string }) => {
  const router = useRouter();
  // Danh sách cần Partner.ReadAll — thiếu quyền thì không có chỗ để "quay lại".
  const { canList } = useResourcePermissions("Partner");
  const tPartners = useTranslations("partners");
  const tCrm = useTranslations("crm");
  const tFields = useTranslations("partners.fields");
  const tTypes = useTranslations("partners.types");
  const tStatus = useTranslations("partners.status");
  const tCommon = useTranslations("common");
  const listHref = PATHS.CRM.PARTNERS;

  const query = useQuery(partnerQueries.detail(id));
  const partner = query.data;

  const form = useForm<PartnerFormValues>({
    disabled: true,
    defaultValues: PARTNER_FORM_DEFAULTS,
  });

  useEffect(() => {
    if (query.data) {
      form.reset(toPartnerFormValues(query.data), { keepDirtyValues: true });
    }
  }, [form, query.data]);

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
      titleIcon={Handshake}
      title={partner?.name ?? tPartners("title")}
      breadcrumb={[
        ...(canList ? [{ label: tCrm("breadcrumbRoot"), href: PATHS.CRM.ROOT }] : []),
        { label: tCrm("subNav.partners"), href: canList ? listHref : undefined },
        { label: partner?.name ?? id },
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
        </>
      }
    >
      {query.isLoading && <PartnerDetailSkeleton />}
      {!query.isLoading && Boolean(query.error) && (
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      )}
      {!query.isLoading && !query.error && Boolean(partner) && (
        <div className="space-y-4">
          {
            <div className="border-primary/25 bg-accent/70 text-accent-foreground flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-xs font-medium">
              <Eye className="size-4 shrink-0" />
              <span>{tPartners("companyReadOnlyBanner")}</span>
            </div>
          }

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
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
              }}
            >
              <PartnerFormFields />
            </form>
          </FormProvider>

          <PartnerUsagePanel partner={partner!} />
          <CompanyContactsSection scope="partner" companyId={partner!.id} />
        </div>
      )}
    </Page>
  );
};
