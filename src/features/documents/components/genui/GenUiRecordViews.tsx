"use client";

import { Fragment, useState, type ReactNode } from "react";
import {
  CalendarDays,
  Check,
  FileText,
  Package,
  SquareKanban,
  Star,
  UserRound,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, KpiTile, ProgressBar, StatusBadge, type StatusTone } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { AiFlowDiagram } from "../AiFlowDiagram";
import { formatGenUiDelta, formatGenUiValue, formatGenUiWhen } from "./genui-format";
import {
  parseToolResult,
  safeHref,
  type CardArgs,
  type GenUiViewProps,
  type MarkdownArgs,
  type ProductCardArgs,
  type StatsArgs,
} from "./genui.schema";
import { GenUiAnswered, GenUiFrame } from "./GenUiFrame";

const PRIORITY_TONE: Record<NonNullable<CardArgs["priority"]>, StatusTone> = {
  low: "neutral",
  medium: "info",
  high: "warning",
  urgent: "danger",
};

type RecordAction = NonNullable<CardArgs["actions"]>[number];

/** Action buttons shared by ui_card and ui_product_card: the answer is `{ action, id, tool? }`. */
const useRecordActions = (
  actions: RecordAction[] | undefined,
  recordId: string | undefined,
  respond: GenUiViewProps<unknown>["respond"],
  result: string | undefined,
) => {
  const t = useTranslations("documents.ai.genui");
  const [pending, setPending] = useState<string | null>(null);
  const [sent, setSent] = useState<string | null>(null);
  const parsed = parseToolResult(result);
  const answered = sent ?? (typeof parsed?.action === "string" ? parsed.action : null);
  const canAct = Boolean(actions?.length && respond && !answered);

  const act = async (action: RecordAction) => {
    if (!respond) return;
    setPending(action.id);
    try {
      await respond({ action: action.id, id: recordId, tool: action.tool });
      setSent(action.id);
    } finally {
      setPending(null);
    }
  };

  const label = actions?.find((a) => a.id === answered)?.label ?? answered;

  return (
    <>
      {canAct && (
        <div className="flex flex-wrap justify-end gap-2">
          {actions?.map((action, index) => (
            <AppButton
              key={action.id}
              type="button"
              size="sm"
              variant={index === 0 ? "default" : "outline"}
              disabled={pending !== null}
              loading={pending === action.id}
              onClick={() => void act(action)}
            >
              {action.label}
            </AppButton>
          ))}
        </div>
      )}
      {answered && (
        <GenUiAnswered>
          <Check className="text-success size-3.5" aria-hidden />
          {t("actionChosen", { action: label ?? "", count: 1 })}
        </GenUiAnswered>
      )}
    </>
  );
};

const OpenLink = ({ href }: { href: string | undefined }) => {
  const t = useTranslations("documents.ai.genui");
  const safe = safeHref(href);
  if (!safe) return null;
  return (
    <a
      href={safe}
      target={safe.startsWith("/") ? undefined : "_blank"}
      rel="noopener noreferrer"
      className="text-primary text-xs font-semibold hover:underline"
    >
      {t("open")}
    </a>
  );
};

export const GenUiCardView = ({ args, respond, result }: GenUiViewProps<CardArgs>) => {
  const t = useTranslations("documents.ai.genui");
  const footer = useRecordActions(args.actions, args.id, respond, result);

  return (
    <GenUiFrame
      icon={SquareKanban}
      title={args.title}
      aside={
        <div className="flex flex-wrap items-center gap-1.5">
          {args.status && (
            <StatusBadge tone="info" className="px-2 py-0 text-xs">
              {args.status}
            </StatusBadge>
          )}
          {args.priority && (
            <StatusBadge tone={PRIORITY_TONE[args.priority]} className="px-2 py-0 text-xs">
              {t(`priority.${args.priority}`)}
            </StatusBadge>
          )}
        </div>
      }
      footer={footer}
    >
      {(args.subtitle || args.id) && (
        <p className="text-muted-foreground text-xs">
          {[args.id, args.subtitle].filter(Boolean).join(" · ")}
        </p>
      )}
      {args.description && (
        <p className="text-foreground text-sm leading-relaxed">{args.description}</p>
      )}
      {Boolean(args.labels?.length) && (
        <div className="flex flex-wrap gap-1.5">
          {args.labels?.map((label) => (
            <StatusBadge key={label} tone="neutral" className="px-2 py-0 text-xs">
              {label}
            </StatusBadge>
          ))}
        </div>
      )}
      {(args.assignee || args.due) && (
        <div className="text-muted-foreground flex flex-wrap items-center gap-4 text-xs">
          {args.assignee && (
            <span className="inline-flex items-center gap-1.5">
              <UserRound className="size-3.5" aria-hidden />
              {args.assignee}
            </span>
          )}
          {args.due && (
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="size-3.5" aria-hidden />
              {formatGenUiWhen(args.due)}
            </span>
          )}
        </div>
      )}
      {args.progress !== undefined && (
        <div className="flex items-center gap-3">
          <ProgressBar value={args.progress} ariaLabel={t("progress")} className="flex-1" />
          <span className="text-foreground text-xs font-semibold tabular-nums">
            {Math.round(args.progress)}%
          </span>
        </div>
      )}
      {Boolean(args.fields?.length) && (
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-xs">
          {args.fields?.map((field) => (
            <Fragment key={field.label}>
              <dt className="text-muted-foreground">{field.label}</dt>
              <dd className="text-foreground font-semibold tabular-nums">{field.value}</dd>
            </Fragment>
          ))}
        </dl>
      )}
      <OpenLink href={args.href} />
    </GenUiFrame>
  );
};

export const GenUiProductCardView = ({
  args,
  respond,
  result,
}: GenUiViewProps<ProductCardArgs>) => {
  const t = useTranslations("documents.ai.genui");
  const footer = useRecordActions(args.actions, args.id, respond, result);
  const image = safeHref(args.image_url);
  const money = (value: number) =>
    formatGenUiValue(value, { format: "currency", currency: args.currency });

  return (
    <GenUiFrame
      icon={Package}
      title={args.name}
      aside={args.badge && <StatusBadge tone="warning">{args.badge}</StatusBadge>}
      footer={footer}
    >
      <div className="@container flex flex-col gap-4 sm:flex-row">
        {image && (
          <div
            role="img"
            aria-label={args.name}
            className="bg-muted aspect-square w-full shrink-0 rounded-xl bg-cover bg-center sm:w-32"
            style={{ backgroundImage: `url("${image.replace(/"/g, "%22")}")` }}
          />
        )}
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="text-foreground text-xl font-bold tabular-nums">
              {money(args.price)}
            </span>
            {args.compare_at_price !== undefined && (
              <span className="text-muted-foreground text-xs tabular-nums line-through">
                {money(args.compare_at_price)}
              </span>
            )}
          </div>
          {args.rating !== undefined && (
            <p className="text-muted-foreground inline-flex items-center gap-1 text-xs">
              <Star className="text-warning size-3.5" aria-hidden />
              <span className="text-foreground font-semibold">{args.rating.toFixed(1)}</span>
              {args.review_count !== undefined && t("reviews", { count: args.review_count })}
            </p>
          )}
          {args.in_stock !== undefined && (
            <StatusBadge tone={args.in_stock ? "success" : "danger"} dot className="text-xs">
              {args.in_stock ? t("inStock") : t("outOfStock")}
            </StatusBadge>
          )}
          {args.description && (
            <p className="text-foreground text-sm leading-relaxed">{args.description}</p>
          )}
          <OpenLink href={args.href} />
        </div>
      </div>
    </GenUiFrame>
  );
};

/**
 * Số thẻ mỗi hàng theo số lượng thẻ và bề rộng cột chat (tối đa 2 thẻ từ `26rem`).
 * `basis-1/(n+1)` + `grow`: mỗi hàng tối đa n thẻ, hàng cuối tự giãn nên không bao giờ hở chỗ.
 */
const STAT_BASIS: Record<number, string> = {
  3: "@min-[44rem]:basis-1/4",
  4: "@min-[52rem]:basis-1/5",
  5: "@min-[44rem]:basis-1/4 @min-[80rem]:basis-1/6",
  6: "@min-[44rem]:basis-1/4 @min-[80rem]:basis-1/7",
  7: "@min-[52rem]:basis-1/5",
  8: "@min-[52rem]:basis-1/5",
};

export const GenUiStatsView = ({ args }: GenUiViewProps<StatsArgs>) => (
  <div className="my-2 space-y-2">
    {args.title && <h4 className="text-foreground text-sm font-semibold">{args.title}</h4>}
    <div className="@container">
      <div className="flex flex-wrap gap-4">
        {args.stats.map((stat) => (
          <KpiTile
            key={stat.label}
            label={stat.label}
            value={typeof stat.value === "number" ? formatGenUiValue(stat.value, stat) : stat.value}
            delta={
              stat.delta === undefined
                ? undefined
                : [formatGenUiDelta(stat.delta, stat.delta_format), stat.delta_label]
                    .filter(Boolean)
                    .join(" ")
            }
            deltaValue={stat.delta}
            invertDelta={stat.good === "down"}
            hint={stat.caption}
            className={cn(
              "min-w-0 grow basis-full wrap-break-word @min-[26rem]:basis-1/3",
              STAT_BASIS[args.stats.length],
            )}
          />
        ))}
      </div>
    </div>
  </div>
);

// --- ui_markdown: a small safe renderer (no raw HTML, http(s) links only) ---

const INLINE_RE = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\)|\*[^*\s][^*]*\*)/g;

const Inline = ({ text }: { text: string }) => (
  <>
    {text.split(INLINE_RE).map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
        return (
          <strong key={i} className="text-foreground font-semibold">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
        return (
          <code key={i} className="bg-muted rounded px-1 font-mono text-xs">
            {part.slice(1, -1)}
          </code>
        );
      }
      const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
      if (link) {
        const href = safeHref(link[2]);
        return href ? (
          <a
            key={i}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            {link[1]}
          </a>
        ) : (
          <span key={i}>{link[1]}</span>
        );
      }
      if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
        return <em key={i}>{part.slice(1, -1)}</em>;
      }
      return <span key={i}>{part}</span>;
    })}
  </>
);

const splitRow = (line: string) =>
  line
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((cell) => cell.trim());

const renderMarkdown = (content: string): ReactNode[] => {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const key = `b${i}`;
    if (!line.trim()) {
      i += 1;
      continue;
    }
    if (line.startsWith("```")) {
      const isMermaid = line.slice(3).trim() === "mermaid";
      const code: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].startsWith("```")) code.push(lines[(i += 1) - 1]);
      i += 1;
      if (isMermaid) {
        blocks.push(<AiFlowDiagram key={key} code={code.join("\n")} />);
        continue;
      }
      blocks.push(
        <pre key={key} className="bg-muted overflow-x-auto rounded-xl p-3 font-mono text-xs">
          {code.join("\n")}
        </pre>,
      );
      continue;
    }
    const heading = /^(#{1,4})\s+(.*)$/.exec(line);
    if (heading) {
      blocks.push(
        <p
          key={key}
          className={cn(
            "text-foreground font-semibold",
            heading[1].length <= 2 ? "text-base" : "text-sm",
          )}
        >
          <Inline text={heading[2]} />
        </p>,
      );
      i += 1;
      continue;
    }
    if (
      line.trim().startsWith("|") &&
      i + 1 < lines.length &&
      /^\s*\|?\s*:?-{2,}/.test(lines[i + 1])
    ) {
      const header = splitRow(line);
      const rows: string[][] = [];
      i += 2;
      while (i < lines.length && lines[i].trim().startsWith("|"))
        rows.push(splitRow(lines[(i += 1) - 1]));
      blocks.push(
        <div key={key} className="overflow-x-auto">
          <table className="w-full min-w-max text-left text-xs">
            <thead>
              <tr className="border-border border-b">
                {header.map((cell, c) => (
                  <th key={c} className="text-muted-foreground py-1.5 pr-4 font-medium">
                    <Inline text={cell} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-border divide-y">
              {rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (
                    <td key={c} className="text-foreground py-1.5 pr-4 tabular-nums">
                      <Inline text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }
    const listMatch = /^\s*([-*+]|\d+[.)])\s+/.exec(line);
    if (listMatch) {
      const ordered = /\d/.test(listMatch[1]);
      const items: string[] = [];
      while (i < lines.length && /^\s*([-*+]|\d+[.)])\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*([-*+]|\d+[.)])\s+/, ""));
        i += 1;
      }
      const ListTag = ordered ? "ol" : "ul";
      blocks.push(
        <ListTag
          key={key}
          className={cn("space-y-1 pl-5 text-sm", ordered ? "list-decimal" : "list-disc")}
        >
          {items.map((item, n) => (
            <li key={n}>
              <Inline text={item} />
            </li>
          ))}
        </ListTag>,
      );
      continue;
    }
    if (line.startsWith(">")) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].startsWith(">"))
        quote.push(lines[(i += 1) - 1].replace(/^>\s?/, ""));
      blocks.push(
        <blockquote
          key={key}
          className="border-border text-muted-foreground border-l-2 pl-3 text-sm"
        >
          <Inline text={quote.join(" ")} />
        </blockquote>,
      );
      continue;
    }
    const paragraph: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,4}\s|```|>|\s*([-*+]|\d+[.)])\s|\s*\|)/.test(lines[i])
    ) {
      paragraph.push(lines[(i += 1) - 1]);
    }
    if (paragraph.length === 0) {
      paragraph.push(line);
      i += 1;
    }
    blocks.push(
      <p key={key} className="text-foreground text-sm leading-relaxed">
        <Inline text={paragraph.join(" ")} />
      </p>,
    );
  }
  return blocks;
};

export const GenUiMarkdownView = ({ args }: GenUiViewProps<MarkdownArgs>) => (
  <GenUiFrame icon={FileText} title={args.title}>
    <div data-diagram-bounds className="space-y-2.5">
      {renderMarkdown(args.content)}
    </div>
  </GenUiFrame>
);
