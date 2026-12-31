import type { ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/shared/utils/cn";

/** Khoảng cách dưới mỗi thẻ Kanban (`mb-3`), cộng vào chiều cao chỗ thả. */
export const KANBAN_CARD_GAP = 12;

/**
 * Ô co giãn chiều cao của bảng Kanban: mở / khép chỗ trống cho các thẻ bên dưới trượt theo.
 * Dùng cùng `useKanbanDrag`; `column` chỉ truyền ở chỗ thả.
 */
export const KanbanSlot = ({
  height,
  column,
  children,
}: {
  height?: number;
  column?: string;
  children: ReactNode;
}) => (
  <div
    data-kanban-slot={column}
    style={{ height }}
    className={cn(
      "flex flex-col",
      height !== undefined &&
        "overflow-hidden transition-[height] duration-200 ease-[var(--ease-macos)]",
    )}
  >
    {children}
  </div>
);

/** Lớp phủ lên thẻ đang chờ BE lưu cột mới. Thẻ cần có `relative`. */
export const KanbanMovingOverlay = ({ children }: { children: ReactNode }) => (
  <div
    role="status"
    className="bg-card/95 text-foreground absolute inset-0 z-10 flex items-center justify-center gap-2 rounded-xl px-3 text-center text-xs font-semibold backdrop-blur-sm"
  >
    <Loader2 className="text-primary size-4 shrink-0 animate-spin" />
    {children}
  </div>
);
