"use client";

import { Workflow } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { STEP_KEYS } from "../constants/workflow.constants";
import type { WorkflowProcess } from "../types/workflow.type";
import { currentStep } from "../utils/workflow.utils";
import { STEP_ICONS } from "./WorkflowStepper";

const STEP_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
] as const;

/** Mũi tên chỉ sang phải (từ md): cạnh phải nhọn, cạnh trái lõm trừ bước đầu. Màn hẹp: mũi tên chỉ xuống. */
const CHEVRON_FIRST =
  "[clip-path:polygon(0_0,100%_0,100%_calc(100%-12px),50%_100%,0_calc(100%-12px))] md:[clip-path:polygon(0_0,calc(100%-22px)_0,100%_50%,calc(100%-22px)_100%,0_100%)]";
const CHEVRON =
  "[clip-path:polygon(0_0,100%_0,100%_calc(100%-12px),50%_100%,0_calc(100%-12px))] md:[clip-path:polygon(0_0,calc(100%-22px)_0,100%_50%,calc(100%-22px)_100%,0_100%,22px_50%)]";

/**
 * Dải 5 mũi tên nối đuôi từ bước 1 → bước 5: mỗi mũi tên có icon, số hồ sơ đang ở bước đó và tên bước.
 * Bên dưới là thanh tỉ lệ cùng thứ tự. Bấm một mũi tên để lọc danh sách, bấm lại để bỏ lọc.
 */
export const PipelineSummary = ({
  processes,
  selected,
  onSelect,
}: {
  processes: readonly WorkflowProcess[];
  selected: string;
  onSelect: (step: string) => void;
}) => {
  const t = useTranslations("approvalWorkflows");
  const rows = STEP_KEYS.map((key, index) => ({
    key,
    label: t(`steps.${key}.title`),
    color: STEP_COLORS[index],
    count: processes.filter((p) => currentStep(p) === key).length,
  }));
  const total = processes.length;
  const toggle = (key: string) => onSelect(selected === key ? "" : key);

  return (
    <SectionCard mock titleIcon={Workflow} title={t("pipelineTitle")}>
      <div className="space-y-4">
        <ol className="flex flex-col gap-1 md:flex-row md:items-stretch md:gap-0">
          {rows.map((row, index) => {
            const Icon = STEP_ICONS[row.key];
            const isActive = row.key === selected;
            const dimmed = Boolean(selected) && !isActive;
            return (
              <li key={row.key} className={cn("flex md:flex-1", index > 0 && "md:-ml-3")}>
                <button
                  type="button"
                  onClick={() => toggle(row.key)}
                  aria-pressed={isActive}
                  style={{ background: row.color }}
                  className={cn(
                    "focus-visible:ring-ring/50 relative flex h-full w-full flex-col items-center justify-center gap-1 px-6 pt-4 pb-6 text-center text-white transition-opacity outline-none focus-visible:ring-2 md:px-6 md:pt-4 md:pb-4 xl:px-8 2xl:px-9",
                    index === 0 ? CHEVRON_FIRST : CHEVRON,
                    dimmed ? "opacity-35 hover:opacity-70" : "hover:opacity-90",
                  )}
                >
                  <span className="flex items-center gap-2">
                    <Icon className="size-5" />
                    <span className="text-3xl leading-none font-extrabold tabular-nums">
                      {row.count}
                    </span>
                  </span>
                  <span className="text-xs leading-snug font-semibold">{row.label}</span>
                  <span className="sr-only">
                    {index + 1}/{STEP_KEYS.length}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {total > 0 && (
          <div
            role="img"
            aria-label={t("pipelineTitle")}
            className="flex h-2.5 gap-0.5 overflow-hidden rounded-full"
          >
            {rows.map((row) =>
              row.count > 0 ? (
                <span
                  key={row.key}
                  className="h-full first:rounded-l-full last:rounded-r-full"
                  style={{ width: `${(row.count / total) * 100}%`, background: row.color }}
                />
              ) : null,
            )}
          </div>
        )}
      </div>
    </SectionCard>
  );
};
