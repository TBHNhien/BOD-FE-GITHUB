"use client";

import { ReceiptText } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";

export type AccountingBucketKey = "salary" | "operations" | "tax" | "insurance" | "other";

export interface MonthlyAccountingObligation {
  label: string;
  salary: number;
  operations: number;
  tax: number;
  insurance: number;
  other: number;
}

const BUCKET_ORDER: readonly AccountingBucketKey[] = [
  "salary",
  "operations",
  "tax",
  "insurance",
  "other",
];

const BUCKET_COLORS: Record<AccountingBucketKey, string> = {
  salary: "var(--chart-1)",
  operations: "var(--chart-4)",
  tax: "var(--chart-2)",
  insurance: "var(--chart-5)",
  other: "var(--chart-3)",
};

const W = 640;
const H = 272;
const PAD = { left: 48, right: 16, top: 44, bottom: 54 } as const;
const PLOT_W = W - PAD.left - PAD.right;
const PLOT_H = H - PAD.top - PAD.bottom;
const TICKS = [0, 1, 2, 3, 4];

const niceCeil = (value: number): number => {
  if (!(value > 0)) return 1;
  const magnitude = 10 ** Math.floor(Math.log10(Math.max(1e-9, value)));
  const step = [1, 1.5, 2, 2.5, 3, 4, 5, 8, 10].find((s) => value / magnitude <= s) ?? 10;
  return step * magnitude;
};

/**
 * Biểu đồ cột chồng 5 màu 12 tháng (Section 2 Kế toán — bên trái):
 * Lương, Vận hành/Văn phòng, Thuế, BHXH, Khác/Phát sinh kèm chú thích 5 màu bên dưới.
 */
export const AccountingObligationsChartCard = ({
  months,
  mock = false,
  className,
}: {
  months: readonly MonthlyAccountingObligation[];
  mock?: boolean;
  className?: string;
}) => {
  const t = useTranslations("overview.executive.accountingSection");
  const tAxis = useTranslations("common.chartAxis");

  const totals = months.map((m) => m.salary + m.operations + m.tax + m.insurance + m.other);
  const ceiling = niceCeil(Math.max(0.5, ...totals));
  const n = Math.max(1, months.length);
  const band = PLOT_W / n;
  const barW = Math.min(30, band * 0.58);
  const cx = (i: number) => PAD.left + band * i + band / 2;
  const yAt = (ratio: number) => PAD.top + (1 - ratio) * PLOT_H;

  return (
    <SectionCard
      mock={mock}
      stretch
      titleIcon={ReceiptText}
      title={t("obligationsTitle")}
      subtitle={t("obligationsSubtitle")}
      className={className}
    >
      <div className="space-y-4 pt-1.5">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={t("obligationsTitle")}
          className="mx-auto h-auto w-full max-w-2xl"
        >
          <text x={0} y={16} className="fill-foreground text-sm font-semibold">
            {tAxis("billionVnd")}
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
                  x={PAD.left - 6}
                  y={yAt(ratio) + 5}
                  textAnchor="end"
                  className="fill-muted-foreground text-base tabular-nums"
                >
                  {Math.round(ceiling * ratio * 100) / 100}
                </text>
              </g>
            );
          })}

          {months.map((m, i) => {
            let acc = 0;
            return (
              <g key={m.label}>
                {BUCKET_ORDER.map((key) => {
                  const val = m[key];
                  if (!(val > 0)) return null;
                  const top = yAt((acc + val) / ceiling);
                  const bottom = yAt(acc / ceiling);
                  acc += val;
                  return (
                    <rect
                      key={key}
                      x={cx(i) - barW / 2}
                      y={top}
                      width={barW}
                      height={Math.max(1, bottom - top)}
                      rx={1.5}
                      fill={BUCKET_COLORS[key]}
                    />
                  );
                })}
                <text
                  x={cx(i)}
                  y={H - 28}
                  textAnchor="middle"
                  className="fill-muted-foreground text-base"
                >
                  {m.label}
                </text>
              </g>
            );
          })}

          <text
            x={(PAD.left + W - PAD.right) / 2}
            y={H - 6}
            textAnchor="middle"
            className="fill-foreground text-sm font-semibold"
          >
            {tAxis("month")}
          </text>
        </svg>

        <div className="overflow-x-auto">
          <ul className="text-muted-foreground mx-auto flex w-fit flex-nowrap items-center justify-between gap-x-4 text-xs font-medium whitespace-nowrap">
            {BUCKET_ORDER.map((key) => (
              <li key={key} className="inline-flex shrink-0 items-center gap-1.5">
                <span
                  className="size-2.5 shrink-0 rounded-xs"
                  style={{ backgroundColor: BUCKET_COLORS[key] }}
                  aria-hidden
                />
                <span className="text-foreground">{t(`buckets.${key}`)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionCard>
  );
};
