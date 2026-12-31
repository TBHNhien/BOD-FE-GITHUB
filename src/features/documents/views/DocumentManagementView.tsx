"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, FileText, FolderTree, History, Plus, RefreshCw } from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsInteger, parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs";
import { FilePreviewSheet, type FilePreviewTarget } from "@/features/accounting-documents";
import { ApiRouters } from "@/shared/api/api-routes";
import { handleApiResponse } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  DataListView,
  DataPagination,
  FilterDrawer,
  FilterSelect,
  FilterToolbar,
  RowActionsMenu,
  SettingsSectionPage,
  StatusBadge,
  Tabs,
  TabsList,
  TabsTrigger,
  useConfirm,
  type StatusTone,
} from "@/shared/components";
import { formatDisplayDate, formatDisplayDateTime } from "@/shared/utils/date.utils";
import { cn } from "@/shared/utils/cn";
import { formatFileSize } from "@/shared/utils/download.utils";
import { DocumentFolderFormDrawer } from "../components/DocumentFolderFormDrawer";
import { DocumentFormDrawer } from "../components/DocumentFormDrawer";
import { CancelSharePointSyncButton } from "../components/CancelSharePointSyncButton";
import { FolderBreadcrumb, FolderCards } from "../components/FolderBrowser";
import { LanguageBadge } from "../components/LanguageBadge";
import { ManagedFolderTree } from "../components/ManagedFolderTree";
import { SharePointLink } from "../components/SharePointLink";
import {
  ManagedDocumentGridSkeleton,
  ManagedFolderTreeSkeleton,
  ManagedRowListSkeleton,
} from "../components/skeletons/DocumentManagementSkeleton";
import { useFolderDrillIn } from "../hooks/use-folder-drill-in";
import { useSharePointEnabled, useSyncSharePoint } from "../hooks/use-sync-sharepoint";
import { SharePointConfigButton } from "../components/SharePointConfigButton";
import { documentLibraryKeys, documentLibraryQueries } from "../queries/document-library.queries";
import { deleteDocument, deleteDocumentFolder } from "../services/document-library.service";
import type {
  CompanyDocument,
  DocumentAccessLevel,
  DocumentFolderTreeNode,
  DocumentSource,
  DocumentSyncStatus,
} from "../types/document-library.type";
import {
  DOCUMENT_ACCESS_LEVELS,
  DOCUMENT_FILE_TYPE_OPTIONS,
  DOCUMENT_LANGUAGES,
  DOCUMENT_SOURCES,
  findFolderPath,
  flattenFolders,
  isDocumentLanguage,
  outdatedDocumentIds,
} from "../utils/document-library.utils";

const TABS = ["folders", "syncLogs"] as const;
const PAGE_SIZE = 20;

const searchParsers = {
  // Link cũ `?tab=documents` không còn trong danh sách nên tự về tab mặc định.
  tab: parseAsStringLiteral(TABS).withDefault("folders"),
  folder: parseAsInteger,
  q: parseAsString.withDefault(""),
  fileType: parseAsString.withDefault(""),
  source: parseAsString.withDefault(""),
  accessLevel: parseAsString.withDefault(""),
  language: parseAsString.withDefault(""),
  allowAiRead: parseAsString.withDefault(""),
  page: parseAsInteger.withDefault(1),
};

const EMPTY_FILTERS = { fileType: "", source: "", accessLevel: "", language: "", allowAiRead: "" };

const isSource = (value: string): value is DocumentSource =>
  (DOCUMENT_SOURCES as readonly string[]).includes(value);
const isAccessLevel = (value: string): value is DocumentAccessLevel =>
  (DOCUMENT_ACCESS_LEVELS as readonly string[]).includes(value);

const SYNC_STATUS_TONE: Record<DocumentSyncStatus, StatusTone> = {
  RUNNING: "info",
  SUCCESS: "success",
  FAILED: "danger",
};

type DrawerState<T> = { open: boolean; record: T | null };

/**
 * Cấu Hình Hệ Thống → Nhập số liệu → Quản lý tài liệu: upload / sửa / xoá tài liệu, quản lý cây thư mục
 * và xem lịch sử đồng bộ SharePoint. Nguồn của màn 5.1 Tổng Quan - Tài Liệu (DOCUMENT_LIBRARY_FE_GUIDE).
 */
export const DocumentManagementView = () => {
  const t = useTranslations("documents.manage");
  const tLibrary = useTranslations("documents.library");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const { can, isSuperAdmin } = usePermissions();
  const { confirmDestructive } = useConfirm();
  const syncMutation = useSyncSharePoint();
  const sharePointOff = useSharePointEnabled(can("Document.Sync")) === false;

  const [params, setParams] = useQueryStates(searchParsers, {
    history: "replace",
    clearOnDefault: true,
  });

  const [docDrawer, setDocDrawer] = useState<DrawerState<CompanyDocument>>({
    open: false,
    record: null,
  });
  const [folderDrawer, setFolderDrawer] = useState<DrawerState<DocumentFolderTreeNode>>({
    open: false,
    record: null,
  });
  const [filterOpen, setFilterOpen] = useState(false);
  const [draft, setDraft] = useState(EMPTY_FILTERS);
  const [preview, setPreview] = useState<FilePreviewTarget | null>(null);

  // SharePoint tắt thì chỉ còn tài liệu upload tay: bỏ lọc nguồn, kể cả giá trị còn trên URL.
  const source = sharePointOff ? "" : params.source;

  // Bỏ trống `isActive`: màn quản trị thấy cả thư mục / tài liệu đã tắt.
  const treeQuery = useQuery(documentLibraryQueries.tree());
  const folders = flattenFolders(treeQuery.data ?? []);
  // Thư mục trên URL đã bị xoá thì quay về xem tất cả; cây chưa tải xong thì tạm tin URL.
  const folderPath = findFolderPath(treeQuery.data ?? [], params.folder);
  const activeFolder = folderPath.at(-1) ?? null;
  const folderId = treeQuery.isSuccess ? activeFolder?.id : (params.folder ?? undefined);
  // Cây thư mục và danh sách tài liệu là hai quyền khác nhau: thiếu quyền tài liệu thì chỉ hiện cây.
  const canReadDocs = can("Document.ReadAll");
  const showFiles = canReadDocs && !(treeQuery.isSuccess && folders.length === 0);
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

  const activeFilterCount = [
    params.fileType,
    source,
    params.accessLevel,
    params.language,
    params.allowAiRead,
  ].filter(Boolean).length;
  // Mở thư mục chỉ thấy thư mục con và file cùng cấp; đang tìm / lọc thì tìm cả các cấp bên trong.
  const isSearching = Boolean(params.q.trim()) || activeFilterCount > 0;
  // Cấp ngoài cùng chỉ có thư mục, không có file.
  const hasDocList = isSearching || folderId !== undefined;
  const subFolders =
    isSearching || params.page > 1 ? [] : (activeFolder?.children ?? treeQuery.data ?? []);

  const docsQuery = useQuery({
    ...documentLibraryQueries.list({
      folderId,
      includeSubFolders: isSearching,
      q: params.q.trim() || undefined,
      fileType: params.fileType || undefined,
      source: isSource(source) ? source : undefined,
      accessLevel: isAccessLevel(params.accessLevel) ? params.accessLevel : undefined,
      language: isDocumentLanguage(params.language) ? params.language : undefined,
      allowAiRead: params.allowAiRead ? params.allowAiRead === "true" : undefined,
      page: params.page,
      pageSize: PAGE_SIZE,
      sortBy: "updatedAt",
      sortDir: "desc",
    }),
    enabled: params.tab === "folders" && canReadDocs && hasDocList,
    // Chỉ giữ dữ liệu cũ khi vẫn là thư mục đó (đổi trang, tìm, lọc), không lẫn file của thư mục khác.
    placeholderData: (previous, previousQuery) =>
      previousQuery?.queryKey[2].folderId === folderId &&
      previousQuery?.queryKey[2].includeSubFolders === isSearching
        ? previous
        : undefined,
  });
  const docs = hasDocList ? (docsQuery.data?.items ?? []) : [];
  const outdatedIds = outdatedDocumentIds(docs);

  const logsQuery = useQuery({
    ...documentLibraryQueries.syncLogs(params.page, PAGE_SIZE),
    enabled: params.tab === "syncLogs",
  });
  const logs = logsQuery.data?.items ?? [];

  // BE trả 403 khi gán cấp cao hơn cấp của mình; FE chỉ biết chắc SuperAdmin nên ẩn riêng cấp đó.
  const accessLevels = DOCUMENT_ACCESS_LEVELS.filter(
    (level) => level !== "SUPER_ADMIN" || isSuperAdmin,
  );

  const sourceOptions = DOCUMENT_SOURCES.map((s) => ({ value: s, label: t(`source.${s}`) }));
  const accessLevelOptions = DOCUMENT_ACCESS_LEVELS.map((level) => ({
    value: level,
    label: t(`accessLevel.${level}`),
  }));
  const languageOptions = DOCUMENT_LANGUAGES.map((language) => ({
    value: language,
    label: language === "NONE" ? t("filters.noLanguage") : t(`language.${language}`),
  }));
  const aiReadOptions = [
    { value: "true", label: t("aiRead.allowed") },
    { value: "false", label: t("aiRead.blocked") },
  ];

  /** Đổi bộ lọc / từ khoá thì quay về trang 1. */
  const setFilter = (next: Partial<typeof EMPTY_FILTERS & { q: string }>) =>
    void setParams({ ...next, page: 1 });
  const setDraftField = (next: Partial<typeof EMPTY_FILTERS>) =>
    setDraft((current) => ({ ...current, ...next }));

  const selectFolder = (id: number | null, slideToFiles: boolean) => {
    void setParams({ folder: id, page: 1 });
    if (!showFiles) return;
    if (!isSinglePane()) scrollFilesToTop();
    else if (slideToFiles) openFiles();
  };
  const openFromFiles = (id: number | null) => {
    selectFolder(id, true);
    scrollFilesToTop();
  };

  const refresh = () => queryClient.invalidateQueries({ queryKey: documentLibraryKeys.all });

  const removeDocument = (doc: CompanyDocument) =>
    confirmDestructive({
      title: t("documents.deleteTitle", { title: doc.title }),
      description: t("documents.deleteDescription"),
      onConfirm: async () => {
        const res = await deleteDocument(doc.id);
        if (handleApiResponse(res, { successMessage: t("documents.deletedSuccess") })) {
          await refresh();
        }
      },
    });

  const removeFolder = (folder: DocumentFolderTreeNode) =>
    confirmDestructive({
      title: t("folders.deleteTitle", { name: folder.name }),
      description: t("folders.deleteDescription"),
      onConfirm: async () => {
        const res = await deleteDocumentFolder(folder.id);
        if (handleApiResponse(res, { successMessage: t("folders.deletedSuccess") })) {
          await refresh();
        }
      },
    });

  const openPreview = (doc: CompanyDocument) =>
    setPreview({
      title: doc.title,
      fileName: doc.fileName,
      url: ApiRouters.DOCUMENTS.FILE(doc.id),
      previewApiUrl: ApiRouters.DOCUMENTS.PREVIEW(doc.id),
      downloadApiUrl: ApiRouters.DOCUMENTS.DOWNLOAD_URL(doc.id),
    });

  /** Tên file bấm để xem trước; phủ cả thẻ / dòng chứa nó (cha `relative`). */
  const docTitle = (doc: CompanyDocument, className?: string) => (
    <button
      type="button"
      onClick={() => openPreview(doc)}
      title={`${tLibrary("preview")}\n${tLibrary("updatedLabel")}: ${formatDisplayDateTime(doc.updatedAt)}`}
      className={cn(
        "text-foreground hover:text-primary focus-visible:after:ring-ring cursor-pointer text-left text-sm wrap-anywhere transition-colors after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:ring-2",
        className,
      )}
    >
      {doc.title}
    </button>
  );

  const syncButton = can("Document.Sync") && (
    <>
      {sharePointOff && (
        <StatusBadge tone="warning" dot>
          {tLibrary("sharePointConfig.toggle.badge")}
        </StatusBadge>
      )}
      <SharePointConfigButton />
      <AppButton
        variant="outline"
        disabled={sharePointOff}
        loading={syncMutation.isPending}
        leftIcon={<RefreshCw className="size-4" />}
        onClick={() => syncMutation.mutate()}
      >
        {tLibrary("syncSharePoint")}
      </AppButton>
      <CancelSharePointSyncButton syncing={syncMutation.isPending} />
    </>
  );
  const createDocButton = can("Document.Create") && (
    <AppButton
      leftIcon={<Plus className="size-4" />}
      onClick={() => setDocDrawer({ open: true, record: null })}
    >
      {t("documents.createButton")}
    </AppButton>
  );
  const createFolderButton = can("DocumentFolder.Create") && (
    <AppButton
      variant="outline"
      leftIcon={<Plus className="size-4" />}
      onClick={() => setFolderDrawer({ open: true, record: null })}
    >
      {t("folders.createButton")}
    </AppButton>
  );

  const canEditDoc = can("Document.Update");
  const canDeleteDoc = can("Document.Delete");
  const canEditFolder = can("DocumentFolder.Update");
  const canDeleteFolder = can("DocumentFolder.Delete");

  return (
    <SettingsSectionPage
      actions={
        <div className="flex flex-wrap items-center gap-2">
          {syncButton}
          {params.tab === "folders" && createFolderButton}
          {params.tab === "folders" && createDocButton}
        </div>
      }
    >
      <Tabs
        value={params.tab}
        onValueChange={(tab) => void setParams({ tab: tab as (typeof TABS)[number], page: 1 })}
      >
        <TabsList>
          <TabsTrigger value="folders">
            <FolderTree className="size-4" />
            {t("tabs.folders")}
          </TabsTrigger>
          <TabsTrigger value="syncLogs">
            <History className="size-4" />
            {t("tabs.syncLogs")}
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {params.tab === "folders" && (
        <div
          ref={containerRef}
          className={cn(
            "relative grid scroll-mt-32 grid-cols-1 gap-5 max-lg:content-start max-lg:overflow-x-clip lg:scroll-mt-[calc(4.75rem+var(--page-bar-h,0px))]",
            showFiles && "max-lg:min-h-[calc(100dvh-8rem)] lg:grid-cols-12",
          )}
        >
          {/* Cột trái: cây thư mục, đứng yên khi cuộn danh sách file */}
          <div
            {...treePane}
            className={cn(
              "min-w-0",
              showFiles &&
                "lg:sticky lg:top-[calc(4.75rem+var(--page-bar-h,0px))] lg:col-span-5 lg:max-h-[calc(100dvh-5.5rem-var(--page-bar-h,0px))] lg:self-start lg:overflow-y-auto xl:col-span-4",
              treePane.className,
            )}
          >
            <DataListView
              loading={treeQuery.isLoading}
              error={treeQuery.error}
              isEmpty={folders.length === 0}
              onRetry={() => void treeQuery.refetch()}
              loadingFallback={<ManagedFolderTreeSkeleton label={t("folders.loading")} showMeta />}
              emptyAction={createFolderButton || undefined}
            >
              <ManagedFolderTree
                nodes={treeQuery.data ?? []}
                selectedId={activeFolder?.id ?? null}
                onSelect={selectFolder}
                rowLeavesTree={() => showFiles && isSinglePane()}
                showAll={showFiles}
                showMeta
                renderFileName={showFiles ? docTitle : undefined}
                onEdit={
                  canEditFolder
                    ? (node) => setFolderDrawer({ open: true, record: node })
                    : undefined
                }
                onDelete={canDeleteFolder ? removeFolder : undefined}
              />
            </DataListView>
          </div>

          {/* Cột phải: tài liệu của thư mục đang chọn (gồm cả thư mục con) */}
          {showFiles && (
            <div
              {...filesPane}
              ref={filesRef}
              tabIndex={-1}
              className={cn(
                "@container min-w-0 space-y-4 focus:outline-none lg:col-span-7 xl:col-span-8",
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
              <FolderBreadcrumb path={folderPath} onOpen={openFromFiles} />
              <DataListView
                loading={docsQuery.isLoading || treeQuery.isLoading}
                error={docsQuery.error}
                isEmpty={docs.length === 0 && subFolders.length === 0}
                onRetry={() => void docsQuery.refetch()}
                loadingFallback={<ManagedDocumentGridSkeleton />}
                emptyAction={createDocButton || undefined}
                toolbar={
                  <FilterToolbar
                    searchValue={params.q}
                    searchPlaceholder={
                      activeFolder
                        ? t("documents.searchIn", { name: activeFolder.name })
                        : tLibrary("searchPlaceholder")
                    }
                    onSearchChange={(q) => setFilter({ q })}
                    activeFilterCount={activeFilterCount}
                    onOpenFilter={() => {
                      setDraft({
                        fileType: params.fileType,
                        source,
                        accessLevel: params.accessLevel,
                        language: params.language,
                        allowAiRead: params.allowAiRead,
                      });
                      setFilterOpen(true);
                    }}
                  />
                }
                pagination={
                  docs.length > 0 && (
                    <DataPagination
                      page={params.page}
                      pageSize={PAGE_SIZE}
                      total={docsQuery.data?.total ?? 0}
                      onPageChange={(page) => void setParams({ page })}
                    />
                  )
                }
              >
                {subFolders.length > 0 && (
                  <FolderCards folders={subFolders} onOpen={openFromFiles} />
                )}
                <ul className="grid grid-cols-1 gap-4 @min-[36rem]:grid-cols-2">
                  {docs.map((doc) => (
                    <li
                      key={doc.id}
                      className="bg-card border-border hover:border-primary/40 relative flex flex-col gap-3 rounded-2xl border p-5 shadow-2xs transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <FileText aria-hidden className="text-primary mt-0.5 size-4 shrink-0" />
                        <div className="min-w-0 flex-1 space-y-1">
                          {/* `after:inset-0` phủ cả thẻ: bấm chỗ nào cũng mở khung xem trước. */}
                          {docTitle(doc, "font-semibold")}
                          <p className="text-muted-foreground text-xs break-all">{doc.fileName}</p>
                          <p className="text-muted-foreground flex flex-wrap gap-x-3 gap-y-0.5 text-xs tabular-nums">
                            <span className="text-foreground/85 font-medium">{doc.folderName}</span>
                            <span>{doc.fileType}</span>
                            <span>{formatFileSize(doc.fileSize)}</span>
                            <span>{formatDisplayDate(doc.updatedAt)}</span>
                          </p>
                        </div>
                        {(canEditDoc || canDeleteDoc) && (
                          <div className="relative z-10">
                            <RowActionsMenu
                              onEdit={
                                canEditDoc
                                  ? () => setDocDrawer({ open: true, record: doc })
                                  : undefined
                              }
                              onDelete={canDeleteDoc ? () => removeDocument(doc) : undefined}
                            />
                          </div>
                        )}
                      </div>
                      <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {outdatedIds.has(doc.id) && (
                            <StatusBadge tone="warning">{t("olderCopy")}</StatusBadge>
                          )}
                          <StatusBadge tone={doc.source === "SHAREPOINT" ? "info" : "neutral"}>
                            {t(`source.${doc.source}`)}
                          </StatusBadge>
                          {/* Cấp thực tế sau khi kế thừa từ thư mục cha. */}
                          <StatusBadge
                            tone={doc.effectiveAccessLevel === "ALL" ? "neutral" : "warning"}
                          >
                            {t(`accessLevel.${doc.effectiveAccessLevel}`)}
                          </StatusBadge>
                          <LanguageBadge language={doc.effectiveLanguage} />
                          <StatusBadge tone={doc.allowAiRead ? "success" : "neutral"}>
                            {doc.allowAiRead ? t("aiRead.allowed") : t("aiRead.blocked")}
                          </StatusBadge>
                          {!doc.isActive && <StatusBadge>{t("inactive")}</StatusBadge>}
                        </div>
                        <div className="relative z-10 text-xs">
                          <SharePointLink doc={doc} />
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </DataListView>
            </div>
          )}
        </div>
      )}

      {params.tab === "syncLogs" && (
        <DataListView
          loading={logsQuery.isLoading}
          error={logsQuery.error}
          isEmpty={logs.length === 0}
          onRetry={() => void logsQuery.refetch()}
          loadingFallback={<ManagedRowListSkeleton label={t("syncLogs.loading")} />}
          pagination={
            <DataPagination
              page={params.page}
              pageSize={PAGE_SIZE}
              total={logsQuery.data?.total ?? 0}
              onPageChange={(page) => void setParams({ page })}
            />
          }
        >
          <ul className="bg-card border-border divide-border divide-y rounded-2xl border shadow-2xs">
            {logs.map((log) => (
              <li key={log.id} className="flex items-start gap-3 px-4 py-3">
                <History aria-hidden className="text-primary mt-0.5 size-4 shrink-0" />
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="text-foreground text-sm font-semibold tabular-nums">
                    {formatDisplayDateTime(log.startedAt)}
                    {log.completedAt ? ` → ${formatDisplayDateTime(log.completedAt)}` : ""}
                  </p>
                  <p className="text-muted-foreground flex flex-wrap gap-x-3 gap-y-0.5 text-xs tabular-nums">
                    <span>
                      {log.triggerSource === "MANUAL" ||
                      log.triggerSource === "SCHEDULED" ||
                      log.triggerSource === "WEBHOOK"
                        ? t(`syncLogs.trigger.${log.triggerSource}`)
                        : log.triggerSource}
                    </span>
                    <span>
                      {t("syncLogs.folderStats", {
                        created: log.foldersCreated,
                        updated: log.foldersUpdated,
                        deleted: log.foldersDeleted,
                      })}
                    </span>
                    <span>
                      {t("syncLogs.documentStats", {
                        created: log.documentsCreated,
                        updated: log.documentsUpdated,
                        skipped: log.documentsSkipped,
                        deleted: log.documentsDeleted,
                      })}
                    </span>
                  </p>
                  {Boolean(log.errorMessage) && (
                    <p className="text-destructive text-xs wrap-break-word">{log.errorMessage}</p>
                  )}
                </div>
                <StatusBadge tone={SYNC_STATUS_TONE[log.status] ?? "neutral"} dot>
                  {t(`syncLogs.status.${log.status}`)}
                </StatusBadge>
              </li>
            ))}
          </ul>
        </DataListView>
      )}

      <FilterDrawer
        open={filterOpen}
        onOpenChange={setFilterOpen}
        hasActiveDraft={Object.values(draft).some(Boolean)}
        onClear={() => setDraft(EMPTY_FILTERS)}
        onApply={() => {
          setFilter(draft);
          setFilterOpen(false);
        }}
      >
        <FilterSelect
          label={t("filters.fileType")}
          value={draft.fileType}
          onChange={(fileType) => setDraftField({ fileType })}
          options={DOCUMENT_FILE_TYPE_OPTIONS}
          placeholder={t("filters.fileType")}
          allLabel={t("filters.allFileTypes")}
        />
        {!sharePointOff && (
          <FilterSelect
            label={t("filters.source")}
            value={draft.source}
            onChange={(source) => setDraftField({ source })}
            options={sourceOptions}
            placeholder={t("filters.source")}
            allLabel={t("filters.allSources")}
          />
        )}
        <FilterSelect
          label={t("filters.accessLevel")}
          value={draft.accessLevel}
          onChange={(accessLevel) => setDraftField({ accessLevel })}
          options={accessLevelOptions}
          placeholder={t("filters.accessLevel")}
          allLabel={t("filters.allAccessLevels")}
        />
        <FilterSelect
          label={t("filters.language")}
          value={draft.language}
          onChange={(language) => setDraftField({ language })}
          options={languageOptions}
          placeholder={t("filters.language")}
          allLabel={t("filters.allLanguages")}
        />
        <FilterSelect
          label={t("filters.aiRead")}
          value={draft.allowAiRead}
          onChange={(allowAiRead) => setDraftField({ allowAiRead })}
          options={aiReadOptions}
          placeholder={t("filters.aiRead")}
          allLabel={t("filters.allAiRead")}
        />
      </FilterDrawer>

      <DocumentFormDrawer
        open={docDrawer.open}
        onOpenChange={(open) => setDocDrawer((s) => ({ ...s, open }))}
        record={docDrawer.record}
        defaultFolderId={activeFolder?.id ?? null}
        folders={folders}
        accessLevels={accessLevels}
      />
      <DocumentFolderFormDrawer
        open={folderDrawer.open}
        onOpenChange={(open) => setFolderDrawer((s) => ({ ...s, open }))}
        record={folderDrawer.record}
        defaultParentId={activeFolder?.id ?? null}
        folders={folders}
        accessLevels={accessLevels}
      />
      <FilePreviewSheet target={preview} onClose={() => setPreview(null)} />
    </SettingsSectionPage>
  );
};
