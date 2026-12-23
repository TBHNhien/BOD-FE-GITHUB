"use client";

import { useMemo, useState } from "react";
import { LayoutGrid, MessageSquareText, Save, Undo2 } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  AppButton,
  FieldTooltip,
  NumericInput,
  SectionCard,
  TruncatedText,
} from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatVndCompact } from "@/shared/utils/format.utils";
import {
  expenseTooltipKey,
  MONTHS,
  resolveExpenseCategoryColor,
} from "../constants/company-expense.constants";
import {
  cellKey,
  otherNeedsNotes,
  sumAmountStrings,
  type ExpenseGridCell,
  type ExpenseGridCellKey,
  type ExpenseGridRowMeta,
} from "../utils/expense-year-grid.utils";

interface ExpenseYearGridProps {
  year: number;
  rows: readonly ExpenseGridRowMeta[];
  cells: Record<ExpenseGridCellKey, ExpenseGridCell>;
  dirtyKeys: ReadonlySet<ExpenseGridCellKey>;
  highlightCategoryId?: number;
  canEdit: boolean;
  saving: boolean;
  onChangeCell: (
    key: ExpenseGridCellKey,
    patch: Partial<Pick<ExpenseGridCell, "amount" | "notes">>,
  ) => void;
  onSave: () => void;
  onDiscard: () => void;
}

const CELL_BORDER = "border-border border";
/** Cột nhóm sticky: nền đặc + bóng phải để không bị tháng đè khi scroll ngang. */
const STICKY_CATEGORY =
  "sticky left-0 z-20 w-44 min-w-44 max-w-44 bg-card shadow-[4px_0_8px_-4px_rgba(0,0,0,0.18)]";
const STICKY_CATEGORY_HEAD =
  "sticky left-0 z-30 w-44 min-w-44 max-w-44 bg-muted shadow-[4px_0_8px_-4px_rgba(0,0,0,0.18)]";

/** Lưới Excel-like: 5 nhóm × 12 tháng, ô thấp, viền ô, tiêu đề “Tháng N”. */
export const ExpenseYearGrid = ({
  year,
  rows,
  cells,
  dirtyKeys,
  highlightCategoryId,
  canEdit,
  saving,
  onChangeCell,
  onSave,
  onDiscard,
}: ExpenseYearGridProps) => {
  const t = useTranslations("companyExpenses");
  const tCommon = useTranslations("common");
  const tTip = useTranslations("fieldTooltips");
  const [notesKey, setNotesKey] = useState<ExpenseGridCellKey | null>(null);

  const visibleRows = useMemo(
    () =>
      highlightCategoryId ? rows.filter((row) => row.categoryId === highlightCategoryId) : rows,
    [highlightCategoryId, rows],
  );

  const monthTotals = MONTHS.map((monthText) => {
    const month = Number(monthText);
    return sumAmountStrings(
      visibleRows.map((row) => cells[cellKey(row.categoryId, month)]?.amount ?? ""),
    );
  });
  const yearTotal = monthTotals.reduce((sum, value) => sum + value, 0);
  const dirtyCount = dirtyKeys.size;
  const notesCell = notesKey ? cells[notesKey] : null;
  const notesInvalid = notesCell ? otherNeedsNotes(notesCell) : false;

  return (
    <SectionCard titleIcon={LayoutGrid} title={t("gridTitle", { year })}>
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-end gap-2">
          {canEdit && (
            <>
              <AppButton
                type="button"
                variant="outline"
                size="sm"
                leftIcon={<Undo2 className="size-3.5" />}
                disabled={saving || dirtyCount === 0}
                onClick={onDiscard}
              >
                {t("discardChanges")}
              </AppButton>
              <AppButton
                type="button"
                size="sm"
                leftIcon={<Save className="size-3.5" />}
                disabled={saving || dirtyCount === 0}
                onClick={onSave}
              >
                {dirtyCount > 0 ? t("saveChanges", { count: dirtyCount }) : t("saveChangesIdle")}
              </AppButton>
            </>
          )}
        </div>

        {Boolean(notesCell) && (
          <div
            className={cn(
              "border-border bg-card space-y-2 rounded-xl border p-3",
              notesInvalid && "border-destructive/50",
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-foreground text-xs font-semibold">
                {t("notesForCell", {
                  category: notesCell!.categoryName,
                  month: notesCell!.month,
                  year,
                })}
              </p>
              <AppButton
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setNotesKey(null)}
              >
                {tCommon("close")}
              </AppButton>
            </div>
            <textarea
              value={notesCell!.notes}
              disabled={!canEdit || saving}
              rows={2}
              maxLength={2000}
              placeholder={t("placeholders.notes")}
              onChange={(event) => onChangeCell(notesCell!.key, { notes: event.target.value })}
              className="border-border bg-background text-foreground placeholder:text-muted-foreground/55 focus-visible:ring-ring w-full rounded-lg border px-2.5 py-1.5 text-xs outline-none focus-visible:ring-2"
            />
            {notesInvalid && (
              <p className="text-destructive text-xs font-medium">{t("otherNotesRequired")}</p>
            )}
          </div>
        )}

        <div className="border-border overflow-x-auto rounded-xl border">
          <table className="w-max min-w-full border-separate border-spacing-0 text-xs">
            <thead>
              <tr className="bg-muted">
                <th
                  scope="col"
                  className={cn(
                    CELL_BORDER,
                    STICKY_CATEGORY_HEAD,
                    "text-muted-foreground px-3 py-2 text-left font-bold",
                  )}
                >
                  {t("columns.categoryShort")}
                </th>
                {MONTHS.map((month) => (
                  <th
                    key={month}
                    scope="col"
                    className={cn(
                      CELL_BORDER,
                      "bg-muted text-foreground min-w-36 px-2 py-2 text-center font-bold whitespace-nowrap",
                    )}
                  >
                    <span className="text-foreground text-xs font-bold">
                      {t("monthHeader")} {month}
                    </span>
                    <span className="text-muted-foreground ml-1 text-xs font-medium tabular-nums">
                      /{year}
                    </span>
                  </th>
                ))}
                <th
                  scope="col"
                  className={cn(
                    CELL_BORDER,
                    "bg-muted text-muted-foreground min-w-28 px-3 py-2 text-right font-bold whitespace-nowrap",
                  )}
                >
                  {t("rowTotal")}
                </th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.map((row) => {
                const rowAmounts = MONTHS.map(
                  (month) => cells[cellKey(row.categoryId, Number(month))]?.amount ?? "",
                );
                const rowTotal = sumAmountStrings(rowAmounts);
                const color = resolveExpenseCategoryColor(row.categoryId, row.categoryCode);
                return (
                  <tr key={row.categoryId}>
                    <th
                      scope="row"
                      className={cn(
                        CELL_BORDER,
                        STICKY_CATEGORY,
                        "text-foreground px-3 py-1 text-left font-semibold",
                      )}
                    >
                      <span className="inline-flex max-w-40 items-center gap-1.5">
                        <span
                          className="size-2 shrink-0 rounded-xs"
                          style={{ background: color }}
                        />
                        <TruncatedText text={row.categoryName} lines={1} />
                        <FieldTooltip
                          content={tTip(`expense.${expenseTooltipKey(row.categoryCode)}`)}
                        />
                      </span>
                    </th>
                    {MONTHS.map((monthText) => {
                      const month = Number(monthText);
                      const key = cellKey(row.categoryId, month);
                      const cell = cells[key];
                      const dirty = dirtyKeys.has(key);
                      const needsNotes = otherNeedsNotes(cell);
                      const activeNotes = notesKey === key;
                      const hasNotes = Boolean(cell.notes);
                      return (
                        <td
                          key={key}
                          className={cn(
                            CELL_BORDER,
                            "min-w-36 p-0 align-top",
                            activeNotes && "bg-primary/35 ring-primary/50 ring-1 ring-inset",
                            hasNotes && !activeNotes && "bg-primary/20",
                            needsNotes && !activeNotes && "bg-destructive/15",
                            !activeNotes && !hasNotes && !needsNotes && "bg-card",
                          )}
                        >
                          <div className="relative w-36 max-w-36 min-w-36 overflow-hidden px-0 pb-1">
                            <div className="relative">
                              <NumericInput
                                value={cell.amount}
                                onValueChange={(amount) => onChangeCell(key, { amount })}
                                disabled={!canEdit || saving}
                                maxFractionDigits={0}
                                maxIntegerDigits={17}
                                aria-label={`${row.categoryName} — ${t("monthOption", { month })}/${year}`}
                                onFocus={() => {
                                  if (notesKey !== null && notesKey !== key) setNotesKey(null);
                                }}
                                className={cn(
                                  "h-8 w-full rounded-none border-0 bg-transparent px-2.5 pr-8 text-xs shadow-none focus-visible:ring-1 focus-visible:ring-inset",
                                  dirty &&
                                    !activeNotes &&
                                    !hasNotes &&
                                    !needsNotes &&
                                    "bg-primary/5",
                                )}
                              />
                              <AppButton
                                type="button"
                                size="icon-xs"
                                variant="ghost"
                                aria-label={t("fields.notes")}
                                disabled={!canEdit || saving}
                                onClick={() =>
                                  setNotesKey((current) => (current === key ? null : key))
                                }
                                className={cn(
                                  "absolute top-1/2 right-1 size-6 -translate-y-1/2",
                                  (hasNotes || activeNotes) && "text-primary",
                                  needsNotes && "text-destructive",
                                )}
                              >
                                <MessageSquareText className="size-3.5" />
                              </AppButton>
                            </div>
                            {hasNotes ? (
                              <div className="max-w-36 min-w-0 overflow-hidden px-2.5 pt-0.5">
                                <TruncatedText
                                  text={cell.notes}
                                  lines={1}
                                  className="text-muted-foreground block w-full min-w-0 text-xs leading-snug"
                                />
                              </div>
                            ) : null}
                          </div>
                        </td>
                      );
                    })}
                    <td
                      className={cn(
                        CELL_BORDER,
                        "bg-muted/20 min-w-28 px-3 py-1 text-right font-semibold tabular-nums",
                      )}
                    >
                      {rowTotal > 0 ? formatVndCompact(rowTotal) : "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="bg-muted">
                <th
                  scope="row"
                  className={cn(
                    CELL_BORDER,
                    STICKY_CATEGORY_HEAD,
                    "text-foreground px-3 py-1.5 text-left font-bold",
                  )}
                >
                  {t("colTotal")}
                </th>
                {monthTotals.map((total, index) => (
                  <td
                    key={MONTHS[index]}
                    className={cn(
                      CELL_BORDER,
                      "bg-muted min-w-36 px-1 py-1.5 text-center font-semibold tabular-nums",
                    )}
                  >
                    {total > 0 ? formatVndCompact(total) : "—"}
                  </td>
                ))}
                <td
                  className={cn(
                    CELL_BORDER,
                    "bg-muted min-w-28 px-3 py-1.5 text-right text-sm font-bold tabular-nums",
                  )}
                >
                  {yearTotal > 0 ? formatVndCompact(yearTotal) : "—"}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </SectionCard>
  );
};
