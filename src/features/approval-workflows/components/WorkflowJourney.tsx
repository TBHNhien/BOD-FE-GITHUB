"use client";

import type { ReactNode } from "react";
import {
  BadgeCheck,
  CalendarDays,
  Check,
  FileCheck2,
  Flag,
  HandCoins,
  Hourglass,
  PenLine,
  Send,
  UserRound,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/utils/cn";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import { STEP_KEYS } from "../constants/workflow.constants";
import type {
  ContractApproval,
  StepStatus,
  WorkflowProcess,
  WorkflowStepKey,
} from "../types/workflow.type";
import { quotationTotal } from "../utils/workflow.utils";
import { STEP_ICONS } from "./WorkflowStepper";

const CIRCLE_TONE: Record<StepStatus, string> = {
  done: "border-success bg-success text-white",
  in_progress: "border-primary bg-brand-soft text-primary",
  pending: "border-border bg-card text-muted-foreground",
};

const APPROVAL_ICON: Record<ContractApproval, { icon: LucideIcon; tone: string }> = {
  draft: { icon: PenLine, tone: "text-primary" },
  pending: { icon: Hourglass, tone: "text-warning" },
  approved: { icon: BadgeCheck, tone: "text-success" },
  rejected: { icon: XCircle, tone: "text-destructive" },
};

const shortDate = (iso: string) =>
  iso ? new Date(iso).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" }) : "";

const Fact = ({
  icon: Icon,
  value,
  tone,
}: {
  icon: LucideIcon;
  value: ReactNode;
  tone?: string;
}) => (
  <li className="flex items-center gap-1.5">
    <Icon className={cn("size-3.5 shrink-0", tone ?? "text-muted-foreground")} />
    <span
      className={cn(
        "min-w-0 truncate",
        value ? "text-foreground font-medium" : "text-muted-foreground",
      )}
    >
      {value || "—"}
    </span>
  </li>
);

/** Thông tin chính của từng bước (icon + giá trị ngắn) để nhìn cả hành trình mà không cần mở từng bước. */
const StepFacts = ({
  process,
  stepKey,
}: {
  process: WorkflowProcess;
  stepKey: WorkflowStepKey;
}) => {
  const t = useTranslations("approvalWorkflows");

  switch (stepKey) {
    case "PROPOSAL":
      return (
        <>
          <Fact icon={CalendarDays} value={shortDate(process.proposal.receivedDate)} />
          <Fact icon={UserRound} value={process.proposal.owner} />
        </>
      );
    case "DOCUMENTS": {
      const final = process.documents.filter((d) => d.status === "final").length;
      return (
        <Fact
          icon={FileCheck2}
          tone="text-success"
          value={process.documents.length > 0 ? `${final}/${process.documents.length}` : ""}
        />
      );
    }
    case "QUOTATION": {
      const total = quotationTotal(process.quotation.items);
      return (
        <>
          <Fact icon={HandCoins} value={total > 0 ? formatVndCurrency(total) : ""} />
          <Fact icon={Send} value={shortDate(process.quotation.sentDate)} />
        </>
      );
    }
    case "CONTRACT": {
      const { icon, tone } = APPROVAL_ICON[process.contract.approvalStatus];
      return (
        <>
          <Fact icon={icon} tone={tone} value={t(`approval.${process.contract.approvalStatus}`)} />
          <Fact icon={PenLine} value={process.contract.contractNo} />
        </>
      );
    }
    case "DEPLOYMENT":
      return (
        <>
          <Fact icon={UserRound} value={process.deployment.manager} />
          <Fact icon={Flag} value={shortDate(process.deployment.plannedEndDate)} />
        </>
      );
  }
};

interface WorkflowJourneyProps {
  process: WorkflowProcess;
  selected: WorkflowStepKey;
  onSelect: (key: WorkflowStepKey) => void;
}

/**
 * Hành trình một quy trình từ bước 1 đến bước cuối: 5 cột nối nhau bằng đường kẻ (xanh khi bước trước đã xong),
 * mỗi cột có trạng thái + thông tin chính của bước. Bấm một cột để mở phần chỉnh sửa bên dưới.
 */
export const WorkflowJourney = ({ process, selected, onSelect }: WorkflowJourneyProps) => {
  const t = useTranslations("approvalWorkflows");

  return (
    <ol className="grid grid-cols-1 gap-3 md:grid-cols-5">
      {STEP_KEYS.map((key, index) => {
        const status = process.stepStatus[key];
        const Icon = STEP_ICONS[key];
        const active = key === selected;
        const previousDone = index > 0 && process.stepStatus[STEP_KEYS[index - 1]] === "done";

        return (
          <li key={key} className="relative">
            {index > 0 && (
              <span
                aria-hidden
                className={cn(
                  "absolute top-7 right-1/2 hidden h-1 w-full -translate-y-1/2 rounded-full md:block",
                  previousDone ? "bg-success" : "bg-border",
                )}
              />
            )}
            <button
              type="button"
              onClick={() => onSelect(key)}
              aria-current={active ? "step" : undefined}
              className="focus-visible:ring-ring/50 relative flex w-full flex-col items-center gap-2 rounded-2xl p-1.5 text-center outline-none focus-visible:ring-2"
            >
              <span
                className={cn(
                  "relative flex size-12 items-center justify-center rounded-full border-2 transition-transform",
                  CIRCLE_TONE[status],
                  active && "ring-primary/30 scale-110 ring-4",
                )}
              >
                {status === "in_progress" && (
                  <span
                    aria-hidden
                    className="border-primary/40 absolute -inset-1 rounded-full border motion-safe:animate-pulse"
                  />
                )}
                {status === "done" ? <Check className="size-6" /> : <Icon className="size-6" />}
              </span>
              <span
                className={cn(
                  "text-sm leading-snug",
                  active ? "text-foreground font-bold" : "text-muted-foreground font-medium",
                )}
              >
                {t(`steps.${key}.title`)}
              </span>
              <ul
                className={cn(
                  "bg-muted/50 w-full space-y-1.5 rounded-xl p-2.5 text-left text-xs",
                  active && "ring-primary/40 ring-2",
                )}
              >
                <StepFacts process={process} stepKey={key} />
              </ul>
              <span className="sr-only">{t(`stepStatus.${status}`)}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );
};
