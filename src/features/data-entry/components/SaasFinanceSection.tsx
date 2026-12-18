"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Coins, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { AppButton, ErrorState, SectionCard, toast, useConfirm } from "@/shared/components";
import { handleApiResponse, unwrapApiResult } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  getSaasFinancialContracts,
  getSaasContractSchedules,
  deleteSaasPaymentSchedule,
  type SaasPaymentSchedule,
} from "../services/saas-finance.service";
import { SaasFinanceMonthList } from "./SaasFinanceMonthList";
import { SaasFinanceMonthSkeleton } from "./skeletons/DataEntrySkeleton";
import { dataEntryQueries } from "../queries/data-entry.queries";
import { SaasFinanceFormDrawer } from "./SaasFinanceFormDrawer";

interface SaasFinanceSectionProps {
  canCreate: boolean;
  canDelete: boolean;
  month: string;
}

export const SaasFinanceSection = ({ canCreate, canDelete, month }: SaasFinanceSectionProps) => {
  const t = useTranslations("dataEntry.saasFinance");
  const queryClient = useQueryClient();
  const { confirmDestructive } = useConfirm();
  const [open, setOpen] = useState(false);
  const [initialReceipt, setInitialReceipt] = useState<{
    subscriptionId: string;
    contractId: string;
    scheduleId: string;
  }>();
  const { can } = usePermissions();
  const canRead = can("SaasSubscription.ReadAll");
  const requestDelete = (schedule: SaasPaymentSchedule, contractId: number) =>
    confirmDestructive({
      title: t("deleteSchedule"),
      description: t("deleteScheduleConfirm", { title: schedule.title, contractId }),
      confirmText: t("deleteSchedule"),
      onConfirm: async () => {
        try {
          const response = await deleteSaasPaymentSchedule(schedule.id);
          handleApiResponse(response, { successMessage: t("scheduleDeleted") });
          if (response.result || response.statusCode === 409 || response.statusCode === 404) {
            await queryClient.invalidateQueries({ queryKey: ["saas-contracts"] });
          }
        } catch (error) {
          toast.error(error instanceof Error ? error.message : t("scheduleDeleteFailed"));
        }
      },
    });
  const financeQuery = useQuery({
    queryKey: ["saas-contracts", "monthly-list"],
    enabled: canRead,
    queryFn: async ({ signal }) => {
      const contracts = unwrapApiResult(await getSaasFinancialContracts({ signal }));
      return Promise.all(
        contracts
          .filter((contract) => contract.currency === "VND")
          .map(async (contract) => ({
            contract,
            schedules: unwrapApiResult(
              await getSaasContractSchedules(String(contract.id), { signal }),
            ),
          })),
      );
    },
  });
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
          <AppButton
            size="sm"
            leftIcon={<Plus aria-hidden />}
            onClick={() => {
              setInitialReceipt(undefined);
              setOpen(true);
            }}
          >
            {t("addTitle")}
          </AppButton>
        )
      }
    >
      {canRead && financeQuery.isLoading && (
        <SaasFinanceMonthSkeleton canCreate={canCreate} canDelete={canDelete} />
      )}
      {canRead && financeQuery.isError && (
        <ErrorState error={financeQuery.error} onRetry={() => void financeQuery.refetch()} />
      )}
      {canRead && financeQuery.isSuccess && (
        <SaasFinanceMonthList
          data={financeQuery.data}
          month={month}
          canCreate={canCreate}
          onDelete={canDelete ? requestDelete : undefined}
          onRecord={(selection) => {
            setInitialReceipt(selection);
            setOpen(true);
          }}
        />
      )}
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
        <SaasFinanceFormDrawer
          subscriptions={subscriptions}
          initialReceipt={initialReceipt}
          onClose={() => setOpen(false)}
        />
      )}
    </SectionCard>
  );
};
