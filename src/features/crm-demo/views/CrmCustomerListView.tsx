"use client";

import { useState } from "react";
import Link from "next/link";
import { Download, Filter } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, Page, StatusBadge, TruncatedText, toast } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { formatBillionVnd } from "@/shared/utils/format.utils";
import { CRM_CUSTOMERS, CRM_FUNNEL } from "../crm-demo.data";
import { CRM_LINK_CARD_CLASS, CrmKpiCard, CrmSubNav } from "../components/crm-ui";

export const CrmCustomerListView = () => {
  const t = useTranslations("crmDemo");
  const [selectedIndustry, setSelectedIndustry] = useState<string>("all");

  const industries = Array.from(new Set(CRM_CUSTOMERS.map((item) => item.industry)));
  const visibleCustomers =
    selectedIndustry === "all"
      ? CRM_CUSTOMERS
      : CRM_CUSTOMERS.filter((item) => item.industry === selectedIndustry);

  const cycleIndustryFilter = () => {
    const options = ["all", ...industries];
    const nextIndex = (options.indexOf(selectedIndustry) + 1) % options.length;
    setSelectedIndustry(options[nextIndex] ?? "all");
  };

  return (
    <Page
      title={t("customers.title")}
      subtitle={t("customers.subtitle")}
      breadcrumb={[
        { label: t("breadcrumbRoot"), href: PATHS.CRM.ROOT },
        { label: t("subNav.customers") },
      ]}
      actions={
        <>
          <AppButton
            variant="outline"
            leftIcon={<Filter className="size-4" />}
            onClick={cycleIndustryFilter}
          >
            {selectedIndustry === "all" ? t("customers.filterByIndustry") : selectedIndustry}
          </AppButton>
          <AppButton
            variant="default"
            leftIcon={<Download className="size-4" />}
            onClick={() => toast.success(t("customers.exportToast"))}
          >
            {t("customers.exportAction")}
          </AppButton>
        </>
      }
    >
      <div className="space-y-6">
        <CrmSubNav active="customers" />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <CrmKpiCard label={t("customers.kpi.total")} value={String(CRM_FUNNEL.customers)} />
          <CrmKpiCard
            label={t("customers.kpi.revenue")}
            value={formatBillionVnd(CRM_FUNNEL.customerRevenueBillion)}
          />
          <CrmKpiCard
            label={t("customers.kpi.new")}
            value={t("customers.newValue", { count: CRM_FUNNEL.newCustomers })}
          />
        </div>

        <section
          aria-label={t("customers.title")}
          className="grid grid-cols-1 gap-4 lg:grid-cols-2"
        >
          {visibleCustomers.map((customer) => (
            <Link
              key={customer.id}
              href={PATHS.CRM.CUSTOMER_DETAIL(customer.id)}
              className={`${CRM_LINK_CARD_CLASS} space-y-4`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 space-y-0.5">
                  <TruncatedText
                    text={customer.company}
                    lines={1}
                    className="text-foreground text-base font-semibold"
                  />
                  <p className="text-muted-foreground text-xs">
                    {customer.industry} · {customer.owner}
                  </p>
                </div>
                <StatusBadge tone={customer.status === "expanding" ? "info" : "success"}>
                  {t(`customers.status.${customer.status}`)}
                </StatusBadge>
              </div>

              <dl className="grid grid-cols-2 gap-3 text-xs">
                <div className="space-y-0.5">
                  <dt className="text-muted-foreground">{t("customers.kpi.revenue")}</dt>
                  <dd className="text-foreground text-base font-bold tabular-nums">
                    {formatBillionVnd(customer.revenueBillion)}
                  </dd>
                </div>
                <div className="space-y-0.5">
                  <dt className="text-muted-foreground">{t("customers.usingLabel")}</dt>
                  <dd className="text-foreground font-medium">
                    {t("customers.usingValue", {
                      projects: customer.projects,
                      saas: customer.saas,
                    })}
                  </dd>
                </div>
              </dl>
            </Link>
          ))}
        </section>
      </div>
    </Page>
  );
};
