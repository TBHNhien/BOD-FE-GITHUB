"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Network,
  Pencil,
  RotateCcw,
  UserCog,
  UserRound,
  Users,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { AppButton, SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatNumber } from "@/shared/utils/format.utils";
import type { OrgChartNode } from "../types/org-chart.type";
import { resolveOrgNodeLabel } from "../utils/org-chart.tree";

const ZOOM_MIN = 0.4;
const ZOOM_MAX = 1.5;
const ZOOM_STEP = 0.1;
const ZOOM_DEFAULT = 1;
const FIT_PADDING_PX = 8;

const DownLink = ({ stem = "h-3" }: { stem?: string }) => (
  <span className="flex flex-col items-center" aria-hidden>
    <span className={cn("bg-success/60 w-px", stem)} />
    <ChevronDown className="text-success -mt-1 size-3.5" />
  </span>
);

interface OrgChartTreeCardProps {
  roots: readonly OrgChartNode[];
  canUpdate: boolean;
  onEditUnit: (node: OrgChartNode) => void;
  onEditHeadcount: (node: OrgChartNode) => void;
}

interface UnitRenderContext {
  locale: string;
  canUpdate: boolean;
  onEditUnit: (node: OrgChartNode) => void;
  onEditHeadcount: (node: OrgChartNode) => void;
  editLabel: string;
  headcountLabel: string;
}

const UnitCard = ({ node, ctx }: { node: OrgChartNode; ctx: UnitRenderContext }) => (
  <div className="border-success/50 bg-muted/50 flex h-full min-h-0 w-full flex-1 flex-col items-center gap-1 rounded-xl border px-3 py-2.5 text-center">
    <Users className="text-success size-5 shrink-0" />
    <span className="text-muted-foreground w-full text-xs leading-snug font-semibold">
      {resolveOrgNodeLabel(node, ctx.locale)}
    </span>
    <button
      type="button"
      disabled={!ctx.canUpdate}
      onClick={() => ctx.onEditHeadcount(node)}
      className={cn(
        "text-foreground shrink-0 text-xl font-bold tracking-tight tabular-nums",
        ctx.canUpdate && "hover:text-primary cursor-pointer",
      )}
      title={ctx.canUpdate ? ctx.headcountLabel : undefined}
    >
      {formatNumber(node.headcount)}
    </button>
    {ctx.canUpdate ? (
      <div className="mt-auto flex w-full flex-col items-center pt-1">
        <AppButton
          type="button"
          variant="outline"
          size="sm"
          className="h-7 px-2 text-xs"
          leftIcon={<Pencil className="size-3" />}
          onClick={() => ctx.onEditUnit(node)}
        >
          {ctx.editLabel}
        </AppButton>
      </div>
    ) : null}
  </div>
);

/**
 * Kiểm tra trường hợp đối xứng gọn: một hàng có số lẻ đơn vị (≥ 3) và CHỈ duy nhất đơn vị
 * chính giữa có con (VD `BĐH · QLDA · KT-NS` với `QLDA` ở giữa trỏ xuống `Dự Án · SaaS · CĐS`).
 * Khi đó vẽ hàng trên sát đều nhau và thả nhánh con thẳng từ giữa đơn vị trung tâm xuống tầng dưới.
 */
const findCenteredSingleParent = (nodes: readonly OrgChartNode[]): OrgChartNode | null => {
  if (nodes.length < 3 || nodes.length % 2 === 0) return null;
  const parents = nodes.filter((node) => node.children.length > 0);
  if (parents.length !== 1) return null;
  const midIndex = Math.floor(nodes.length / 2);
  return nodes[midIndex]?.id === parents[0]?.id ? parents[0] : null;
};

const OrgChildrenRow = ({
  nodes,
  ctx,
}: {
  nodes: readonly OrgChartNode[];
  ctx: UnitRenderContext;
}) => {
  if (nodes.length === 0) return null;

  const centeredParent = findCenteredSingleParent(nodes);
  if (centeredParent) {
    return (
      <div className="mx-auto flex min-w-max flex-col items-center px-2">
        <div className="flex flex-nowrap items-stretch justify-center">
          {nodes.map((node, index) => (
            <div key={node.id} className="relative flex w-48 shrink-0 flex-col items-center px-2">
              {index > 0 && (
                <span
                  aria-hidden
                  className="border-success/60 absolute top-0 left-0 w-1/2 border-t"
                />
              )}
              {index < nodes.length - 1 && (
                <span
                  aria-hidden
                  className="border-success/60 absolute top-0 right-0 w-1/2 border-t"
                />
              )}
              <DownLink stem="h-2.5" />
              <div className="flex w-full flex-1 flex-col">
                <UnitCard node={node} ctx={ctx} />
              </div>
            </div>
          ))}
        </div>
        <span className="bg-success/60 h-4 w-px" aria-hidden />
        <OrgChildrenRow nodes={centeredParent.children} ctx={ctx} />
      </div>
    );
  }

  const hasSiblings = nodes.length > 1;
  // Lưới 2 hàng: hàng 1 = mũi tên + thẻ, hàng 2 = nhánh con. Mỗi cột dùng `subgrid` nên các thẻ cùng
  // hàng luôn cao bằng nhau (theo thẻ cao nhất), còn nhánh con của từng thẻ vẫn thả xuống riêng.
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
            <DownLink stem="h-2.5" />
            <div className="flex w-48 flex-1 shrink-0 flex-col">
              <UnitCard node={node} ctx={ctx} />
            </div>
          </div>
          {node.children.length > 0 ? (
            <div className="flex flex-col items-center">
              <span className="bg-success/60 h-4 w-px" aria-hidden />
              <OrgChildrenRow nodes={node.children} ctx={ctx} />
            </div>
          ) : (
            <span aria-hidden />
          )}
        </div>
      ))}
    </div>
  );
};

const clampZoom = (value: number) =>
  Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Math.round(value * 100) / 100));

/** Cây sơ đồ đa tầng — auto-fit bề ngang khung; ± chỉnh tay; nút xoay = vừa khung lại. */
export const OrgChartTreeCard = ({
  roots,
  canUpdate,
  onEditUnit,
  onEditHeadcount,
}: OrgChartTreeCardProps) => {
  const t = useTranslations("orgChart");
  const locale = useLocale();
  const viewportRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(ZOOM_DEFAULT);
  const [autoFit, setAutoFit] = useState(true);

  const bod = roots.find((node) => node.level === 0) ?? roots[0];
  const levelOne = bod?.children ?? [];

  const ctx: UnitRenderContext = {
    locale,
    canUpdate,
    onEditUnit,
    onEditHeadcount,
    editLabel: t("actions.edit"),
    headcountLabel: t("actions.editHeadcount"),
  };

  const fitToViewport = useCallback(() => {
    const viewport = viewportRef.current;
    const content = contentRef.current;
    if (!viewport || !content) return;

    // Đo kích thước tự nhiên ở 100% để tránh lệch khi đang zoom.
    const previousZoom = content.style.zoom;
    content.style.zoom = "1";
    const naturalWidth = content.scrollWidth;
    content.style.zoom = previousZoom;

    if (naturalWidth <= 0) return;

    const available = Math.max(viewport.clientWidth - FIT_PADDING_PX, 1);
    setZoom(clampZoom(Math.min(ZOOM_DEFAULT, available / naturalWidth)));
  }, []);

  useLayoutEffect(() => {
    if (!autoFit) return;
    fitToViewport();
  }, [autoFit, fitToViewport, roots, bod?.id, levelOne.length]);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => {
      if (autoFit) fitToViewport();
    });
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [autoFit, fitToViewport]);

  const zoomOut = () => {
    setAutoFit(false);
    setZoom((prev) => clampZoom(prev - ZOOM_STEP));
  };
  const zoomIn = () => {
    setAutoFit(false);
    setZoom((prev) => clampZoom(prev + ZOOM_STEP));
  };
  const zoomFit = () => {
    setAutoFit(true);
    fitToViewport();
  };

  const zoomControls = (
    <div className="flex items-center gap-1.5">
      <AppButton
        type="button"
        variant="outline"
        size="sm"
        className="size-8 p-0"
        aria-label={t("zoom.out")}
        disabled={zoom <= ZOOM_MIN}
        onClick={zoomOut}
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
        aria-label={t("zoom.in")}
        disabled={zoom >= ZOOM_MAX}
        onClick={zoomIn}
      >
        <ZoomIn className="size-3.5" />
      </AppButton>
      <AppButton
        type="button"
        variant="outline"
        size="sm"
        className="size-8 p-0"
        aria-label={t("zoom.fit")}
        onClick={zoomFit}
      >
        <RotateCcw className="size-3.5" />
      </AppButton>
    </div>
  );

  if (!bod) {
    return (
      <SectionCard titleIcon={Network} title={t("treeTitle")}>
        <p className="text-muted-foreground py-6 text-center text-sm">{t("emptyTree")}</p>
      </SectionCard>
    );
  }

  return (
    <SectionCard titleIcon={Network} title={t("treeTitle")} headerRight={zoomControls}>
      <div ref={viewportRef} className="max-h-[70vh] overflow-auto">
        <div ref={contentRef} className="flex flex-col items-center" style={{ zoom }}>
          <button
            type="button"
            onClick={() => canUpdate && onEditUnit(bod)}
            className={cn(
              "border-warning/90 bg-warning-soft text-foreground inline-flex items-center gap-2 rounded-xl border px-6 py-1.5 text-sm font-bold",
              canUpdate && "hover:border-warning cursor-pointer",
            )}
          >
            <UserCog aria-hidden className="text-success size-4" />
            {resolveOrgNodeLabel(bod, locale)}
          </button>

          {levelOne.length === 0 ? (
            <p className="text-muted-foreground py-4 text-center text-sm">
              {t("emptyDepartments")}
            </p>
          ) : (
            <>
              <DownLink />
              <div className="flex w-full flex-col items-center gap-8">
                {levelOne.map((exec) => (
                  <div key={exec.id} className="flex w-full flex-col items-center">
                    {exec.children.length > 0 ? (
                      <>
                        <button
                          type="button"
                          onClick={() => canUpdate && onEditUnit(exec)}
                          className={cn(
                            "border-success/50 bg-success-soft text-foreground inline-flex max-w-full items-center gap-2 rounded-xl border px-5 py-1.5 text-sm leading-snug font-semibold",
                            canUpdate && "hover:border-success cursor-pointer",
                          )}
                        >
                          <UserRound aria-hidden className="text-success size-4 shrink-0" />
                          <span className="min-w-0 text-left">
                            {resolveOrgNodeLabel(exec, locale)}
                          </span>
                        </button>
                        <span className="bg-success/60 h-3 w-px" aria-hidden />
                        <OrgChildrenRow nodes={exec.children} ctx={ctx} />
                      </>
                    ) : (
                      <div className="w-full max-w-xs">
                        <UnitCard node={exec} ctx={ctx} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </SectionCard>
  );
};
