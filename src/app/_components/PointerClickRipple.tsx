"use client";

import { useEffect, useRef } from "react";

const MAX_RIPPLES = 12;

/**
 * Vòng sóng mảnh lan nhẹ tại điểm bấm chuột (không kèm âm thanh), hữu ích khi trình chiếu họp BOD
 * để người xem dễ theo dõi vị trí thao tác. Tự thao tác DOM trên lớp overlay cố định để không gây re-render React.
 */
export const PointerClickRipple = () => {
  const layerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const layer = layerRef.current;
      if (!layer) return;

      while (layer.childElementCount >= MAX_RIPPLES && layer.firstElementChild) {
        layer.firstElementChild.remove();
      }

      const wrapper = document.createElement("span");
      const ring = document.createElement("span");
      ring.className = "ds-click-ring";
      ring.style.left = `${event.clientX}px`;
      ring.style.top = `${event.clientY}px`;

      const dot = document.createElement("span");
      dot.className = "ds-click-dot";
      dot.style.left = `${event.clientX}px`;
      dot.style.top = `${event.clientY}px`;

      wrapper.append(ring, dot);
      layer.append(wrapper);

      let removed = false;
      const cleanup = () => {
        if (removed) return;
        removed = true;
        wrapper.remove();
      };
      ring.addEventListener("animationend", cleanup, { once: true });
      window.setTimeout(cleanup, 650);
    };

    window.addEventListener("pointerdown", handlePointerDown, { passive: true, capture: true });
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown, { capture: true });
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    />
  );
};
