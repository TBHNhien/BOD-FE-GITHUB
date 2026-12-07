import type { KeyboardEvent, ReactNode } from "react";

export interface DonutSegment {
  label: string;
  value: number;
  /** CSS color, ưu tiên token: `var(--chart-1)`. */
  color: string;
}

interface DonutChartProps {
  segments: readonly DonutSegment[];
  size?: number;
  thickness?: number;
  /** Nội dung tâm vòng (số neo + nhãn). */
  center?: ReactNode;
  ariaLabel: string;
  /** Hiện % ngay trên từng phần của vòng (bỏ qua phần < 5%). */
  showPercent?: boolean;
  /** Cho phép bấm từng phần (lọc theo phần đó); trả về `label` của phần được bấm. */
  onSegmentClick?: (label: string) => void;
  /** Phần đang được chọn — các phần còn lại mờ đi. */
  activeLabel?: string;
  /** Co giãn theo bề rộng khung chứa (tối đa `size`px, luôn vuông) thay vì cố định `size`px. */
  fluid?: boolean;
}

/** Biểu đồ vòng thuần SVG (stroke-dasharray) — không cần thư viện chart. */
export const DonutChart = ({
  segments,
  size = 148,
  thickness = 20,
  center,
  ariaLabel,
  showPercent = false,
  onSegmentClick,
  activeLabel,
  fluid = false,
}: DonutChartProps) => {
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  const total = segments.reduce((sum, seg) => sum + Math.max(0, seg.value), 0);

  const arcs = segments.reduce<{ seg: DonutSegment; length: number; offset: number }[]>(
    (acc, seg) => {
      const length = total > 0 ? (Math.max(0, seg.value) / total) * circumference : 0;
      const offset = acc.reduce((sum, a) => sum + a.length, 0);
      return [...acc, { seg, length, offset }];
    },
    [],
  );

  const holeInsetPercent = ((thickness + 2) / size) * 100;

  return (
    <div
      className={fluid ? "@container relative w-full" : "@container relative shrink-0"}
      style={fluid ? { maxWidth: size, aspectRatio: "1 / 1" } : { width: size, height: size }}
    >
      <svg
        viewBox={`0 0 ${size} ${size}`}
        width={fluid ? "100%" : size}
        height={fluid ? "100%" : size}
        role="img"
        aria-label={ariaLabel}
        className="-rotate-90"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--muted)"
          strokeWidth={thickness}
        />
        {arcs.map(({ seg, length, offset }) => (
          <circle
            key={seg.label}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={seg.color}
            strokeWidth={thickness}
            strokeDasharray={`${Math.max(0, length - 2)} ${circumference - Math.max(0, length - 2)}`}
            strokeDashoffset={-offset}
            opacity={activeLabel && activeLabel !== seg.label ? 0.3 : 1}
            {...(onSegmentClick
              ? {
                  role: "button",
                  tabIndex: 0,
                  "aria-label": seg.label,
                  "aria-pressed": activeLabel === seg.label,
                  className:
                    "cursor-pointer transition-opacity hover:opacity-80 focus-visible:outline-none",
                  onClick: () => onSegmentClick(seg.label),
                  onKeyDown: (event: KeyboardEvent<SVGCircleElement>) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onSegmentClick(seg.label);
                    }
                  },
                }
              : {})}
          />
        ))}
        {showPercent &&
          arcs.map(({ seg, length, offset }) => {
            const fraction = circumference > 0 ? length / circumference : 0;
            if (fraction < 0.05) return null;
            const angle = ((offset + length / 2) / circumference) * 2 * Math.PI;
            const x = size / 2 + radius * Math.cos(angle);
            const y = size / 2 + radius * Math.sin(angle);
            return (
              <text
                key={`pct-${seg.label}`}
                x={x}
                y={y}
                transform={`rotate(90 ${x} ${y})`}
                pointerEvents="none"
                textAnchor="middle"
                dominantBaseline="central"
                className="fill-white text-[11px] font-bold tabular-nums"
              >
                {Math.round(fraction * 100)}%
              </text>
            );
          })}
      </svg>
      {Boolean(center) && (
        <div
          className="pointer-events-none absolute flex flex-col items-center justify-center overflow-hidden text-center [&>span:first-of-type]:text-[clamp(0.75rem,10.5cqw,1.125rem)] [&>span:first-of-type]:leading-tight [&>span:first-of-type]:whitespace-nowrap [&>span:last-of-type]:max-w-full [&>span:last-of-type]:truncate [&>span:last-of-type]:text-[clamp(0.625rem,7.2cqw,0.75rem)] [&>span:last-of-type]:leading-tight [&>svg]:size-[clamp(0.875rem,11cqw,1.25rem)] [&>svg]:shrink-0"
          style={{ inset: `${holeInsetPercent}%` }}
        >
          {center}
        </div>
      )}
    </div>
  );
};
