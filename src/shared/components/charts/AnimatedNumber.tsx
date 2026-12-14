"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedNumberProps {
  value: number;
  format: (value: number) => string;
  durationMs?: number;
}

const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

/**
 * Chạy số mượt từ giá trị cũ → mới bằng `requestAnimationFrame` (~380ms).
 * Tự bỏ qua hiệu ứng khi người dùng bật `prefers-reduced-motion: reduce`.
 */
export const AnimatedNumber = ({ value, format, durationMs = 850 }: AnimatedNumberProps) => {
  const [displayValue, setDisplayValue] = useState(value);
  const currentRef = useRef(0);
  const initializedRef = useRef(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const from = initializedRef.current ? currentRef.current : 0;
    initializedRef.current = true;

    if (prefersReduced || from === value || durationMs <= 0) {
      const frame = requestAnimationFrame(() => {
        currentRef.current = value;
        setDisplayValue(value);
      });
      return () => cancelAnimationFrame(frame);
    }

    let rafId = 0;
    let startTime: number | null = null;

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const next = from + (value - from) * easeOutCubic(progress);
      currentRef.current = next;
      setDisplayValue(next);

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        currentRef.current = value;
        setDisplayValue(value);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [value, durationMs]);

  return <>{format(displayValue)}</>;
};
