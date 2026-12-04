"use client";

import { UsersRound } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";

export interface CustomerPillarItem {
  key: "project" | "saas" | "digitalTransformation";
  label: string;
  count: number;
  color: string;
}

const W = 640;
const H = 260;
const PAD = { left: 52, right: 20, top: 44, bottom: 40 } as const;
const PLOT_W = W - PAD.left - PAD.right;
const PLOT_H = H - PAD.top - PAD.bottom;
const TICKS = [0, 1, 2, 3, 4];

const niceCeil = (value: number): number => {
  if (!(value > 0)) return 10;
  const magnitude = 10 ** Math.floor(Math.log10(Math.max(1e-9, value)));
  const step = [1, 1.5, 2, 2.5, 3, 4, 5, 8, 10].find((s) => value / magnitude <= s) ?? 10;
  return step * magnitude;
};

/**
 * Biểu đồ đường phân bổ Khách hàng (Customer) giữa 3 mảng chính (1.3 Kinh doanh):
 * Dự án · SaaS · Chuyển đổi số — mỗi mảng là một điểm (màu theo mảng), nối bằng một đường.
 */
export const BusinessCustomerBarCard = ({
  items,
  mock = false,
}: {
  items: readonly CustomerPillarItem[];
  mock?: boolean;
}) => {
  const t = useTranslations("overview.general.customerDistribution");
  const tAxis = useTranslations("common.chartAxis");

  const totalCustomers = items.reduce((sum, item) => sum + item.count, 0);
  const ceiling = niceCeil(Math.max(1, ...items.map((item) => item.count)));
  const n = Math.max(1, items.length);
  const band = PLOT_W / n;
  const cx = (i: number) => PAD.left + band * i + band / 2;
  const yAt = (ratio: number) => PAD.top + (1 - ratio) * PLOT_H;
  const baseY = yAt(0);
  const points = items.map((item, i) => ({ x: cx(i), y: yAt(item.count / ceiling) }));
  const linePoints = points.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <SectionCard
      mock={mock}
      titleIcon={UsersRound}
      title={t("title")}
      headerRight={
        <span className="text-xs tabular-nums">
          <span className="text-muted-foreground">{t("totalLabel")}: </span>
          <strong className="text-foreground font-bold">{formatNumber(totalCustomers)}</strong>
        </span>
      }
    >
      <div className="grid grid-cols-1 items-center gap-6 pt-1.5 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={t("title")}
          className="mx-auto h-auto w-full max-w-2xl"
        >
          <text x={0} y={16} className="fill-foreground text-sm font-semibold">
            {tAxis("people")}
          </text>

          {TICKS.map((i) => {
            const ratio = i / (TICKS.length - 1);
            return (
              <g key={i}>
                <line
                  x1={PAD.left}
                  x2={W - PAD.right}
                  y1={yAt(ratio)}
                  y2={yAt(ratio)}
                  stroke="var(--border)"
                  strokeDasharray="3 4"
                />
                <text
                  x={PAD.left - 8}
                  y={yAt(ratio) + 5}
                  textAnchor="end"
                  className="fill-muted-foreground text-base tabular-nums"
                >
                  {Math.round(ceiling * ratio)}
                </text>
              </g>
            );
          })}

          {/* Vùng tô nhạt dưới đường + đường nối các mảng. */}
          {points.length > 1 && (
            <>
              <polygon
                points={`${points[0].x},${baseY} ${linePoints} ${points[points.length - 1].x},${baseY}`}
                fill="var(--chart-1)"
                opacity={0.08}
              />
              <polyline
                points={linePoints}
                fill="none"
                stroke="var(--chart-1)"
                strokeWidth={2.5}
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </>
          )}

          {items.map((item, i) => {
            const { x, y } = points[i];
            return (
              <g key={item.key}>
                <line
                  x1={x}
                  x2={x}
                  y1={y}
                  y2={baseY}
                  stroke={item.color}
                  strokeOpacity={0.35}
                  strokeDasharray="2 4"
                />
                <circle
                  cx={x}
                  cy={y}
                  r={7}
                  fill="var(--card)"
                  stroke={item.color}
                  strokeWidth={3}
                />
                <text
                  x={x}
                  y={y - 14}
                  textAnchor="middle"
                  className="fill-foreground text-sm font-bold tabular-nums"
                >
                  {formatNumber(item.count)}
                </text>
                <text
                  x={cx(i)}
                  y={H - 10}
                  textAnchor="middle"
                  className="fill-muted-foreground text-base"
                >
                  {item.label}
                </text>
              </g>
            );
          })}
        </svg>

        <ul className="divide-border divide-y text-xs">
          {items.map((item) => {
            const share = totalCustomers > 0 ? (item.count / totalCustomers) * 100 : 0;
            return (
              <li
                key={item.key}
                className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <span className="inline-flex items-center gap-2">
                  <span
                    className="size-2.5 shrink-0 rounded-xs"
                    style={{ backgroundColor: item.color }}
                    aria-hidden
                  />
                  <span className="text-foreground">{item.label}</span>
                </span>
                <span className="text-right tabular-nums">
                  <strong className="text-foreground font-semibold">
                    {t("customerUnit", { count: formatNumber(item.count) })}
                  </strong>{" "}
                  <span className="text-muted-foreground">({formatDecimal(share)}%)</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </SectionCard>
  );
};
