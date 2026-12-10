"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Network,
  RotateCcw,
  UserCog,
  UserRound,
  Users,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { type OrgChartNode, resolveOrgNodeLabel } from "@/features/org-chart";
import { AppButton, ErrorState, SectionCard, Skeleton } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatNumber } from "@/shared/utils/format.utils";

const ZOOM_MIN = 0.4;
const ZOOM_MAX = 1.5;
const ZOOM_STEP = 0.1;
const ZOOM_DEFAULT = 1;
const FIT_PADDING_PX = 8;

interface HrOrgChartCardProps {
  roots?: readonly OrgChartNode[];
  isLoading?: boolean;
  error?: unknown;
  onRetry?: () => void;
  mock?: boolean;
  title?: string;
  className?: string;
}

const DownLink = ({ stem = "h-3" }: { stem?: string }) => (
  <span className="flex flex-col items-center" aria-hidden>
    <span className={cn("bg-success/60 w-px", stem)} />
    <ChevronDown className="text-success -mt-1 size-3.5" />
  </span>
);

const DeptCard = ({ node, locale }: { node: OrgChartNode; locale: string }) => (
  <div className="border-success/50 bg-muted/50 flex h-full min-h-0 w-full flex-col items-center gap-1 rounded-xl border px-3 py-2.5 text-center">
    <Users className="text-success size-5 shrink-0" />
    <span className="text-muted-foreground w-full text-xs leading-snug font-semibold">
      {resolveOrgNodeLabel(node, locale)}
    </span>
    <span className="text-foreground mt-auto shrink-0 text-xl font-bold tracking-tight tabular-nums">
      {formatNumber(node.subtreeHeadcount)}
    </span>
  </div>
);

/**
 * Chia danh sách đơn vị cùng tầng thành các hàng tối đa 3 đơn vị để hiển thị rõ theo 3 cấp
 * (BOD → CEO/Điều hành → Khối/Phòng) và xem trên mobile không phải kéo ngang.
 */
const splitRows = <T,>(items: readonly T[], perRow = 3): T[][] => {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += perRow) {
    rows.push(items.slice(i, i + perRow));
  }
  return rows;
};

const TierDeptBranch = ({ node, locale }: { node: OrgChartNode; locale: string }) => (
  <div className="flex w-full flex-col items-center">
    <DeptCard node={node} locale={locale} />
    {node.children.length > 0 ? (
      <div className="mt-1 flex w-full flex-col items-center">
        <DownLink stem="h-2.5" />
        <div
          className={cn(
            "grid w-full gap-2",
            node.children.length === 1 ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2",
          )}
        >
          {node.children.map((sub) => (
            <div
              key={sub.id}
              className="border-border bg-card flex flex-col items-center gap-0.5 rounded-lg border px-2 py-2 text-center"
            >
              <span className="text-muted-foreground text-xs leading-snug font-medium">
                {resolveOrgNodeLabel(sub, locale)}
              </span>
              <span className="text-foreground text-sm font-bold tabular-nums">
                {formatNumber(sub.subtreeHeadcount)}
              </span>
            </div>
          ))}
        </div>
      </div>
    ) : null}
  </div>
);

const clampZoom = (value: number) =>
  Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Math.round(value * 100) / 100));

/** Sơ đồ tổ chức HR — OrgUnit read-only, auto-fit + zoom như màn cấu hình. */
export const HrOrgChartCard = ({
  roots = [],
  isLoading = false,
  error,
  onRetry,
  mock = false,
  title,
  className,
}: HrOrgChartCardProps) => {
  const t = useTranslations("overview.hr");
  const locale = useLocale();
  const viewportRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(ZOOM_DEFAULT);
  const [autoFit, setAutoFit] = useState(true);

  const bod = roots.find((node) => node.level === 0) ?? roots[0];
  const levelOne = bod?.children ?? [];
  const showTree = !error && !isLoading && Boolean(bod);

  const fitToViewport = useCallback(() => {
    const viewport = viewportRef.current;
    const content = contentRef.current;
    if (!viewport || !content) return;

    const previousZoom = content.style.zoom;
    content.style.zoom = "1";
    const naturalWidth = content.scrollWidth;
    content.style.zoom = previousZoom;

    if (naturalWidth <= 0) return;

    const available = Math.max(viewport.clientWidth - FIT_PADDING_PX, 1);
    setZoom(clampZoom(Math.min(ZOOM_DEFAULT, available / naturalWidth)));
  }, []);

  useLayoutEffect(() => {
    if (!autoFit || !showTree) return;
    fitToViewport();
  }, [autoFit, fitToViewport, showTree, roots, bod?.id, levelOne.length]);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => {
      if (autoFit) fitToViewport();
    });
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [autoFit, fitToViewport, showTree]);

  const zoomControls = showTree ? (
    <div className="flex items-center gap-1.5">
      <AppButton
        type="button"
        variant="outline"
        size="sm"
        className="size-8 p-0"
        aria-label={t("orgChart.zoom.out")}
        disabled={zoom <= ZOOM_MIN}
        onClick={() => {
          setAutoFit(false);
          setZoom((prev) => clampZoom(prev - ZOOM_STEP));
        }}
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
        aria-label={t("orgChart.zoom.in")}
        disabled={zoom >= ZOOM_MAX}
        onClick={() => {
          setAutoFit(false);
          setZoom((prev) => clampZoom(prev + ZOOM_STEP));
        }}
      >
        <ZoomIn className="size-3.5" />
      </AppButton>
      <AppButton
        type="button"
        variant="outline"
        size="sm"
        className="size-8 p-0"
        aria-label={t("orgChart.zoom.fit")}
        onClick={() => {
          setAutoFit(true);
          fitToViewport();
        }}
      >
        <RotateCcw className="size-3.5" />
      </AppButton>
    </div>
  ) : null;

  return (
    <SectionCard
      mock={mock}
      titleIcon={Network}
      title={title ?? t("orgChart.title")}
      headerRight={zoomControls}
      className={className}
    >
      {Boolean(error) && <ErrorState error={error} onRetry={onRetry} />}
      {!error && isLoading && <Skeleton className="h-56 w-full rounded-2xl" />}
      {!error && !isLoading && !bod && (
        <p className="text-muted-foreground py-6 text-center text-sm">{t("orgChart.empty")}</p>
      )}
      {showTree && bod ? (
        <div ref={viewportRef} className="max-h-[70vh] overflow-auto">
          <div ref={contentRef} className="flex flex-col items-center" style={{ zoom }}>
            <span className="border-warning/90 bg-warning-soft text-foreground inline-flex items-center gap-2 rounded-xl border px-6 py-1.5 text-sm font-bold">
              <UserCog aria-hidden className="text-success size-4" />
              {resolveOrgNodeLabel(bod, locale)}
            </span>

            {levelOne.length === 0 ? (
              <p className="text-muted-foreground py-4 text-center text-sm">
                {t("orgChart.empty")}
              </p>
            ) : (
              <>
                <DownLink />
                <div className="flex w-full flex-col items-center gap-8">
                  {levelOne.map((exec) => (
                    <div key={exec.id} className="flex w-full flex-col items-center">
                      {exec.children.length > 0 ? (
                        <>
                          <span className="border-success/50 bg-success-soft text-foreground inline-flex max-w-full items-center gap-2 rounded-xl border px-5 py-1.5 text-sm leading-snug font-semibold">
                            <UserRound aria-hidden className="text-success size-4 shrink-0" />
                            <span className="min-w-0 text-left">
                              {resolveOrgNodeLabel(exec, locale)}
                            </span>
                          </span>
                          <span className="bg-success/60 h-3 w-px" aria-hidden />
                          <div className="flex w-full max-w-4xl flex-col items-center gap-3 px-1">
                            {splitRows(exec.children, 3).map((row, rowIdx) => (
                              <div
                                key={row[0]?.id ?? rowIdx}
                                className="flex w-full flex-col items-center"
                              >
                                {rowIdx > 0 && <DownLink stem="h-3" />}
                                <div
                                  className="border-success/60 hidden w-4/5 border-t sm:block"
                                  aria-hidden
                                />
                                <div
                                  className={cn(
                                    "grid w-full gap-3",
                                    row.length === 1
                                      ? "max-w-xs grid-cols-1"
                                      : row.length === 2
                                        ? "max-w-xl grid-cols-1 sm:grid-cols-2"
                                        : "grid-cols-1 sm:grid-cols-3",
                                  )}
                                >
                                  {row.map((dept) => (
                                    <div key={dept.id} className="flex flex-col items-center">
                                      <DownLink stem="h-2" />
                                      <div className="flex w-full flex-1 flex-col">
                                        <TierDeptBranch node={dept} locale={locale} />
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </>
                      ) : (
                        <div className="w-full max-w-xs">
                          <DeptCard node={exec} locale={locale} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      ) : null}
    </SectionCard>
  );
};
