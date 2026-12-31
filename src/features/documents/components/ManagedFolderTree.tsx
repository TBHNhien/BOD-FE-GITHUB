"use client";

import { useState, type ReactNode } from "react";
import { ChevronRight, Files, Folder, FolderOpen } from "lucide-react";
import { useTranslations } from "next-intl";
import { RowActionsMenu, StatusBadge } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import type { DocumentFolderTreeNode } from "../types/document-library.type";
import { findFolderPath } from "../utils/document-library.utils";

const LINE = "border-muted-foreground/60 pointer-events-none absolute";

interface ManagedFolderTreeProps {
  nodes: readonly DocumentFolderTreeNode[];
  selectedId: number | null;
  /** `openFiles = false`: mở bằng mũi tên, trên điện thoại vẫn ở lại cây để đi tiếp cấp trong. */
  onSelect: (id: number | null, openFiles: boolean) => void;
  /** Bấm dòng có chuyển sang màn danh sách file không (dưới `lg`); có thì chỉ mũi tên mới thu gọn. */
  rowLeavesTree: () => boolean;
  /** Dòng "Tất cả tài liệu" ở đầu cây; tắt khi tài khoản không xem được tài liệu. */
  showAll: boolean;
  onEdit?: (node: DocumentFolderTreeNode) => void;
  onDelete?: (node: DocumentFolderTreeNode) => void;
}

interface FolderBranchProps extends Omit<ManagedFolderTreeProps, "showAll"> {
  collapsed: ReadonlySet<number>;
  onCollapse: (id: number, collapsed: boolean) => void;
  nested?: boolean;
  children?: ReactNode;
}

/** Nút phủ cả dòng (cha `relative`): bấm chỗ nào trên dòng cũng mở thư mục. */
const ROW_BUTTON =
  "focus-visible:after:ring-ring cursor-pointer text-left text-sm font-semibold wrap-break-word after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:ring-2";

/** Một cấp của cây: mỗi thư mục con nối vào thư mục cha bằng nhánh `├` / `└`. */
const FolderBranch = ({ nodes, nested, children, ...rest }: FolderBranchProps) => {
  const { collapsed, onCollapse, selectedId, onSelect, rowLeavesTree, onEdit, onDelete } = rest;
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
      {children}
      {nodes.map((node, index) => {
        const hasChildren = node.children.length > 0;
        const isExpanded = hasChildren && !collapsed.has(node.id);
        const isSelected = selectedId === node.id;
        const NodeIcon = isExpanded ? FolderOpen : Folder;
        const openRow = () => {
          // Bấm lại thư mục đang xem thì thu gọn.
          if (isExpanded && isSelected && !rowLeavesTree()) onCollapse(node.id, true);
          else {
            onCollapse(node.id, false);
            onSelect(node.id, true);
          }
        };
        const toggleArrow = () => {
          onCollapse(node.id, isExpanded);
          if (!isExpanded) onSelect(node.id, false);
        };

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
            <div
              className={cn(
                "relative flex items-start gap-2 rounded-xl px-2 py-2 transition-colors",
                isSelected ? "bg-primary/10" : "hover:bg-muted/60",
              )}
            >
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
                  onClick={toggleArrow}
                  aria-expanded={isExpanded}
                  aria-label={node.name}
                  className="text-muted-foreground hover:text-foreground focus-visible:ring-ring relative z-10 inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-md focus-visible:ring-2 focus-visible:outline-none"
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
                <button
                  type="button"
                  onClick={openRow}
                  aria-current={isSelected ? "true" : undefined}
                  aria-expanded={hasChildren ? isExpanded : undefined}
                  className={cn(ROW_BUTTON, isSelected ? "text-primary" : "text-foreground")}
                >
                  {node.name}
                </button>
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
                <div className="relative z-10">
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

/** Cây thư mục dùng chung cho màn 5.1 và màn quản trị: chọn thư mục để xem file, thu gọn / mở được từng thư mục. */
export const ManagedFolderTree = ({ showAll, ...props }: ManagedFolderTreeProps) => {
  const t = useTranslations("documents.manage");
  // Mặc định mở hết; chỉ nhớ những thư mục người dùng đã thu gọn.
  const [collapsed, setCollapsed] = useState<ReadonlySet<number>>(new Set<number>());
  const isAll = props.selectedId === null;

  // Mở thư mục từ khung bên phải thì mở luôn các nhánh dẫn tới nó trong cây.
  const [revealedId, setRevealedId] = useState(props.selectedId);
  if (props.selectedId !== revealedId) {
    setRevealedId(props.selectedId);
    const path = new Set(findFolderPath(props.nodes, props.selectedId).map(({ id }) => id));
    setCollapsed((current) => new Set([...current].filter((id) => !path.has(id))));
  }

  const setFolderCollapsed = (id: number, isCollapsed: boolean) =>
    setCollapsed((current) => {
      const next = new Set(current);
      if (isCollapsed) next.add(id);
      else next.delete(id);
      return next;
    });

  return (
    <FolderBranch {...props} collapsed={collapsed} onCollapse={setFolderCollapsed}>
      {showAll && (
        <li className="p-2">
          <div
            className={cn(
              "relative flex items-center gap-2 rounded-xl px-2 py-2 transition-colors",
              isAll ? "bg-primary/10" : "hover:bg-muted/60",
            )}
          >
            <Files aria-hidden className="text-primary size-4 shrink-0" />
            <button
              type="button"
              onClick={() => props.onSelect(null, true)}
              aria-current={isAll ? "true" : undefined}
              className={cn(ROW_BUTTON, isAll ? "text-primary" : "text-foreground")}
            >
              {t("folders.all")}
            </button>
          </div>
        </li>
      )}
    </FolderBranch>
  );
};
