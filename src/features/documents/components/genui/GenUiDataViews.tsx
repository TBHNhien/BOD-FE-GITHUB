"use client";

import { useContext, useMemo, useState } from "react";
import { Check, Columns3, Download, List, Table2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, StatusBadge } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { saveUrlAsFile } from "@/shared/utils/download.utils";
import { findRowDocument } from "../../utils/ai-document-rows.utils";
import { AiThreadDocumentsContext } from "../ai-tools/ai-thread-documents";
import { documentDownloadUrl, documentOpenUrl } from "../ai-tools/ai-tools.schema";
import { formatGenUiCell, formatGenUiValue } from "./genui-format";
import {
  parseToolResult,
  safeHref,
  type CompareArgs,
  type GenUiViewProps,
  type ListArgs,
  type TableArgs,
} from "./genui.schema";
import { GenUiAnswered, GenUiFrame } from "./GenUiFrame";

const NUMERIC_TYPES = new Set(["number", "currency", "percent", "rating"]);

const stringArray = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];

export const GenUiTableView = ({ args, respond, result }: GenUiViewProps<TableArgs>) => {
  const t = useTranslations("documents.ai.genui");
  const [selected, setSelected] = useState<string[]>([]);
  const [pending, setPending] = useState<string | null>(null);
  const [sent, setSent] = useState<{ action: string; rowIds: string[] } | null>(null);

  const parsed = parseToolResult(result);
  const answered =
    sent ??
    (typeof parsed?.action === "string"
      ? { action: parsed.action, rowIds: stringArray(parsed.row_ids) }
      : null);
  const canAct = Boolean(args.actions?.length && respond && !answered);
  const labels = { yes: t("yes"), no: t("no") };
  const rowId = (row: TableArgs["rows"][number], index: number) => String(row.id ?? index);

  const documents = useContext(AiThreadDocumentsContext);
  const rowFiles = useMemo(() => {
    const columnKeys = args.columns.map((column) => column.key);
    return args.rows.map((row) => {
      const match = findRowDocument(row, columnKeys, documents);
      if (!match) return null;
      return {
        columnKey: match.columnKey,
        fileName: match.document.fileName,
        openUrl: documentOpenUrl(match.document),
        downloadUrl: documentDownloadUrl(match.document),
      };
    });
  }, [args.columns, args.rows, documents]);
  const hasDownloads = rowFiles.some((file) => file?.downloadUrl);

  const toggle = (id: string) =>
    setSelected((current) =>
      current.includes(id) ? current.filter((x) => x !== id) : [...current, id],
    );

  const act = async (actionId: string) => {
    if (!respond) return;
    setPending(actionId);
    try {
      await respond({ action: actionId, row_ids: selected });
      setSent({ action: actionId, rowIds: selected });
    } finally {
      setPending(null);
    }
  };

  const answeredLabel =
    args.actions?.find((a) => a.id === answered?.action)?.label ?? answered?.action;

  return (
    <GenUiFrame
      icon={Table2}
      title={args.title}
      aside={
        <span className="text-muted-foreground text-xs">
          {t("rowCount", { count: args.rows.length })}
        </span>
      }
      footer={
        <>
          {canAct && (
            <div className="flex flex-wrap items-center justify-end gap-2">
              <span className="text-muted-foreground mr-auto text-xs">
                {t("selectedCount", { count: selected.length })}
              </span>
              {args.actions?.map((action) => (
                <AppButton
                  key={action.id}
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={selected.length === 0 || pending !== null}
                  loading={pending === action.id}
                  onClick={() => void act(action.id)}
                >
                  {action.label}
                </AppButton>
              ))}
            </div>
          )}
          {answered && (
            <GenUiAnswered>
              <Check className="text-success size-3.5" aria-hidden />
              {t("actionChosen", { action: answeredLabel ?? "", count: answered.rowIds.length })}
            </GenUiAnswered>
          )}
        </>
      }
    >
      {args.rows.length === 0 ? (
        <p className="text-muted-foreground py-4 text-center text-xs">{t("noRows")}</p>
      ) : (
        <div className="-mx-1 overflow-x-auto px-1">
          <table className="w-full min-w-max text-left text-xs">
            <thead>
              <tr className="border-border border-b">
                {canAct && <th className="w-8 py-2 pr-2" aria-label={t("select")} />}
                {args.columns.map((column) => (
                  <th
                    key={column.key}
                    scope="col"
                    className={cn(
                      "text-muted-foreground py-2 pr-4 font-medium",
                      NUMERIC_TYPES.has(column.type ?? "") && "text-right",
                    )}
                  >
                    {column.label}
                  </th>
                ))}
                {hasDownloads && <th className="w-7 py-2" aria-label={t("download")} />}
              </tr>
            </thead>
            <tbody className="divide-border divide-y">
              {args.rows.map((row, index) => {
                const id = rowId(row, index);
                const file = rowFiles[index];
                const downloadUrl = file?.downloadUrl;
                return (
                  <tr key={id}>
                    {canAct && (
                      <td className="py-2 pr-2">
                        <input
                          type="checkbox"
                          checked={selected.includes(id)}
                          onChange={() => toggle(id)}
                          aria-label={t("selectRow", { index: index + 1 })}
                          className="accent-primary size-4"
                        />
                      </td>
                    )}
                    {args.columns.map((column) => {
                      const value = row[column.key];
                      const text = formatGenUiCell(value, column.type, args.currency, labels);
                      const openUrl = file?.columnKey === column.key ? file.openUrl : undefined;
                      return (
                        <td
                          key={column.key}
                          className={cn(
                            "text-foreground py-2 pr-4 tabular-nums",
                            NUMERIC_TYPES.has(column.type ?? "") && "text-right",
                          )}
                        >
                          {openUrl ? (
                            <a
                              href={openUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary font-medium hover:underline"
                            >
                              {text}
                            </a>
                          ) : column.type === "badge" && value !== null && value !== undefined ? (
                            <StatusBadge tone="neutral" className="px-2 py-0 text-xs">
                              {String(value)}
                            </StatusBadge>
                          ) : (
                            text
                          )}
                        </td>
                      );
                    })}
                    {hasDownloads && (
                      <td className="py-1">
                        {downloadUrl && (
                          <AppButton
                            type="button"
                            variant="outline"
                            size="icon-xs"
                            title={t("download")}
                            aria-label={t("downloadNamed", {
                              name: file.fileName ?? String(row[file.columnKey]),
                            })}
                            onClick={() => saveUrlAsFile(downloadUrl, file.fileName)}
                          >
                            <Download aria-hidden />
                          </AppButton>
                        )}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </GenUiFrame>
  );
};

export const GenUiListView = ({ args, respond, result }: GenUiViewProps<ListArgs>) => {
  const t = useTranslations("documents.ai.genui");
  const mode = args.select ?? "none";
  const [selected, setSelected] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState<string[] | null>(null);

  const parsed = parseToolResult(result);
  const answered =
    sent ?? (parsed && Array.isArray(parsed.selected) ? stringArray(parsed.selected) : null);
  const selectable = mode !== "none" && Boolean(respond) && !answered;
  const shown = answered ?? selected;

  const toggle = (id: string) => {
    if (!selectable) return;
    setSelected((current) => {
      if (mode === "single") return [id];
      return current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
    });
  };

  const submit = async () => {
    if (!respond) return;
    setSubmitting(true);
    try {
      await respond({ selected });
      setSent(selected);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <GenUiFrame
      icon={List}
      title={args.title}
      footer={
        <>
          {selectable && (
            <div className="flex justify-end">
              <AppButton
                type="button"
                size="sm"
                disabled={selected.length === 0}
                loading={submitting}
                leftIcon={<Check className="size-3.5" />}
                onClick={() => void submit()}
              >
                {args.submit_label ?? t("submit")}
              </AppButton>
            </div>
          )}
          {answered && mode !== "none" && (
            <GenUiAnswered>
              <Check className="text-success size-3.5" aria-hidden />
              {t("selectionSent", { count: answered.length })}
            </GenUiAnswered>
          )}
        </>
      }
    >
      <ul className="space-y-2">
        {args.items.map((item) => {
          const isSelected = shown.includes(item.id);
          const href = safeHref(item.href);
          const body = (
            <>
              <div className="min-w-0 flex-1 space-y-0.5">
                {href && !selectable ? (
                  <a
                    href={href}
                    target={href.startsWith("/") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="text-primary text-sm font-semibold hover:underline"
                  >
                    {item.title}
                  </a>
                ) : (
                  <p className="text-foreground text-sm font-semibold">{item.title}</p>
                )}
                {item.subtitle && <p className="text-muted-foreground text-xs">{item.subtitle}</p>}
              </div>
              {item.badge && (
                <StatusBadge tone="neutral" className="shrink-0 px-2 py-0 text-xs">
                  {item.badge}
                </StatusBadge>
              )}
              {isSelected && <Check className="text-primary size-4 shrink-0" aria-hidden />}
            </>
          );

          const rowClass = cn(
            "flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
            isSelected ? "bg-primary/8 ring-primary/50 ring-1" : "bg-muted/40",
          );

          return (
            <li key={item.id}>
              {selectable ? (
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => toggle(item.id)}
                  className={cn(
                    rowClass,
                    "hover:bg-muted/70 focus-visible:ring-ring outline-none focus-visible:ring-2",
                  )}
                >
                  {body}
                </button>
              ) : (
                <div className={rowClass}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </GenUiFrame>
  );
};

type CompareValue = string | number | boolean | null | undefined;

const bestItemId = (
  items: CompareArgs["items"],
  key: string,
  better: "higher" | "lower" | undefined,
): string | null => {
  if (!better) return null;
  const numeric = items
    .map((item) => ({ id: item.id, value: item.values[key] }))
    .filter((entry): entry is { id: string; value: number } => typeof entry.value === "number");
  if (numeric.length < 2) return null;
  const sorted = [...numeric].sort((a, b) =>
    better === "higher" ? b.value - a.value : a.value - b.value,
  );
  return sorted[0].value === sorted[1].value ? null : sorted[0].id;
};

export const GenUiCompareView = ({ args, respond, result }: GenUiViewProps<CompareArgs>) => {
  const t = useTranslations("documents.ai.genui");
  const [onlyDifferences, setOnlyDifferences] = useState(false);
  const [pending, setPending] = useState<string | null>(null);
  const [sent, setSent] = useState<string | null>(null);

  const parsed = parseToolResult(result);
  const answered = sent ?? stringArray(parsed?.selected)[0] ?? null;
  const canChoose = args.select === "single" && Boolean(respond) && !answered;
  const labels = { yes: t("yes"), no: t("no") };

  const attributes = useMemo(
    () =>
      onlyDifferences
        ? args.attributes.filter(
            (attribute) =>
              new Set(args.items.map((item) => JSON.stringify(item.values[attribute.key] ?? null)))
                .size > 1,
          )
        : args.attributes,
    [args.attributes, args.items, onlyDifferences],
  );

  const choose = async (id: string) => {
    if (!respond) return;
    setPending(id);
    try {
      await respond({ selected: [id] });
      setSent(id);
    } finally {
      setPending(null);
    }
  };

  const formatCompareValue = (
    value: CompareValue,
    type: string | undefined,
    unit: string | undefined,
  ) => {
    if (type === "rating" && typeof value === "number") return `★ ${value.toFixed(1)}`;
    if (unit && typeof value === "number") return formatGenUiValue(value, { unit });
    return formatGenUiCell(value, type, args.currency, labels);
  };

  const chosenName = args.items.find((item) => item.id === answered)?.name;

  return (
    <GenUiFrame
      icon={Columns3}
      title={args.title}
      aside={
        <AppButton
          type="button"
          variant="outline"
          size="sm"
          aria-pressed={onlyDifferences}
          onClick={() => setOnlyDifferences((v) => !v)}
        >
          {onlyDifferences ? t("showAll") : t("onlyDifferences")}
        </AppButton>
      }
      footer={
        answered && (
          <GenUiAnswered>
            <Check className="text-success size-3.5" aria-hidden />
            {t("chosen", { name: chosenName ?? answered })}
          </GenUiAnswered>
        )
      }
    >
      <div className="-mx-1 overflow-x-auto px-1">
        <table className="w-full min-w-max text-left text-xs">
          <thead>
            <tr className="border-border border-b align-bottom">
              <th scope="col" className="py-2 pr-4" />
              {args.items.map((item) => (
                <th
                  key={item.id}
                  scope="col"
                  className={cn(
                    "py-2 pr-4 font-semibold",
                    args.recommended === item.id && "bg-success-soft/45 rounded-t-xl px-2",
                  )}
                >
                  <div className="space-y-1">
                    {args.recommended === item.id && (
                      <StatusBadge tone="success" className="px-2 py-0 text-xs">
                        {t("recommended")}
                      </StatusBadge>
                    )}
                    <p className="text-foreground text-sm">{item.name}</p>
                    {item.subtitle && (
                      <p className="text-muted-foreground font-normal">{item.subtitle}</p>
                    )}
                    {item.badge && (
                      <StatusBadge tone="neutral" className="px-2 py-0 text-xs">
                        {item.badge}
                      </StatusBadge>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-border divide-y">
            {attributes.map((attribute) => {
              const better =
                attribute.better ?? (attribute.type === "rating" ? "higher" : undefined);
              const best = bestItemId(args.items, attribute.key, better);
              return (
                <tr key={attribute.key}>
                  <th scope="row" className="text-muted-foreground py-2 pr-4 font-medium">
                    {attribute.label}
                  </th>
                  {args.items.map((item) => (
                    <td
                      key={item.id}
                      className={cn(
                        "py-2 pr-4 tabular-nums",
                        best === item.id ? "text-success font-bold" : "text-foreground",
                        args.recommended === item.id && "bg-success-soft/45 px-2",
                      )}
                    >
                      {formatCompareValue(
                        item.values[attribute.key],
                        attribute.type,
                        attribute.unit,
                      )}
                    </td>
                  ))}
                </tr>
              );
            })}
            {canChoose && (
              <tr>
                <td className="py-2 pr-4" />
                {args.items.map((item) => (
                  <td key={item.id} className="py-2 pr-4">
                    <AppButton
                      type="button"
                      size="sm"
                      variant={args.recommended === item.id ? "default" : "outline"}
                      disabled={pending !== null}
                      loading={pending === item.id}
                      onClick={() => void choose(item.id)}
                    >
                      {args.choose_label ?? t("choose")}
                    </AppButton>
                  </td>
                ))}
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </GenUiFrame>
  );
};
