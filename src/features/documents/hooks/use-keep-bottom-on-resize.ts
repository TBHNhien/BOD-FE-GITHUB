import { useLayoutEffect, type RefObject } from "react";

/** Absorbs fractional scroll positions on zoomed or high-density screens. */
const BOTTOM_TOLERANCE_PX = 2;

/** A thread scrolled to its end stays there when its box shrinks, e.g. while the composer below it grows. */
export const useKeepBottomOnResize = (scrollRef: RefObject<HTMLElement | null>) => {
  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let height = el.clientHeight;
    const observer = new ResizeObserver(() => {
      const wasAtBottom = el.scrollTop + height >= el.scrollHeight - BOTTOM_TOLERANCE_PX;
      height = el.clientHeight;
      if (wasAtBottom) el.scrollTop = el.scrollHeight;
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [scrollRef]);
};
