"use client";

import { useState, type ReactNode } from "react";
import { ChevronRight, Files, Folder, FolderOpen } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { RowActionsMenu, StatusBadge } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatNumber } from "@/shared/utils/format.utils";
import { documentLibraryQueries } from "../queries/document-library.queries";
import type {
  CompanyDocument,
  DocumentFolderTreeNode,
  DocumentLanguage,
} from "../types/document-library.type";
import { findFolderPath } from "../utils/document-library.utils";
import { FileTypeIcon } from "./FileTypeIcon";
import { LanguageBadge } from "./LanguageBadge";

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
  /** Trùng bộ lọc của cây: `true` cho màn xem, bỏ trống thì gồm cả file đã tắt. */
  isActive?: boolean;
  /** Trùng bộ lọc ngôn ngữ của cây. */
  language?: DocumentLanguage;
  /** Tên file bấm được, phủ cả dòng (`after:inset-0`); bỏ trống thì cây chỉ hiện thư mục. */
  renderFileName?: (doc: CompanyDocument) => ReactNode;
  /** Dòng số tài liệu, thứ tự, nguồn, quyền xem dưới tên: chỉ màn quản trị bật; màn 5.1 chỉ hiện tên và số mục con ở cuối dòng. */
  showMeta?: boolean;
  onEdit?: (node: DocumentFolderTreeNode) => void;
  onDelete?: (node: DocumentFolderTreeNode) => void;
}

interface FolderBranchProps extends Omit<ManagedFolderTreeProps, "showAll"> {
  /** Nhánh đã tự mở / đóng; chưa đụng tới thì chỉ mở nhánh gốc có tài liệu. */
  expanded: Readonly<Record<number, boolean>>;
  onExpand: (id: number, expanded: boolean) => void;
  nested?: boolean;
  /** Cấp gốc: dòng "Tất cả tài liệu" ở đầu. Cấp trong: file cùng cấp ở cuối. */
  children?: ReactNode;
}

/** Nút phủ cả dòng (cha `relative`): bấm chỗ nào trên dòng cũng mở thư mục. */
const ROW_BUTTON =
  "focus-visible:after:ring-ring cursor-pointer text-left text-sm font-semibold wrap-break-word after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:ring-2";

interface FolderFilesProps extends Pick<
  ManagedFolderTreeProps,
  "isActive" | "language" | "renderFileName"
> {
  folderId: number;
  /** Chỉ tải khi nhánh đang mở. */
  enabled: boolean;
}

/** File nằm trực tiếp trong thư mục có thư mục con: đứng cùng cấp, dưới các thư mục con. */
const FolderFiles = ({
  folderId,
  enabled,
  isActive,
  language,
  renderFileName,
}: FolderFilesProps) => {
  const { data } = useQuery({
    ...documentLibraryQueries.list({
      folderId,
      includeSubFolders: false,
      isActive,
      language,
      page: 1,
      // shortcut: tối đa 100 file mỗi thư mục (giới hạn của BE), thêm phân trang khi có thư mục vượt mức này.
      pageSize: 100,
      sortBy: "title",
      sortDir: "asc",
    }),
    enabled,
  });
  const docs = data?.items ?? [];

  return docs.map((doc, index) => (
    <li key={`file-${doc.id}`} className="relative pl-3">
      <span
        aria-hidden
        className={cn(LINE, "top-0 left-0 h-4.5 w-9 rounded-bl-md border-b border-l")}
      />
      {index < docs.length - 1 && (
        <span aria-hidden className={cn(LINE, "inset-y-0 left-0 border-l")} />
      )}
      <div className="hover:bg-muted/60 relative flex items-start gap-2 rounded-xl px-2 py-2 transition-colors">
        <span aria-hidden className="size-5 shrink-0" />
        <span className="text-muted-foreground mt-0.5 shrink-0">
          <FileTypeIcon fileType={doc.fileType} />
        </span>
        <span className="text-foreground min-w-0 text-sm wrap-anywhere">
          {renderFileName?.(doc)}
        </span>
      </div>
    </li>
  ));
};

/** Một cấp của cây: mỗi thư mục con nối vào thư mục cha bằng nhánh `├` / `└`. */
const FolderBranch = ({ nodes, nested, children, ...rest }: FolderBranchProps) => {
  const { expanded, onExpand, selectedId, onSelect, rowLeavesTree, onEdit, onDelete } = rest;
  const { isActive, language, renderFileName, showMeta } = rest;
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
      {!nested && children}
      {nodes.map((node, index) => {
        const hasChildren = node.children.length > 0;
        const isExpanded =
          hasChildren && (expanded[node.id] ?? (!nested && node.totalDocumentCount > 0));
        const isSelected = selectedId === node.id;
        const childCount = node.children.length + node.directDocumentCount;
        const NodeIcon = isExpanded ? FolderOpen : Folder;
        const openRow = () => {
          // Bấm lại thư mục đang xem thì thu gọn.
          if (isExpanded && isSelected && !rowLeavesTree()) onExpand(node.id, false);
          else {
            onExpand(node.id, true);
            onSelect(node.id, true);
          }
        };
        const toggleArrow = () => {
          onExpand(node.id, !isExpanded);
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
                {(index < nodes.length - 1 || Boolean(children)) && (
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
                {showMeta && (
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <p className="text-muted-foreground flex flex-wrap gap-x-3 text-xs tabular-nums">
                      <span>{t("folders.documentCount", { count: node.totalDocumentCount })}</span>
                      <span>{t("folders.sortLabel", { value: node.sortOrder })}</span>
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <StatusBadge tone={node.source === "SHAREPOINT" ? "info" : "neutral"}>
                        {t(`source.${node.source}`)}
                      </StatusBadge>
                      <StatusBadge
                        tone={node.effectiveAccessLevel === "ALL" ? "neutral" : "warning"}
                      >
                        {t(`accessLevel.${node.effectiveAccessLevel}`)}
                      </StatusBadge>
                      <LanguageBadge language={node.effectiveLanguage} />
                      {!node.isActive && <StatusBadge>{t("inactive")}</StatusBadge>}
                    </div>
                  </div>
                )}
              </div>
              {!showMeta && childCount > 0 && (
                <span className="text-muted-foreground mt-0.5 shrink-0 text-xs tabular-nums">
                  <span aria-hidden>{formatNumber(childCount)}</span>
                  <span className="sr-only">{t("folders.childCount", { count: childCount })}</span>
                </span>
              )}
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
                  <FolderBranch {...rest} nodes={node.children} nested>
                    {Boolean(renderFileName) && node.directDocumentCount > 0 && (
                      <FolderFiles
                        folderId={node.id}
                        enabled={isExpanded}
                        isActive={isActive}
                        language={language}
                        renderFileName={renderFileName}
                      />
                    )}
                  </FolderBranch>
                </div>
              </div>
            )}
          </li>
        );
      })}
      {nested && children}
    </ul>
  );
};

/** Cây thư mục dùng chung cho màn 5.1 và màn quản trị: chọn thư mục để xem file, thu gọn / mở được từng thư mục. */
export const ManagedFolderTree = ({ showAll, ...props }: ManagedFolderTreeProps) => {
  const t = useTranslations("documents.manage");
  const [expanded, setExpanded] = useState<Readonly<Record<number, boolean>>>({});
  const isAll = props.selectedId === null;

  // Mở thư mục từ khung bên phải thì mở luôn các nhánh dẫn tới nó trong cây.
  const [revealedId, setRevealedId] = useState(props.selectedId);
  if (props.selectedId !== revealedId) {
    setRevealedId(props.selectedId);
    const path = findFolderPath(props.nodes, props.selectedId);
    setExpanded((current) => ({
      ...current,
      ...Object.fromEntries(path.map(({ id }) => [id, true])),
    }));
  }

  const setFolderExpanded = (id: number, isExpanded: boolean) =>
    setExpanded((current) => ({ ...current, [id]: isExpanded }));

  return (
    <FolderBranch {...props} expanded={expanded} onExpand={setFolderExpanded}>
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
