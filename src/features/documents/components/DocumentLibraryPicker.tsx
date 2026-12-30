"use client";

import { useId, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Check, ChevronDown, ChevronRight, FileText, Folder, FolderOpen } from "lucide-react";
import { useTranslations } from "next-intl";
import { usePermissions } from "@/shared/auth/use-permissions";
import { AppButton, DataPagination, ErrorState, FilterToolbar } from "@/shared/components";
import { formatFileSize } from "@/shared/utils/download.utils";
import { documentLibraryQueries } from "../queries/document-library.queries";
import type { CompanyDocument, DocumentFolderTreeNode } from "../types/document-library.type";
import { DocumentLibraryPickerSkeleton } from "./skeletons/DocumentLibraryPickerSkeleton";

interface SelectionProps {
  value?: CompanyDocument | null;
  onSelect?: (document: CompanyDocument) => void;
  selectedIds?: readonly number[];
  onToggle?: (document: CompanyDocument) => void;
  source?: CompanyDocument["source"];
  maxSelection?: number;
  disabled?: boolean;
}

/** Giữ đúng nhánh cha của các tài liệu tìm được, không tự tạo số đếm thư mục. */
const matchingFolders = (
  nodes: readonly DocumentFolderTreeNode[],
  documents: readonly CompanyDocument[],
): DocumentFolderTreeNode[] =>
  nodes.flatMap((node) => {
    const children = matchingFolders(node.children, documents);
    return children.length || documents.some((document) => document.folderId === node.id)
      ? [{ ...node, children }]
      : [];
  });

const DocumentLeaf = ({
  document,
  value,
  onSelect,
  selectedIds,
  onToggle,
  maxSelection = 50,
  disabled,
}: SelectionProps & {
  document: CompanyDocument;
}) => {
  const t = useTranslations("documentLibraryPicker");
  const selected = selectedIds ? selectedIds.includes(document.id) : value?.id === document.id;
  return (
    <li className="flex min-w-0 items-start gap-2 py-2 pl-10">
      <FileText aria-hidden className="text-muted-foreground mt-0.5 size-4 shrink-0" />
      <div className="min-w-0 flex-1 space-y-1">
        <p className="text-foreground text-sm font-medium wrap-anywhere">{document.title}</p>
        {document.title !== document.fileName && (
          <p className="text-muted-foreground text-sm break-all">{document.fileName}</p>
        )}
        <p className="text-muted-foreground text-xs tabular-nums">
          {document.fileType} · {formatFileSize(document.fileSize)}
        </p>
      </div>
      <AppButton
        type="button"
        variant="outline"
        size="sm"
        disabled={
          disabled ||
          Boolean(!onToggle && selected) ||
          Boolean(selectedIds && !selected && selectedIds.length >= maxSelection)
        }
        aria-pressed={Boolean(selected)}
        aria-label={t(selected ? "removeNamed" : "selectNamed", { name: document.title })}
        onClick={() => {
          if (onToggle) onToggle(document);
          else onSelect?.(document);
        }}
      >
        {selected && <Check aria-hidden className="size-3.5" />}
        {t(selected ? "selected" : "select")}
      </AppButton>
    </li>
  );
};

interface FolderProps extends SelectionProps {
  node: DocumentFolderTreeNode;
  root?: boolean;
  searchResults?: readonly CompanyDocument[];
  searching: boolean;
}

/** Chỉ tải tệp trực tiếp của thư mục đang mở; thư mục con giữ thứ tự từ BE. */
const FolderBranch = ({
  node,
  root = false,
  searchResults,
  searching,
  ...selection
}: FolderProps) => {
  const t = useTranslations("documentLibraryPicker");
  const contentId = useId();
  const [open, setOpen] = useState(root);
  const [page, setPage] = useState(1);
  const isSearch = searchResults !== undefined;
  const expanded = isSearch || open;
  const query = useQuery({
    ...documentLibraryQueries.list({
      source: selection.source,
      folderId: node.id,
      includeSubFolders: false,
      page,
      pageSize: 10,
      isActive: true,
      sortBy: "title",
      sortDir: "asc",
    }),
    enabled: expanded && !isSearch && node.directDocumentCount > 0,
  });
  const documents = isSearch
    ? searchResults.filter((document) => document.folderId === node.id)
    : (query.data?.items ?? []);
  const Icon = expanded ? FolderOpen : Folder;
  const Chevron = expanded ? ChevronDown : ChevronRight;
  const canExpand = node.children.length > 0 || node.directDocumentCount > 0;

  return (
    <li className="min-w-0">
      <button
        type="button"
        aria-label={t(expanded ? "collapseFolder" : "expandFolder", { name: node.name })}
        aria-expanded={canExpand ? expanded : undefined}
        aria-controls={canExpand ? contentId : undefined}
        disabled={isSearch || !canExpand}
        onClick={() => setOpen(!open)}
        className="enabled:hover:bg-muted/60 focus-visible:ring-ring flex w-full items-start gap-2 rounded-xl py-2 pr-2 text-left transition-colors focus-visible:ring-2 focus-visible:outline-none enabled:cursor-pointer"
      >
        <span
          aria-hidden
          className="text-muted-foreground inline-flex size-8 shrink-0 items-center justify-center"
        >
          {canExpand && <Chevron className="size-4" />}
        </span>
        <Icon aria-hidden className="text-primary mt-2 size-4 shrink-0" />
        <span className="text-foreground min-w-0 flex-1 pt-1.5 text-sm font-medium wrap-anywhere">
          {node.name}
        </span>
        <span
          aria-label={t("total", { count: node.totalDocumentCount })}
          className="text-muted-foreground pt-1.5 text-xs tabular-nums"
        >
          {node.totalDocumentCount}
        </span>
      </button>
      {expanded && canExpand && (
        <div id={contentId} className="border-border ml-4 border-l pl-4">
          {node.children.length > 0 && (
            <ul>
              {node.children.map((child) => (
                <FolderBranch
                  key={child.id}
                  node={child}
                  searchResults={searchResults}
                  searching={searching}
                  {...selection}
                />
              ))}
            </ul>
          )}
          {!isSearch && query.isLoading && <DocumentLibraryPickerSkeleton filesOnly />}
          {!isSearch && query.isError && (
            <ErrorState error={query.error} onRetry={() => void query.refetch()} />
          )}
          <ul aria-busy={!isSearch && query.isFetching}>
            {documents.map((document) => (
              <DocumentLeaf
                key={document.id}
                document={document}
                {...selection}
                disabled={selection.disabled || searching || (!isSearch && query.isFetching)}
              />
            ))}
          </ul>
          {!isSearch && (query.data?.total ?? 0) > 10 && (
            <DataPagination
              pageSize={10}
              page={page}
              total={query.data?.total ?? 0}
              disabled={query.isFetching}
              onPageChange={setPage}
            />
          )}
          {!isSearch &&
            !query.isLoading &&
            !query.isError &&
            node.children.length === 0 &&
            documents.length === 0 && (
              <p className="text-muted-foreground py-2 text-xs">{t("emptyFolder")}</p>
            )}
        </div>
      )}
    </li>
  );
};

/** Bộ chọn tài liệu theo cây thư mục; bên gọi giữ lựa chọn xuyên trang và chịu trách nhiệm lưu. */
export const DocumentLibraryPicker = (selection: SelectionProps) => {
  const t = useTranslations("documentLibraryPicker");
  const { can } = usePermissions();
  const canRead = can("Document.ReadAll");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const tree = useQuery({ ...documentLibraryQueries.tree(true), enabled: canRead });
  const search = useQuery({
    ...documentLibraryQueries.list({
      source: selection.source,
      q: q || undefined,
      page,
      pageSize: 10,
      isActive: true,
      sortBy: "title",
      sortDir: "asc",
    }),
    enabled: canRead && Boolean(q),
  });
  const results = q ? (search.data?.items ?? []) : undefined;
  const nodes = results ? matchingFolders(tree.data ?? [], results) : (tree.data ?? []);
  const loading = tree.isLoading || (Boolean(q) && search.isLoading);
  const error = tree.error ?? (q ? search.error : null);

  if (!canRead)
    return (
      <p role="status" className="text-muted-foreground text-sm">
        {t("noPermission")}
      </p>
    );

  return (
    <div className="min-w-0 space-y-4">
      <FilterToolbar
        embedded
        searchValue={q}
        searchPlaceholder={t("search")}
        onSearchChange={(next) => {
          setQ(next.trim());
          setPage(1);
        }}
      />
      {selection.selectedIds && (
        <p role="status" className="text-muted-foreground text-xs tabular-nums">
          {t("selectionCount", {
            count: selection.selectedIds.length,
            max: selection.maxSelection ?? 50,
          })}
        </p>
      )}
      {loading && <DocumentLibraryPickerSkeleton />}
      {Boolean(error) && (
        <ErrorState
          error={error}
          onRetry={() => {
            void tree.refetch();
            if (q) void search.refetch();
          }}
        />
      )}
      {!loading && !error && (
        <>
          <ul
            aria-label={t("listLabel")}
            aria-busy={Boolean(q) && search.isFetching}
            className="max-h-80 overflow-y-auto"
          >
            {nodes.map((node) => (
              <FolderBranch
                key={`${q}:${node.id}`}
                node={node}
                root
                searchResults={results}
                searching={Boolean(q) && search.isFetching}
                {...selection}
              />
            ))}
          </ul>
          {nodes.length === 0 && (
            <p role="status" className="text-muted-foreground py-4 text-sm">
              {q ? t("noResults") : t("empty")}
            </p>
          )}
          {Boolean(q) && (search.data?.total ?? 0) > 10 && (
            <DataPagination
              pageSize={10}
              page={page}
              total={search.data?.total ?? 0}
              disabled={search.isFetching}
              onPageChange={setPage}
            />
          )}
        </>
      )}
    </div>
  );
};
