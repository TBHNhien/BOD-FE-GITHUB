"use client";

import { useId, useState, type ReactNode } from "react";
import { Check, ChevronDown, ExternalLink, Loader2, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { CollapsibleContent } from "@/shared/components";
import { cn } from "@/shared/utils/cn";

export interface AiWorkLineStep {
  id: string;
  node: ReactNode;
}

const LINE_CLASS =
  "text-muted-foreground flex min-h-8 max-w-full items-center gap-2 text-sm font-medium";

/**
 * Một dòng cho mọi bước công cụ của một câu trả lời: việc AI đang làm (`activity`) rồi "Đã xử lý · N bước", bấm để
 * xem chi tiết.
 * Cố ý để chữ trơn, không dùng `AppButton` (ngoại lệ trong `AGENTS.md`, Action = Visible Button Rule).
 */
export const AiWorkLine = ({
  isRunning,
  activity,
  steps,
}: {
  isRunning: boolean;
  /** Chữ của dòng khi đang chạy. */
  activity: ReactNode;
  steps: readonly AiWorkLineStep[];
}) => {
  const t = useTranslations("documents.ai.work");
  const [open, setOpen] = useState(false);
  const listId = useId();
  const hasSteps = steps.length > 0;
  if (!isRunning && !hasSteps) return null;

  const label = (
    <>
      {isRunning ? (
        <Loader2 className="text-primary size-3.5 shrink-0 animate-spin" aria-hidden />
      ) : (
        <Check className="size-3.5 shrink-0" aria-hidden />
      )}
      {isRunning ? activity : <span>{t("done", { count: steps.length })}</span>}
    </>
  );

  return (
    <div>
      <div aria-live="polite">
        {hasSteps ? (
          <button
            type="button"
            aria-expanded={open}
            aria-controls={listId}
            onClick={() => setOpen((current) => !current)}
            className={cn(
              LINE_CLASS,
              "hover:text-foreground aria-expanded:text-foreground focus-visible:ring-ring/50 cursor-pointer rounded-md transition-colors outline-none focus-visible:ring-2",
            )}
          >
            {label}
            <ChevronDown
              className={cn("size-3.5 shrink-0 transition-transform", open && "rotate-180")}
              aria-hidden
            />
          </button>
        ) : (
          <div className={LINE_CLASS}>{label}</div>
        )}
      </div>
      {hasSteps && (
        <CollapsibleContent id={listId} open={open}>
          <ul className="border-border mt-1 ml-1.5 space-y-2.5 border-l py-1 pl-4">
            {steps.map((step) => (
              <li key={step.id}>{step.node}</li>
            ))}
          </ul>
        </CollapsibleContent>
      )}
    </div>
  );
};

/** Một bước trong danh sách. Không có `icon` là đang chạy. Lỗi và cảnh báo cũng chỉ là chữ xám, không tô màu. */
export const AiWorkStep = ({
  icon: Icon,
  children,
}: {
  icon?: LucideIcon;
  children: ReactNode;
}) => (
  <div className="text-muted-foreground flex items-start gap-2 text-xs">
    {Icon ? (
      <Icon className="mt-px size-3.5 shrink-0" aria-hidden />
    ) : (
      <Loader2 className="text-primary mt-px size-3.5 shrink-0 animate-spin" aria-hidden />
    )}
    <div className="min-w-0 flex-1 wrap-break-word">{children}</div>
  </div>
);

/** Tên tài liệu trong một bước; không có `url` thì chỉ là chữ. */
export const AiWorkDocumentLink = ({
  url,
  title,
  children,
}: {
  url: string | undefined;
  title: string;
  children: ReactNode;
}) =>
  url ? (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      title={title}
      className="text-foreground hover:text-primary min-w-0 hover:underline"
    >
      {children}
      <ExternalLink className="text-muted-foreground ml-1 inline size-2.5" aria-hidden />
    </a>
  ) : (
    <span className="text-foreground min-w-0">{children}</span>
  );
