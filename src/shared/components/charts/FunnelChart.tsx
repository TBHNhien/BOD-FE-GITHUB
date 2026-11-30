export interface FunnelStage {
  label: string;
  value: number;
  color: string;
}

interface FunnelChartProps {
  stages: readonly FunnelStage[];
  ariaLabel: string;
}

const STAGE_H = 40;
const GAP = 4;
const WIDTH = 260;

/** Phễu thuần SVG: bề rộng mỗi tầng tỷ lệ theo giá trị, các tầng nối liền hình thang. */
export const FunnelChart = ({ stages, ariaLabel }: FunnelChartProps) => {
  const max = Math.max(1, ...stages.map((s) => s.value));
  const widthOf = (value: number) => Math.max(WIDTH * 0.38, (value / max) * WIDTH);
  const height = stages.length * STAGE_H + (stages.length - 1) * GAP;

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${height}`}
      role="img"
      aria-label={ariaLabel}
      className="h-auto w-full max-w-[260px]"
    >
      {stages.map((stage, i) => {
        const top = i * (STAGE_H + GAP);
        const topW = widthOf(stage.value);
        const bottomW = widthOf(stages[i + 1]?.value ?? stage.value * 0.85);
        const cx = WIDTH / 2;
        return (
          <g key={stage.label}>
            <polygon
              fill={stage.color}
              points={`${cx - topW / 2},${top} ${cx + topW / 2},${top} ${cx + bottomW / 2},${top + STAGE_H} ${cx - bottomW / 2},${top + STAGE_H}`}
            />
            <text
              x={cx}
              y={top + STAGE_H / 2 + 4}
              textAnchor="middle"
              className="fill-white text-xs font-bold tabular-nums"
            >
              {stage.label} ({stage.value})
            </text>
          </g>
        );
      })}
    </svg>
  );
};
