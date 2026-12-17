"use client";

import { useQuery } from "@tanstack/react-query";
import { Coins, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { AppButton, ErrorState, SectionCard } from "@/shared/components";
import { dataEntryQueries } from "../queries/data-entry.queries";
import { SaasFinanceFormDrawer } from "./SaasFinanceFormDrawer";

interface SaasFinanceSectionProps {
  canCreate: boolean;
}

export const SaasFinanceSection = ({ canCreate }: SaasFinanceSectionProps) => {
  const t = useTranslations("dataEntry.saasFinance");
  const [open, setOpen] = useState(false);
  const subscriptionsQuery = useQuery({ ...dataEntryQueries.subscriptions({}), enabled: open });
  const subscriptions = (subscriptionsQuery.data?.items ?? [])
    .filter(
      (record) =>
        !record.isCombo &&
        record.productId != null &&
        record.partnerId != null &&
        record.currency === "VND",
    )
    .map((record) => ({
      value: String(record.id),
      label: `${record.productName} · ${record.partnerName ?? record.customerName} · #${record.id}`,
    }));

  return (
    <SectionCard
      titleIcon={Coins}
      title={t("title")}
      headerRight={
        canCreate && (
          <AppButton size="sm" leftIcon={<Plus aria-hidden />} onClick={() => setOpen(true)}>
            {t("addTitle")}
          </AppButton>
        )
      }
    >
      {open && subscriptionsQuery.isLoading && (
        <p className="text-muted-foreground text-sm" role="status">
          {t("loading")}
        </p>
      )}
      {open && subscriptionsQuery.isError && (
        <ErrorState
          error={subscriptionsQuery.error}
          onRetry={() => void subscriptionsQuery.refetch()}
        />
      )}
      {open && subscriptionsQuery.isSuccess && (
        <SaasFinanceFormDrawer subscriptions={subscriptions} onClose={() => setOpen(false)} />
      )}
    </SectionCard>
  );
};
