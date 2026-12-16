"use client";

import { useMemo, useState } from "react";
import { BriefcaseBusiness, Crown, Minus, Plus, UsersRound } from "lucide-react";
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

interface TreeIndex {
  ancestors: Map<number, Set<number>>;
  descendants: Map<number, Set<number>>;
  maxDeptHeadcount: number;
}

/** Lập chỉ mục tuyến báo cáo (tổ tiên / nhánh con) để highlight lineage mượt khi rê chuột. */
const buildTreeIndex = (roots: readonly OrgChartNode[]): TreeIndex => {
  const ancestors = new Map<number, Set<number>>();
  const descendants = new Map<number, Set<number>>();
  let maxDeptHeadcount = 0;

  const walk = (node: OrgChartNode, path: number[], depth: number): Set<number> => {
    ancestors.set(node.id, new Set(path));
    if (depth >= 2 && node.headcount > maxDeptHeadcount) {
      maxDeptHeadcount = node.headcount;
    }
    const sub = new Set<number>();
    for (const child of node.children) {
      sub.add(child.id);
      for (const grand of walk(child, [...path, node.id], depth + 1)) {
        sub.add(grand);
      }
    }
    descendants.set(node.id, sub);
    return sub;
  };

  for (const root of roots) {
    walk(root, [], 0);
  }

  return { ancestors, descendants, maxDeptHeadcount };
};

const Stem = ({ active = false, className = "h-5" }: { active?: boolean; className?: string }) => (
  <span
    aria-hidden
    className={cn(
      "w-px transition-colors duration-200",
      active ? "bg-primary" : "bg-primary/35",
      className,
    )}
  />
);

const ConnectorDot = ({ active = false }: { active?: boolean }) => (
  <span
    aria-hidden
    className={cn(
      "ring-card z-10 -mb-1 size-1.5 rounded-full ring-2 transition-colors duration-200",
      active ? "bg-primary scale-110" : "bg-primary/50",
    )}
  />
);

interface OrgCardRenderContext {
  locale: string;
  maxDeptHeadcount: number;
  hoveredId: number | null;
  activeLineage: Set<number> | null;
  collapsedIds: ReadonlySet<number>;
  onHover: (id: number | null) => void;
  onToggleCollapse: (id: number) => void;
  labels: { collapseBranch: string; expandBranch: string };
}

const DeptCard = ({
  node,
  depth,
  ctx,
}: {
  node: OrgChartNode;
  depth: number;
  ctx: OrgCardRenderContext;
}) => {
  const isPrimaryTier = depth === 0;
  const isHovered = ctx.hoveredId === node.id;
  const isInLineage = ctx.activeLineage === null || ctx.activeLineage.has(node.id);
  const isHighlighted = ctx.activeLineage !== null && ctx.activeLineage.has(node.id);
  const barPercent =
    ctx.maxDeptHeadcount > 0
      ? Math.max(8, Math.round((node.headcount / ctx.maxDeptHeadcount) * 100))
      : 0;

  return (
    <div
      tabIndex={0}
      onMouseEnter={() => ctx.onHover(node.id)}
      onMouseLeave={() => ctx.onHover(null)}
      onFocus={() => ctx.onHover(node.id)}
      onBlur={() => ctx.onHover(null)}
      className={cn(
        "bg-card relative flex h-full w-full cursor-default flex-col items-center text-center transition-all duration-200 outline-none",
        "focus-visible:ring-ring focus-visible:ring-2",
        isPrimaryTier
          ? "rounded-2xl border px-4 py-3.5 shadow-2xs"
          : "rounded-xl border px-3.5 py-2.5 shadow-2xs",
        isHovered
          ? "border-primary ring-primary/15 -translate-y-0.5 shadow-md ring-2"
          : isHighlighted
            ? "border-primary/70 shadow-sm"
            : isPrimaryTier
              ? "border-border hover:border-primary/60"
              : "border-border/90 bg-card/95 hover:border-primary/55",
        !isInLineage && "opacity-40",
      )}
    >
      <span
        className={cn(
          "w-full leading-snug",
          isPrimaryTier
            ? "text-foreground text-xs font-semibold"
            : "text-muted-foreground text-xs font-medium",
          isHighlighted && !isPrimaryTier && "text-foreground font-semibold",
        )}
      >
        {resolveOrgNodeLabel(node, ctx.locale)}
      </span>

      <span
        className={cn(
          "text-foreground mt-auto inline-flex items-center justify-center gap-1.5 pt-2.5 tracking-tight tabular-nums",
          isPrimaryTier ? "text-xl font-extrabold" : "text-base font-bold",
        )}
      >
        <UsersRound
          aria-hidden
          className={cn(
            "shrink-0 transition-colors duration-200",
            isPrimaryTier ? "text-primary size-4" : "text-primary/80 size-3.5",
            isHighlighted && "text-primary",
          )}
        />
        <span>{formatNumber(node.headcount)}</span>
      </span>

      {/* Thanh tỷ trọng nhân sự mảnh ở tầng khối chính giúp nhận diện ngay đơn vị nòng cốt. */}
      {isPrimaryTier && ctx.maxDeptHeadcount > 0 && (
        <div aria-hidden className="bg-muted mt-3 h-1 w-full overflow-hidden rounded-full">
          <div
            className={cn(
              "h-full rounded-full transition-all duration-300",
              isHighlighted ? "bg-primary" : "bg-primary/65",
            )}
            style={{ width: `${barPercent}%` }}
          />
        </div>
      )}
    </div>
  );
};

/**
 * Một hàng đơn vị cùng cấp. Lưới 2 hàng (thẻ / nhánh con) với `subgrid` để các thẻ cùng hàng cao bằng nhau,
 * đường nối bo góc mềm + chấm nút giao + nút thu/mở nhánh trực tiếp tại chân nút cha.
 */
const OrgTreeRow = ({
  nodes,
  depth,
  ctx,
}: {
  nodes: readonly OrgChartNode[];
  depth: number;
  ctx: OrgCardRenderContext;
}) => {
  if (nodes.length === 0) return null;
  const hasSiblings = nodes.length > 1;
  const cardWidthClass = depth === 0 ? "w-52" : "w-44";
  const mid = (nodes.length - 1) / 2;
  const activeIndices =
    ctx.activeLineage === null
      ? []
      : nodes.map((n, idx) => (ctx.activeLineage!.has(n.id) ? idx : -1)).filter((idx) => idx >= 0);

  return (
    <div className="mx-auto grid min-w-max auto-cols-max grid-flow-col grid-rows-[auto_auto] justify-center px-2">
      {nodes.map((node, index) => {
        const isFirst = index === 0;
        const isLast = index === nodes.length - 1;
        const isCollapsed = ctx.collapsedIds.has(node.id);
        const isNodeActive = ctx.activeLineage !== null && ctx.activeLineage.has(node.id);
        // Đường ngang nửa trái/phải của cột `index` sáng khi nằm giữa trục giữa `mid` và ít nhất 1 nhánh con đang active.
        const isLeftBarActive = activeIndices.some(
          (a) => Math.min(a, mid) < index && Math.max(a, mid) >= index,
        );
        const isRightBarActive = activeIndices.some(
          (a) => Math.min(a, mid) <= index && Math.max(a, mid) > index,
        );

        return (
          <div
            key={node.id}
            className="relative row-span-2 grid grid-rows-subgrid justify-items-center px-2.5"
          >
            {/* Thanh nối ngang giữa các anh chị em, bo góc mềm tại 2 đầu hàng. */}
            {hasSiblings && !isFirst && (
              <span
                aria-hidden
                className={cn(
                  "pointer-events-none absolute top-0 left-0 w-1/2 border-t transition-colors duration-200",
                  isLast && "h-3 rounded-tr-xl border-r",
                  isLeftBarActive ? "border-primary" : "border-primary/35",
                )}
              />
            )}
            {hasSiblings && !isLast && (
              <span
                aria-hidden
                className={cn(
                  "pointer-events-none absolute top-0 right-0 w-1/2 border-t transition-colors duration-200",
                  isFirst && "h-3 rounded-tl-xl border-l",
                  isRightBarActive ? "border-primary" : "border-primary/35",
                )}
              />
            )}

            <div className="flex flex-col items-center">
              {/* Nhánh ngoài cùng đã có đoạn dọc từ góc bo tròn 12px nên nối tiếp phần còn lại cho liền mạch. */}
              {hasSiblings && (isFirst || isLast) ? (
                <div className="flex flex-col items-center pt-3">
                  <Stem active={isNodeActive} className="h-3" />
                </div>
              ) : (
                <Stem active={isNodeActive} className="h-6" />
              )}
              <ConnectorDot active={isNodeActive} />
              <div className={cn("flex flex-1 flex-col", cardWidthClass)}>
                <DeptCard node={node} depth={depth} ctx={ctx} />
              </div>
            </div>

            {node.children.length > 0 ? (
              <div className="flex flex-col items-center">
                <Stem active={isNodeActive && !isCollapsed} className="h-3" />
                <button
                  type="button"
                  onClick={() => ctx.onToggleCollapse(node.id)}
                  aria-expanded={!isCollapsed}
                  aria-label={isCollapsed ? ctx.labels.expandBranch : ctx.labels.collapseBranch}
                  className={cn(
                    "bg-card border-border text-muted-foreground hover:border-primary hover:text-primary focus-visible:ring-ring z-10 inline-flex h-5 min-w-5 cursor-pointer items-center justify-center gap-0.5 rounded-full border px-1.5 text-[11px] font-semibold tabular-nums shadow-2xs transition-all duration-150 outline-none focus-visible:ring-2 active:scale-95",
                    isCollapsed && "border-primary/60 text-primary bg-primary-soft",
                  )}
                >
                  {isCollapsed ? (
                    <>
                      <Plus aria-hidden className="size-3 shrink-0" />
                      <span>{node.children.length}</span>
                    </>
                  ) : (
                    <Minus aria-hidden className="size-3 shrink-0" />
                  )}
                </button>
                {!isCollapsed && (
                  <>
                    <Stem active={isNodeActive} className="h-3" />
                    <OrgTreeRow nodes={node.children} depth={depth + 1} ctx={ctx} />
                  </>
                )}
              </div>
            ) : (
              <span aria-hidden />
            )}
          </div>
        );
      })}
    </div>
  );
};

const ExecutiveNode = ({
  node,
  tone,
  ctx,
}: {
  node: OrgChartNode;
  tone: "bod" | "exec";
  ctx: OrgCardRenderContext;
}) => {
  const isHovered = ctx.hoveredId === node.id;
  const isInLineage = ctx.activeLineage === null || ctx.activeLineage.has(node.id);
  const isHighlighted = ctx.activeLineage !== null && ctx.activeLineage.has(node.id);

  return (
    <div
      tabIndex={0}
      onMouseEnter={() => ctx.onHover(node.id)}
      onMouseLeave={() => ctx.onHover(null)}
      onFocus={() => ctx.onHover(node.id)}
      onBlur={() => ctx.onHover(null)}
      className={cn(
        "inline-flex min-w-44 cursor-default items-center justify-center gap-2 rounded-2xl border px-7 py-2.5 text-sm font-bold tracking-tight transition-all duration-200 outline-none",
        "focus-visible:ring-ring focus-visible:ring-2",
        tone === "bod"
          ? "border-warning/80 bg-warning-soft text-foreground shadow-2xs"
          : "border-primary bg-primary text-primary-foreground shadow-sm",
        isHovered && "-translate-y-0.5 shadow-md",
        tone === "bod" && isHighlighted && "border-warning ring-warning/20 ring-2",
        tone === "exec" && isHighlighted && "ring-primary/25 ring-2",
        !isInLineage && "opacity-45",
      )}
    >
      {tone === "bod" ? (
        <Crown aria-hidden className="text-warning size-4 shrink-0" />
      ) : (
        <BriefcaseBusiness aria-hidden className="text-primary-foreground/90 size-4 shrink-0" />
      )}
      <span>{resolveOrgNodeLabel(node, ctx.locale)}</span>
    </div>
  );
};

/**
 * Sơ đồ tổ chức HR (Architectural Executive Org Chart):
 * - Nền chấm bi kiến trúc thoáng rộng, cụm Zoom nổi kính mờ ở góc trên phải.
 * - Phân 4 tầng thị giác rõ nét (BOD · CEO · Khối chính kèm thanh tỷ trọng · Đơn vị trực thuộc).
 * - Tương tác Lineage Highlight khi rê chuột và nút thu/mở nhánh trực tiếp tại nút cha.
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
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [collapsedIds, setCollapsedIds] = useState<Set<number>>(() => new Set());

  const bod = roots.find((node) => node.level === 0) ?? roots[0];
  const levelOne = bod?.children ?? [];
  const showTree = !error && !isLoading && Boolean(bod);

  const treeIndex = useMemo(() => buildTreeIndex(roots), [roots]);

  const activeLineage = useMemo(() => {
    if (hoveredId === null) return null;
    const set = new Set<number>([hoveredId]);
    for (const id of treeIndex.ancestors.get(hoveredId) ?? []) set.add(id);
    for (const id of treeIndex.descendants.get(hoveredId) ?? []) set.add(id);
    return set;
  }, [hoveredId, treeIndex]);

  const toggleCollapse = (id: number) => {
    setCollapsedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // Vừa khung lại khi cây hiện ra, dữ liệu cây đổi hoặc người dùng thu/mở nhánh.
  const fitKey = showTree ? `${roots.length}-${collapsedIds.size}` : null;
  const { viewportRef, contentRef, zoom, zoomIn, zoomOut, zoomFit, canZoomIn, canZoomOut } =
    useFitZoom({ fitKey });

  const renderCtx: OrgCardRenderContext = {
    locale,
    maxDeptHeadcount: treeIndex.maxDeptHeadcount,
    hoveredId,
    activeLineage,
    collapsedIds,
    onHover: setHoveredId,
    onToggleCollapse: toggleCollapse,
    labels: {
      collapseBranch: t("orgChart.collapseBranch"),
      expandBranch: t("orgChart.expandBranch"),
    },
  };

  return (
    <section
      aria-label={t("orgChart.title")}
      data-mock={mock || undefined}
      className={cn(
        "bg-muted/20 relative overflow-hidden rounded-2xl border",
        mock ? "border-warning/90 bg-warning-soft/25 border-dashed" : "border-border",
        className,
      )}
      style={{
        backgroundImage:
          "radial-gradient(circle, color-mix(in srgb, var(--border) 95%, transparent) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      {showTree && (
        <div className="bg-card/85 border-border absolute top-3 right-3 z-20 rounded-full border px-1.5 py-1 shadow-xs backdrop-blur-md">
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

      {Boolean(error) && (
        <div className="p-4">
          <ErrorState error={error} onRetry={onRetry} />
        </div>
      )}
      {!error && isLoading && (
        <div className="p-4">
          <Skeleton className="h-64 w-full rounded-2xl" />
        </div>
      )}
      {!error && !isLoading && !bod && (
        <p className="text-muted-foreground py-10 text-center text-sm">{t("orgChart.empty")}</p>
      )}
      {!error && !isLoading && bod ? (
        <div ref={viewportRef} className="max-h-[70vh] overflow-auto px-6 pt-14 pb-8 sm:pt-8">
          <div ref={contentRef} className="flex min-w-max flex-col items-center" style={{ zoom }}>
            <ExecutiveNode node={bod} tone="bod" ctx={renderCtx} />
            {levelOne.length === 0 ? (
              <p className="text-muted-foreground py-4 text-center text-sm">
                {t("orgChart.empty")}
              </p>
            ) : (
              <div className="flex flex-col items-center gap-6">
                {levelOne.map((exec) => {
                  const isExecActive = activeLineage !== null && activeLineage.has(exec.id);
                  return (
                    <div key={exec.id} className="flex flex-col items-center">
                      <Stem active={isExecActive} className="h-5" />
                      {exec.children.length > 0 ? (
                        <>
                          <ExecutiveNode node={exec} tone="exec" ctx={renderCtx} />
                          <Stem active={isExecActive} className="h-5" />
                          <OrgTreeRow nodes={exec.children} depth={0} ctx={renderCtx} />
                        </>
                      ) : (
                        <div className="w-52">
                          <DeptCard node={exec} depth={0} ctx={renderCtx} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      ) : null}
    </section>
  );
};
