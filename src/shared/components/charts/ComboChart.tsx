export interface ComboBarSeries {
  label: string;
  color: string;
  values: readonly number[];
}

export interface ComboLineSeries {
  label: string;
  color: string;
  values: readonly number[];
  dashed?: boolean;
}

interface ComboChartProps {
  labels: readonly string[];
  bars?: readonly ComboBarSeries[];
  lines?: readonly ComboLineSeries[];
  /** Hiển thị số trên trục Y (VD đổi VND → tỷ). */
  formatTick?: (value: number) => string;
  /** Có truyền thì hiện số trên đầu mỗi cột (chuỗi cột đầu tiên). */
  formatBarValue?: (value: number) => string;
  height?: number;
  ariaLabel: string;
}

const WIDTH = 640;
const PAD = { left: 40, right: 14, top: 12, bottom: 26 };

/** Cột nhóm + đường (một trục Y) thuần SVG. Nhãn trục dùng `text-[10px]` (ngoại lệ biểu đồ). */
export const ComboChart = ({
  labels,
  bars = [],
  lines = [],
  formatTick = (value) => String(Math.round(value * 10) / 10),
  formatBarValue,
  height = 220,
  ariaLabel,
}: ComboChartProps) => {
  const all = [...bars, ...lines].flatMap((s) => s.values);
  const maxVal = Math.max(1, ...all);
  const minVal = Math.min(0, ...all);
  const ceiling = niceCeil(maxVal);
  const floor = minVal < 0 ? -niceCeil(-minVal) : 0;
  const span = Math.max(1, ceiling - floor);

  const plotW = WIDTH - PAD.left - PAD.right;
  const plotH = height - PAD.top - PAD.bottom;
  const step = plotW / Math.max(1, labels.length);
  const toY = (v: number) => PAD.top + ((ceiling - v) / span) * plotH;
  const zeroY = toY(0);
  const groupW = Math.min(step * 0.72, 40);
  const barW = bars.length > 0 ? groupW / bars.length : 0;
  const ticks = [0, 1, 2, 3, 4].map((i) => floor + (span / 4) * i);

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${height}`}
      role="img"
      aria-label={ariaLabel}
      className="h-auto w-full"
    >
      {ticks.map((tick) => (
        <g key={tick}>
          <line
            x1={PAD.left}
            x2={WIDTH - PAD.right}
            y1={toY(tick)}
            y2={toY(tick)}
            stroke="var(--border)"
            strokeDasharray="3 4"
          />
          <text
            x={PAD.left - 6}
            y={toY(tick) + 3}
            textAnchor="end"
            className="fill-muted-foreground text-[10px] tabular-nums"
          >
            {formatTick(tick)}
          </text>
        </g>
      ))}

      {labels.map((label, i) => (
        <text
          key={label}
          x={PAD.left + step * i + step / 2}
          y={height - 8}
          textAnchor="middle"
          className="fill-muted-foreground text-[10px]"
        >
          {label}
        </text>
      ))}

      {bars.map((series, s) =>
        series.values.map((v, i) => {
          const x = PAD.left + step * i + step / 2 - groupW / 2 + barW * s;
          const y = v >= 0 ? toY(v) : zeroY;
          return (
            <rect
              key={`${series.label}-${i}`}
              x={x}
              y={y}
              width={Math.max(2, barW - 1.5)}
              height={Math.max(1, Math.abs(toY(v) - zeroY))}
              rx={2}
              fill={series.color}
            />
          );
        }),
      )}

      {formatBarValue &&
        bars[0]?.values.map((v, i) => (
          <text
            key={`bar-value-${i}`}
            x={PAD.left + step * i + step / 2 - groupW / 2 + barW / 2}
            y={(v >= 0 ? toY(v) : zeroY) - 5}
            textAnchor="middle"
            className="fill-foreground text-[10px] font-semibold tabular-nums"
          >
            {formatBarValue(v)}
          </text>
        ))}

      {lines.map((series) => (
        <g key={series.label}>
          <polyline
            fill="none"
            stroke={series.color}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={series.dashed ? "5 4" : undefined}
            points={series.values
              .map((v, i) => `${PAD.left + step * i + step / 2},${toY(v)}`)
              .join(" ")}
          />
          {!series.dashed &&
            series.values.map((v, i) => (
              <circle
                key={`${series.label}-pt-${i}`}
                cx={PAD.left + step * i + step / 2}
                cy={toY(v)}
                r={2.5}
                fill="var(--card)"
                stroke={series.color}
                strokeWidth={1.5}
              />
            ))}
        </g>
      ))}
    </svg>
  );
};

const niceCeil = (value: number): number => {
  const magnitude = 10 ** Math.floor(Math.log10(Math.max(1e-9, value)));
  const normalized = value / magnitude;
  const step = [1, 1.2, 1.6, 2, 2.5, 3, 4, 5, 6, 8, 10].find((s) => normalized <= s) ?? 10;
  return step * magnitude;
};
