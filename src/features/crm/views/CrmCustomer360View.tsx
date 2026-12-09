"use client";

import { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  FolderKanban,
  Layers,
  Pencil,
  Plus,
  TrendingUp,
  UserPlus,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsStringLiteral, useQueryState } from "nuqs";
import { Can } from "@/shared/auth/Can";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  DetailFormSkeleton,
  ErrorState,
  Page,
  ProgressBar,
  SectionCard,
  StatusBadge,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import {
  CRM_LEAD_STATUS_TONE,
  CRM_NEED_TYPE_TONE,
  CRM_OPPORTUNITY_TYPE_TONE,
  CRM_STAGE_TONE,
  normalizeLeadNeedType,
  resolveCustomerStatusTone,
} from "../constants/crm.constants";
import { CrmKeyValueList, CrmKpiCard, CrmMissingRecord, formatCrmDate } from "../components/crm-ui";
import { CrossSellDrawer } from "../components/CrossSellDrawer";
import { CustomerFormDrawer } from "../components/CustomerFormDrawer";
import { crmQueries } from "../queries/crm.queries";

const CUSTOMER_TABS = ["profile", "projects", "saas", "opportunities", "leads"] as const;
type CustomerTab = (typeof CUSTOMER_TABS)[number];

const isCustomerTab = (value: string): value is CustomerTab =>
  (CUSTOMER_TABS as readonly string[]).includes(value);

export const CrmCustomer360View = ({ id }: { id: string }) => {
  const t = useTranslations("crm");
  const tCommon = useTranslations("common");
  const { can } = usePermissions();
  const [crossSellOpen, setCrossSellOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  const [activeTab, setActiveTab] = useQueryState(
    "tab",
    parseAsStringLiteral(CUSTOMER_TABS)
      .withDefault("profile")
      .withOptions({ history: "replace", clearOnDefault: true }),
  );

  const detailQuery = useQuery(crmQueries.customer360(id));
  const customer = detailQuery.data;

  const canReadList = can("CrmCustomer.ReadAll");
  const breadcrumb = [
    ...(can("CrmAnalytics.FunnelRead")
      ? [{ label: t("breadcrumbRoot"), href: PATHS.CRM.ROOT }]
      : []),
    ...(canReadList ? [{ label: t("subNav.customers"), href: PATHS.CRM.CUSTOMERS }] : []),
    { label: customer ? `${customer.code} — ${customer.name}` : id },
  ];

  if (detailQuery.isLoading) {
    return (
      <Page title={t("customers.detailTitle")} titleIcon={Building2} breadcrumb={breadcrumb}>
        <DetailFormSkeleton />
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
      subtitle={`${customer.code} · ${customer.industryName || "—"}`}
      titleIcon={Building2}
      breadcrumb={breadcrumb}
      actions={
        <div className="flex flex-wrap items-center gap-2.5">
          <Can policy="CrmCustomer.Update">
            <AppButton variant="outline" onClick={() => setEditOpen(true)}>
              <Pencil className="size-4" aria-hidden />
              {tCommon("edit")}
            </AppButton>
          </Can>
          <Can policy="CrmOpportunity.Create">
            <AppButton variant="default" onClick={() => setCrossSellOpen(true)}>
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
            value={formatVndCurrency(customer.revenueSummary.totalRevenue)}
          />
          <CrmKpiCard
            label={t("customers.revenue.projectContract")}
            value={formatVndCurrency(customer.revenueSummary.projectContractRevenue)}
          />
          <CrmKpiCard
            label={t("customers.revenue.nonProjectWon")}
            value={formatVndCurrency(customer.revenueSummary.nonProjectWonValue)}
          />
          <CrmKpiCard
            label={t("customers.revenue.openPipeline")}
            value={formatVndCurrency(customer.revenueSummary.openPipelineValue)}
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
              {t("customers.tabs.saas", { count: customer.saasProducts.length })}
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

          <TabsContent value="profile" className="mt-6">
            <SectionCard title={t("customers.profileSection")} titleIcon={Building2}>
              <CrmKeyValueList
                rows={[
                  { label: t("leads.fields.code"), value: customer.code },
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
                  { label: t("customers.fields.partnerType"), value: customer.partnerType || "—" },
                  ...(customer.isDigitalTransformation
                    ? [
                        {
                          label: t("customers.fields.province"),
                          value: customer.provinceName || "—",
                        },
                      ]
                    : []),
                  { label: t("customers.fields.taxCode"), value: customer.taxCode || "—" },
                  { label: t("leads.fields.contactName"), value: customer.contactName || "—" },
                  { label: t("leads.fields.email"), value: customer.email || "—" },
                  { label: t("leads.fields.phone"), value: customer.phone || "—" },
                  { label: t("customers.fields.address"), value: customer.address || "—" },
                  { label: t("leads.fields.industry"), value: customer.industryName || "—" },
                  { label: t("leads.fields.owner"), value: customer.ownerName || "—" },
                  {
                    label: t("customers.fields.onboardedDate"),
                    value: formatCrmDate(customer.onboardedDate),
                  },
                ]}
              />
            </SectionCard>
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
                            {proj.code} · {formatCrmDate(proj.startDate)} →{" "}
                            {formatCrmDate(proj.plannedEndDate)}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-foreground text-sm font-extrabold tabular-nums">
                            {formatVndCurrency(proj.contractRevenue)}
                          </span>
                          <StatusBadge tone="info">{proj.status}</StatusBadge>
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
            <SectionCard title={t("customers.saasSection")} titleIcon={Layers}>
              {customer.saasProducts.length === 0 ? (
                <p className="text-muted-foreground text-sm">{t("customers.emptySaas")}</p>
              ) : (
                <ul className="divide-border divide-y">
                  {customer.saasProducts.map((prod) => (
                    <li
                      key={prod.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <div className="min-w-0 space-y-0.5">
                        {can("Product.Read") ? (
                          <Link
                            href={PATHS.PRODUCTS.DETAIL(prod.id)}
                            className="text-foreground hover:text-primary inline-flex items-center gap-1 text-sm font-bold"
                          >
                            {prod.name}
                            <ArrowRight className="size-3.5" aria-hidden />
                          </Link>
                        ) : (
                          <p className="text-foreground text-sm font-bold">{prod.name}</p>
                        )}
                        <p className="text-muted-foreground text-xs">
                          {[prod.code, prod.pricingModel, prod.relationType]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      </div>
                      <StatusBadge tone="success">{prod.status}</StatusBadge>
                    </li>
                  ))}
                </ul>
              )}
            </SectionCard>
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
                            href={PATHS.CRM.OPPORTUNITY_DETAIL(opty.id)}
                            className="text-foreground hover:text-primary inline-flex items-center gap-1 text-sm font-bold"
                          >
                            {opty.name}
                            <ArrowRight className="size-3.5" aria-hidden />
                          </Link>
                        ) : (
                          <p className="text-foreground text-sm font-bold">{opty.name}</p>
                        )}
                        <p className="text-muted-foreground font-mono text-xs">{opty.code}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-foreground text-sm font-extrabold tabular-nums">
                          {formatVndCurrency(opty.expectedValue)}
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
                        <StatusBadge tone={CRM_STAGE_TONE[opty.stage]}>
                          {opty.stageLabel || t(`enums.stage.${opty.stage}`)}
                        </StatusBadge>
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
                            href={PATHS.CRM.LEAD_DETAIL(lead.id)}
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
                          {lead.code} ·{" "}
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
                      <StatusBadge tone={CRM_LEAD_STATUS_TONE[lead.status]}>
                        {t(`enums.leadStatus.${lead.status}`)}
                      </StatusBadge>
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
      <CustomerFormDrawer
        open={editOpen}
        onOpenChange={setEditOpen}
        customer={customer}
        onSaved={() => void detailQuery.refetch()}
      />
    </Page>
  );
};
