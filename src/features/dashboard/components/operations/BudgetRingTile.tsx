import type { ReactNode } from "react";

const RING_SIZE = 56;
const RING_STROKE = 5;
const RING_RADIUS = (RING_SIZE - RING_STROKE) / 2;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

interface BudgetRingTileProps {
  label: string;
  value: string;
  hint: string;
  icon: ReactNode;
  /** % ngân sách đã dùng / đạt; vòng đầy ở 100%. */
  percent: number;
  /** Màu vòng (token): `var(--chart-1)`, `var(--chart-2)`… */
  ringColor: string;
  percentText: string;
}

/**
 * Ô KPI ngân sách có vòng phần trăm bên phải (theo thiết kế 1.3). Dữ liệu MẪU nên dùng đúng style mock:
 * viền đứt vàng + nền vàng nhạt + `data-mock` (cùng class với `KpiTile mock`).
 */
export const BudgetRingTile = ({
  label,
  value,
  hint,
  icon,
  percent,
  ringColor,
  percentText,
}: BudgetRingTileProps) => {
  const clamped = Math.max(0, Math.min(100, percent));

  return (
    <article
      data-mock
      className="bg-card border-warning/60 bg-warning-soft/25 flex items-center gap-3.5 rounded-2xl border border-dashed px-5 py-4 shadow-2xs"
    >
      <div className="bg-brand-soft text-primary flex size-10 shrink-0 items-center justify-center rounded-full">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-muted-foreground text-xs leading-snug font-medium">{label}</p>
        <p className="text-foreground mt-0.5 text-2xl font-bold tracking-[-0.025em] tabular-nums">
          {value}
        </p>
        <p className="text-muted-foreground mt-0.5 text-xs">{hint}</p>
      </div>
      <div className="relative shrink-0" style={{ width: RING_SIZE, height: RING_SIZE }}>
        <svg
          viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
          className="size-full -rotate-90"
          role="img"
          aria-label={percentText}
        >
          <circle
            cx={RING_SIZE / 2}
            cy={RING_SIZE / 2}
            r={RING_RADIUS}
            fill="none"
            strokeWidth={RING_STROKE}
            className="stroke-muted"
          />
          <circle
            cx={RING_SIZE / 2}
            cy={RING_SIZE / 2}
            r={RING_RADIUS}
            fill="none"
            strokeWidth={RING_STROKE}
            strokeLinecap="round"
            stroke={ringColor}
            strokeDasharray={RING_LENGTH}
            strokeDashoffset={RING_LENGTH * (1 - clamped / 100)}
          />
        </svg>
        <span className="text-foreground absolute inset-0 flex items-center justify-center text-xs font-bold tabular-nums">
          {percentText}
        </span>
      </div>
    </article>
  );
};
