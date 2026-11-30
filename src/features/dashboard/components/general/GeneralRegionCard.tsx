"use client";

import { Globe } from "lucide-react";
import { useTranslations } from "next-intl";
import { ProgressBar, SectionCard } from "@/shared/components";
import { formatNumber } from "@/shared/utils/format.utils";
import type { GeneralCountShare, GeneralRegionCode } from "../../types/general.type";
import { MAP_REGION_COLOR, VietnamMap, type MapRegionCode } from "./VietnamMap";

interface GeneralRegionCardProps {
  regions: readonly GeneralCountShare<GeneralRegionCode>[];
  className?: string;
}

/** Bản đồ Việt Nam + danh sách khu vực (mock): số khách hàng, tỷ trọng, thanh tiến độ. */
export const GeneralRegionCard = ({ regions, className }: GeneralRegionCardProps) => {
  const t = useTranslations("overview.general.regions");
  const total = regions.reduce((sum, row) => sum + row.count, 0);
  const countOf = (code: GeneralRegionCode) => regions.find((row) => row.code === code)?.count ?? 0;

  return (
    <SectionCard mock title={t("title")} subtitle={t("subtitle")} className={className}>
      <div className="@container">
        <div className="grid grid-cols-1 items-center gap-5 @md:grid-cols-[minmax(0,250px)_1fr]">
          <div className="mx-auto w-full max-w-[250px]">
            <VietnamMap
              ariaLabel={t("mapAria")}
              paracelLabel={t("paracel")}
              spratlyLabel={t("spratly")}
              counts={{
                north: countOf("north"),
                central: countOf("central"),
                south: countOf("south"),
              }}
            />
          </div>

          <ul className="divide-border/70 divide-y">
            {regions.map((row) => {
              const percent = total > 0 ? Math.round((row.count / total) * 100) : 0;
              const color =
                row.code === "abroad" ? undefined : MAP_REGION_COLOR[row.code as MapRegionCode];
              return (
                <li key={row.code} className="space-y-1.5 py-3 first:pt-0">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-foreground inline-flex items-center gap-2">
                      {color ? (
                        <span
                          className="size-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: color }}
                        />
                      ) : (
                        <Globe className="text-muted-foreground size-3.5 shrink-0" />
                      )}
                      {t(row.code)}
                    </span>
                    <span className="text-foreground font-semibold tabular-nums">
                      {formatNumber(row.count)}
                      <span className="text-muted-foreground ml-1.5 text-xs font-medium">
                        ({percent}%)
                      </span>
                    </span>
                  </div>
                  <ProgressBar value={percent} ariaLabel={t(row.code)} />
                </li>
              );
            })}
            <li className="flex items-center justify-between pt-3 text-sm font-bold">
              <span className="text-foreground">{t("total")}</span>
              <span className="text-foreground tabular-nums">{formatNumber(total)}</span>
            </li>
          </ul>
        </div>
      </div>
    </SectionCard>
  );
};
