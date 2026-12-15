"use client";

import { useLocale, useTranslations } from "next-intl";
import { type OrgChartNode, resolveOrgNodeLabel } from "@/features/org-chart";
import { ErrorState, Skeleton, ZoomControls } from "@/shared/components";
import { useFitZoom } from "@/shared/hooks/use-fit-zoom";
import { cn } from "@/shared/utils/cn";
import { formatNumber } from "@/shared/utils/format.utils";

interface HrOrgChartCardProps {
  roots?: readonly OrgChartNode[];
  isLoading?: boolean;
  error?: unknown;
  onRetry?: () => void;
  mock?: boolean;
  className?: string;
}

const Stem = ({ className = "h-4" }: { className?: string }) => (
  <span aria-hidden className={`bg-success/60 w-px ${className}`} />
);

const DeptCard = ({ node, locale }: { node: OrgChartNode; locale: string }) => (
  <div className="border-success/50 bg-muted/50 flex h-full w-full flex-col items-center gap-1 rounded-xl border px-3 py-2.5 text-center">
    <span className="text-muted-foreground w-full text-xs leading-snug font-semibold">
      {resolveOrgNodeLabel(node, locale)}
    </span>
    <span className="text-foreground mt-auto text-xl font-bold tracking-tight tabular-nums">
      {formatNumber(node.headcount)}
    </span>
  </div>
);

/**
 * Một hàng đơn vị cùng cấp. Lưới 2 hàng (thẻ / nhánh con) với `subgrid` để các thẻ cùng hàng cao bằng nhau,
 * còn nhánh con của từng thẻ vẫn thả xuống riêng. Đường nối chỉ là nét thẳng, không mũi tên/icon.
 */
const OrgTreeRow = ({ nodes, locale }: { nodes: readonly OrgChartNode[]; locale: string }) => {
  if (nodes.length === 0) return null;
  const hasSiblings = nodes.length > 1;

  return (
    <div className="mx-auto grid min-w-max auto-cols-max grid-flow-col grid-rows-[auto_auto] justify-center px-2">
      {nodes.map((node, index) => (
        <div
          key={node.id}
          className="relative row-span-2 grid grid-rows-subgrid justify-items-center px-2"
        >
          {hasSiblings && index > 0 && (
            <span aria-hidden className="border-success/60 absolute top-0 left-0 w-1/2 border-t" />
          )}
          {hasSiblings && index < nodes.length - 1 && (
            <span aria-hidden className="border-success/60 absolute top-0 right-0 w-1/2 border-t" />
          )}
          <div className="flex flex-col items-center">
            <Stem className="h-4" />
            <div className="flex w-56 flex-1 flex-col">
              <DeptCard node={node} locale={locale} />
            </div>
          </div>
          {node.children.length > 0 ? (
            <div className="flex flex-col items-center">
              <Stem />
              <OrgTreeRow nodes={node.children} locale={locale} />
            </div>
          ) : (
            <span aria-hidden />
          )}
        </div>
      ))}
    </div>
  );
};

const RolePill = ({ label, tone }: { label: string; tone: "bod" | "exec" }) => (
  <span
    className={
      tone === "bod"
        ? "border-warning/90 bg-warning-soft text-foreground inline-flex rounded-xl border px-6 py-1.5 text-sm font-bold"
        : "border-success/50 bg-success-soft text-foreground inline-flex rounded-xl border px-5 py-1.5 text-sm font-semibold"
    }
  >
    {label}
  </span>
);

/**
 * Sơ đồ tổ chức HR: cây đơn giản (không icon), quan hệ cha–con lấy từ BE, kèm số nhân sự từng đơn vị.
 * Không có tiêu đề riêng: nhóm `OverviewGroup` bên ngoài đã ghi "Sơ Đồ Tổ Chức" (tránh lặp chữ); chỉ giữ cụm zoom.
 */
export const HrOrgChartCard = ({
  roots = [],
  isLoading = false,
  error,
  onRetry,
  mock = false,
  className,
}: HrOrgChartCardProps) => {
  const t = useTranslations("overview.hr");
  const locale = useLocale();

  const bod = roots.find((node) => node.level === 0) ?? roots[0];
  const levelOne = bod?.children ?? [];
  const showTree = !error && !isLoading && Boolean(bod);

  // Vừa khung lại khi cây hiện ra hoặc dữ liệu cây đổi; khung đổi kích thước thì hook tự theo dõi.
  const { viewportRef, contentRef, zoom, zoomIn, zoomOut, zoomFit, canZoomIn, canZoomOut } =
    useFitZoom({ fitKey: showTree ? roots : null });

  return (
    <section
      aria-label={t("orgChart.title")}
      data-mock={mock || undefined}
      className={cn(
        "bg-card rounded-2xl border p-4 shadow-2xs",
        mock ? "border-warning/90 bg-warning-soft/25 border-dashed" : "border-border",
        className,
      )}
    >
      {showTree && (
        <div className="mb-3 flex justify-end">
          <ZoomControls
            zoom={zoom}
            canZoomIn={canZoomIn}
            canZoomOut={canZoomOut}
            onZoomIn={zoomIn}
            onZoomOut={zoomOut}
            onFit={zoomFit}
            labels={{
              in: t("orgChart.zoom.in"),
              out: t("orgChart.zoom.out"),
              fit: t("orgChart.zoom.fit"),
            }}
          />
        </div>
      )}
      {Boolean(error) && <ErrorState error={error} onRetry={onRetry} />}
      {!error && isLoading && <Skeleton className="h-56 w-full rounded-2xl" />}
      {!error && !isLoading && !bod && (
        <p className="text-muted-foreground py-6 text-center text-sm">{t("orgChart.empty")}</p>
      )}
      {!error && !isLoading && bod ? (
        <div ref={viewportRef} className="max-h-[70vh] overflow-auto">
          <div ref={contentRef} className="flex min-w-max flex-col items-center" style={{ zoom }}>
            <RolePill tone="bod" label={resolveOrgNodeLabel(bod, locale)} />
            {levelOne.length === 0 ? (
              <p className="text-muted-foreground py-4 text-center text-sm">
                {t("orgChart.empty")}
              </p>
            ) : (
              <div className="flex flex-col items-center gap-6">
                {levelOne.map((exec) => (
                  <div key={exec.id} className="flex flex-col items-center">
                    <Stem />
                    {exec.children.length > 0 ? (
                      <>
                        <RolePill tone="exec" label={resolveOrgNodeLabel(exec, locale)} />
                        <Stem className="h-3" />
                        <OrgTreeRow nodes={exec.children} locale={locale} />
                      </>
                    ) : (
                      <div className="w-56">
                        <DeptCard node={exec} locale={locale} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : null}
    </section>
  );
};
