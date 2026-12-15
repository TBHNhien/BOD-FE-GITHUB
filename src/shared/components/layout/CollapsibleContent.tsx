"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/shared/utils/cn";

export interface CollapsibleContentProps {
  open: boolean;
  id?: string;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}

/**
 * Đóng/mở nội dung mượt bằng `grid-template-rows: 0fr → 1fr` + `opacity` (`--ease-macos`):
 * - Giữ nội dung trong DOM để chiều cao trượt trơn tru, đặt `inert` khi đóng để không nhận focus bàn phím.
 * - Chỉ khóa `overflow-hidden` lúc đang đóng/trượt; khi đã mở hẳn thì mở `overflow-visible` để không cắt tooltip hay bóng nổi.
 */
export const CollapsibleContent = ({
  open,
  id,
  className,
  innerClassName,
  children,
}: CollapsibleContentProps) => {
  const [settledOpen, setSettledOpen] = useState(open);
  const [prevOpen, setPrevOpen] = useState(open);

  if (open !== prevOpen) {
    setPrevOpen(open);
    if (settledOpen) setSettledOpen(false);
  }

  const allowOverflow = open && settledOpen;

  return (
    <div
      id={id}
      aria-hidden={!open}
      inert={!open ? true : undefined}
      onTransitionEnd={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.propertyName !== "grid-template-rows") return;
        setSettledOpen(open);
      }}
      className={cn(
        // `minmax(0,1fr)` + `min-w-0`: nội dung rộng (sơ đồ tổ chức `min-w-max`) cuộn trong thẻ của nó,
        // không nới cột grid làm thẻ lấn ra ngoài khung section và cả trang cuộn ngang.
        "grid grid-cols-[minmax(0,1fr)] transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-macos)]",
        open ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0",
        className,
      )}
    >
      <div
        className={cn(
          "min-h-0 min-w-0",
          allowOverflow ? "overflow-visible" : "overflow-hidden",
          innerClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
};
