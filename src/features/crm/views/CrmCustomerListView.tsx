"use client";

import { formatUserDisplayName } from "@/shared/types/user-salutation";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Building2,
  Calendar,
  FolderKanban,
  Layers,
  Pencil,
  Plus,
  Trash2,
  TrendingUp,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsBoolean, parseAsInteger, parseAsString, useQueryStates } from "nuqs";
import { dxRevenueQueries } from "@/features/digital-transform-revenue";
import { deletePartner, partnerKeys } from "@/features/partners";
import { handleApiResponse } from "@/shared/api/handle-api";
import { Can } from "@/shared/auth/Can";
import {
  AppButton,
  DataPagination,
  EmptyState,
  EntityLogo,
  ErrorState,
  FilterDrawer,
  FilterPillSelect,
  FilterSelect,
  FilterSwitch,
  FilterToolbar,
  getCustomerLogoUrl,
  SettingsSectionPage,
  StatusBadge,
  TruncatedText,
  toast,
  useConfirm,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { formatNumber, formatVndCompact } from "@/shared/utils/format.utils";
import { formatIndustryNames, resolveCustomerStatusTone } from "../constants/crm.constants";
import { CrmKpiCard } from "../components/crm-ui";
import { CustomerFormDrawer } from "../components/CustomerFormDrawer";
import { CrmCustomerPortfolioSkeleton } from "../components/skeletons/CrmCustomerListSkeleton";
import { crmKeys, crmQueries, useCrmLookups } from "../queries/crm.queries";
import { crmService } from "../services/crm.service";
import type { CrmCustomer360Data, CrmCustomerListItem } from "../types/crm.type";

const CURRENT_YEAR = new Date().getFullYear();
const YEAR_OPTIONS = [CURRENT_YEAR, CURRENT_YEAR - 1, CURRENT_YEAR - 2];

const PORTFOLIO_PARSERS = {
  q: parseAsString.withDefault(""),
  year: parseAsInteger.withDefault(CURRENT_YEAR),
  industryId: parseAsInteger,
  ownerUserId: parseAsInteger,
  provinceId: parseAsInteger,
  status: parseAsString.withDefault(""),
  // BOD 18/12: mặc định ẩn khách hàng nháp, bật ô lọc mới hiện.
  showDraft: parseAsBoolean.withDefault(false),
  page: parseAsInteger.withDefault(1),
  pageSize: parseAsInteger.withDefault(10),
};

export const CrmCustomerListView = () => {
  const t = useTranslations("crm");
  const tCommon = useTranslations("common");
  const router = useRouter();
  const queryClient = useQueryClient();
  const { confirmDestructive } = useConfirm();

  const [params, setParams] = useQueryStates(PORTFOLIO_PARSERS, {
    history: "replace",
    clearOnDefault: true,
  });

  const [filterOpen, setFilterOpen] = useState(false);
  const [editCustomer, setEditCustomer] = useState<CrmCustomer360Data | null>(null);
  const [editLoadingId, setEditLoadingId] = useState<number | null>(null);
  const [draft, setDraft] = useState({
    industryId: params.industryId ? String(params.industryId) : "",
    ownerUserId: params.ownerUserId ? String(params.ownerUserId) : "",
    provinceId: params.provinceId ? String(params.provinceId) : "",
    status: params.status,
    showDraft: params.showDraft,
  });

  const { industries, owners } = useCrmLookups({
    industries: filterOpen || Boolean(params.industryId),
    owners: filterOpen || Boolean(params.ownerUserId),
  });
  const provincesQuery = useQuery({
    ...dxRevenueQueries.provinces(),
    enabled: filterOpen || Boolean(params.provinceId),
  });
  const provinces = provincesQuery.data ?? [];

  const portfolioQuery = useQuery(
    crmQueries.customerPortfolio({
      q: params.q.trim() || undefined,
      year: params.year,
      industryId: params.industryId ?? undefined,
      ownerUserId: params.ownerUserId ?? undefined,
      provinceId: params.provinceId ?? undefined,
      status: params.status || undefined,
      isCustomer: true,
      // Đang lọc đúng trạng thái "Nháp" thì không ẩn, tránh danh sách rỗng khó hiểu.
      excludeDraft: params.showDraft || params.status === "DRAFT" ? undefined : true,
      page: params.page,
      pageSize: params.pageSize,
    }),
  );

  const data = portfolioQuery.data;
  const items = data?.customers.items ?? [];
  const total = data?.customers.total ?? 0;

  const activeFilterCount =
    (params.industryId ? 1 : 0) +
    (params.ownerUserId ? 1 : 0) +
    (params.provinceId ? 1 : 0) +
    (params.status ? 1 : 0) +
    (params.showDraft ? 1 : 0);

  const openFilterDrawer = () => {
    setDraft({
      industryId: params.industryId ? String(params.industryId) : "",
      ownerUserId: params.ownerUserId ? String(params.ownerUserId) : "",
      provinceId: params.provinceId ? String(params.provinceId) : "",
      status: params.status,
      showDraft: params.showDraft,
    });
    setFilterOpen(true);
  };

  const applyFilter = () => {
    void setParams({
      industryId: draft.industryId ? Number(draft.industryId) : null,
      ownerUserId: draft.ownerUserId ? Number(draft.ownerUserId) : null,
      provinceId: draft.provinceId ? Number(draft.provinceId) : null,
      status: draft.status || null,
      showDraft: draft.showDraft || null,
      page: 1,
    });
    setFilterOpen(false);
  };

  const resetFilter = () => {
    setDraft({ industryId: "", ownerUserId: "", provinceId: "", status: "", showDraft: false });
    void setParams({
      industryId: null,
      ownerUserId: null,
      provinceId: null,
      status: null,
      showDraft: null,
      page: 1,
    });
    setFilterOpen(false);
  };

  const openEdit = async (customerId: number) => {
    setEditLoadingId(customerId);
    try {
      const res = await crmService.getCustomer360(customerId);
      if (!res.result || !res.data) {
        toast.error(res.message || tCommon("errorDescription"));
        return;
      }
      setEditCustomer(res.data);
    } finally {
      setEditLoadingId(null);
    }
  };

  const requestDelete = (customer: CrmCustomerListItem) => {
    const projectHint =
      customer.projectCount > 0
        ? ` ${t("customers.deleteProjectHint", { count: customer.projectCount })}`
        : "";
    confirmDestructive({
      title: t("customers.deleteTitle", { name: customer.name }),
      description: `${t("customers.deleteDescription")}${projectHint}`,
      confirmText: tCommon("delete"),
      onConfirm: async () => {
        const res = await deletePartner(customer.id);
        if (handleApiResponse(res, { successMessage: t("customers.deletedSuccess") })) {
          await Promise.all([
            queryClient.invalidateQueries({ queryKey: crmKeys.customersRoot() }),
            queryClient.invalidateQueries({ queryKey: crmKeys.funnelRoot() }),
            queryClient.invalidateQueries({ queryKey: crmKeys.statusBreakdownRoot() }),
            queryClient.invalidateQueries({ queryKey: partnerKeys.all }),
          ]);
        }
      },
    });
  };

  return (
    <SettingsSectionPage
      subtitle={t("customers.subtitle")}
      actions={
        <div className="flex flex-wrap items-center gap-2.5">
          <FilterPillSelect
            compact
            icon={Calendar}
            label={t("customers.yearLabel")}
            value={String(params.year)}
            onChange={(val) => void setParams({ year: Number(val) || CURRENT_YEAR, page: 1 })}
            options={YEAR_OPTIONS.map((y) => ({
              value: String(y),
              label: t("customers.yearOption", { year: y }),
            }))}
          />
          <Can policy="CrmCustomer.Create">
            <AppButton variant="default" onClick={() => router.push(PATHS.CRM.CUSTOMER_CREATE)}>
              <Plus className="size-4" aria-hidden />
              {t("customers.createButton")}
            </AppButton>
          </Can>
        </div>
      }
    >
      <div className="space-y-6">
        <FilterToolbar
          searchValue={params.q}
          onSearchChange={(q) => void setParams({ q: q || null, page: 1 })}
          searchPlaceholder={t("customers.searchPlaceholder")}
          activeFilterCount={activeFilterCount}
          onOpenFilter={openFilterDrawer}
        />

        {portfolioQuery.isLoading && <CrmCustomerPortfolioSkeleton />}

        {Boolean(portfolioQuery.error) && (
          <ErrorState error={portfolioQuery.error} onRetry={() => void portfolioQuery.refetch()} />
        )}

        {!portfolioQuery.isLoading && !portfolioQuery.error && Boolean(data) && (
          <div className="space-y-6">
            <section
              aria-label={t("customers.kpiAria")}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
            >
              <CrmKpiCard
                label={t("customers.kpi.total")}
                value={formatNumber(data!.totalCustomers)}
              />
              <CrmKpiCard
                label={t("customers.kpi.newInPeriod")}
                value={`+${formatNumber(data!.newCustomersInPeriod)}`}
                metaTone="success"
              />
              <CrmKpiCard
                label={t("customers.kpi.annualRevenue", { year: data!.year })}
                value={formatVndCompact(data!.annualRevenue)}
              />
              <CrmKpiCard
                label={t("customers.kpi.openCrossSell")}
                value={formatNumber(data!.openCrossSellCount)}
              />
            </section>

            {items.length === 0 ? (
              <EmptyState
                title={t("customers.emptyTitle")}
                description={t("customers.emptyDescription")}
              />
            ) : (
              <div className="space-y-5">
                <section
                  aria-label={t("customers.title")}
                  className="grid grid-cols-1 gap-4 lg:grid-cols-2"
                >
                  {items.map((customer) => (
                    <div
                      key={customer.id}
                      className="border-border bg-card hover:border-primary/40 hover:bg-muted/30 @container space-y-3 rounded-2xl border p-5 shadow-2xs transition-colors"
                    >
                      <div className="flex flex-col gap-3 @min-[28rem]:flex-row @min-[28rem]:items-start @min-[28rem]:justify-between">
                        <button
                          type="button"
                          onClick={() => router.push(PATHS.CRM.CUSTOMER_DETAIL(customer.id))}
                          className="focus-visible:ring-ring flex min-w-0 flex-1 cursor-pointer items-start gap-3 text-left outline-none focus-visible:ring-2"
                        >
                          <EntityLogo
                            src={getCustomerLogoUrl(customer.id, customer.logoFileId)}
                            alt={customer.name}
                            fallbackIcon={Building2}
                            size="md"
                            className="mt-0.5"
                          />
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <h3 className="text-foreground text-base leading-snug font-bold tracking-tight">
                              {customer.name}
                            </h3>
                            <TruncatedText
                              text={
                                [
                                  customer.isDigitalTransformation ? customer.provinceName : null,
                                  formatIndustryNames(customer),
                                  formatUserDisplayName({
                                    fullName: customer.ownerName,
                                    salutation: customer.ownerSalutation,
                                  }),
                                ]
                                  .filter(Boolean)
                                  .join(" · ") || "—"
                              }
                              lines={1}
                              className="text-muted-foreground text-xs"
                            />
                          </div>
                        </button>
                        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 @min-[28rem]:flex-col @min-[28rem]:items-end">
                          <StatusBadge tone={resolveCustomerStatusTone(customer.status)}>
                            {customer.status === "ACTIVE" ||
                            customer.status === "DRAFT" ||
                            customer.status === "INACTIVE"
                              ? t(`customers.statusOptions.${customer.status}`)
                              : customer.status}
                          </StatusBadge>
                          <div className="flex flex-wrap justify-end gap-2">
                            <Can policy="CrmCustomer.Update">
                              <AppButton
                                size="sm"
                                variant="outline"
                                loading={editLoadingId === customer.id}
                                onClick={() => void openEdit(customer.id)}
                              >
                                <Pencil className="size-3.5" aria-hidden />
                                {tCommon("edit")}
                              </AppButton>
                            </Can>
                            <Can policy="Partner.Delete">
                              <AppButton
                                size="sm"
                                variant="outline"
                                onClick={() => requestDelete(customer)}
                              >
                                <Trash2 className="size-3.5" aria-hidden />
                                {tCommon("delete")}
                              </AppButton>
                            </Can>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => router.push(PATHS.CRM.CUSTOMER_DETAIL(customer.id))}
                        className="focus-visible:ring-ring w-full cursor-pointer space-y-3 text-left outline-none focus-visible:ring-2"
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-muted-foreground text-xs font-medium">
                            {t("customers.fields.totalRevenue")}
                          </span>
                          <span className="text-foreground text-2xl font-extrabold tracking-tight tabular-nums">
                            {formatVndCompact(customer.totalRevenue)}
                          </span>
                        </div>

                        <dl className="border-border/70 grid grid-cols-3 gap-3 border-t pt-3 text-xs">
                          <div className="space-y-0.5">
                            <dt className="text-muted-foreground inline-flex items-center gap-1">
                              <FolderKanban className="text-primary size-3.5" aria-hidden />
                              {t("customers.fields.projects")}
                            </dt>
                            <dd className="text-foreground text-sm font-semibold tabular-nums">
                              {formatNumber(customer.projectCount)}
                            </dd>
                          </div>
                          <div className="space-y-0.5">
                            <dt className="text-muted-foreground inline-flex items-center gap-1">
                              <Layers className="text-success size-3.5" aria-hidden />
                              {t("customers.fields.saas")}
                            </dt>
                            <dd className="text-foreground text-sm font-semibold tabular-nums">
                              {formatNumber(customer.saasProductCount)}
                            </dd>
                          </div>
                          <div className="space-y-0.5">
                            <dt className="text-muted-foreground inline-flex items-center gap-1">
                              <TrendingUp className="text-warning size-3.5" aria-hidden />
                              {t("customers.fields.openOpportunities")}
                            </dt>
                            <dd className="text-foreground text-sm font-semibold tabular-nums">
                              {formatNumber(customer.openOpportunityCount)}
                            </dd>
                          </div>
                        </dl>
                      </button>
                    </div>
                  ))}
                </section>

                <DataPagination
                  page={params.page}
                  pageSize={params.pageSize}
                  total={total}
                  onPageChange={(page) => void setParams({ page })}
                  onPageSizeChange={(pageSize) => void setParams({ pageSize, page: 1 })}
                />
              </div>
            )}
          </div>
        )}
      </div>

      <FilterDrawer
        open={filterOpen}
        onOpenChange={setFilterOpen}
        title={t("customers.filterTitle")}
        hasActiveDraft={Boolean(
          draft.status ||
          draft.industryId ||
          draft.ownerUserId ||
          draft.provinceId ||
          draft.showDraft,
        )}
        onApply={applyFilter}
        onClear={resetFilter}
      >
        <div className="space-y-5">
          <FilterSwitch
            id="customers-show-draft"
            label={t("customers.showDraft")}
            checked={draft.showDraft}
            onCheckedChange={(checked) => setDraft((prev) => ({ ...prev, showDraft: checked }))}
          />
          <FilterSelect
            label={t("customers.fields.status")}
            value={draft.status}
            onChange={(val) => setDraft((prev) => ({ ...prev, status: val }))}
            allLabel={t("common.all")}
            options={[
              { value: "ACTIVE", label: t("customers.statusOptions.ACTIVE") },
              { value: "DRAFT", label: t("customers.statusOptions.DRAFT") },
              { value: "INACTIVE", label: t("customers.statusOptions.INACTIVE") },
            ]}
          />
          {provinces.length > 0 && (
            <FilterSelect
              label={t("customers.fields.province")}
              value={draft.provinceId}
              onChange={(val) => setDraft((prev) => ({ ...prev, provinceId: val }))}
              allLabel={t("common.all")}
              options={provinces.map((item) => ({ value: String(item.id), label: item.name }))}
            />
          )}
          {industries.length > 0 && (
            <FilterSelect
              label={t("leads.fields.industry")}
              value={draft.industryId}
              onChange={(val) => setDraft((prev) => ({ ...prev, industryId: val }))}
              allLabel={t("common.all")}
              options={industries.map((item) => ({ value: String(item.id), label: item.label }))}
            />
          )}
          {owners.length > 0 && (
            <FilterSelect
              label={t("leads.fields.owner")}
              value={draft.ownerUserId}
              onChange={(val) => setDraft((prev) => ({ ...prev, ownerUserId: val }))}
              allLabel={t("common.all")}
              options={owners.map((item) => ({ value: String(item.id), label: item.label }))}
            />
          )}
        </div>
      </FilterDrawer>

      <CustomerFormDrawer
        open={Boolean(editCustomer)}
        onOpenChange={(open) => {
          if (!open) setEditCustomer(null);
        }}
        customer={editCustomer}
        onSaved={() => void portfolioQuery.refetch()}
      />
    </SettingsSectionPage>
  );
};
