"use client";

import type { ComponentType } from "react";
import {
  CircleDollarSign,
  Cog,
  Cpu,
  Database,
  FolderKanban,
  Gem,
  Package,
  UsersRound,
  type LucideProps,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import type { StrategyMapLayer } from "../../types/strategy.type";

const NODE_ICON_MAP: Record<string, ComponentType<LucideProps>> = {
  revenue: CircleDollarSign,
  retain: UsersRound,
  ltv: Gem,
  delivery: FolderKanban,
  "saas-ops": Package,
  "ai-commercial": Cpu,
  people: UsersRound,
  tech: Cog,
  data: Database,
};

const COLS_CLASS: Record<number, string> = {
  1: "sm:grid-cols-1 sm:mx-auto sm:w-3/4",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
};

/** "Tài chính (Tăng trưởng)" → tên tầng + phụ đề để hiển thị 2 dòng như thiết kế. */
const splitLayerLabel = (label: string): { name: string; sub?: string } => {
  const match = /^(.*?)\s*\((.*)\)$/.exec(label);
  return match ? { name: match[1], sub: match[2] } : { name: label };
};

/** Mũi tên nhân quả đi lên: thân dài + đầu mũi tên, màu đậm (token success). */
const CausalArrow = () => (
  <svg viewBox="0 0 16 40" aria-hidden className="text-success mx-auto h-9 w-4">
    <line
      x1="8"
      y1="38"
      x2="8"
      y2="8"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <polygon points="8,0 15,12 1,12" fill="currentColor" />
  </svg>
);

interface StrategyMapProps {
  layers: StrategyMapLayer[];
}

/** 4 tầng từ Tài chính (trên) xuống Năng lực (dưới); mũi tên chỉ chiều nhân quả đi lên. */
export const StrategyMap = ({ layers }: StrategyMapProps) => {
  const t = useTranslations("overview.strategy");

  return (
    <SectionCard
      mock
      titlePill="primary"
      title={t("mapTitle")}
      subtitle={t("mapSubtitle")}
      className="lg:col-span-7"
    >
      <ol className="space-y-2">
        {layers.map((layer, idx) => {
          const { name, sub } = splitLayerLabel(layer.label);
          return (
            <li key={layer.key} className="space-y-2">
              {idx > 0 && <CausalArrow />}
              <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-[8.5rem_1fr]">
                <p className="bg-success text-primary-foreground rounded-full px-3 py-2 text-center text-xs leading-snug font-bold shadow-2xs">
                  {name}
                  {Boolean(sub) && <span className="block font-medium">({sub})</span>}
                </p>
                <ul
                  className={cn(
                    "grid grid-cols-1 gap-2",
                    COLS_CLASS[layer.nodes.length] ?? "sm:grid-cols-3",
                  )}
                >
                  {layer.nodes.map((node) => {
                    const Icon = NODE_ICON_MAP[node.key] ?? Package;
                    return (
                      <li
                        key={node.key}
                        className={cn(
                          "flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-center text-xs leading-snug font-medium",
                          idx === 0
                            ? "bg-warning/35 text-foreground"
                            : "bg-success/25 text-foreground",
                        )}
                      >
                        <Icon aria-hidden className="text-success size-4 shrink-0" />
                        {node.label}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </SectionCard>
  );
};
