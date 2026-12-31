"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, ExternalLink, FileText, FolderOpen, RefreshCw, Sparkles } from "lucide-react";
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
import { formatDisplayDate, formatDisplayDateTime } from "@/shared/utils/date.utils";
import { formatFileSize } from "@/shared/utils/download.utils";
import {
  DocumentCardGridSkeleton,
  DocumentsOverviewSkeleton,
} from "../components/skeletons/DocumentsOverviewSkeleton";
import { useFolderDrillIn } from "../hooks/use-folder-drill-in";
import { useSharePointEnabled, useSyncSharePoint } from "../hooks/use-sync-sharepoint";
import { documentLibraryQueries } from "../queries/document-library.queries";
import type { CompanyDocument, DocumentLanguage } from "../types/document-library.type";
import {
  DOCUMENT_FILE_TYPE_OPTIONS,
  TAGGED_LANGUAGES,
  buildAskAiHref,
  findFolderPath,
  isDocumentLanguage,
  opensOnSharePoint,
  sharePointUrlOf,
} from "../utils/document-library.utils";
import { FileTypeIcon } from "../components/FileTypeIcon";
import { FolderBreadcrumb, FolderCards } from "../components/FolderBrowser";
import { LanguageBadge } from "../components/LanguageBadge";
import { ManagedFolderTree } from "../components/ManagedFolderTree";
import { CancelSharePointSyncButton } from "../components/CancelSharePointSyncButton";
import { SharePointLink } from "../components/SharePointLink";

export type DocumentsSection = "overview" | "ai";

const PAGE_SIZE = 20;
/** Chờ tối đa chừng này cho danh sách của thư mục mới trước khi chuyển màn. */
const SWITCH_WAIT_MS = 1000;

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
  // Thẻ chỉ ghi ngày; giờ phút xem khi rê chuột.
  const updatedHint = `${t("library.updatedLabel")}: ${formatDisplayDateTime(doc.updatedAt)}`;

  return opensOnSharePoint(doc) ? (
    <a
      href={sharePointUrlOf(doc)!}
      target="_blank"
      rel="noopener noreferrer"
      title={`${t("library.openSharePointHint")}\n${updatedHint}`}
      className={className}
    >
      {doc.title}
    </a>
  ) : (
    <button
      type="button"
      onClick={() => onPreview(doc)}
      title={`${t("library.preview")}\n${updatedHint}`}
      className={className}
    >
      {doc.title}
    </button>
  );
};

interface DocumentCardProps extends DocumentTitleProps {
  /** Tên thư mục chứa file: chỉ cần khi tìm / lọc, vì kết quả gồm cả các thư mục bên trong. */
  showFolder: boolean;
}

const DocumentCard = ({ doc, onPreview, showFolder }: DocumentCardProps) => {
  const t = useTranslations("documents");
  const fileSize = formatFileSize(doc.fileSize);

  return (
    <article className="border-border bg-card hover:border-primary/40 relative flex flex-col gap-2.5 rounded-xl border p-4 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-2.5">
          <span className="bg-primary/10 text-primary inline-flex size-9 shrink-0 items-center justify-center rounded-xl">
            <FileTypeIcon fileType={doc.fileType} />
          </span>
          <div className="flex min-h-9 min-w-0 flex-col justify-center">
            <h3 className="text-foreground text-sm leading-snug font-semibold wrap-anywhere">
              <DocumentTitle doc={doc} onPreview={onPreview} />
            </h3>
            <div className="mt-0.5 flex flex-wrap items-center gap-1.5 empty:hidden">
              {showFolder && <p className="text-muted-foreground text-xs">{doc.folderName}</p>}
              <LanguageBadge language={doc.effectiveLanguage} />
            </div>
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
 * 5.1 Tổng Quan - Tài Liệu (BOD Sales): cây thư mục (dùng chung với màn quản lý) + thẻ tài liệu lấy từ BE
 * (DOCUMENT_LIBRARY_FE_GUIDE). Chỉ xem / tải; thêm sửa xoá thư mục và tài liệu chưa có màn.
 */
export const DocumentsPlaceholderView = ({ section }: { section: DocumentsSection }) => {
  const t = useTranslations("documents");
  const tManage = useTranslations("documents.manage");
  const tCommon = useTranslations("common");
  const isAi = section === "ai";
  const { can } = usePermissions();

  const [pickedFolderId, setPickedFolderId] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [fileType, setFileType] = useState("");
  const [language, setLanguage] = useState<DocumentLanguage | undefined>();
  const [page, setPage] = useState(1);
  /** Thư mục vừa bấm, đang tải: tô sáng trong cây ngay để thấy đã nhận thao tác. */
  const [pendingFolderId, setPendingFolderId] = useState<number | null | undefined>();
  const latestPick = useRef<number | null>(null);
  const queryClient = useQueryClient();
  const [preview, setPreview] = useState<FilePreviewTarget | null>(null);

  const treeQuery = useQuery(documentLibraryQueries.tree(true, language));
  const tree = treeQuery.data ?? [];
  // Chưa chọn, hoặc thư mục đã chọn bị xoá sau khi đồng bộ, thì ở cấp ngoài cùng.
  const folderPath = findFolderPath(tree, pickedFolderId);
  const activeFolder = folderPath.at(-1) ?? null;
  // Mở thư mục chỉ thấy thư mục con và file cùng cấp; đang tìm / lọc thì tìm cả các cấp bên trong.
  const isSearching = Boolean(search.trim() || fileType);
  // Cấp ngoài cùng chỉ có thư mục, không có file.
  const hasDocList = isSearching || activeFolder !== null;
  const subFolders = isSearching || page > 1 ? [] : (activeFolder?.children ?? tree);

  const listParamsOf = (folderId: number | undefined, pageNumber: number) => ({
    folderId,
    includeSubFolders: isSearching,
    q: search.trim() || undefined,
    fileType: fileType || undefined,
    language,
    isActive: true,
    page: pageNumber,
    pageSize: PAGE_SIZE,
    sortBy: "updatedAt" as const,
    sortDir: "desc" as const,
  });
  const listQuery = useQuery({
    ...documentLibraryQueries.list(listParamsOf(activeFolder?.id, page)),
    enabled: treeQuery.isSuccess && hasDocList,
    // Chỉ giữ dữ liệu cũ khi vẫn là thư mục đó (đổi trang, tìm, lọc), không lẫn file của thư mục khác.
    placeholderData: (previous, previousQuery) =>
      previousQuery?.queryKey[2].folderId === activeFolder?.id &&
      previousQuery?.queryKey[2].includeSubFolders === isSearching
        ? previous
        : undefined,
  });
  const documents = hasDocList ? (listQuery.data?.items ?? []) : [];
  const total = listQuery.data?.total ?? 0;

  const syncMutation = useSyncSharePoint();
  const sharePointEnabled = useSharePointEnabled(can("Document.Sync"));
  const {
    containerRef,
    filesRef,
    paneProps,
    openFiles,
    backToTree,
    isSinglePane,
    scrollFilesToTop,
  } = useFolderDrillIn();
  const treePane = paneProps("tree");
  const filesPane = paneProps("files");

  /**
   * Tải xong mới đổi thư mục, để màn hình chỉ đổi một lần thay vì chớp khung chờ.
   * Mạng chậm quá `SWITCH_WAIT_MS` thì đổi luôn và hiện khung chờ.
   */
  const selectFolder = async (id: number | null, slideToFiles: boolean) => {
    latestPick.current = id;
    setPendingFolderId(id);

    const query = documentLibraryQueries.list(listParamsOf(id ?? undefined, 1));
    const needsList = isSearching || id !== null;
    if (needsList && !queryClient.getQueryData(query.queryKey)) {
      await Promise.race([
        queryClient.prefetchQuery(query),
        new Promise((resolve) => setTimeout(resolve, SWITCH_WAIT_MS)),
      ]);
    }
    // Đã bấm thư mục khác trong lúc chờ.
    if (latestPick.current !== id) return;

    setPendingFolderId(undefined);
    setPickedFolderId(id);
    setPage(1);
    if (!isSinglePane()) scrollFilesToTop();
    else if (slideToFiles) openFiles();
  };
  const openFromFiles = async (id: number | null) => {
    await selectFolder(id, true);
    scrollFilesToTop();
  };

  const openPreview = (doc: CompanyDocument) =>
    setPreview({
      title: doc.title,
      fileName: doc.fileName,
      url: ApiRouters.DOCUMENTS.FILE(doc.id),
      previewApiUrl: ApiRouters.DOCUMENTS.PREVIEW(doc.id),
      downloadApiUrl: ApiRouters.DOCUMENTS.DOWNLOAD_URL(doc.id),
    });

  const selectedId = pendingFolderId === undefined ? (activeFolder?.id ?? null) : pendingFolderId;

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
              "min-w-0 lg:col-span-5 lg:min-h-0 lg:overflow-y-auto xl:col-span-4",
              treePane.className,
            )}
          >
            {tree.length === 0 ? (
              <p className="text-muted-foreground py-8 text-center text-sm">
                {language ? t("library.empty") : t("library.emptyTree")}
              </p>
            ) : (
              <nav aria-label={t("library.treeTitle")}>
                <ManagedFolderTree
                  nodes={tree}
                  selectedId={selectedId}
                  onSelect={(id, slideToFiles) => void selectFolder(id, slideToFiles)}
                  rowLeavesTree={isSinglePane}
                  showAll
                  isActive
                  language={language}
                  renderFileName={(doc) => <DocumentTitle doc={doc} onPreview={openPreview} />}
                />
              </nav>
            )}
          </div>

          {/* Cột phải: thư mục con và tài liệu cùng cấp của thư mục đang chọn */}
          <div
            {...filesPane}
            ref={filesRef}
            tabIndex={-1}
            className={cn(
              "min-w-0 space-y-3 focus:outline-none lg:col-span-7 lg:flex lg:min-h-0 lg:flex-col lg:space-y-0 xl:col-span-8",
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
              title={activeFolder?.name ?? t("library.treeTitle")}
              titleIcon={FolderOpen}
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
                  <FilterSelect
                    value={language ?? ""}
                    onChange={(next) => {
                      setLanguage(isDocumentLanguage(next) ? next : undefined);
                      setPage(1);
                    }}
                    options={TAGGED_LANGUAGES.map((value) => ({
                      value,
                      label: tManage(`language.${value}`),
                    }))}
                    placeholder={tManage("filters.language")}
                    allLabel={tManage("filters.allLanguages")}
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
              {activeFolder && (
                <div className="mb-4">
                  <FolderBreadcrumb path={folderPath} onOpen={(id) => void openFromFiles(id)} />
                </div>
              )}
              {Boolean(activeFolder?.description) && (
                <p className="text-muted-foreground mb-4 text-xs">{activeFolder?.description}</p>
              )}

              {listQuery.isLoading && <DocumentCardGridSkeleton />}

              {listQuery.isError && (
                <ErrorState error={listQuery.error} onRetry={() => void listQuery.refetch()} />
              )}

              {!listQuery.isLoading &&
                !listQuery.isError &&
                documents.length === 0 &&
                subFolders.length === 0 && (
                  <p className="text-muted-foreground py-8 text-center text-sm">
                    {isSearching || language ? t("library.empty") : t("library.emptyFolder")}
                  </p>
                )}

              {!listQuery.isLoading && !listQuery.isError && (
                <div
                  key={activeFolder?.id}
                  className="lg:motion-safe:animate-in lg:motion-safe:fade-in @container space-y-4 lg:motion-safe:duration-200"
                >
                  {subFolders.length > 0 && (
                    <FolderCards folders={subFolders} onOpen={(id) => void openFromFiles(id)} />
                  )}
                  <div className="grid grid-cols-1 gap-3.5 @min-[36rem]:grid-cols-2">
                    {documents.map((doc) => (
                      <DocumentCard
                        key={doc.id}
                        doc={doc}
                        onPreview={openPreview}
                        showFolder={isSearching}
                      />
                    ))}
                  </div>
                  {documents.length > 0 && total > PAGE_SIZE && (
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
