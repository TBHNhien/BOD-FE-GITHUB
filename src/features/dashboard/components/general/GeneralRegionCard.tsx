"use client";

import { Building2, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import type { GeneralCountShare, GeneralRegionCode } from "../../types/general.type";
import { MAP_REGION_COLOR, VietnamMap, type MapRegionCode } from "./VietnamMap";

interface GeneralRegionCardProps {
  regions: readonly GeneralCountShare<GeneralRegionCode>[];
  className?: string;
}

const ROW_GRID = "grid grid-cols-[minmax(0,1fr)_3rem_4rem] items-center gap-2";

/** Bản đồ Việt Nam + bảng khu vực (mock): Khu vực | Số KH | Tỷ lệ, dòng Tổng 100%. */
export const GeneralRegionCard = ({ regions, className }: GeneralRegionCardProps) => {
  const t = useTranslations("overview.general.regions");
  const total = regions.reduce((sum, row) => sum + row.count, 0);
  const countOf = (code: GeneralRegionCode) => regions.find((row) => row.code === code)?.count ?? 0;
  const shareOf = (count: number) => (total > 0 ? (count / total) * 100 : 0);

  return (
    <SectionCard mock title={t("title")} subtitle={t("subtitle")} className={className}>
      <div className="@container">
        <div className="grid grid-cols-1 items-center gap-5 @md:grid-cols-[minmax(0,230px)_1fr]">
          <div className="mx-auto w-full max-w-[230px]">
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

          <div className="text-sm">
            <div
              className={`${ROW_GRID} text-muted-foreground border-border border-b pb-2 text-xs font-semibold`}
            >
              <span>{t("colRegion")}</span>
              <span className="text-right">{t("colCustomers")}</span>
              <span className="text-right">{t("colShare")}</span>
            </div>
            <ul className="divide-border/70 divide-y">
              {regions.map((row) => (
                <li key={row.code} className={`${ROW_GRID} py-2.5`}>
                  <span className="text-foreground inline-flex min-w-0 items-center gap-2">
                    {row.code === "abroad" ? (
                      <Users className="text-muted-foreground size-4.5 shrink-0" />
                    ) : (
                      <Building2
                        className="size-4.5 shrink-0"
                        style={{ color: MAP_REGION_COLOR[row.code as MapRegionCode] }}
                      />
                    )}
                    {t(row.code)}
                  </span>
                  <span className="text-foreground text-right font-semibold tabular-nums">
                    {formatNumber(row.count)}
                  </span>
                  <span className="text-muted-foreground text-right text-xs font-medium tabular-nums">
                    {formatDecimal(shareOf(row.count))}%
                  </span>
                </li>
              ))}
            </ul>
            <div className={`${ROW_GRID} border-border border-t pt-2.5 font-bold`}>
              <span className="text-foreground">{t("total")}</span>
              <span className="text-foreground text-right tabular-nums">{formatNumber(total)}</span>
              <span className="text-foreground text-right text-xs tabular-nums">
                {formatNumber(Math.round(shareOf(total)))}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </SectionCard>
  );
};
