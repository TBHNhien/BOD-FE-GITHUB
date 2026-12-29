"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ChevronRight, Eye, FileText, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { usePermissions } from "@/shared/auth/use-permissions";
import { AppButton, ErrorState, RowActionsMenu, Skeleton, StatusBadge } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import { formatFileSize } from "@/shared/utils/download.utils";
import { accountingDocumentQueries } from "../queries/accounting-document.queries";
import type { AccountingDocument } from "../types/accounting-document.type";
import { ACCOUNTING_STATUS_TONE } from "../utils/accounting-document.utils";
import { categoryLabel } from "../utils/category-label.utils";

export interface AccountingDocumentTreeActions {
  onView: (doc: AccountingDocument) => void;
  onEdit: (doc: AccountingDocument) => void;
  onDelete: (doc: AccountingDocument) => void;
  onAddChild: (parent: AccountingDocument) => void;
}

interface AccountingDocumentTreeItemProps extends AccountingDocumentTreeActions {
  doc: AccountingDocument;
  /** 0 = hồ sơ cha (thẻ), ≥ 1 = tài liệu con (dòng thụt vào trong thẻ cha). */
  depth?: number;
  /** Cha chỉ hiện nhãn danh mục khi đứng riêng; con cùng danh mục với cha nên bỏ. */
  showCategory?: boolean;
}

/**
 * Hồ sơ kế toán dạng cây: thẻ cha bấm mũi tên để mở/đóng danh sách tài liệu con ngay trong thẻ;
 * muốn thêm con thì mở cha rồi bấm "Thêm tài liệu con". Con chỉ lấy khi mở (`parentDocumentId`),
 * không áp bộ lọc của danh sách gốc để cha luôn hiện đủ con.
 */
export const AccountingDocumentTreeItem = ({
  doc,
  depth = 0,
  showCategory = true,
  ...actions
}: AccountingDocumentTreeItemProps) => {
  const t = useTranslations("accountingDocuments");
  const { can } = usePermissions();
  const [expanded, setExpanded] = useState(false);

  const isRoot = depth === 0;
  // Cha luôn mở được (kể cả chưa có con để thêm con đầu tiên); tài liệu con chỉ mở khi có cháu.
  const canExpand = isRoot || Boolean(doc.hasChildren);
  const canCreate = can("AccountingDocument.Create");
  const canUpdate = can("AccountingDocument.Update");
  const canDelete = can("AccountingDocument.Delete");

  const childrenQuery = useQuery({
    ...accountingDocumentQueries.list({ parentDocumentId: doc.id }),
    enabled: expanded,
  });
  const children = childrenQuery.data ?? [];

  return (
    <li
      className={cn(
        isRoot
          ? "bg-card border-border flex flex-col gap-3 rounded-2xl border p-5 shadow-2xs"
          : "flex flex-col gap-3 py-3 first:pt-0 last:pb-0",
      )}
    >
      <div className="flex items-start gap-2">
        {canExpand ? (
          <AppButton
            type="button"
            variant="ghost"
            size="icon-xs"
            aria-expanded={expanded}
            aria-label={t(expanded ? "children.collapse" : "children.expand", { title: doc.title })}
            onClick={() => setExpanded((open) => !open)}
          >
            <ChevronRight
              className={cn(
                "size-4 transition-transform duration-200 motion-reduce:transition-none",
                expanded && "rotate-90",
              )}
            />
          </AppButton>
        ) : (
          <span aria-hidden className="size-6 shrink-0" />
        )}
        <FileText aria-hidden className="text-primary mt-1 size-4 shrink-0" />
        <div className="min-w-0 flex-1 space-y-1">
          <p className="text-foreground text-sm font-semibold wrap-break-word">{doc.title}</p>
          <p className="text-muted-foreground text-xs break-all">{doc.fileName}</p>
          <p className="text-muted-foreground flex flex-wrap gap-x-3 gap-y-0.5 text-xs tabular-nums">
            {showCategory && (
              <span className="text-foreground/85 font-medium">
                {categoryLabel(doc.categoryName)}
              </span>
            )}
            {Boolean(doc.periodLabel) && <span>{doc.periodLabel}</span>}
            <span>{formatFileSize(doc.fileSizeBytes)}</span>
            <span>{formatDisplayDate(doc.documentDate)}</span>
          </p>
        </div>
        {(canUpdate || canDelete || (isRoot && canCreate)) && (
          <RowActionsMenu
            onEdit={canUpdate ? () => actions.onEdit(doc) : undefined}
            extraActions={
              isRoot && canCreate
                ? [
                    {
                      key: "add-child",
                      label: t("children.add"),
                      icon: <Plus className="size-3.5" />,
                      onSelect: () => {
                        setExpanded(true);
                        actions.onAddChild(doc);
                      },
                    },
                  ]
                : []
            }
            onDelete={canDelete ? () => actions.onDelete(doc) : undefined}
          />
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pl-8">
        <StatusBadge tone={ACCOUNTING_STATUS_TONE[doc.status]} dot>
          {t(`status.${doc.status}`)}
        </StatusBadge>
        <AppButton
          variant="outline"
          size="sm"
          leftIcon={<Eye className="size-3.5" />}
          onClick={() => actions.onView(doc)}
        >
          {t("viewPdf")}
        </AppButton>
      </div>

      {expanded && (
        <div className="border-primary/30 ml-3 space-y-3 border-l-2 pt-1 pl-4">
          {childrenQuery.isLoading && (
            <div className="space-y-2" aria-busy>
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          )}
          {Boolean(childrenQuery.error) && (
            <ErrorState error={childrenQuery.error} onRetry={() => void childrenQuery.refetch()} />
          )}
          {childrenQuery.isSuccess && children.length === 0 && (
            <p className="text-muted-foreground text-xs">{t("children.empty")}</p>
          )}
          {children.length > 0 && (
            <ul className="divide-border divide-y">
              {children.map((child) => (
                <AccountingDocumentTreeItem
                  key={child.id}
                  doc={child}
                  depth={depth + 1}
                  showCategory={false}
                  {...actions}
                />
              ))}
            </ul>
          )}
          {isRoot && canCreate && (
            <AppButton
              type="button"
              variant="outline"
              size="sm"
              leftIcon={<Plus className="size-3.5" />}
              onClick={() => actions.onAddChild(doc)}
            >
              {t("children.add")}
            </AppButton>
          )}
        </div>
      )}
    </li>
  );
};
