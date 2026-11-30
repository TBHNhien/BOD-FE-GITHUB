import { useId } from "react";

export interface FunnelStage {
  label: string;
  value: number;
  /** Màu nền tầng — luôn truyền token (VD `var(--chart-1)`). */
  color: string;
  /** `dark` cho tầng nền sáng (vàng/cam) để chữ đủ tương phản; mặc định `light` (chữ trắng). */
  labelTone?: "light" | "dark";
}

interface FunnelChartProps {
  stages: readonly FunnelStage[];
  ariaLabel: string;
}

const STAGE_H = 44;
const GAP = 6;
const WIDTH = 260;
const INSET = 4; // bo góc: vẽ lùi vào INSET rồi bù bằng nét viền cùng màu
const TOP_RATIO = 1;
const BOTTOM_RATIO = 0.42;

/**
 * Phễu thuần SVG: các tầng thu hẹp đều từ trên xuống (hình dáng phễu, không tỷ lệ theo giá trị — giá trị
 * hiện trong nhãn), bo góc, có khoảng hở giữa tầng và lớp sáng gradient nhẹ ở nửa trên mỗi tầng.
 */
export const FunnelChart = ({ stages, ariaLabel }: FunnelChartProps) => {
  const uid = useId();
  const gradientId = `funnel-sheen-${uid.replace(/:/g, "")}`;
  const count = Math.max(1, stages.length);
  const height = stages.length * STAGE_H + (stages.length - 1) * GAP;
  const widthAt = (progress: number) => WIDTH * (TOP_RATIO - (TOP_RATIO - BOTTOM_RATIO) * progress);
  const cx = WIDTH / 2;

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${height}`}
      role="img"
      aria-label={ariaLabel}
      className="h-auto w-full max-w-[260px]"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="white" stopOpacity="0.35" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      {stages.map((stage, i) => {
        const top = i * (STAGE_H + GAP) + INSET;
        const bottom = top + STAGE_H - INSET * 2;
        const topHalf = widthAt(i / count) / 2 - INSET;
        const bottomHalf = widthAt((i + 1) / count) / 2 - INSET;
        const points = `${cx - topHalf},${top} ${cx + topHalf},${top} ${cx + bottomHalf},${bottom} ${cx - bottomHalf},${bottom}`;
        return (
          <g key={stage.label}>
            <polygon
              points={points}
              fill={stage.color}
              stroke={stage.color}
              strokeWidth={INSET * 2}
              strokeLinejoin="round"
            />
            <polygon points={points} fill={`url(#${gradientId})`} />
            <text
              x={cx}
              y={top + (STAGE_H - INSET * 2) / 2 + 4}
              textAnchor="middle"
              className={
                stage.labelTone === "dark"
                  ? "fill-foreground text-xs font-bold tabular-nums"
                  : "fill-white text-xs font-bold tabular-nums"
              }
            >
              {stage.label} ({stage.value})
            </text>
          </g>
        );
      })}
    </svg>
  );
};
