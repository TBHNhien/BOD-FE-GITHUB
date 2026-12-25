"use client";

import { useRef, type ComponentProps, type MouseEvent, type PointerEvent } from "react";
import { TabsList as BaseTabsList } from "@/shared/ui/tabs";
import { cn } from "@/shared/utils/cn";

export { Tabs, TabsContent, TabsTrigger } from "@/shared/ui/tabs";

/** Quãng rê chuột (px) để tính là kéo, không phải bấm. */
const DRAG_THRESHOLD = 5;

/** Giữ chuột rồi rê để cuộn ngang hàng tab. Cảm ứng đã vuốt được sẵn nên bỏ qua. */
const useDragScroll = () => {
  const drag = useRef({ x: 0, left: 0, down: false, moved: false });

  return {
    onPointerDown: (e: PointerEvent<HTMLDivElement>) => {
      const down = e.pointerType === "mouse" && e.button === 0;
      drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft, down, moved: false };
    },
    onPointerMove: (e: PointerEvent<HTMLDivElement>) => {
      const state = drag.current;
      if (!state.down || e.buttons !== 1) return;
      const distance = e.clientX - state.x;
      if (!state.moved && Math.abs(distance) < DRAG_THRESHOLD) return;
      if (!state.moved) e.currentTarget.setPointerCapture(e.pointerId);
      state.moved = true;
      e.currentTarget.scrollLeft = state.left - distance;
    },
    // Tab là đường link: chặn trình duyệt kéo cả link đi, và bỏ cú click sinh ra sau khi kéo.
    onDragStart: (e: MouseEvent<HTMLDivElement>) => e.preventDefault(),
    onClickCapture: (e: MouseEvent<HTMLDivElement>) => {
      if (!drag.current.moved) return;
      drag.current.moved = false;
      e.preventDefault();
      e.stopPropagation();
    },
  };
};

/** Cuộn ngang bên trong khi không đủ chỗ (mobile) thay vì đẩy tràn cả trang. */
export const TabsList = ({ className, ...props }: ComponentProps<typeof BaseTabsList>) => {
  const dragScroll = useDragScroll();

  return (
    <BaseTabsList
      className={cn("max-w-full [scrollbar-width:none] justify-start overflow-x-auto", className)}
      {...dragScroll}
      {...props}
    />
  );
};
