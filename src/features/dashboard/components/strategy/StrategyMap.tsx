"use client";

import { ArrowUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import type { StrategyMapLayer } from "../../types/strategy.type";

interface StrategyMapProps {
  layers: StrategyMapLayer[];
}

/** 4 tầng từ Tài chính (trên) xuống Năng lực (dưới); mũi tên chỉ chiều nhân quả đi lên. */
export const StrategyMap = ({ layers }: StrategyMapProps) => {
  const t = useTranslations("overview.strategy");

  return (
    <SectionCard mock title={t("mapTitle")} subtitle={t("mapSubtitle")} className="lg:col-span-7">
      <ol className="space-y-2">
        {layers.map((layer, idx) => (
          <li key={layer.key} className="space-y-2">
            {idx > 0 && <ArrowUp aria-hidden className="text-muted-foreground mx-auto size-4" />}
            <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-[9rem_1fr]">
              <p className="text-foreground text-sm font-semibold">{layer.label}</p>
              <ul className="flex flex-wrap gap-2">
                {layer.nodes.map((node) => (
                  <li
                    key={node.key}
                    className="bg-accent text-accent-foreground flex-1 rounded-xl px-3.5 py-2.5 text-center text-xs leading-snug font-medium sm:min-w-40"
                  >
                    {node.label}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </SectionCard>
  );
};
