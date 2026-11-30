import { cn } from "@/shared/utils/cn";

interface HeatMatrixProps {
  rowLabels: readonly string[];
  colLabels: readonly string[];
  /** cells[row][col]. */
  cells: readonly (readonly number[])[];
  rowAxisLabel: string;
  colAxisLabel: string;
  ariaLabel: string;
}

/** Ma trận 5×5 (mức ảnh hưởng × khả năng): ô càng cao-phải càng đậm sắc nguy cơ. */
const cellTone = (rowIndex: number, colIndex: number, rows: number, cols: number): string => {
  const score = (rows - 1 - rowIndex + colIndex) / (rows + cols - 2);
  if (score >= 0.75) return "bg-destructive/85 text-white";
  if (score >= 0.55) return "bg-(--chart-3)/80 text-white";
  if (score >= 0.4) return "bg-(--chart-2)/80 text-foreground";
  if (score >= 0.25) return "bg-(--chart-1)/35 text-foreground";
  return "bg-(--chart-1)/20 text-foreground";
};

export const HeatMatrix = ({
  rowLabels,
  colLabels,
  cells,
  rowAxisLabel,
  colAxisLabel,
  ariaLabel,
}: HeatMatrixProps) => (
  <div role="img" aria-label={ariaLabel} className="space-y-2">
    <div className="grid grid-cols-[auto_1fr] items-stretch gap-x-2">
      <p className="text-muted-foreground rotate-180 self-center text-xs font-medium [writing-mode:vertical-rl]">
        {rowAxisLabel}
      </p>
      <div className="space-y-1">
        {cells.map((row, r) => (
          <div
            key={rowLabels[r]}
            className="grid grid-cols-[88px_repeat(5,1fr)] items-center gap-1"
          >
            <span className="text-muted-foreground pr-1 text-right text-xs">{rowLabels[r]}</span>
            {row.map((value, c) => (
              <span
                key={colLabels[c]}
                className={cn(
                  "flex h-9 items-center justify-center rounded-md text-xs font-bold tabular-nums",
                  cellTone(r, c, cells.length, row.length),
                )}
              >
                {value}
              </span>
            ))}
          </div>
        ))}
        <div className="grid grid-cols-[88px_repeat(5,1fr)] gap-1">
          <span />
          {colLabels.map((label) => (
            <span key={label} className="text-muted-foreground text-center text-xs">
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
    <p className="text-muted-foreground text-center text-xs font-medium">{colAxisLabel}</p>
  </div>
);
