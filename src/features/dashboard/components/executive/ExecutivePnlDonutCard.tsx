"use client";

import { useState } from "react";
import { Info, Scale } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppTooltip, SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatBillionVnd, formatDecimal, formatVndCurrency } from "@/shared/utils/format.utils";

export interface PnlOverviewFigures {
  revenueBillion: number;
  /** Tổng giá vốn (COGS) = toàn bộ chi phí doanh nghiệp (Nhân sự + Hạ tầng & TB + Vận hành + Khác). */
  cogsBillion: number;
  personnelBillion: number;
  infraBillion: number;
  operationsBillion: number;
  otherCostBillion: number;
  /** LN gộp = Doanh thu − COGS (= Thuế + LN sau thuế). */
  grossProfitBillion: number | null;
  profitAfterTaxBillion: number;
  taxBillion: number;
  mock: boolean;
}

const BILLION = 1_000_000_000;

// 4 nhóm chi phí dùng đúng màu của donut "Chi Phí" (COST_GROUPS trong DashboardView) để hai biểu đồ đọc cùng một mã màu.
// Vòng trong là nhạt của nhóm con: COGS = xám đậm (cha của 4 nhóm chi phí), LN gộp = xanh dương nhạt (cha của LN sau thuế).
const COLORS = {
  // Tầng 1 (vòng trong): COGS + LN gộp = 100% Doanh thu
  cogs: "color-mix(in oklab, var(--foreground) 72%, var(--card))",
  grossProfit: "color-mix(in oklab, var(--chart-4) 55%, var(--card))",
  // Tầng 2 (vòng ngoài): 4 nhóm chi phí thuộc COGS + Thuế & LN sau thuế thuộc LN gộp
  personnel: "var(--chart-1)",
  infra: "var(--chart-3)",
  operations: "var(--chart-5)",
  otherCost: "var(--muted-foreground)",
  tax: "var(--chart-2)",
  netProfit: "var(--chart-4)",
} as const;

const CHART_SIZE = 180;
const CENTER = CHART_SIZE / 2;
const INNER_RADIUS = 50;
const INNER_THICKNESS = 22;
const OUTER_RADIUS = 74;
const OUTER_THICKNESS = 20;

interface RingSlice {
  key: string;
  label: string;
  value: number;
  color: string;
  ring: "inner" | "outer";
}

const buildArcs = (slices: readonly RingSlice[], radius: number) => {
  const circumference = 2 * Math.PI * radius;
  const total = slices.reduce((sum, s) => sum + Math.max(0, s.value), 0);
  const arcs = slices.reduce<(RingSlice & { length: number; offset: number; fraction: number })[]>(
    (acc, s) => {
      const positive = Math.max(0, s.value);
      const fraction = total > 0 ? positive / total : 0;
      const length = fraction * circumference;
      const offset = acc.reduce((sum, a) => sum + a.length, 0);
      return [...acc, { ...s, length, offset, fraction }];
    },
    [],
  );
  return { circumference, total, arcs };
};

/**
 * Chart 1 Tài chính — Tổng Quan P&L (Sunburst 2 tầng):
 * - Tâm vòng = Tổng Doanh thu (100%).
 * - Tầng 1 (vòng trong): COGS (toàn bộ chi phí doanh nghiệp) + LN gộp = 100% Doanh thu.
 * - Tầng 2 (vòng ngoài): Nhân sự · Hạ tầng & TB · Vận hành · Chi phí khác · Thuế · LN sau thuế = 100% Doanh thu.
 * - Hover vào bất kỳ lát nào trên chart hoặc dòng legend đều hiện tooltip nổi sắc nét kèm số tiền chi tiết & %.
 */
export const ExecutivePnlDonutCard = ({
  figures,
  className,
}: {
  figures: PnlOverviewFigures;
  className?: string;
}) => {
  const t = useTranslations("overview.executive.pnlOverview");
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  const {
    revenueBillion,
    cogsBillion,
    personnelBillion,
    infraBillion,
    operationsBillion,
    otherCostBillion,
    grossProfitBillion,
    profitAfterTaxBillion,
    taxBillion,
    mock,
  } = figures;

  const hasData = revenueBillion > 0 || cogsBillion > 0;
  const pctOfRev = (val: number) =>
    revenueBillion > 0 ? `${Math.round((val / revenueBillion) * 100)}%` : "0%";
  const precisePctOfRev = (val: number) =>
    revenueBillion > 0 ? `${formatDecimal((val / revenueBillion) * 100)}%` : "0,0%";

  const innerSlices: RingSlice[] = [
    { key: "cogs", label: t("cogs"), value: cogsBillion, color: COLORS.cogs, ring: "inner" },
    {
      key: "gross",
      label: t("grossProfit"),
      value: grossProfitBillion ?? 0,
      color: COLORS.grossProfit,
      ring: "inner",
    },
  ];

  const outerSlices: RingSlice[] = [
    {
      key: "personnel",
      label: t("personnel"),
      value: personnelBillion,
      color: COLORS.personnel,
      ring: "outer",
    },
    { key: "infra", label: t("infra"), value: infraBillion, color: COLORS.infra, ring: "outer" },
    {
      key: "operations",
      label: t("operations"),
      value: operationsBillion,
      color: COLORS.operations,
      ring: "outer",
    },
    {
      key: "otherCost",
      label: t("otherCost"),
      value: otherCostBillion,
      color: COLORS.otherCost,
      ring: "outer",
    },
    { key: "tax", label: t("tax"), value: taxBillion, color: COLORS.tax, ring: "outer" },
    {
      key: "eat",
      label: t("profitAfterTax"),
      value: profitAfterTaxBillion,
      color: COLORS.netProfit,
      ring: "outer",
    },
  ];

  const innerRing = buildArcs(innerSlices, INNER_RADIUS);
  const outerRing = buildArcs(outerSlices, OUTER_RADIUS);

  const allSlices = [...innerSlices, ...outerSlices];
  const hoveredSlice = hoveredKey ? (allSlices.find((s) => s.key === hoveredKey) ?? null) : null;

  const holeInsetPercent =
    ((CHART_SIZE - (INNER_RADIUS - INNER_THICKNESS / 2) * 2) / 2 / CHART_SIZE) * 100;

  return (
    <SectionCard mock={mock} centerBody titleIcon={Scale} title={t("title")} className={className}>
      <div className="@container space-y-3.5">
        {/* Khối trên: Biểu đồ 2 tầng bên trái + Chú giải Vòng ngoài bên phải */}
        <div className="flex flex-col items-center justify-center gap-4 @min-[20rem]:flex-row @min-[20rem]:gap-4 @min-[26rem]:gap-5">
          {/* Biểu đồ Sunburst 2 vòng đồng tâm kèm tooltip nổi khi hover */}
          <div
            className="@container relative w-44 shrink-0 @min-[20rem]:w-[44%] @min-[20rem]:max-w-44 @min-[20rem]:min-w-32 @min-[20rem]:shrink"
            style={{ aspectRatio: "1 / 1" }}
            onMouseLeave={() => setHoveredKey(null)}
          >
            {Boolean(hoveredSlice) && (
              <div
                role="tooltip"
                className="border-border bg-popover text-popover-foreground pointer-events-none absolute -top-2 left-1/2 z-20 -translate-x-1/2 -translate-y-full rounded-xl border px-3 py-1.5 text-xs whitespace-nowrap shadow-lg"
              >
                <div className="flex items-center gap-1.5">
                  <span
                    aria-hidden
                    className="size-2.5 shrink-0 rounded-xs"
                    style={{ backgroundColor: hoveredSlice!.color }}
                  />
                  <span className="font-semibold">{hoveredSlice!.label}</span>
                </div>
                <p className="mt-0.5 font-bold tabular-nums">
                  {formatVndCurrency(hoveredSlice!.value * BILLION)}
                  <span className="text-muted-foreground ml-1.5 font-normal">
                    ({precisePctOfRev(hoveredSlice!.value)})
                  </span>
                </p>
              </div>
            )}

            <svg
              viewBox={`0 0 ${CHART_SIZE} ${CHART_SIZE}`}
              width="100%"
              height="100%"
              role="img"
              aria-label={t("title")}
              className="-rotate-90"
            >
              {/* Nền 2 vòng khi chưa có dữ liệu */}
              <circle
                cx={CENTER}
                cy={CENTER}
                r={INNER_RADIUS}
                fill="none"
                stroke="var(--muted)"
                strokeWidth={INNER_THICKNESS}
              />
              <circle
                cx={CENTER}
                cy={CENTER}
                r={OUTER_RADIUS}
                fill="none"
                stroke="var(--muted)"
                strokeWidth={OUTER_THICKNESS}
                opacity={0.55}
              />

              {/* Tầng 1 — Vòng trong: COGS + LN gộp */}
              {hasData &&
                innerRing.arcs.map((arc) => {
                  const dash = Math.max(0, arc.length - 2);
                  if (dash <= 0) return null;
                  const isActive = hoveredKey === arc.key;
                  const isDimmed = hoveredSlice?.ring === "inner" && !isActive;
                  return (
                    <circle
                      key={arc.key}
                      cx={CENTER}
                      cy={CENTER}
                      r={INNER_RADIUS}
                      fill="none"
                      stroke={arc.color}
                      strokeWidth={isActive ? INNER_THICKNESS + 2 : INNER_THICKNESS}
                      strokeDasharray={`${dash} ${innerRing.circumference - dash}`}
                      strokeDashoffset={-arc.offset}
                      opacity={isDimmed ? 0.35 : 1}
                      className="cursor-pointer transition-all duration-150"
                      onMouseEnter={() => setHoveredKey(arc.key)}
                    />
                  );
                })}

              {/* Tầng 2 — Vòng ngoài: Chi tiết COGS & LN gộp */}
              {hasData &&
                outerRing.arcs.map((arc) => {
                  const dash = Math.max(0, arc.length - 2);
                  if (dash <= 0) return null;
                  const isActive = hoveredKey === arc.key;
                  const isDimmed = hoveredSlice?.ring === "outer" && !isActive;
                  return (
                    <circle
                      key={arc.key}
                      cx={CENTER}
                      cy={CENTER}
                      r={OUTER_RADIUS}
                      fill="none"
                      stroke={arc.color}
                      strokeWidth={isActive ? OUTER_THICKNESS + 2 : OUTER_THICKNESS}
                      strokeDasharray={`${dash} ${outerRing.circumference - dash}`}
                      strokeDashoffset={-arc.offset}
                      opacity={isDimmed ? 0.35 : 1}
                      className="cursor-pointer transition-all duration-150"
                      onMouseEnter={() => setHoveredKey(arc.key)}
                    />
                  );
                })}

              {/* % trên vòng trong */}
              {hasData &&
                innerRing.arcs.map((arc) => {
                  if (arc.fraction < 0.08) return null;
                  const angle =
                    ((arc.offset + arc.length / 2) / innerRing.circumference) * 2 * Math.PI;
                  const x = CENTER + INNER_RADIUS * Math.cos(angle);
                  const y = CENTER + INNER_RADIUS * Math.sin(angle);
                  return (
                    <text
                      key={`in-${arc.key}`}
                      x={x}
                      y={y}
                      transform={`rotate(90 ${x} ${y})`}
                      pointerEvents="none"
                      textAnchor="middle"
                      dominantBaseline="central"
                      className="fill-white text-[9px] font-bold tabular-nums"
                    >
                      {Math.round(arc.fraction * 100)}%
                    </text>
                  );
                })}

              {/* % trên vòng ngoài */}
              {hasData &&
                outerRing.arcs.map((arc) => {
                  if (arc.fraction < 0.07) return null;
                  const angle =
                    ((arc.offset + arc.length / 2) / outerRing.circumference) * 2 * Math.PI;
                  const x = CENTER + OUTER_RADIUS * Math.cos(angle);
                  const y = CENTER + OUTER_RADIUS * Math.sin(angle);
                  return (
                    <text
                      key={`out-${arc.key}`}
                      x={x}
                      y={y}
                      transform={`rotate(90 ${x} ${y})`}
                      pointerEvents="none"
                      textAnchor="middle"
                      dominantBaseline="central"
                      className="fill-white text-[9px] font-bold tabular-nums"
                    >
                      {Math.round(arc.fraction * 100)}%
                    </text>
                  );
                })}
            </svg>

            <div
              className="pointer-events-none absolute flex flex-col items-center justify-center overflow-hidden text-center"
              style={{ inset: `${holeInsetPercent}%` }}
            >
              <span className="text-foreground text-[clamp(0.75rem,10cqw,1rem)] leading-tight font-extrabold tracking-tight whitespace-nowrap tabular-nums">
                {hasData ? formatBillionVnd(revenueBillion) : "—"}
              </span>
              <span className="text-muted-foreground max-w-full truncate text-[clamp(0.58rem,6.5cqw,0.7rem)] leading-tight">
                {t("revenue")}
              </span>
            </div>
          </div>

          {/* Vòng ngoài · Chi tiết (cùng hàng với biểu đồ tròn) */}
          <div className="min-w-0 flex-1 space-y-1 text-xs">
            <p className="text-muted-foreground pb-0.5 text-[10px] font-semibold tracking-wide uppercase">
              {t("outerRingTitle")}
            </p>
            {[
              {
                key: "personnel",
                label: t("personnel"),
                value: personnelBillion,
                color: COLORS.personnel,
              },
              { key: "infra", label: t("infra"), value: infraBillion, color: COLORS.infra },
              {
                key: "operations",
                label: t("operations"),
                value: operationsBillion,
                color: COLORS.operations,
              },
              {
                key: "otherCost",
                label: t("otherCost"),
                value: otherCostBillion,
                color: COLORS.otherCost,
              },
              { key: "tax", label: t("tax"), value: taxBillion, color: COLORS.tax },
            ].map((item) => (
              <div
                key={item.key}
                onMouseEnter={() => setHoveredKey(item.key)}
                onMouseLeave={() => setHoveredKey(null)}
                className={cn(
                  "-mx-1.5 flex cursor-default items-center justify-between gap-2 rounded-md px-1.5 py-0.5 transition-colors",
                  hoveredKey === item.key && "bg-muted/70",
                )}
              >
                <span className="text-foreground inline-flex min-w-0 items-center gap-1.5">
                  <span
                    aria-hidden
                    className="size-2.5 shrink-0 rounded-xs"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                <span className="text-foreground shrink-0 font-semibold tabular-nums">
                  {formatBillionVnd(item.value)}
                  <span className="text-muted-foreground ml-1 font-normal">
                    ({pctOfRev(item.value)})
                  </span>
                </span>
              </div>
            ))}
            <div
              onMouseEnter={() => setHoveredKey("eat")}
              onMouseLeave={() => setHoveredKey(null)}
              className={cn(
                "-mx-1.5 flex cursor-default items-center justify-between gap-2 rounded-md px-1.5 py-0.5 transition-colors",
                hoveredKey === "eat" && "bg-muted/70",
              )}
            >
              <span className="text-foreground inline-flex min-w-0 items-center gap-1.5 font-semibold">
                <span
                  aria-hidden
                  className="size-2.5 shrink-0 rounded-xs"
                  style={{ backgroundColor: COLORS.netProfit }}
                />
                <span className="truncate">{t("profitAfterTax")}</span>
              </span>
              <span
                className={cn(
                  "shrink-0 font-bold tabular-nums",
                  profitAfterTaxBillion < 0 ? "text-destructive" : "text-success",
                )}
              >
                {formatBillionVnd(profitAfterTaxBillion)}
                <span className="text-muted-foreground ml-1 font-normal">
                  ({pctOfRev(profitAfterTaxBillion)})
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Khối dưới: Vòng trong · 100% Doanh thu (thuần text gọn, căn giữa) */}
        <div className="border-border/80 space-y-1 border-t pt-2.5 text-center text-xs">
          <div className="flex items-center justify-center gap-1">
            <p className="text-muted-foreground text-[10px] font-semibold tracking-wide uppercase">
              {t("innerRingTitle")}
            </p>
            <AppTooltip content={t("formulaTooltip")} side="top">
              <button
                type="button"
                aria-label={t("formulaTooltip")}
                className="text-muted-foreground/80 hover:text-foreground inline-flex cursor-help items-center"
              >
                <Info className="size-3" aria-hidden />
              </button>
            </AppTooltip>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            <div
              onMouseEnter={() => setHoveredKey("cogs")}
              onMouseLeave={() => setHoveredKey(null)}
              className={cn(
                "-mx-1 inline-flex cursor-default items-center gap-1.5 rounded px-1 py-0.5 transition-colors",
                hoveredKey === "cogs" && "bg-muted/70",
              )}
            >
              <span
                aria-hidden
                className="size-2.5 shrink-0 rounded-xs"
                style={{ backgroundColor: COLORS.cogs }}
              />
              <span className="text-foreground font-medium">{t("cogs")}</span>
              <span className="text-foreground font-bold tabular-nums">
                {formatBillionVnd(cogsBillion)}
              </span>
              <span className="text-muted-foreground tabular-nums">({pctOfRev(cogsBillion)})</span>
            </div>

            <div
              onMouseEnter={() => setHoveredKey("gross")}
              onMouseLeave={() => setHoveredKey(null)}
              className={cn(
                "-mx-1 inline-flex cursor-default items-center gap-1.5 rounded px-1 py-0.5 transition-colors",
                hoveredKey === "gross" && "bg-muted/70",
              )}
            >
              <span
                aria-hidden
                className="size-2.5 shrink-0 rounded-xs"
                style={{ backgroundColor: COLORS.grossProfit }}
              />
              <span className="text-foreground font-medium">{t("grossProfit")}</span>
              <span
                className={cn(
                  "font-bold tabular-nums",
                  grossProfitBillion !== null && grossProfitBillion < 0
                    ? "text-destructive"
                    : "text-chart-4",
                )}
              >
                {grossProfitBillion !== null ? formatBillionVnd(grossProfitBillion) : "—"}
              </span>
              {grossProfitBillion !== null && (
                <span className="text-muted-foreground tabular-nums">
                  ({pctOfRev(grossProfitBillion)})
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </SectionCard>
  );
};
