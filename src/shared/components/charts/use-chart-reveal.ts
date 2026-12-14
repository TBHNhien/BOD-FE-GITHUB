"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Kích hoạt hiệu ứng vẽ biểu đồ khi phần tử đi vào khung nhìn (viewport)
 * và vẽ lại mượt khi `resetKey` đổi (VD đổi năm/bộ lọc), tránh trường hợp biểu đồ nằm phía dưới
 * chạy xong hiệu ứng trước khi người dùng cuộn tới xem.
 */
export const useChartReveal = <T extends Element = SVGSVGElement>(resetKey?: string) => {
  const ref = useRef<T | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [prevKey, setPrevKey] = useState(resetKey);

  if (resetKey !== prevKey) {
    setPrevKey(resetKey);
    if (revealed) setRevealed(false);
  }

  useEffect(() => {
    if (revealed) return;
    const el = ref.current;
    if (!el) return;

    let raf1 = 0;
    let raf2 = 0;
    const trigger = () => {
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => setRevealed(true));
      });
    };

    if (typeof IntersectionObserver === "undefined") {
      trigger();
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          io.disconnect();
          trigger();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [revealed, resetKey]);

  return { ref, revealed };
};
