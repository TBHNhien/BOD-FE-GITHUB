"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, DetailSheet, Page, toast } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { cn } from "@/shared/utils/cn";
import { formatBillionVnd } from "@/shared/utils/format.utils";
import { useCrmBundle } from "../hooks/useCrmBundle";
import {
  CRM_CARD_CLASS,
  CrmKeyValueList,
  CrmMissingRecord,
  CrmPageSkeleton,
} from "../components/crm-ui";
import { PartnerSectionTabs } from "../components/PartnerSectionTabs";

interface CrmCustomer360ViewProps {
  id: string;
}

type TileKey = "contracts" | "projects" | "saas" | "revenue" | "support" | "crossSell";

export const CrmCustomer360View = ({ id }: CrmCustomer360ViewProps) => {
  const t = useTranslations("crmDemo");
  const router = useRouter();
  const [activeTile, setActiveTile] = useState<TileKey | null>(null);
  const { data: bundle } = useCrmBundle();

  if (!bundle) return <CrmPageSkeleton />;

  const customer = bundle.customers.find((item) => item.id === id);
  const portfolioBreadcrumb = [
    { label: t("breadcrumbRoot"), href: PATHS.CRM.ROOT },
    { label: t("subNav.customers"), href: PATHS.CRM.CUSTOMERS },
  ];

  if (!customer) {
    return (
      <Page title={t("notFound.title")} breadcrumb={portfolioBreadcrumb}>
        <CrmMissingRecord backHref={PATHS.CRM.CUSTOMERS} backLabel={t("notFound.back")} />
      </Page>
    );
  }

  const tiles: readonly {
    key: TileKey;
    title: string;
    value: string;
    caption: string;
    detail: string;
  }[] = [
    {
      key: "contracts",
      title: t("customer360.tiles.contracts"),
      value: String(customer.contracts),
      caption: t("customer360.captions.contracts"),
      detail: t("customer360.details.contracts", { count: customer.contracts }),
    },
    {
      key: "projects",
      title: t("customer360.tiles.projects"),
      value: String(customer.projects),
      caption: t("customer360.captions.projects"),
      detail: t("customer360.details.projects", { count: customer.projects }),
    },
    {
      key: "saas",
      title: t("customer360.tiles.saas"),
      value: String(customer.saasCount),
      caption: t("customer360.captions.saas"),
      detail: customer.saas,
    },
    {
      key: "revenue",
      title: t("customer360.tiles.revenue"),
      value: formatBillionVnd(customer.revenueBillion),
      caption: t("customer360.captions.revenue"),
      detail: formatBillionVnd(customer.revenueBillion),
    },
    {
      key: "support",
      title: t("customer360.tiles.support"),
      value: String(customer.supportOpen),
      caption: t("customer360.captions.support"),
      detail: t("customer360.details.support", { count: customer.supportOpen }),
    },
    {
      key: "crossSell",
      title: t("customer360.tiles.crossSell"),
      value: String(customer.crossSellCount),
      caption: t("customer360.captions.crossSell"),
      detail: customer.crossSell,
    },
  ];

  const selectedTile = tiles.find((tile) => tile.key === activeTile) ?? null;

  return (
    <Page
      title={t("customer360.title")}
      breadcrumb={[...portfolioBreadcrumb, { label: customer.company }]}
      actions={
        <>
          <AppButton
            variant="outline"
            leftIcon={<ArrowLeft className="size-4" />}
            onClick={() => router.push(PATHS.CRM.CUSTOMERS)}
          >
            {t("customer360.backToPortfolio")}
          </AppButton>
          <AppButton
            variant="default"
            leftIcon={<Sparkles className="size-4" />}
            onClick={() =>
              toast.success(t("customer360.crossSellToast", { company: customer.company }))
            }
          >
            {t("customer360.proposeCrossSell")}
          </AppButton>
        </>
      }
    >
      <div className="space-y-6">
        <PartnerSectionTabs />

        <section data-mock className={cn(CRM_CARD_CLASS, "space-y-1.5")}>
          <p className="text-muted-foreground text-xs font-medium">{t("customer360.label")}</p>
          <h2 className="text-foreground text-2xl font-bold tracking-tight">{customer.company}</h2>
          <p className="text-muted-foreground text-sm">{t("customer360.singleRecordNote")}</p>
        </section>

        <section
          aria-label={t("customer360.title")}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {tiles.map((tile) => (
            <div
              key={tile.key}
              className="border-border bg-card flex flex-col justify-between gap-4 rounded-2xl border p-5 shadow-2xs"
            >
              <div className="space-y-1.5">
                <p className="text-foreground text-sm font-semibold">{tile.title}</p>
                <p className="text-foreground text-2xl font-bold tracking-tight tabular-nums">
                  {tile.value}
                </p>
                <p className="text-muted-foreground text-xs">{tile.caption}</p>
              </div>
              <div>
                <AppButton variant="outline" size="sm" onClick={() => setActiveTile(tile.key)}>
                  {t("customer360.viewDetail")}
                </AppButton>
              </div>
            </div>
          ))}
        </section>
      </div>

      <DetailSheet
        open={selectedTile !== null}
        onOpenChange={(open) => {
          if (!open) setActiveTile(null);
        }}
        title={selectedTile ? `${customer.company} — ${selectedTile.title}` : ""}
        description={selectedTile?.caption}
      >
        {Boolean(selectedTile) && (
          <CrmKeyValueList
            rows={[
              { label: selectedTile!.title, value: selectedTile!.detail },
              { label: t("fields.sector"), value: customer.industry },
              { label: t("fields.owner"), value: customer.owner },
            ]}
          />
        )}
      </DetailSheet>
    </Page>
  );
};
