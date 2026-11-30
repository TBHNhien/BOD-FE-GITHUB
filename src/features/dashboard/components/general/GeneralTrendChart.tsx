import { formatDecimal, formatVndCurrency } from "@/shared/utils/format.utils";
import type { GeneralTrendPoint } from "../../types/general.type";

const WIDTH = 640;
const HEIGHT = 250;
const PAD = { left: 40, right: 40, top: 26, bottom: 26 };
const INTERVALS = 4;
const BILLION = 1_000_000_000;

/** Bước trục "đẹp" để `INTERVALS` khoảng phủ vừa giá trị lớn nhất. */
const niceStep = (max: number): number => {
  const raw = Math.max(1e-9, max) / INTERVALS;
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  const normalized = raw / magnitude;
  return ([1, 1.5, 2, 2.5, 5, 10].find((s) => normalized <= s) ?? 10) * magnitude;
};

interface GeneralTrendChartProps {
  points: readonly GeneralTrendPoint[];
  mrrAxisLabel: string;
  countAxisLabel: string;
  ariaLabel: string;
}

/**
 * Hai trục Y: trái = MRR (tỷ), phải = số lượng. Cột khách hàng + đường dự án mới dùng trục phải,
 * đường doanh thu SaaS dùng trục trái; nhãn giá trị chỉ ở điểm cuối của đường doanh thu.
 */
export const GeneralTrendChart = ({
  points,
  mrrAxisLabel,
  countAxisLabel,
  ariaLabel,
}: GeneralTrendChartProps) => {
  const mrrStep = niceStep(Math.max(...points.map((p) => p.saasRevenueBillion)));
  const countStep = niceStep(Math.max(...points.map((p) => Math.max(p.customers, p.newProjects))));
  const mrrCeil = mrrStep * INTERVALS;
  const countCeil = countStep * INTERVALS;

  const plotW = WIDTH - PAD.left - PAD.right;
  const plotH = HEIGHT - PAD.top - PAD.bottom;
  const step = plotW / Math.max(1, points.length);
  const barW = Math.min(step * 0.6, 22);
  const cx = (i: number) => PAD.left + step * i + step / 2;
  const yMrr = (v: number) => PAD.top + ((mrrCeil - v) / mrrCeil) * plotH;
  const yCount = (v: number) => PAD.top + ((countCeil - v) / countCeil) * plotH;
  const ticks = Array.from({ length: INTERVALS + 1 }, (_, i) => i);

  const last = points[points.length - 1];
  const lastLabel = formatVndCurrency(last.saasRevenueBillion * BILLION);
  const lastX = cx(points.length - 1);
  const lastY = yMrr(last.saasRevenueBillion);

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-label={ariaLabel}
      className="h-auto w-full"
    >
      <text x={0} y={12} textAnchor="start" className="fill-muted-foreground text-[10px]">
        {mrrAxisLabel}
      </text>
      <text x={WIDTH} y={12} textAnchor="end" className="fill-muted-foreground text-[10px]">
        {countAxisLabel}
      </text>

      {ticks.map((i) => {
        const y = PAD.top + (plotH / INTERVALS) * (INTERVALS - i);
        return (
          <g key={i}>
            <line
              x1={PAD.left}
              x2={WIDTH - PAD.right}
              y1={y}
              y2={y}
              stroke="var(--border)"
              strokeDasharray="3 4"
            />
            <text
              x={PAD.left - 6}
              y={y + 3}
              textAnchor="end"
              className="fill-muted-foreground text-[10px] tabular-nums"
            >
              {formatDecimal(mrrStep * i)}
            </text>
            <text
              x={WIDTH - PAD.right + 6}
              y={y + 3}
              textAnchor="start"
              className="fill-muted-foreground text-[10px] tabular-nums"
            >
              {Math.round(countStep * i)}
            </text>
          </g>
        );
      })}

      {points.map((p, i) => (
        <text
          key={p.label}
          x={cx(i)}
          y={HEIGHT - 8}
          textAnchor="middle"
          className="fill-muted-foreground text-[10px]"
        >
          {p.label}
        </text>
      ))}

      {points.map((p, i) => (
        <rect
          key={`bar-${p.label}`}
          x={cx(i) - barW / 2}
          y={yCount(p.customers)}
          width={barW}
          height={Math.max(1, yCount(0) - yCount(p.customers))}
          rx={2}
          fill="var(--chart-1)"
          fillOpacity={0.55}
        />
      ))}

      <polyline
        fill="none"
        stroke="var(--chart-3)"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points.map((p, i) => `${cx(i)},${yCount(p.newProjects)}`).join(" ")}
      />
      {points.map((p, i) => (
        <circle
          key={`np-${p.label}`}
          cx={cx(i)}
          cy={yCount(p.newProjects)}
          r={2.5}
          fill="var(--card)"
          stroke="var(--chart-3)"
          strokeWidth={1.5}
        />
      ))}

      <polyline
        fill="none"
        stroke="var(--primary)"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points.map((p, i) => `${cx(i)},${yMrr(p.saasRevenueBillion)}`).join(" ")}
      />
      {points.map((p, i) => (
        <circle
          key={`rev-${p.label}`}
          cx={cx(i)}
          cy={yMrr(p.saasRevenueBillion)}
          r={3}
          fill="var(--card)"
          stroke="var(--primary)"
          strokeWidth={2}
        />
      ))}

      <rect x={lastX - 26} y={lastY - 26} width={52} height={18} rx={9} fill="var(--primary)" />
      <text
        x={lastX}
        y={lastY - 13}
        textAnchor="middle"
        className="fill-primary-foreground text-[10px] font-bold tabular-nums"
      >
        {lastLabel}
      </text>
    </svg>
  );
};
