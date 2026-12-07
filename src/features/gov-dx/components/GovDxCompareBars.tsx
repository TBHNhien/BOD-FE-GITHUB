import Link from "next/link";
import { cn } from "@/shared/utils/cn";

export interface GovDxCompareBar {
  key: string;
  label: string;
  value: string;
  /** 0–100 so với dòng cao nhất. */
  ratio: number;
  href?: string;
}

interface GovDxCompareBarsProps {
  items: readonly GovDxCompareBar[];
  ariaLabel: string;
  /** Chia 2 cột khi card đủ rộng, để khối không cao hơn biểu đồ tròn đứng cạnh. */
  split?: boolean;
}

const BarRow = ({ item }: { item: GovDxCompareBar }) => {
  const row = (
    <>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-foreground min-w-0 text-sm leading-snug font-semibold wrap-break-word">
          {item.label}
        </span>
        <span className="text-foreground shrink-0 text-sm font-bold tabular-nums">
          {item.value}
        </span>
      </div>
      <div className="bg-muted h-2 w-full overflow-hidden rounded-full">
        <div
          className="bg-chart-1 h-full rounded-full"
          style={{ width: `${Math.min(100, Math.max(0, item.ratio))}%` }}
        />
      </div>
    </>
  );

  if (!item.href) return <div className="space-y-1.5">{row}</div>;

  return (
    <Link
      href={item.href}
      className="focus-visible:ring-ring block space-y-1.5 rounded-lg focus-visible:ring-2 focus-visible:outline-none"
    >
      {row}
    </Link>
  );
};

/** Cột ngang: tên đủ chữ + số tiền. `split` xếp nửa trên / nửa dưới thành 2 cột khi card đủ rộng. */
export const GovDxCompareBars = ({ items, ariaLabel, split = false }: GovDxCompareBarsProps) => {
  const midpoint = Math.ceil(items.length / 2);
  const columns = split ? [items.slice(0, midpoint), items.slice(midpoint)] : [items];

  return (
    <div className={cn(split && "@container")}>
      <div
        role="group"
        aria-label={ariaLabel}
        className={cn("grid grid-cols-1 gap-x-5 gap-y-3", split && "@min-[24rem]:grid-cols-2")}
      >
        {columns.map((column) => (
          <ul key={column[0]?.key ?? "bars"} className="space-y-3">
            {column.map((item) => (
              <li key={item.key}>
                <BarRow item={item} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
};
