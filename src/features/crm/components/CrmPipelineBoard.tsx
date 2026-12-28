"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { Can } from "@/shared/auth/Can";
import { AppButton, StatusBadge, TruncatedText } from "@/shared/components";
import { useKanbanDrag } from "@/shared/hooks/use-kanban-drag";
import { cn } from "@/shared/utils/cn";
import { formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";
import {
  CRM_NEED_TYPE_TONE,
  CRM_OPEN_STAGES,
  CRM_STAGE_COLOR,
  CRM_STAGE_DEFAULT_PROBABILITY,
  normalizeLeadNeedType,
} from "../constants/crm.constants";
import type {
  CrmOpenPipelineStage,
  CrmOpportunityListItem,
  CrmPipelineColumn,
} from "../types/crm.type";
import { CrmCardFooter, CrmCardHeading } from "./CrmListCardParts";

/** Khoảng cách dưới mỗi thẻ (`mb-3`), cộng vào chiều cao chỗ thả. */
const CARD_GAP = 12;

/** Cùng thứ tự BE trả về, để chỗ thả mở đúng nơi thẻ sẽ nằm sau khi tải lại. */
const comesBefore = (a: CrmOpportunityListItem, b: CrmOpportunityListItem) =>
  a.expectedValue === b.expectedValue ? a.id > b.id : a.expectedValue > b.expectedValue;

const insertSorted = (items: readonly CrmOpportunityListItem[], item: CrmOpportunityListItem) => {
  const index = items.findIndex((other) => comesBefore(item, other));
  return index === -1 ? [...items, item] : [...items.slice(0, index), item, ...items.slice(index)];
};

/** Ô co giãn chiều cao: mở / khép chỗ trống cho các thẻ bên dưới trượt theo. */
const CollapsibleSlot = ({
  height,
  slot,
  children,
}: {
  height?: number;
  slot?: CrmOpenPipelineStage;
  children: ReactNode;
}) => (
  <div
    data-kanban-slot={slot}
    style={{ height }}
    className={cn(
      "flex flex-col",
      height !== undefined &&
        "overflow-hidden transition-[height] duration-200 ease-[var(--ease-macos)]",
    )}
  >
    {children}
  </div>
);

export const CrmPipelineBoard = ({
  columns,
  canUpdate,
  onMove,
  onOpen,
  onDelete,
}: {
  columns: readonly CrmPipelineColumn[];
  canUpdate: boolean;
  /** Lưu giai đoạn mới; xong (kể cả lỗi) thì bảng quay về đúng dữ liệu BE. */
  onMove: (id: number, stage: CrmOpenPipelineStage) => Promise<unknown>;
  onOpen: (item: CrmOpportunityListItem) => void;
  onDelete: (item: CrmOpportunityListItem) => void;
}) => {
  const t = useTranslations("crm");
  const tCommon = useTranslations("common");
  // Thẻ vừa thả, hiện ngay ở cột mới trong lúc chờ BE.
  const [moved, setMoved] = useState<{
    item: CrmOpportunityListItem;
    stage: CrmOpenPipelineStage;
  } | null>(null);

  const { drag, startPress } = useKanbanDrag<CrmOpportunityListItem, CrmOpenPipelineStage>({
    enabled: canUpdate && !moved,
    onDrop: (item, stage) => {
      setMoved({ item: { ...item, probability: CRM_STAGE_DEFAULT_PROBABILITY[stage] }, stage });
      void onMove(item.id, stage).finally(() => setMoved(null));
    },
  });

  return (
    <div
      data-kanban-board
      className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-4"
      aria-busy={Boolean(moved)}
    >
      {CRM_OPEN_STAGES.map((stage) => {
        const column = columns.find((col) => col.stage === stage);
        const fetched = column?.items ?? [];
        const others = moved ? fetched.filter((item) => item.id !== moved.item.id) : fetched;
        const items = moved?.stage === stage ? insertSorted(others, moved.item) : others;
        const incoming = drag && drag.from !== stage ? drag.item : null;
        const isTarget = Boolean(incoming) && drag?.over === stage;
        const slotHeight = (open: boolean) => (open && drag ? drag.height + CARD_GAP : 0);
        const rows = incoming ? insertSorted(items, incoming) : items;

        return (
          <section
            key={stage}
            aria-label={t(`enums.stage.${stage}`)}
            data-kanban-column={stage}
            style={{ "--tone": CRM_STAGE_COLOR[stage] } as CSSProperties}
            className={cn(
              "border-border bg-muted/30 flex min-h-72 flex-col rounded-2xl border p-3.5 pb-0.5 transition-colors duration-200",
              isTarget &&
                "border-[var(--tone)] bg-[color-mix(in_srgb,var(--tone)_10%,var(--card))]",
            )}
          >
            <header className="mb-3 space-y-1 px-1">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-foreground flex min-w-0 items-center gap-2 text-sm font-bold tracking-tight">
                  <span aria-hidden className="size-2.5 shrink-0 rounded-full bg-[var(--tone)]" />
                  {t(`enums.stage.${stage}`)}
                </h2>
                <span className="text-muted-foreground shrink-0 text-xs font-medium tabular-nums">
                  {t("opportunities.dealsCount", {
                    count: formatNumber(moved ? items.length : (column?.count ?? 0)),
                  })}
                </span>
              </div>
              <p className="text-foreground text-xl font-extrabold tabular-nums">
                {formatVndCurrency(column?.totalValue ?? 0)}
              </p>
              <p className="text-muted-foreground text-xs tabular-nums">
                {t("opportunities.weightedShort", {
                  value: formatVndCurrency(column?.weightedValue ?? 0),
                })}
              </p>
            </header>

            {rows.map((item) => {
              if (item === incoming) {
                return (
                  <CollapsibleSlot key="slot" slot={stage} height={slotHeight(isTarget)}>
                    <div
                      style={{ height: drag?.height }}
                      className="mb-3 shrink-0 rounded-xl border border-dashed border-[var(--tone)]"
                    />
                  </CollapsibleSlot>
                );
              }
              const isDragged = drag?.item.id === item.id;
              const isHome = drag?.over === null || drag?.over === stage;
              const need = normalizeLeadNeedType(item.needDescription);
              const needLabel = need
                ? t(`enums.leadNeed.${need}`)
                : item.needDescriptionLabel || null;
              return (
                <CollapsibleSlot key={item.id} height={isDragged ? slotHeight(isHome) : undefined}>
                  <article
                    onPointerDown={(event) => startPress(event, item, stage)}
                    onDragStart={(event) => event.preventDefault()}
                    onClick={() => onOpen(item)}
                    className={cn(
                      "@container mb-3 flex shrink-0 flex-col gap-3 rounded-xl border border-[color-mix(in_srgb,var(--tone)_32%,var(--card))] bg-[color-mix(in_srgb,var(--tone)_12%,var(--card))] p-3.5 shadow-2xs transition-shadow hover:shadow-md",
                      canUpdate
                        ? "cursor-grab select-none active:cursor-grabbing"
                        : "cursor-pointer",
                      isDragged && "invisible",
                    )}
                  >
                    <div className="flex items-start justify-between gap-1">
                      <CrmCardHeading
                        need={need}
                        name={item.name}
                        company={item.partnerName || item.leadCompanyName}
                        onOpen={() => onOpen(item)}
                      />
                      <Can policy="CrmOpportunity.Delete">
                        <AppButton
                          variant="ghost"
                          size="icon-sm"
                          aria-label={tCommon("delete")}
                          title={tCommon("delete")}
                          onPointerDown={(event) => event.stopPropagation()}
                          onClick={(event) => {
                            event.stopPropagation();
                            onDelete(item);
                          }}
                        >
                          <Trash2 className="size-3.5" aria-hidden />
                        </AppButton>
                      </Can>
                    </div>

                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-xs">
                      {item.expectedValue > 0 ? (
                        <span className="text-foreground text-base font-extrabold tabular-nums">
                          {formatVndCurrency(item.expectedValue)}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">{t("opportunities.noValue")}</span>
                      )}
                      <span className="text-muted-foreground tabular-nums">
                        {t("opportunities.probabilityShort", { value: item.probability })}
                      </span>
                    </div>

                    <CrmCardFooter owner={item}>
                      <span className="text-muted-foreground inline-flex min-w-0 items-center gap-1.5">
                        {needLabel && (
                          <>
                            <StatusBadge
                              tone={need ? CRM_NEED_TYPE_TONE[need] : "neutral"}
                              className="max-w-full min-w-0"
                            >
                              <span className="sr-only">{t("leads.fields.needDescription")}:</span>
                              <TruncatedText text={needLabel} lines={1} />
                            </StatusBadge>
                            <span aria-hidden>·</span>
                          </>
                        )}
                        <span className="whitespace-nowrap">
                          {t(`enums.opportunityType.${item.opportunityType}`)}
                        </span>
                      </span>
                    </CrmCardFooter>
                  </article>
                </CollapsibleSlot>
              );
            })}
          </section>
        );
      })}
    </div>
  );
};
