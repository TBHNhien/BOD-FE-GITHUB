"use client";

import { useEffect, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/shared/utils/cn";
import { formatDecimal } from "@/shared/utils/format.utils";

export interface DonutSegment {
  label: string;
  value: number;
  /** CSS color, ưu tiên token: `var(--chart-1)`. */
  color: string;
  /** Chuỗi giá trị định dạng sẵn để hiện trong tâm vòng & tooltip khi hover (tuỳ chọn). */
  tooltipValue?: string;
}

interface DonutChartProps {
  segments: readonly DonutSegment[];
  size?: number;
  thickness?: number;
  /** Nội dung tâm vòng (số neo + nhãn). */
  center?: ReactNode;
  ariaLabel: string;
  /** Hiện % ngay trên từng phần của vòng (bỏ qua phần < 5%). */
  showPercent?: boolean;
  /** Cho phép bấm từng phần (lọc theo phần đó); trả về `label` của phần được bấm. */
  onSegmentClick?: (label: string) => void;
  /** Phần đang được chọn — các phần còn lại mờ đi. */
  activeLabel?: string;
  /** Co giãn theo bề rộng khung chứa (tối đa `size`px, luôn vuông) thay vì cố định `size`px. */
  fluid?: boolean;
  /** Nhãn lát đang được rê chuột (đồng bộ 2 chiều với `DonutLegend`). */
  hoveredLabel?: string | null;
  /** Callback khi rê chuột vào/ra lát trên vòng tròn (đồng bộ với `DonutLegend`). */
  onHoverChange?: (label: string | null) => void;
  /** Khi hover 1 lát (hoặc dòng chú thích), tạm hiển thị giá trị & tên lát đó ở tâm vòng. */
  hoverCenter?: boolean;
}

/**
 * Biểu đồ vòng thuần SVG (stroke-dasharray):
 * - Quét cung mượt theo chiều kim đồng hồ khi mở trang / đổi kỳ lọc (`--ease-macos`).
 * - Đồng bộ highlight 2 chiều với `DonutLegend` + tạm hiện lát đang hover ngay tâm vòng.
 */
export const DonutChart = ({
  segments,
  size = 148,
  thickness = 20,
  center,
  ariaLabel,
  showPercent = false,
  onSegmentClick,
  activeLabel,
  fluid = false,
  hoveredLabel: controlledHovered,
  onHoverChange,
  hoverCenter = true,
}: DonutChartProps) => {
  const [internalHovered, setInternalHovered] = useState<string | null>(null);
  const [hoveredFromSvg, setHoveredFromSvg] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setRevealed(true));
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, []);

  const isControlled = controlledHovered !== undefined;
  const activeHover = isControlled ? controlledHovered : internalHovered;

  const setHover = (label: string | null, fromSvg = false) => {
    setHoveredFromSvg(label !== null && fromSvg);
    if (!isControlled) setInternalHovered(label);
    onHoverChange?.(label);
  };

  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  const total = segments.reduce((sum, seg) => sum + Math.max(0, seg.value), 0);

  const arcs = segments.reduce<
    { seg: DonutSegment; length: number; offset: number; fraction: number }[]
  >((acc, seg) => {
    const positive = Math.max(0, seg.value);
    const fraction = total > 0 ? positive / total : 0;
    const length = fraction * circumference;
    const offset = acc.reduce((sum, a) => sum + a.length, 0);
    return [...acc, { seg, length, offset, fraction }];
  }, []);

  const hoveredArc = activeHover ? (arcs.find((a) => a.seg.label === activeHover) ?? null) : null;
  const holeInsetPercent = ((thickness + 2) / size) * 100;
  const showHoverCenter = hoverCenter && Boolean(hoveredArc) && Boolean(center);

  return (
    <div
      className={fluid ? "@container relative w-full" : "@container relative shrink-0"}
      style={fluid ? { maxWidth: size, aspectRatio: "1 / 1" } : { width: size, height: size }}
      onMouseLeave={() => setHover(null, false)}
    >
      {Boolean(hoveredArc) && hoveredFromSvg && (
        <div
          role="tooltip"
          className="border-border bg-popover text-popover-foreground pointer-events-none absolute -top-2 left-1/2 z-20 w-max -translate-x-1/2 -translate-y-full rounded-xl border px-3 py-1.5 text-xs whitespace-nowrap shadow-lg"
        >
          <div className="flex items-center gap-1.5">
            <span
              aria-hidden
              className="size-2 shrink-0 rounded-full"
              style={{ backgroundColor: hoveredArc!.seg.color }}
            />
            <span className="font-semibold">{hoveredArc!.seg.label}</span>
          </div>
          <p className="mt-0.5 font-bold text-nowrap tabular-nums">
            {hoveredArc!.seg.tooltipValue ? (
              <>
                {hoveredArc!.seg.tooltipValue}
                <span className="text-muted-foreground ml-1.5 font-normal">
                  ({formatDecimal(hoveredArc!.fraction * 100)}%)
                </span>
              </>
            ) : (
              `${formatDecimal(hoveredArc!.fraction * 100)}%`
            )}
          </p>
        </div>
      )}

      <svg
        viewBox={`0 0 ${size} ${size}`}
        width={fluid ? "100%" : size}
        height={fluid ? "100%" : size}
        role="img"
        aria-label={ariaLabel}
        className="-rotate-90 overflow-visible"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--muted)"
          strokeWidth={thickness}
        />
        {arcs.map(({ seg, length, offset }) => {
          const dash = Math.max(0, length - 2);
          if (dash <= 0) return null;
          const isHovered = activeHover === seg.label;
          const dimmed =
            (Boolean(activeLabel) && activeLabel !== seg.label) ||
            (Boolean(activeHover) && !isHovered);
          const animatedDash = revealed ? dash : 0;
          const animatedOffset = revealed ? -offset : 0;

          return (
            <circle
              key={seg.label}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth={isHovered ? thickness + 3 : thickness}
              strokeDasharray={`${animatedDash} ${circumference - animatedDash}`}
              strokeDashoffset={animatedOffset}
              opacity={dimmed ? 0.28 : 1}
              style={{
                transition:
                  "stroke-dasharray 1050ms var(--ease-macos), stroke-dashoffset 1050ms var(--ease-macos), stroke-width 180ms var(--ease-macos), opacity 180ms ease-out",
                filter: isHovered
                  ? `drop-shadow(0 0 6px color-mix(in srgb, ${seg.color} 45%, transparent))`
                  : undefined,
              }}
              className={
                onSegmentClick ? "cursor-pointer focus-visible:outline-none" : "cursor-pointer"
              }
              onMouseEnter={() => setHover(seg.label, true)}
              {...(onSegmentClick
                ? {
                    role: "button",
                    tabIndex: 0,
                    "aria-label": seg.label,
                    "aria-pressed": activeLabel === seg.label,
                    onClick: () => onSegmentClick(seg.label),
                    onKeyDown: (event: KeyboardEvent<SVGCircleElement>) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        onSegmentClick(seg.label);
                      }
                    },
                  }
                : {})}
            />
          );
        })}
        {showPercent &&
          arcs.map(({ seg, length, offset, fraction }) => {
            if (fraction < 0.05) return null;
            const angle = ((offset + length / 2) / circumference) * 2 * Math.PI;
            const x = size / 2 + radius * Math.cos(angle);
            const y = size / 2 + radius * Math.sin(angle);
            const isHovered = activeHover === seg.label;
            const dimmed =
              (Boolean(activeLabel) && activeLabel !== seg.label) ||
              (Boolean(activeHover) && !isHovered);

            return (
              <text
                key={`pct-${seg.label}`}
                x={x}
                y={y}
                transform={`rotate(90 ${x} ${y})`}
                pointerEvents="none"
                textAnchor="middle"
                dominantBaseline="central"
                className={cn(
                  "fill-white text-[11px] font-bold tabular-nums transition-opacity duration-400",
                  revealed ? (dimmed ? "opacity-35" : "opacity-100") : "opacity-0",
                )}
                style={{ transitionDelay: revealed && !activeHover ? "450ms" : "0ms" }}
              >
                {Math.round(fraction * 100)}%
              </text>
            );
          })}
      </svg>

      {Boolean(center) && (
        <div
          className="pointer-events-none absolute overflow-hidden"
          style={{ inset: `${holeInsetPercent}%` }}
        >
          <div
            aria-hidden={showHoverCenter}
            className={cn(
              "flex size-full flex-col items-center justify-center px-1 text-center transition-opacity duration-150 [&>span:first-of-type]:text-[clamp(0.75rem,10.5cqw,1.125rem)] [&>span:first-of-type]:leading-tight [&>span:first-of-type]:whitespace-nowrap [&>span:last-of-type]:max-w-full [&>span:last-of-type]:truncate [&>span:last-of-type]:text-[clamp(0.625rem,7.2cqw,0.75rem)] [&>span:last-of-type]:leading-tight [&>svg]:size-[clamp(0.875rem,11cqw,1.25rem)] [&>svg]:shrink-0",
              showHoverCenter ? "opacity-0" : "opacity-100",
            )}
          >
            {center}
          </div>
          {showHoverCenter && hoveredArc && (
            <div className="absolute inset-0 flex flex-col items-center justify-center px-1 text-center transition-opacity duration-150 [&>span:first-of-type]:text-[clamp(0.75rem,10.5cqw,1.125rem)] [&>span:first-of-type]:leading-tight [&>span:first-of-type]:whitespace-nowrap [&>span:last-of-type]:max-w-full [&>span:last-of-type]:truncate [&>span:last-of-type]:text-[clamp(0.625rem,7.2cqw,0.75rem)] [&>span:last-of-type]:leading-tight">
              <span
                className="font-extrabold tracking-tight tabular-nums"
                style={{ color: hoveredArc.seg.color }}
              >
                {hoveredArc.seg.tooltipValue ?? `${formatDecimal(hoveredArc.fraction * 100)}%`}
              </span>
              <span className="text-muted-foreground font-medium">{hoveredArc.seg.label}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
