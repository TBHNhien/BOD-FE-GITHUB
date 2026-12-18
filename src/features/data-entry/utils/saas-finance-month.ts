import type { SaasContract, SaasPaymentSchedule } from "../services/saas-finance.service";

export interface SaasContractSchedules {
  contract: SaasContract;
  schedules: SaasPaymentSchedule[];
}

/** Filter by due date and receipt date separately; monetary totals remain BE-owned. */
export const selectSaasFinanceMonth = (data: SaasContractSchedules[], month: string) => {
  const schedules = data
    .flatMap(({ contract, schedules }) =>
      schedules
        .filter((schedule) => schedule.dueDate.startsWith(`${month}-`))
        .map((schedule) => ({ contract, schedule })),
    )
    .sort(
      (a, b) =>
        a.schedule.dueDate.localeCompare(b.schedule.dueDate) || a.schedule.id - b.schedule.id,
    );
  const receipts = data
    .flatMap(({ contract, schedules }) =>
      schedules.flatMap((schedule) =>
        schedule.receipts
          .filter((receipt) => !receipt.isVoided && receipt.receivedDate.startsWith(`${month}-`))
          .map((receipt) => ({ contract, schedule, receipt })),
      ),
    )
    .sort(
      (a, b) =>
        a.receipt.receivedDate.localeCompare(b.receipt.receivedDate) || a.receipt.id - b.receipt.id,
    );
  return { schedules, receipts };
};
