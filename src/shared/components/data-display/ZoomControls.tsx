"use client";

import { RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { AppButton } from "./AppButton";

export interface ZoomControlsProps {
  zoom: number;
  canZoomIn: boolean;
  canZoomOut: boolean;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFit: () => void;
  labels: { in: string; out: string; fit: string };
}

/** Cụm −/%/+/vừa khung cho nội dung zoom được (sơ đồ tổ chức); đi cùng `useFitZoom`. */
export const ZoomControls = ({
  zoom,
  canZoomIn,
  canZoomOut,
  onZoomIn,
  onZoomOut,
  onFit,
  labels,
}: ZoomControlsProps) => (
  <div className="flex items-center gap-1.5">
    <AppButton
      type="button"
      variant="outline"
      size="sm"
      className="size-8 p-0"
      aria-label={labels.out}
      disabled={!canZoomOut}
      onClick={onZoomOut}
    >
      <ZoomOut className="size-3.5" />
    </AppButton>
    <span className="text-muted-foreground min-w-12 text-center text-xs font-semibold tabular-nums">
      {Math.round(zoom * 100)}%
    </span>
    <AppButton
      type="button"
      variant="outline"
      size="sm"
      className="size-8 p-0"
      aria-label={labels.in}
      disabled={!canZoomIn}
      onClick={onZoomIn}
    >
      <ZoomIn className="size-3.5" />
    </AppButton>
    <AppButton
      type="button"
      variant="outline"
      size="sm"
      className="size-8 p-0"
      aria-label={labels.fit}
      onClick={onFit}
    >
      <RotateCcw className="size-3.5" />
    </AppButton>
  </div>
);
