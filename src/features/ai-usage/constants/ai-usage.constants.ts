import type { StatusTone } from "@/shared/components";
import type {
  AiBudgetStatus,
  AiCustomerStage,
  AiOverBudgetAction,
  AiProvider,
  AiUsagePeriod,
} from "../types/ai-usage.type";

export const AI_USAGE_PERIODS: readonly AiUsagePeriod[] = ["month", "last7Days", "last30Days"];

export const AI_CUSTOMER_STAGES: readonly AiCustomerStage[] = ["demo", "trial", "paid"];

export const AI_PROVIDERS: readonly AiProvider[] = ["OpenAI", "Anthropic", "Google"];

export const AI_OVER_BUDGET_ACTIONS: readonly AiOverBudgetAction[] = [
  "alertOnly",
  "downgradeModel",
  "requireApproval",
  "blockRequests",
];

export const AI_BUDGET_STATUS_TONE: Record<AiBudgetStatus, StatusTone> = {
  within: "success",
  near: "warning",
  over: "danger",
  noBudget: "neutral",
  unused: "neutral",
};

/** Thang xanh tuần tự: Demo nhạt → Chính thức đậm (khác nhau về độ sáng, không chỉ sắc độ). */
export const AI_STAGE_COLOR_CLASS: Record<AiCustomerStage, string> = {
  demo: "bg-primary/25",
  trial: "bg-(--chart-1)",
  paid: "bg-accent-foreground",
};

/** Ngưỡng tô màu thanh mức dùng ngân sách/hạn mức. */
export const AI_BUDGET_NEAR_PERCENT = 80;
