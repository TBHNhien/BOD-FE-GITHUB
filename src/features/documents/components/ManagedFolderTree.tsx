"use client";

import { useState } from "react";
import { ChevronRight, Folder, FolderOpen } from "lucide-react";
import { useTranslations } from "next-intl";
import { RowActionsMenu, StatusBadge } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import type { DocumentFolderTreeNode } from "../types/document-library.type";

const LINE = "border-muted-foreground/60 pointer-events-none absolute";

interface ManagedFolderTreeProps {
  nodes: readonly DocumentFolderTreeNode[];
  onEdit?: (node: DocumentFolderTreeNode) => void;
  onDelete?: (node: DocumentFolderTreeNode) => void;
}

interface FolderBranchProps extends ManagedFolderTreeProps {
  collapsed: ReadonlySet<number>;
  onToggle: (id: number) => void;
  nested?: boolean;
}

/** Một cấp của cây: mỗi thư mục con nối vào thư mục cha bằng nhánh `├` / `└`. */
const FolderBranch = ({ nodes, nested, ...rest }: FolderBranchProps) => {
  const { collapsed, onToggle, onEdit, onDelete } = rest;
  const t = useTranslations("documents.manage");

  return (
    // Con thụt `ml-4.5` để đường dọc rơi đúng tâm mũi tên của thư mục cha.
    <ul
      className={
        nested
          ? "ml-4.5"
          : "bg-card border-border divide-border divide-y rounded-2xl border shadow-2xs"
      }
    >
      {nodes.map((node, index) => {
        const hasChildren = node.children.length > 0;
        const isExpanded = hasChildren && !collapsed.has(node.id);
        const NodeIcon = isExpanded ? FolderOpen : Folder;

        return (
          <li key={node.id} className={cn("relative", nested ? "pl-3" : "p-2")}>
            {nested && (
              <>
                <span
                  aria-hidden
                  className={cn(
                    LINE,
                    "top-0 left-0 h-4.5 rounded-bl-md border-b border-l",
                    // Thư mục không có con thì nhánh kéo qua chỗ mũi tên tới sát icon.
                    hasChildren ? "w-4" : "w-9",
                  )}
                />
                {index < nodes.length - 1 && (
                  <span aria-hidden className={cn(LINE, "inset-y-0 left-0 border-l")} />
                )}
              </>
            )}
            <div className="hover:bg-muted/60 relative flex items-start gap-2 rounded-xl px-2 py-2">
              {hasChildren && (
                <span
                  aria-hidden
                  className={cn(
                    LINE,
                    "top-7.5 bottom-0 left-4.5 border-l transition-opacity duration-300 motion-reduce:transition-none",
                    !isExpanded && "opacity-0",
                  )}
                />
              )}
              {hasChildren ? (
                <button
                  type="button"
                  onClick={() => onToggle(node.id)}
                  aria-expanded={isExpanded}
                  aria-label={node.name}
                  // `after:inset-0` phủ cả dòng (cha `relative`): bấm chỗ nào cũng mở / thu thư mục.
                  className="text-muted-foreground hover:text-foreground focus-visible:ring-ring inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-md after:absolute after:inset-0 after:rounded-xl focus-visible:ring-2 focus-visible:outline-none"
                >
                  <ChevronRight
                    aria-hidden
                    className={cn(
                      "size-4 transition-transform motion-reduce:transition-none",
                      isExpanded && "rotate-90",
                    )}
                  />
                </button>
              ) : (
                <span aria-hidden className="size-5 shrink-0" />
              )}
              <NodeIcon
                aria-hidden
                className="text-primary fill-primary/15 mt-0.5 size-4 shrink-0"
              />
              <div className="min-w-0 flex-1 space-y-1">
                <p className="text-foreground text-sm font-semibold wrap-break-word">{node.name}</p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <p className="text-muted-foreground flex flex-wrap gap-x-3 text-xs tabular-nums">
                    <span>{t("folders.documentCount", { count: node.totalDocumentCount })}</span>
                    <span>{t("folders.sortLabel", { value: node.sortOrder })}</span>
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <StatusBadge tone={node.source === "SHAREPOINT" ? "info" : "neutral"}>
                      {t(`source.${node.source}`)}
                    </StatusBadge>
                    <StatusBadge tone={node.effectiveAccessLevel === "ALL" ? "neutral" : "warning"}>
                      {t(`accessLevel.${node.effectiveAccessLevel}`)}
                    </StatusBadge>
                    {!node.isActive && <StatusBadge>{t("inactive")}</StatusBadge>}
                  </div>
                </div>
              </div>
              {Boolean(onEdit || onDelete) && (
                <div className="relative">
                  <RowActionsMenu
                    onEdit={onEdit ? () => onEdit(node) : undefined}
                    onDelete={onDelete ? () => onDelete(node) : undefined}
                  />
                </div>
              )}
            </div>
            {hasChildren && (
              // Trượt mở / thu bằng `grid-rows`: không cần biết trước chiều cao của nhánh.
              <div
                inert={!isExpanded}
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none",
                  isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="min-h-0 overflow-hidden">
                  <FolderBranch {...rest} nodes={node.children} nested />
                </div>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
};

/** Cây thư mục của màn quản trị, thu gọn / mở được từng thư mục. */
export const ManagedFolderTree = (props: ManagedFolderTreeProps) => {
  // Mặc định mở hết; chỉ nhớ những thư mục người dùng đã thu gọn.
  const [collapsed, setCollapsed] = useState<ReadonlySet<number>>(new Set<number>());

  const toggle = (id: number) =>
    setCollapsed((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  return <FolderBranch {...props} collapsed={collapsed} onToggle={toggle} />;
};
