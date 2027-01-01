"use client";

import { formatUserDisplayName } from "@/shared/types/user-salutation";

import { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  FolderKanban,
  Layers,
  Save,
  Plus,
  TrendingUp,
  UserPlus,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsStringLiteral, useQueryState } from "nuqs";
import { dataEntryQueries } from "@/features/data-entry";
import { CompanyContactsSection } from "@/features/partners";
import { Can } from "@/shared/auth/Can";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  EntityLogo,
  ErrorState,
  getCustomerLogoUrl,
  Page,
  ProgressBar,
  SectionCard,
  Skeleton,
  StatusBadge,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { formatVndCompact } from "@/shared/utils/format.utils";
import {
  CRM_NEED_TYPE_TONE,
  CRM_OPPORTUNITY_TYPE_TONE,
  CRM_STAGE_TONE,
  formatIndustryNames,
  normalizeCrmStage,
  normalizeLeadNeedType,
  resolveCustomerStatusTone,
} from "../constants/crm.constants";
import { CrmKeyValueList, CrmKpiCard, CrmMissingRecord, formatCrmDate } from "../components/crm-ui";
import { LeadStatusBadge } from "../components/LeadStatusBadge";
import { CrossSellDrawer } from "../components/CrossSellDrawer";
import { CustomerFormDrawer } from "../components/CustomerFormDrawer";
import { CustomerSaasSubscriptionsTab } from "../components/CustomerSaasSubscriptionsTab";
import { CrmCustomer360Skeleton } from "../components/skeletons/CrmCustomer360Skeleton";
import { crmQueries } from "../queries/crm.queries";

const CUSTOMER_TABS = ["profile", "projects", "saas", "opportunities", "leads"] as const;
type CustomerTab = (typeof CUSTOMER_TABS)[number];

const isCustomerTab = (value: string): value is CustomerTab =>
  (CUSTOMER_TABS as readonly string[]).includes(value);

export const CrmCustomer360View = ({ id }: { id: string }) => {
  const t = useTranslations("crm");
  const tCommon = useTranslations("common");
  const tProjectStatus = useTranslations("projects.status");
  // Trạng thái lạ (chưa có nhãn) hiển thị nguyên văn thay vì báo lỗi thiếu key.
  const projectStatusLabel = (value: string) =>
    tProjectStatus.has(value as never) ? tProjectStatus(value as never) : value;
  const { can } = usePermissions();
  const [crossSellOpen, setCrossSellOpen] = useState(false);
  const [profileSaving, setProfileSaving] = useState(false);

  const [activeTab, setActiveTab] = useQueryState(
    "tab",
    parseAsStringLiteral(CUSTOMER_TABS)
      .withDefault("profile")
      .withOptions({ history: "replace", clearOnDefault: true }),
  );

  const detailQuery = useQuery(crmQueries.customer360(id));
  const customer = detailQuery.data;

  const canReadSubs = can("SaasSubscription.ReadAll");
  const saasSubsQuery = useQuery({
    ...dataEntryQueries.subscriptions({ partnerId: customer?.id }),
    enabled: canReadSubs && Boolean(customer?.id),
  });
  const saasTabCount = canReadSubs
    ? (saasSubsQuery.data?.items.length ?? customer?.saasProducts.length ?? 0)
    : (customer?.saasProducts.length ?? 0);

  const canReadList = can("CrmCustomer.ReadAll");
  const breadcrumb = [
    ...(can("CrmAnalytics.FunnelRead")
      ? [{ label: t("breadcrumbRoot"), href: PATHS.CRM.ROOT }]
      : []),
    ...(canReadList ? [{ label: t("subNav.customers"), href: PATHS.CRM.CUSTOMERS }] : []),
    { label: customer?.name ?? id },
  ];

  if (detailQuery.isLoading) {
    return (
      <Page
        title={t("customers.detailTitle")}
        titleIcon={Building2}
        breadcrumb={breadcrumb}
        actions={
          <div className="flex flex-wrap items-center gap-2.5">
            {Array.from(
              {
                length: Number(can("CrmCustomer.Update")) + Number(can("CrmOpportunity.Create")),
              },
              (_, index) => (
                <Skeleton key={index} className="h-9 w-28 rounded-full" />
              ),
            )}
          </div>
        }
      >
        <CrmCustomer360Skeleton />
      </Page>
    );
  }

  if (detailQuery.error) {
    return (
      <Page title={t("customers.detailTitle")} titleIcon={Building2} breadcrumb={breadcrumb}>
        <ErrorState error={detailQuery.error} onRetry={() => void detailQuery.refetch()} />
      </Page>
    );
  }

  if (!customer) {
    return (
      <Page title={t("customers.detailTitle")} titleIcon={Building2} breadcrumb={breadcrumb}>
        <CrmMissingRecord
          backHref={canReadList ? PATHS.CRM.CUSTOMERS : undefined}
          backLabel={canReadList ? t("customers.backToList") : undefined}
        />
      </Page>
    );
  }

  const crossSellOpportunities = customer.opportunities.filter(
    (item) => item.opportunityType !== "NEW_BUSINESS",
  );

  return (
    <Page
      title={customer.name}
      titleIcon={Building2}
      breadcrumb={breadcrumb}
      actions={
        <div className="flex flex-wrap items-center gap-2.5">
          {activeTab === "profile" && (
            <Can policy="CrmCustomer.Update">
              <AppButton
                type="submit"
                form="crm-customer-form"
                variant="default"
                loading={profileSaving}
              >
                <Save className="size-4" aria-hidden />
                {tCommon("save")}
              </AppButton>
            </Can>
          )}
          <Can policy="CrmOpportunity.Create">
            <AppButton
              variant={activeTab === "profile" && can("CrmCustomer.Update") ? "outline" : "default"}
              onClick={() => setCrossSellOpen(true)}
            >
              <Plus className="size-4" aria-hidden />
              {t("customers.crossSellButton")}
            </AppButton>
          </Can>
        </div>
      }
    >
      <div className="space-y-6">
        <section
          aria-label={t("customers.revenueSummaryAria")}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          <CrmKpiCard
            label={t("customers.revenue.total")}
            value={formatVndCompact(customer.revenueSummary.totalRevenue)}
          />
          <CrmKpiCard
            label={t("customers.revenue.projectContract")}
            value={formatVndCompact(customer.revenueSummary.projectContractRevenue)}
          />
          <CrmKpiCard
            label={t("customers.revenue.nonProjectWon")}
            value={formatVndCompact(customer.revenueSummary.nonProjectWonValue)}
          />
          <CrmKpiCard
            label={t("customers.revenue.openPipeline")}
            value={formatVndCompact(customer.revenueSummary.openPipelineValue)}
            meta={t("customers.revenue.crossSellCount", { count: crossSellOpportunities.length })}
            metaTone="success"
          />
        </section>

        <Tabs
          value={activeTab}
          onValueChange={(val) => {
            if (isCustomerTab(val)) void setActiveTab(val);
          }}
        >
          <TabsList className="flex-wrap">
            <TabsTrigger value="profile" className="gap-1.5 px-3">
              <Building2 className="size-3.5" aria-hidden />
              {t("customers.tabs.profile")}
            </TabsTrigger>
            <TabsTrigger value="projects" className="gap-1.5 px-3">
              <FolderKanban className="size-3.5" aria-hidden />
              {t("customers.tabs.projects", { count: customer.projects.length })}
            </TabsTrigger>
            <TabsTrigger value="saas" className="gap-1.5 px-3">
              <Layers className="size-3.5" aria-hidden />
              {t("customers.tabs.saas", { count: saasTabCount })}
            </TabsTrigger>
            <TabsTrigger value="opportunities" className="gap-1.5 px-3">
              <BriefcaseBusiness className="size-3.5" aria-hidden />
              {t("customers.tabs.opportunities", { count: customer.opportunities.length })}
            </TabsTrigger>
            <TabsTrigger value="leads" className="gap-1.5 px-3">
              <UserPlus className="size-3.5" aria-hidden />
              {t("customers.tabs.leads", { count: customer.leads.length })}
            </TabsTrigger>
          </TabsList>

          <TabsContent
            value="profile"
            forceMount
            className="mt-6 space-y-6 data-[state=inactive]:hidden"
          >
            {can("CrmCustomer.Update") ? (
              <CustomerFormDrawer
                key={customer.id}
                presentation="inline"
                open
                customer={customer}
                onPendingChange={setProfileSaving}
              />
            ) : (
              <SectionCard title={t("customers.profileSection")} titleIcon={Building2}>
                {customer.logoFileId != null && (
                  <div className="mb-4 flex items-center gap-3">
                    <EntityLogo
                      src={getCustomerLogoUrl(customer.id, customer.logoFileId)}
                      alt={customer.name}
                      fallbackIcon={Building2}
                      size="lg"
                    />
                    <div className="min-w-0">
                      <p className="text-foreground text-sm font-bold wrap-anywhere">
                        {customer.name}
                      </p>
                    </div>
                  </div>
                )}
                <CrmKeyValueList
                  rows={[
                    {
                      label: t("customers.fields.status"),
                      value: (
                        <StatusBadge tone={resolveCustomerStatusTone(customer.status)}>
                          {customer.status === "ACTIVE" ||
                          customer.status === "DRAFT" ||
                          customer.status === "INACTIVE"
                            ? t(`customers.statusOptions.${customer.status}`)
                            : customer.status}
                        </StatusBadge>
                      ),
                    },
                    {
                      label: t("customers.fields.partnerType"),
                      value: customer.partnerType || "—",
                    },
                    ...(customer.isDigitalTransformation
                      ? [
                          {
                            label: t("customers.fields.province"),
                            value: customer.provinceName || "—",
                          },
                        ]
                      : []),
                    { label: t("customers.fields.taxCode"), value: customer.taxCode || "—" },
                    {
                      label: t("customers.fields.representativeName"),
                      value: customer.representativeName || "—",
                    },
                    { label: t("customers.fields.companyEmail"), value: customer.email || "—" },
                    { label: t("customers.fields.companyPhone"), value: customer.phone || "—" },
                    { label: t("customers.fields.address"), value: customer.address || "—" },
                    {
                      label: t("leads.fields.industry"),
                      value: formatIndustryNames(customer) || "—",
                    },
                    {
                      label: t("leads.fields.owner"),
                      value:
                        formatUserDisplayName({
                          fullName: customer.ownerName,
                          salutation: customer.ownerSalutation,
                        }) || "—",
                    },
                    {
                      label: t("customers.fields.onboardedDate"),
                      value: formatCrmDate(customer.onboardedDate),
                    },
                  ]}
                />
              </SectionCard>
            )}
            <CompanyContactsSection scope="customer" companyId={customer.id} />
          </TabsContent>

          <TabsContent value="projects" className="mt-6">
            <SectionCard title={t("customers.projectsSection")} titleIcon={FolderKanban}>
              {customer.projects.length === 0 ? (
                <p className="text-muted-foreground text-sm">{t("customers.emptyProjects")}</p>
              ) : (
                <ul className="divide-border divide-y">
                  {customer.projects.map((proj) => (
                    <li key={proj.id} className="space-y-2 py-4 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="min-w-0">
                          {can("Project.Read") ? (
                            <Link
                              href={PATHS.PROJECTS.DETAIL(proj.id)}
                              className="text-foreground hover:text-primary inline-flex items-center gap-1 text-sm font-bold"
                            >
                              {proj.name}
                              <ArrowRight className="size-3.5" aria-hidden />
                            </Link>
                          ) : (
                            <p className="text-foreground text-sm font-bold">{proj.name}</p>
                          )}
                          <p className="text-muted-foreground font-mono text-xs">
                            {formatCrmDate(proj.startDate)} → {formatCrmDate(proj.plannedEndDate)}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-foreground text-sm font-extrabold tabular-nums">
                            {formatVndCompact(proj.contractRevenue)}
                          </span>
                          <StatusBadge tone="info">{projectStatusLabel(proj.status)}</StatusBadge>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <ProgressBar
                          value={proj.progressPercent}
                          tone="success"
                          className="flex-1"
                          ariaLabel={proj.name}
                        />
                        <span className="text-muted-foreground text-xs font-semibold tabular-nums">
                          {proj.progressPercent}%
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </SectionCard>
          </TabsContent>

          <TabsContent value="saas" className="mt-6">
            <CustomerSaasSubscriptionsTab customerId={customer.id} customerName={customer.name} />
          </TabsContent>

          <TabsContent value="opportunities" className="mt-6">
            <SectionCard
              title={t("customers.opportunitiesSection")}
              titleIcon={TrendingUp}
              headerRight={
                <Can policy="CrmOpportunity.Create">
                  <AppButton variant="outline" size="sm" onClick={() => setCrossSellOpen(true)}>
                    <Plus className="size-4" aria-hidden />
                    {t("customers.crossSellButton")}
                  </AppButton>
                </Can>
              }
            >
              {customer.opportunities.length === 0 ? (
                <p className="text-muted-foreground text-sm">{t("customers.emptyOpportunities")}</p>
              ) : (
                <ul className="divide-border divide-y">
                  {customer.opportunities.map((opty) => (
                    <li
                      key={opty.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <div className="min-w-0 space-y-0.5">
                        {can("CrmOpportunity.Read") ? (
                          <Link
                            href={PATHS.OPPORTUNITIES.DETAIL(opty.id)}
                            className="text-foreground hover:text-primary inline-flex items-center gap-1 text-sm font-bold"
                          >
                            {opty.name}
                            <ArrowRight className="size-3.5" aria-hidden />
                          </Link>
                        ) : (
                          <p className="text-foreground text-sm font-bold">{opty.name}</p>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-foreground text-sm font-extrabold tabular-nums">
                          {formatVndCompact(opty.expectedValue)}
                        </span>
                        {(() => {
                          const need = normalizeLeadNeedType(opty.needDescription);
                          const needLabel =
                            opty.needDescriptionLabel ||
                            (need ? t(`enums.leadNeed.${need}`) : null);
                          return needLabel ? (
                            <StatusBadge tone={need ? CRM_NEED_TYPE_TONE[need] : "neutral"}>
                              {needLabel}
                            </StatusBadge>
                          ) : null;
                        })()}
                        <StatusBadge tone={CRM_OPPORTUNITY_TYPE_TONE[opty.opportunityType]}>
                          {t(`enums.opportunityType.${opty.opportunityType}`)}
                        </StatusBadge>
                        {(() => {
                          const stage = normalizeCrmStage(opty.stage);
                          return (
                            <StatusBadge tone={CRM_STAGE_TONE[stage]} className="whitespace-nowrap">
                              {t(`enums.stage.${stage}`)}
                            </StatusBadge>
                          );
                        })()}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </SectionCard>
          </TabsContent>

          <TabsContent value="leads" className="mt-6">
            <SectionCard title={t("customers.leadsSection")} titleIcon={UserPlus}>
              {customer.leads.length === 0 ? (
                <p className="text-muted-foreground text-sm">{t("customers.emptyLeads")}</p>
              ) : (
                <ul className="divide-border divide-y">
                  {customer.leads.map((lead) => (
                    <li
                      key={lead.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <div className="min-w-0 space-y-0.5">
                        {can("CrmLead.Read") ? (
                          <Link
                            href={PATHS.LEADS.DETAIL(lead.id)}
                            className="text-foreground hover:text-primary inline-flex items-center gap-1 text-sm font-bold"
                          >
                            {lead.name || lead.companyName}
                            <ArrowRight className="size-3.5" aria-hidden />
                          </Link>
                        ) : (
                          <p className="text-foreground text-sm font-bold">
                            {lead.name || lead.companyName}
                          </p>
                        )}
                        <p className="text-muted-foreground text-xs">
                          {(() => {
                            const normalizedNeed = normalizeLeadNeedType(lead.needDescription);
                            return (
                              lead.needDescriptionLabel ||
                              (normalizedNeed ? t(`enums.leadNeed.${normalizedNeed}`) : null) ||
                              "—"
                            );
                          })()}
                        </p>
                      </div>
                      <LeadStatusBadge
                        status={lead.status}
                        convertedOpportunityStage={lead.convertedOpportunityStage}
                      />
                    </li>
                  ))}
                </ul>
              )}
            </SectionCard>
          </TabsContent>
        </Tabs>
      </div>

      <CrossSellDrawer
        open={crossSellOpen}
        onOpenChange={setCrossSellOpen}
        customerId={customer.id}
        customerName={customer.name}
      />
    </Page>
  );
};
