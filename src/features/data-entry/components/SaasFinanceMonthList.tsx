"use client";

import { Banknote, CalendarDays, Coins, ReceiptText, Wallet } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, CardMetricGrid, StatusBadge } from "@/shared/components";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import type { SaasPaymentSchedule } from "../services/saas-finance.service";
import { selectSaasFinanceMonth, type SaasContractSchedules } from "../utils/saas-finance-month";

interface Props {
  data: SaasContractSchedules[];
  month: string;
  canCreate: boolean;
  onDelete?: (schedule: SaasPaymentSchedule, contractId: number) => void;
  onRecord: (selection: { subscriptionId: string; contractId: string; scheduleId: string }) => void;
}

export const SaasFinanceMonthList = ({ data, month, canCreate, onRecord, onDelete }: Props) => {
  const t = useTranslations("dataEntry.saasFinance");
  const { schedules, receipts } = selectSaasFinanceMonth(data, month);
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-foreground flex items-center gap-2 text-sm font-semibold">
          <CalendarDays aria-hidden className="text-primary size-4" />
          {t("dueInMonth", { month })}
        </h3>
        <div className="divide-border mt-4 divide-y">
          {schedules.map(({ contract, schedule }) => {
            const canRecord = canCreate && schedule.remainingAmount > 0;
            const canDelete =
              onDelete &&
              schedule.paidAmount === 0 &&
              schedule.receipts.every((receipt) => receipt.isVoided);
            return (
              <div key={schedule.id} className="@container space-y-3 py-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 space-y-1">
                    <p className="text-foreground text-sm font-semibold wrap-break-word">
                      {schedule.title}
                    </p>
                    <p className="text-muted-foreground text-xs wrap-break-word">
                      {contract.partnerName ?? "—"} · {contract.productName ?? "—"} ·{" "}
                      {t("contractId", { id: contract.id })}
                    </p>
                  </div>
                  {schedule.isOverdue && <StatusBadge tone="warning">{t("overdue")}</StatusBadge>}
                </div>
                <CardMetricGrid
                  metrics={[
                    {
                      icon: CalendarDays,
                      label: t("dueDate"),
                      value: formatDisplayDate(schedule.dueDate),
                    },
                    {
                      icon: Coins,
                      label: t("scheduleAmount"),
                      value: formatVndCurrency(schedule.amount),
                    },
                    {
                      icon: Banknote,
                      label: t("schedulePaid"),
                      value: formatVndCurrency(schedule.paidAmount),
                    },
                    {
                      icon: Wallet,
                      label: t("scheduleRemaining"),
                      value: formatVndCurrency(schedule.remainingAmount),
                    },
                  ]}
                />
                {(canRecord || canDelete) && (
                  <div className="flex flex-wrap items-center gap-2">
                    {canRecord && (
                      <AppButton
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          onRecord({
                            subscriptionId: String(contract.subscriptionId),
                            contractId: String(contract.id),
                            scheduleId: String(schedule.id),
                          })
                        }
                      >
                        {t("recordReceipt")}
                      </AppButton>
                    )}
                    {canDelete && (
                      <AppButton
                        size="sm"
                        variant="outline"
                        aria-label={t("deleteScheduleLabel", {
                          title: schedule.title,
                          contractId: contract.id,
                        })}
                        onClick={() => onDelete(schedule, contract.id)}
                      >
                        {t("deleteSchedule")}
                      </AppButton>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {!schedules.length && (
          <p role="status" className="text-muted-foreground mt-4 text-sm">
            {t("noMonthlySchedules")}
          </p>
        )}
      </div>
      <div>
        <h3 className="text-foreground flex items-center gap-2 text-sm font-semibold">
          <ReceiptText aria-hidden className="text-primary size-4" />
          {t("receiptsInMonth", { month })}
        </h3>
        <div className="divide-border mt-4 divide-y">
          {receipts.map(({ contract, schedule, receipt }) => (
            <div
              key={receipt.id}
              className="flex flex-col gap-3 py-4 sm:flex-row sm:items-start sm:justify-between"
            >
              <div className="min-w-0 space-y-1">
                <p className="text-foreground text-sm font-semibold wrap-break-word">
                  {schedule.title}
                </p>
                <p className="text-muted-foreground text-xs wrap-break-word">
                  {contract.partnerName ?? "—"} · {contract.productName ?? "—"} ·{" "}
                  {t("contractId", { id: contract.id })}
                </p>
                <p className="text-muted-foreground text-xs tabular-nums">
                  {t("receivedOn", { date: formatDisplayDate(receipt.receivedDate) })}
                </p>
              </div>
              <span className="text-foreground text-sm font-semibold tabular-nums">
                {formatVndCurrency(receipt.amount)}
              </span>
            </div>
          ))}
        </div>
        {!receipts.length && (
          <p role="status" className="text-muted-foreground mt-4 text-sm">
            {t("noMonthlyReceipts")}
          </p>
        )}
      </div>
    </div>
  );
};
