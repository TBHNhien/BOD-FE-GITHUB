interface BarSeries {
  values: readonly number[];
  color: string;
}

interface MrrGrowthChartProps {
  labels: readonly string[];
  /** Cột nhóm — trục Y trái (tỷ đồng). */
  bars: readonly BarSeries[];
  /** Đường — trục Y phải (%). */
  lineValues: readonly number[];
  lineColor: string;
  ariaLabel: string;
}

const WIDTH = 640;
const HEIGHT = 220;
const PAD = { left: 36, right: 40, top: 12, bottom: 26 };
const TICKS = [0, 1, 2, 3, 4];

const niceCeil = (value: number): number => {
  const magnitude = 10 ** Math.floor(Math.log10(Math.max(1e-9, value)));
  const step = [1, 2, 5, 10].find((s) => value / magnitude <= s) ?? 10;
  return step * magnitude;
};

/** Cột nhóm + đường hai trục thuần SVG (ComboChart chung chỉ có một trục). Nhãn trục dùng `text-[10px]` (ngoại lệ biểu đồ). */
export const MrrGrowthChart = ({
  labels,
  bars,
  lineValues,
  lineColor,
  ariaLabel,
}: MrrGrowthChartProps) => {
  const leftMax = niceCeil(Math.max(1e-6, ...bars.flatMap((b) => b.values)));
  const rightMax = niceCeil(Math.max(1, ...lineValues));
  const plotW = WIDTH - PAD.left - PAD.right;
  const plotH = HEIGHT - PAD.top - PAD.bottom;
  const step = plotW / Math.max(1, labels.length);
  const groupW = Math.min(step * 0.7, 30);
  const barW = groupW / Math.max(1, bars.length);
  const cx = (i: number) => PAD.left + step * i + step / 2;
  const yAt = (ratio: number) => PAD.top + (1 - ratio) * plotH;

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-label={ariaLabel}
      className="h-auto w-full"
    >
      {TICKS.map((i) => {
        const ratio = i / (TICKS.length - 1);
        return (
          <g key={i}>
            <line
              x1={PAD.left}
              x2={WIDTH - PAD.right}
              y1={yAt(ratio)}
              y2={yAt(ratio)}
              stroke="var(--border)"
              strokeDasharray="3 4"
            />
            <text
              x={PAD.left - 6}
              y={yAt(ratio) + 3}
              textAnchor="end"
              className="fill-muted-foreground text-[10px] tabular-nums"
            >
              {Math.round(leftMax * ratio * 100) / 100}
            </text>
            <text
              x={WIDTH - PAD.right + 6}
              y={yAt(ratio) + 3}
              textAnchor="start"
              className="fill-muted-foreground text-[10px] tabular-nums"
            >
              {`${Math.round(rightMax * ratio)}%`}
            </text>
          </g>
        );
      })}

      {labels.map((label, i) => (
        <text
          key={label}
          x={cx(i)}
          y={HEIGHT - 8}
          textAnchor="middle"
          className="fill-muted-foreground text-[10px]"
        >
          {label}
        </text>
      ))}

      {bars.map((series, s) =>
        series.values.map((value, i) => {
          const y = yAt(value / leftMax);
          return (
            <rect
              key={`bar-${s}-${labels[i]}`}
              x={cx(i) - groupW / 2 + barW * s}
              y={y}
              width={Math.max(2, barW - 1)}
              height={Math.max(1, PAD.top + plotH - y)}
              rx={2}
              fill={series.color}
            />
          );
        }),
      )}

      <polyline
        fill="none"
        stroke={lineColor}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        points={lineValues.map((v, i) => `${cx(i)},${yAt(v / rightMax)}`).join(" ")}
      />
      {lineValues.map((v, i) => (
        <circle
          key={`pt-${labels[i]}`}
          cx={cx(i)}
          cy={yAt(v / rightMax)}
          r={2.5}
          fill="var(--card)"
          stroke={lineColor}
          strokeWidth={1.5}
        />
      ))}
    </svg>
  );
};
