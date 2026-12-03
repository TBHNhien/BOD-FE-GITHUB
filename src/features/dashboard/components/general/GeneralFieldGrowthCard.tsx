"use client";

import { TrendingUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { formatBillionVnd } from "@/shared/utils/format.utils";
import type { GeneralAmount, GeneralFieldCode } from "../../types/general.type";

/** MOCK: doanh thu theo lĩnh vực khách hàng (thanh ngang giảm dần, đậm → nhạt). */
export const GeneralFieldGrowthCard = ({
  items,
  className,
}: {
  items: readonly GeneralAmount<GeneralFieldCode>[];
  className?: string;
}) => {
  const t = useTranslations("overview.general.fields");
  const max = Math.max(0, ...items.map((i) => i.amountBillion ?? 0));

  return (
    <SectionCard mock titleIcon={TrendingUp} title={t("title")} className={className}>
      <ul className="space-y-3">
        {items.map((item, idx) => {
          const val = item.amountBillion;
          const widthPct = val !== null && max > 0 ? (val / max) * 100 : 0;
          return (
            <li key={item.code} className="grid grid-cols-[7.25rem_1fr_4rem] items-center gap-3">
              <span className="text-foreground text-xs leading-snug text-balance">
                {t(item.code)}
              </span>
              <span className="bg-muted h-5 overflow-hidden rounded-r-md">
                <span
                  className="block h-full rounded-r-md bg-(--chart-1)"
                  style={{
                    width: `${widthPct}%`,
                    opacity: 1 - idx * 0.14,
                  }}
                />
              </span>
              <span className="text-foreground text-right text-xs font-bold tabular-nums">
                {val !== null ? formatBillionVnd(val) : "—"}
              </span>
            </li>
          );
        })}
      </ul>
    </SectionCard>
  );
};
