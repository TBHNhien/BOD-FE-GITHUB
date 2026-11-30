export interface LegendItem {
  label: string;
  value: string;
  color: string;
}

/** Chú giải dạng dòng: chấm màu + nhãn + giá trị căn phải. */
export const LegendList = ({ items }: { items: readonly LegendItem[] }) => (
  <ul className="min-w-0 flex-1 space-y-2.5">
    {items.map((item) => (
      <li key={item.label} className="flex items-center justify-between gap-3 text-sm">
        <span className="text-foreground inline-flex items-center gap-2">
          <span
            className="size-2.5 shrink-0 rounded-full"
            style={{ backgroundColor: item.color }}
          />
          {item.label}
        </span>
        <span className="text-foreground font-semibold tabular-nums">{item.value}</span>
      </li>
    ))}
  </ul>
);
