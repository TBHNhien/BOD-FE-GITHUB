"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowLeft,
  ChevronRight,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Folder,
  FolderOpen,
  Handshake,
  Layers,
  Lightbulb,
  Presentation,
  RefreshCw,
  Shield,
  Sparkles,
  Video,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { FilePreviewSheet, type FilePreviewTarget } from "@/features/accounting-documents";
import { ApiRouters } from "@/shared/api/api-routes";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  AppSearchInput,
  DataPagination,
  ErrorState,
  FilterSelect,
  Page,
  SectionCard,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { cn } from "@/shared/utils/cn";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import { formatFileSize } from "@/shared/utils/download.utils";
import {
  DocumentCardGridSkeleton,
  DocumentsOverviewSkeleton,
} from "../components/skeletons/DocumentsOverviewSkeleton";
import { useFolderDrillIn } from "../hooks/use-folder-drill-in";
import { useSharePointEnabled, useSyncSharePoint } from "../hooks/use-sync-sharepoint";
import { documentLibraryQueries } from "../queries/document-library.queries";
import type { CompanyDocument, DocumentFolderTreeNode } from "../types/document-library.type";
import {
  DOCUMENT_FILE_TYPE_OPTIONS,
  buildAskAiHref,
  opensOnSharePoint,
  sharePointUrlOf,
} from "../utils/document-library.utils";
import { CancelSharePointSyncButton } from "../components/CancelSharePointSyncButton";
import { SharePointLink } from "../components/SharePointLink";

export type DocumentsSection = "overview" | "ai";

const PAGE_SIZE = 20;
/** Chờ tối đa chừng này cho danh sách của thư mục mới trước khi chuyển màn. */
const SWITCH_WAIT_MS = 1000;

/** `icon` BE trả là tên icon (nullable) — tên chưa khai báo thì dùng icon thư mục mặc định. */
const FOLDER_ICONS: Record<string, LucideIcon> = {
  layers: Layers,
  lightbulb: Lightbulb,
  handshake: Handshake,
  shield: Shield,
};

const folderIconOf = (icon: string | null): LucideIcon =>
  (icon && FOLDER_ICONS[icon.toLowerCase()]) || Folder;

const FileTypeIcon = ({ fileType }: { fileType: string }) => {
  const type = fileType.toUpperCase();
  if (type === "PPTX" || type === "PPT") return <Presentation className="size-4" aria-hidden />;
  if (type === "XLSX" || type === "XLS") return <FileSpreadsheet className="size-4" aria-hidden />;
  if (type === "MP4") return <Video className="size-4" aria-hidden />;
  return <FileText className="size-4" aria-hidden />;
};

const findFolder = (
  nodes: readonly DocumentFolderTreeNode[],
  id: number,
): DocumentFolderTreeNode | null => {
  for (const node of nodes) {
    if (node.id === id) return node;
    const found = findFolder(node.children, id);
    if (found) return found;
  }
  return null;
};

interface DocumentTitleProps {
  doc: CompanyDocument;
  onPreview: (doc: CompanyDocument) => void;
}

/**
 * Tên tài liệu bấm được: file Office mở SharePoint, file khác mở khung xem trước.
 * `after:inset-0` phủ cả thẻ / dòng chứa nó (cha phải `relative`) nên bấm chỗ nào cũng mở.
 */
const DocumentTitle = ({ doc, onPreview }: DocumentTitleProps) => {
  const t = useTranslations("documents");
  const className =
    "hover:text-primary focus-visible:ring-ring cursor-pointer rounded-sm text-left transition-colors after:absolute after:inset-0 hover:underline focus-visible:ring-2 focus-visible:outline-none";

  return opensOnSharePoint(doc) ? (
    <a
      href={sharePointUrlOf(doc)!}
      target="_blank"
      rel="noopener noreferrer"
      title={t("library.openSharePointHint")}
      className={className}
    >
      {doc.title}
    </a>
  ) : (
    <button
      type="button"
      onClick={() => onPreview(doc)}
      title={t("library.preview")}
      className={className}
    >
      {doc.title}
    </button>
  );
};

/** File nằm trực tiếp trong thư mục có thư mục con: hiện ngang hàng với các thư mục con như SharePoint. */
const FolderFiles = ({
  folderId,
  onPreview,
}: {
  folderId: number;
  onPreview: (doc: CompanyDocument) => void;
}) => {
  const { data } = useQuery(
    documentLibraryQueries.list({
      folderId,
      includeSubFolders: false,
      isActive: true,
      page: 1,
      // shortcut: tối đa 100 file mỗi thư mục (giới hạn của BE), thêm phân trang khi có thư mục vượt mức này.
      pageSize: 100,
      sortBy: "title",
      sortDir: "asc",
    }),
  );

  return data?.items.map((doc) => (
    <li
      key={`file-${doc.id}`}
      className="text-foreground hover:bg-muted/60 relative flex items-start gap-2 rounded-xl py-2 pr-2 pl-7 text-xs transition-colors"
    >
      <span className="text-muted-foreground shrink-0">
        <FileTypeIcon fileType={doc.fileType} />
      </span>
      <span className="min-w-0 wrap-anywhere">
        <DocumentTitle doc={doc} onPreview={onPreview} />
      </span>
    </li>
  ));
};

interface FolderTreeProps {
  nodes: readonly DocumentFolderTreeNode[];
  /** Thư mục chứa `nodes`; bỏ trống ở cấp gốc. */
  parent?: DocumentFolderTreeNode;
  selectedId: number | null;
  /** Nhánh người dùng đã tự mở/đóng; chưa đụng tới thì chỉ mở nhánh gốc có tài liệu. */
  expanded: Record<number, boolean>;
  onSelect: (id: number, isExpanded: boolean) => void;
  onToggle: (id: number, open: boolean) => void;
  onPreview: (doc: CompanyDocument) => void;
}

/** Cây thư mục đệ quy: nhánh gốc có ô icon + số đếm, nhánh con thụt vào sau đường kẻ dọc; thư mục trống chữ mờ, không hiện số 0. */
const FolderTree = ({ nodes, parent, ...rest }: FolderTreeProps) => {
  const { selectedId, expanded, onSelect, onToggle, onPreview } = rest;
  const isRoot = !parent;

  return (
    <ul className={isRoot ? "divide-border divide-y" : "border-border ml-3 border-l pl-1.5"}>
      {nodes.map((node) => {
        const isSelected = selectedId === node.id;
        const hasChildren = node.children.length > 0;
        const isEmpty = node.totalDocumentCount === 0;
        const isExpanded = hasChildren && (expanded[node.id] ?? (isRoot && !isEmpty));
        const FolderStateIcon = isExpanded ? FolderOpen : Folder;
        const NodeIcon = isRoot ? folderIconOf(node.icon) : FolderStateIcon;

        return (
          <li key={node.id} className={cn(isRoot && "py-2 first:pt-0 last:pb-0")}>
            <div
              className={cn(
                "flex items-center rounded-xl transition-colors",
                isSelected ? "bg-primary/10" : "hover:bg-muted/60",
              )}
            >
              {hasChildren && (
                <button
                  type="button"
                  onClick={() => onToggle(node.id, !isExpanded)}
                  aria-expanded={isExpanded}
                  aria-label={node.name}
                  className="text-muted-foreground hover:text-foreground focus-visible:ring-ring inline-flex min-h-6 w-6 shrink-0 cursor-pointer items-center justify-center self-stretch rounded-md focus-visible:ring-2 focus-visible:outline-none"
                >
                  <ChevronRight
                    className={cn(
                      "size-4 transition-transform motion-reduce:transition-none",
                      isExpanded && "rotate-90",
                    )}
                    aria-hidden
                  />
                </button>
              )}
              <button
                type="button"
                onClick={() => onSelect(node.id, isExpanded)}
                aria-current={isSelected ? "true" : undefined}
                className={cn(
                  "focus-visible:ring-ring flex min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-md pr-2 text-left focus-visible:ring-2 focus-visible:outline-none",
                  // Không có mũi tên thì nút phủ luôn chỗ trống đó, để cả dòng đều bấm được.
                  hasChildren ? "pl-1" : "pl-7",
                  isRoot ? "py-1.5 text-sm font-semibold" : "py-2 text-xs",
                  isEmpty && !isRoot ? "text-muted-foreground" : "text-foreground",
                  isSelected && "text-primary font-semibold",
                )}
              >
                {isRoot ? (
                  <span className="bg-primary/10 text-primary inline-flex size-8 shrink-0 items-center justify-center rounded-lg">
                    <NodeIcon className="size-4" aria-hidden />
                  </span>
                ) : (
                  <NodeIcon
                    className={cn(
                      "size-4 shrink-0",
                      isEmpty ? "text-muted-foreground" : "text-primary fill-primary/15",
                    )}
                    aria-hidden
                  />
                )}
                <span className="min-w-0 flex-1 wrap-anywhere">{node.name}</span>
                {!isEmpty && (
                  <span
                    className={cn(
                      "shrink-0 text-xs font-medium tabular-nums",
                      isRoot
                        ? "bg-muted text-foreground rounded-full px-2 py-0.5"
                        : "text-muted-foreground",
                    )}
                  >
                    {node.totalDocumentCount}
                  </span>
                )}
              </button>
            </div>

            {isExpanded && <FolderTree nodes={node.children} parent={node} {...rest} />}
          </li>
        );
      })}
      {Boolean(parent?.directDocumentCount) && (
        <FolderFiles folderId={parent!.id} onPreview={onPreview} />
      )}
    </ul>
  );
};

const DocumentCard = ({ doc, onPreview }: DocumentTitleProps) => {
  const t = useTranslations("documents");
  const fileSize = formatFileSize(doc.fileSize);

  return (
    <article className="border-border bg-card hover:border-primary/40 relative flex flex-col gap-2.5 rounded-xl border p-4 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-2.5">
          <span className="bg-primary/10 text-primary inline-flex size-9 shrink-0 items-center justify-center rounded-xl">
            <FileTypeIcon fileType={doc.fileType} />
          </span>
          <div className="min-w-0">
            <h3 className="text-foreground text-sm leading-snug font-semibold wrap-anywhere">
              <DocumentTitle doc={doc} onPreview={onPreview} />
            </h3>
            <p className="text-muted-foreground mt-0.5 text-xs">{doc.folderName}</p>
          </div>
        </div>
        <span className="bg-muted text-foreground shrink-0 rounded-md px-2 py-0.5 text-[11px] font-semibold">
          {doc.fileType}
        </span>
      </div>
      {Boolean(doc.summary) && (
        <p className="text-muted-foreground line-clamp-2 text-xs leading-relaxed">{doc.summary}</p>
      )}
      <div className="border-border mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 border-t pt-2.5 text-xs">
        <span className="text-muted-foreground tabular-nums">
          {t("library.updatedLabel")}: {formatDisplayDate(doc.updatedAt)}
          {fileSize ? ` · ${fileSize}` : ""}
        </span>
        <div className="relative flex shrink-0 items-center gap-3">
          <SharePointLink doc={doc} />
          {doc.allowAiRead && (
            <Link
              href={buildAskAiHref(
                PATHS.DOCUMENTS.AI,
                t("library.askAiPrompt", { title: doc.title }),
              )}
              className="text-primary shrink-0 font-semibold hover:underline"
            >
              {t("library.askAiShort")}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
};

/**
 * 5.1 Tổng Quan - Tài Liệu (BOD Sales): cây thư mục + thẻ tài liệu lấy từ BE
 * (DOCUMENT_LIBRARY_FE_GUIDE). Chỉ xem / tải; thêm sửa xoá thư mục và tài liệu chưa có màn.
 */
export const DocumentsPlaceholderView = ({ section }: { section: DocumentsSection }) => {
  const t = useTranslations("documents");
  const tCommon = useTranslations("common");
  const isAi = section === "ai";
  const { can } = usePermissions();

  const [pickedFolderId, setPickedFolderId] = useState<number | null>(null);
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});
  const [search, setSearch] = useState("");
  const [fileType, setFileType] = useState("");
  const [page, setPage] = useState(1);
  /** Thư mục vừa bấm, đang tải: tô sáng trong cây ngay để thấy đã nhận thao tác. */
  const [pendingFolderId, setPendingFolderId] = useState<number | null>(null);
  const latestPick = useRef<number | null>(null);
  const queryClient = useQueryClient();
  const [preview, setPreview] = useState<FilePreviewTarget | null>(null);

  const treeQuery = useQuery(documentLibraryQueries.tree(true));
  const tree = treeQuery.data ?? [];
  // Mặc định chọn thư mục gốc đầu tiên; thư mục đã chọn bị xoá sau khi đồng bộ thì cũng lùi về đó.
  const activeFolder =
    (pickedFolderId !== null ? findFolder(tree, pickedFolderId) : null) ?? tree[0] ?? null;

  const listParamsOf = (folderId: number | undefined, pageNumber: number) => ({
    folderId,
    includeSubFolders: true,
    q: search.trim() || undefined,
    fileType: fileType || undefined,
    isActive: true,
    page: pageNumber,
    pageSize: PAGE_SIZE,
    sortBy: "updatedAt" as const,
    sortDir: "desc" as const,
  });
  const listQuery = useQuery({
    ...documentLibraryQueries.list(listParamsOf(activeFolder?.id, page)),
    enabled: activeFolder !== null,
    // Chỉ giữ dữ liệu cũ khi vẫn là thư mục đó (đổi trang, tìm, lọc), không lẫn file của thư mục khác.
    placeholderData: (previous, previousQuery) =>
      previousQuery?.queryKey[2].folderId === activeFolder?.id ? previous : undefined,
  });
  const documents = listQuery.data?.items ?? [];
  const total = listQuery.data?.total ?? 0;

  const syncMutation = useSyncSharePoint();
  const sharePointEnabled = useSharePointEnabled(can("Document.Sync"));
  const { containerRef, filesRef, paneProps, openFiles, backToTree, isSinglePane } =
    useFolderDrillIn();
  const treePane = paneProps("tree");
  const filesPane = paneProps("files");

  /**
   * Tải xong mới đổi thư mục, để màn hình chỉ đổi một lần thay vì chớp khung chờ.
   * Mạng chậm quá `SWITCH_WAIT_MS` thì đổi luôn và hiện khung chờ.
   */
  const selectFolder = async (id: number, slideToFiles = true) => {
    latestPick.current = id;
    setPendingFolderId(id);
    setExpanded((prev) => ({ ...prev, [id]: true }));

    const query = documentLibraryQueries.list(listParamsOf(id, 1));
    if (!queryClient.getQueryData(query.queryKey)) {
      await Promise.race([
        queryClient.prefetchQuery(query),
        new Promise((resolve) => setTimeout(resolve, SWITCH_WAIT_MS)),
      ]);
    }
    // Đã bấm thư mục khác trong lúc chờ.
    if (latestPick.current !== id) return;

    setPendingFolderId(null);
    setPickedFolderId(id);
    setPage(1);
    if (slideToFiles) openFiles();
  };

  const openPreview = (doc: CompanyDocument) =>
    setPreview({
      title: doc.title,
      fileName: doc.fileName,
      url: ApiRouters.DOCUMENTS.FILE(doc.id),
      previewApiUrl: ApiRouters.DOCUMENTS.PREVIEW(doc.id),
      downloadApiUrl: ApiRouters.DOCUMENTS.DOWNLOAD_URL(doc.id),
    });

  const selectedId = pendingFolderId ?? activeFolder?.id ?? null;
  const ActiveIcon = activeFolder ? folderIconOf(activeFolder.icon) : Folder;

  return (
    <Page
      title={isAi ? t("aiTitle") : t("overviewTitle")}
      subtitle={isAi ? t("aiSubtitle") : t("overviewSubtitle")}
      titleIcon={isAi ? Sparkles : FileText}
      actions={
        <>
          {can("Document.Sync") && sharePointEnabled && (
            <>
              <AppButton
                variant="outline"
                size="sm"
                loading={syncMutation.isPending}
                leftIcon={<RefreshCw className="size-4" />}
                onClick={() => syncMutation.mutate()}
              >
                {t("library.syncSharePoint")}
              </AppButton>
              <CancelSharePointSyncButton syncing={syncMutation.isPending} size="sm" />
            </>
          )}
          <Link href={PATHS.DOCUMENTS.AI}>
            <AppButton variant="outline" size="sm" leftIcon={<Sparkles className="size-4" />}>
              {t("library.askAi")}
            </AppButton>
          </Link>
        </>
      }
    >
      {treeQuery.isLoading && <DocumentsOverviewSkeleton />}

      {treeQuery.isError && (
        <ErrorState error={treeQuery.error} onRetry={() => void treeQuery.refetch()} />
      )}

      {treeQuery.isSuccess && (
        <div
          ref={containerRef}
          className="relative grid scroll-mt-32 grid-cols-1 gap-5 max-lg:min-h-[calc(100dvh-8rem)] max-lg:content-start max-lg:overflow-x-clip lg:h-[calc(100dvh-7.5rem-var(--page-bar-h,0px))] lg:grid-cols-12 lg:grid-rows-1"
        >
          {/* Cột trái: cây thư mục đa cấp */}
          <div
            {...treePane}
            className={cn(
              "min-w-0 lg:col-span-4 lg:flex lg:min-h-0 lg:flex-col xl:col-span-3",
              treePane.className,
            )}
          >
            <SectionCard
              className="lg:flex lg:min-h-0 lg:flex-1 lg:flex-col lg:[&>div:last-child]:min-h-0 lg:[&>div:last-child]:flex-1 lg:[&>div:last-child]:overflow-y-auto"
              title={t("library.treeTitle")}
              titleIcon={FolderOpen}
            >
              {tree.length === 0 ? (
                <p className="text-muted-foreground py-8 text-center text-sm">
                  {t("library.emptyTree")}
                </p>
              ) : (
                <nav aria-label={t("library.treeTitle")}>
                  <FolderTree
                    nodes={tree}
                    selectedId={selectedId}
                    expanded={expanded}
                    onSelect={(id, isExpanded) => {
                      // Bấm lại thư mục đang xem thì thu gọn; trên điện thoại bấm dòng luôn sang danh sách file.
                      if (isExpanded && id === selectedId && !isSinglePane()) {
                        setExpanded((prev) => ({ ...prev, [id]: false }));
                      } else void selectFolder(id);
                    }}
                    onToggle={(id, open) => {
                      setExpanded((prev) => ({ ...prev, [id]: open }));
                      // Mũi tên cũng mở thư mục; trên điện thoại vẫn ở lại cây để đi tiếp cấp trong.
                      if (open) void selectFolder(id, false);
                    }}
                    onPreview={openPreview}
                  />
                </nav>
              )}
            </SectionCard>
          </div>

          {/* Cột phải: tài liệu của thư mục đang chọn (gồm cả thư mục con) */}
          <div
            {...filesPane}
            ref={filesRef}
            tabIndex={-1}
            className={cn(
              "min-w-0 space-y-3 focus:outline-none lg:col-span-8 lg:flex lg:min-h-0 lg:flex-col lg:space-y-0 xl:col-span-9",
              filesPane.className,
            )}
          >
            <AppButton
              variant="outline"
              size="sm"
              className="lg:hidden"
              leftIcon={<ArrowLeft className="size-4" />}
              onClick={backToTree}
            >
              {tCommon("back")}
            </AppButton>
            <SectionCard
              className="lg:flex lg:min-h-0 lg:flex-1 lg:flex-col lg:[&>div:last-child]:min-h-0 lg:[&>div:last-child]:flex-1 lg:[&>div:last-child]:overflow-y-auto"
              title={
                activeFolder?.parentName
                  ? `${activeFolder.parentName} / ${activeFolder.name}`
                  : (activeFolder?.name ?? t("library.treeTitle"))
              }
              titleIcon={ActiveIcon}
              headerRight={
                <div className="flex flex-wrap items-center gap-2">
                  {activeFolder && sharePointUrlOf(activeFolder) && (
                    <a
                      href={sharePointUrlOf(activeFolder)!}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={t("library.openSharePointHint")}
                      className="border-border bg-background text-foreground hover:bg-muted focus-visible:ring-ring inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
                    >
                      <ExternalLink className="size-3.5" aria-hidden />
                      {t("library.openFolderSharePoint")}
                    </a>
                  )}
                  <FilterSelect
                    value={fileType}
                    onChange={(next) => {
                      setFileType(next);
                      setPage(1);
                    }}
                    options={DOCUMENT_FILE_TYPE_OPTIONS}
                    placeholder={t("library.fileType")}
                    allLabel={t("library.allFileTypes")}
                    className="w-36"
                  />
                  <AppSearchInput
                    value={search}
                    placeholder={t("library.searchPlaceholder")}
                    onDebouncedValueChange={(value) => {
                      setSearch(value);
                      setPage(1);
                    }}
                    className="w-56 sm:w-64"
                  />
                </div>
              }
            >
              {Boolean(activeFolder?.description) && (
                <p className="text-muted-foreground mb-4 text-xs">{activeFolder?.description}</p>
              )}

              {listQuery.isLoading && <DocumentCardGridSkeleton />}

              {listQuery.isError && (
                <ErrorState error={listQuery.error} onRetry={() => void listQuery.refetch()} />
              )}

              {!listQuery.isLoading && !listQuery.isError && documents.length === 0 && (
                <p className="text-muted-foreground py-8 text-center text-sm">
                  {t("library.empty")}
                </p>
              )}

              {!listQuery.isError && documents.length > 0 && (
                <div
                  key={activeFolder?.id}
                  className="lg:motion-safe:animate-in lg:motion-safe:fade-in @container space-y-4 lg:motion-safe:duration-200"
                >
                  <div className="grid grid-cols-1 gap-3.5 @min-[36rem]:grid-cols-2">
                    {documents.map((doc) => (
                      <DocumentCard key={doc.id} doc={doc} onPreview={openPreview} />
                    ))}
                  </div>
                  {total > PAGE_SIZE && (
                    <DataPagination
                      page={page}
                      pageSize={PAGE_SIZE}
                      total={total}
                      onPageChange={setPage}
                    />
                  )}
                </div>
              )}
            </SectionCard>
          </div>
        </div>
      )}

      <FilePreviewSheet target={preview} onClose={() => setPreview(null)} />
    </Page>
  );
};
