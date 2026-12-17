import type { LucideIcon } from "lucide-react";

export const CARD_METRIC_GRID_CLASS = "grid grid-cols-2 gap-x-3 gap-y-2 @min-[28rem]:grid-cols-4";

interface CardMetric {
  icon: LucideIcon;
  label: string;
  value: string;
}

/** Số liệu trong thẻ danh mục: hai cột khi hẹp, bốn cột khi đủ chỗ. */
export const CardMetricGrid = ({ metrics }: { metrics: readonly CardMetric[] }) => (
  <dl className={CARD_METRIC_GRID_CLASS}>
    {metrics.map(({ icon: Icon, label, value }) => (
      <div key={label} className="min-w-0">
        <dt className="text-muted-foreground inline-flex items-center gap-1 text-xs leading-tight">
          <Icon aria-hidden className="text-primary size-3 shrink-0" />
          <span>{label}</span>
        </dt>
        <dd className="text-foreground mt-0.5 text-xs font-bold tabular-nums">{value}</dd>
      </div>
    ))}
  </dl>
);
