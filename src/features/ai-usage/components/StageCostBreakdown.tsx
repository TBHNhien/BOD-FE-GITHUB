"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/shared/utils/cn";
import { AI_STAGE_COLOR_CLASS } from "../constants/ai-usage.constants";
import type { AiCustomerStage, AiStageCost } from "../types/ai-usage.type";
import { formatUsd, formatWholePercent } from "../utils/ai-usage.format";
import { StageDot } from "./AiBadges";

const DISPLAY_ORDER: readonly AiCustomerStage[] = ["paid", "trial", "demo"];
const BAR_ORDER: readonly AiCustomerStage[] = ["demo", "trial", "paid"];

/** Chi phí theo giai đoạn khách hàng; Demo + Trial là chi phí AI chưa tạo doanh thu. */
export const StageCostBreakdown = ({ costByStage }: { costByStage: AiStageCost }) => {
  const t = useTranslations("ai.stageBreakdown");
  const tStages = useTranslations("ai.stages");
  const total = costByStage.demo + costByStage.trial + costByStage.paid;
  const share = (stage: AiCustomerStage) => (total > 0 ? (costByStage[stage] / total) * 100 : 0);

  return (
    <div>
      <h3 className="text-foreground text-sm font-bold tracking-tight">{t("title")}</h3>
      <div
        className="bg-muted mt-3 flex h-3 w-full overflow-hidden rounded-full"
        role="img"
        aria-label={t("title")}
      >
        {BAR_ORDER.map((stage) => (
          <span
            key={stage}
            className={cn("h-full", AI_STAGE_COLOR_CLASS[stage])}
            style={{ width: `${share(stage)}%` }}
          />
        ))}
      </div>

      <ul className="divide-border/70 mt-3 divide-y">
        {DISPLAY_ORDER.map((stage) => (
          <li key={stage} className="flex items-center gap-2.5 py-2 text-sm tabular-nums">
            <StageDot stage={stage} />
            <span className="text-foreground flex-1">{tStages(stage)}</span>
            <span className="text-foreground font-semibold">{formatUsd(costByStage[stage])}</span>
            <span className="text-muted-foreground w-11 text-right text-xs">
              {formatWholePercent(share(stage))}
            </span>
          </li>
        ))}
      </ul>

      <p className="text-muted-foreground mt-2 text-xs leading-relaxed tabular-nums">
        {t("nonRevenueNote", { value: formatUsd(costByStage.demo + costByStage.trial) })}
      </p>
    </div>
  );
};
