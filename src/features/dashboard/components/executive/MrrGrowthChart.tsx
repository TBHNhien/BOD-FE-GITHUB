interface MrrGrowthChartProps {
  labels: readonly string[];
  /** Cột — trục Y trái (tỷ đồng). */
  barValues: readonly number[];
  barColor: string;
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

/** Cột + đường hai trục thuần SVG (ComboChart chung chỉ có một trục). Nhãn trục dùng `text-[10px]` (ngoại lệ biểu đồ). */
export const MrrGrowthChart = ({
  labels,
  barValues,
  barColor,
  lineValues,
  lineColor,
  ariaLabel,
}: MrrGrowthChartProps) => {
  const leftMax = niceCeil(Math.max(1, ...barValues));
  const rightMax = niceCeil(Math.max(1, ...lineValues));
  const plotW = WIDTH - PAD.left - PAD.right;
  const plotH = HEIGHT - PAD.top - PAD.bottom;
  const step = plotW / Math.max(1, labels.length);
  const barW = Math.min(step * 0.6, 26);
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
              {Math.round(leftMax * ratio * 10) / 10}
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

      {barValues.map((value, i) => {
        const y = yAt(value / leftMax);
        return (
          <rect
            key={`bar-${labels[i]}`}
            x={cx(i) - barW / 2}
            y={y}
            width={barW}
            height={Math.max(1, PAD.top + plotH - y)}
            rx={2}
            fill={barColor}
          />
        );
      })}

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
