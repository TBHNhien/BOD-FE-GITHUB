"use client";

import { useEffect, useState, type RefObject } from "react";

const MAX_VIEW_WIDTH = 640;
/** Chữ `text-base` (16 đơn vị viewBox) không nhỏ hơn 11px thật. */
const MAX_UNITS_PER_PIXEL = 16 / 11;

/** Bề rộng viewBox theo bề rộng thật của SVG: thẻ hẹp thì viewBox hẹp lại, chữ không bị thu nhỏ theo. */
export const useChartViewWidth = (ref: RefObject<SVGSVGElement | null>) => {
  const [viewWidth, setViewWidth] = useState(MAX_VIEW_WIDTH);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([entry]) => {
      const { width } = entry.contentRect;
      if (width > 0) {
        setViewWidth(Math.min(MAX_VIEW_WIDTH, Math.round(width * MAX_UNITS_PER_PIXEL)));
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return viewWidth;
};
