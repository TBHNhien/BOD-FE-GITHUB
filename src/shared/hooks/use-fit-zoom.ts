"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";

interface UseFitZoomOptions {
  min?: number;
  max?: number;
  step?: number;
  /** Chừa mép (px) khi vừa khung để thẻ ngoài cùng không chạm viền. */
  padding?: number;
  /** Đổi giá trị khi nội dung đổi (dữ liệu tải xong, thêm/bớt nút) để vừa khung lại. */
  fitKey?: unknown;
}

const round2 = (value: number) => Math.round(value * 100) / 100;

/**
 * Zoom cho nội dung rộng (sơ đồ cây): mặc định tự thu nhỏ cho vừa bề ngang khung (không phóng quá 100%),
 * tự vừa lại khi khung đổi kích thước; bấm −/+ thì chuyển sang chỉnh tay, `zoomFit` trả về tự vừa khung.
 * Gắn `viewportRef` vào khung cuộn và `contentRef` + `style={{ zoom }}` vào nội dung.
 * Khung cuộn phải có `[scrollbar-gutter:stable_both-edges]`: nếu thanh cuộn dọc hiện/ẩn làm đổi bề ngang
 * thì zoom đổi → chiều cao đổi → thanh cuộn lại đổi, sơ đồ phóng to thu nhỏ liên tục.
 */
export const useFitZoom = ({
  // Sơ đồ nhiều nhánh trên điện thoại cần ~25–30% mới vừa khung (BOD 17/12: mobile phải tự thu nhỏ hết).
  min = 0.2,
  max = 1.5,
  step = 0.1,
  padding = 8,
  fitKey,
}: UseFitZoomOptions = {}) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const [autoFit, setAutoFit] = useState(true);

  const clamp = useCallback(
    (value: number) => Math.min(max, Math.max(min, round2(value))),
    [min, max],
  );

  const fitToViewport = useCallback(() => {
    const viewport = viewportRef.current;
    const content = contentRef.current;
    if (!viewport || !content) return;

    // Đo bề ngang tự nhiên ở 100% để không lệch khi đang zoom.
    const previousZoom = content.style.zoom;
    content.style.zoom = "1";
    const naturalWidth = content.scrollWidth;
    content.style.zoom = previousZoom;
    if (naturalWidth <= 0) return;
    // Đã vừa khung ở 100% thì giữ 100%, không trừ mép thành 99%.

    // clientWidth gồm cả padding của khung cuộn (VD `px-6`) nên phải trừ ra, không thì vẫn tràn và bị cắt 2 bên.
    const style = getComputedStyle(viewport);
    const innerWidth =
      viewport.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    if (naturalWidth <= innerWidth) {
      setZoom(clamp(1));
      return;
    }
    const available = Math.max(innerWidth - padding, 1);
    setZoom(clamp(Math.min(1, available / naturalWidth)));
  }, [clamp, padding]);

  useLayoutEffect(() => {
    if (autoFit) fitToViewport();
  }, [autoFit, fitToViewport, fitKey]);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => {
      if (autoFit) fitToViewport();
    });
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [autoFit, fitToViewport, fitKey]);

  const zoomOut = () => {
    setAutoFit(false);
    setZoom((prev) => clamp(prev - step));
  };
  const zoomIn = () => {
    setAutoFit(false);
    setZoom((prev) => clamp(prev + step));
  };
  const zoomFit = () => {
    setAutoFit(true);
    fitToViewport();
  };

  return {
    viewportRef,
    contentRef,
    zoom,
    zoomIn,
    zoomOut,
    zoomFit,
    canZoomIn: zoom < max,
    canZoomOut: zoom > min,
  };
};
