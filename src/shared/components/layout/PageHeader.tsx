"use client";

import { useCallback, type ComponentProps } from "react";

/**
 * Công bố chiều cao thật của thanh tiêu đề trang qua `--page-bar-h` (đặt trên khung `Page`),
 * để thanh nhóm bên dưới dính khít ở mọi cỡ màn, kể cả khi thanh trang xuống 2 dòng trên tablet.
 */
export const PageHeader = (props: ComponentProps<"header">) => {
  const publishHeight = useCallback((node: HTMLElement | null) => {
    const host = node?.parentElement;
    if (!node || !host) return;
    const observer = new ResizeObserver(() => {
      const isPinned = getComputedStyle(node).position === "sticky";
      const height = isPinned ? Math.floor(node.getBoundingClientRect().height) : 0;
      host.style.setProperty("--page-bar-h", `${height}px`);
    });
    observer.observe(node, { box: "border-box" });
    return () => {
      observer.disconnect();
      host.style.removeProperty("--page-bar-h");
    };
  }, []);

  return <header ref={publishHeight} {...props} />;
};
