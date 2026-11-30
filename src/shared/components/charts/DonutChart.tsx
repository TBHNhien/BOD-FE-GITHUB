import type { ReactNode } from "react";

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
}

/** Biểu đồ vòng thuần SVG (stroke-dasharray) — không cần thư viện chart. */
export const DonutChart = ({
  segments,
  size = 148,
  thickness = 20,
  center,
  ariaLabel,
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

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg
        viewBox={`0 0 ${size} ${size}`}
        width={size}
        height={size}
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
          />
        ))}
      </svg>
      {Boolean(center) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          {center}
        </div>
      )}
    </div>
  );
};
