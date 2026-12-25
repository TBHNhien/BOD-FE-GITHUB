"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Eye, FileText, Folder, FolderTree, History, Plus, RefreshCw } from "lucide-react";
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
import { formatFileSize } from "@/shared/utils/download.utils";
import { DocumentFolderFormDrawer } from "../components/DocumentFolderFormDrawer";
import { DocumentFormDrawer } from "../components/DocumentFormDrawer";
import { SharePointLink } from "../components/SharePointLink";
import {
  ManagedDocumentGridSkeleton,
  ManagedRowListSkeleton,
} from "../components/skeletons/DocumentManagementSkeleton";
import { useSyncSharePoint } from "../hooks/use-sync-sharepoint";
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
  DOCUMENT_SOURCES,
  flattenFolders,
} from "../utils/document-library.utils";

const TABS = ["documents", "folders", "syncLogs"] as const;
const PAGE_SIZE = 20;

const searchParsers = {
  tab: parseAsStringLiteral(TABS).withDefault("documents"),
  q: parseAsString.withDefault(""),
  fileType: parseAsString.withDefault(""),
  source: parseAsString.withDefault(""),
  accessLevel: parseAsString.withDefault(""),
  allowAiRead: parseAsString.withDefault(""),
  page: parseAsInteger.withDefault(1),
};

const EMPTY_FILTERS = { fileType: "", source: "", accessLevel: "", allowAiRead: "" };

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
  const queryClient = useQueryClient();
  const { can, isSuperAdmin } = usePermissions();
  const { confirmDestructive } = useConfirm();
  const syncMutation = useSyncSharePoint();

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

  // Bỏ trống `isActive`: màn quản trị thấy cả thư mục / tài liệu đã tắt.
  const treeQuery = useQuery(documentLibraryQueries.tree());
  const folders = flattenFolders(treeQuery.data ?? []);

  const docsQuery = useQuery({
    ...documentLibraryQueries.list({
      q: params.q.trim() || undefined,
      fileType: params.fileType || undefined,
      source: isSource(params.source) ? params.source : undefined,
      accessLevel: isAccessLevel(params.accessLevel) ? params.accessLevel : undefined,
      allowAiRead: params.allowAiRead ? params.allowAiRead === "true" : undefined,
      page: params.page,
      pageSize: PAGE_SIZE,
      sortBy: "updatedAt",
      sortDir: "desc",
    }),
    enabled: params.tab === "documents",
  });
  const docs = docsQuery.data?.items ?? [];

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
  const aiReadOptions = [
    { value: "true", label: t("aiRead.allowed") },
    { value: "false", label: t("aiRead.blocked") },
  ];
  const activeFilterCount = [
    params.fileType,
    params.source,
    params.accessLevel,
    params.allowAiRead,
  ].filter(Boolean).length;

  /** Đổi bộ lọc / từ khoá thì quay về trang 1. */
  const setFilter = (next: Partial<typeof EMPTY_FILTERS & { q: string }>) =>
    void setParams({ ...next, page: 1 });

  const filterFields = (
    values: typeof EMPTY_FILTERS,
    onChange: (next: Partial<typeof EMPTY_FILTERS>) => void,
    withLabel: boolean,
  ) => (
    <>
      <FilterSelect
        label={withLabel ? t("filters.fileType") : undefined}
        value={values.fileType}
        onChange={(fileType) => onChange({ fileType })}
        options={DOCUMENT_FILE_TYPE_OPTIONS}
        placeholder={t("filters.fileType")}
        allLabel={t("filters.allFileTypes")}
        className={withLabel ? undefined : "w-36"}
      />
      <FilterSelect
        label={withLabel ? t("filters.source") : undefined}
        value={values.source}
        onChange={(source) => onChange({ source })}
        options={sourceOptions}
        placeholder={t("filters.source")}
        allLabel={t("filters.allSources")}
        className={withLabel ? undefined : "w-40"}
      />
      <FilterSelect
        label={withLabel ? t("filters.accessLevel") : undefined}
        value={values.accessLevel}
        onChange={(accessLevel) => onChange({ accessLevel })}
        options={accessLevelOptions}
        placeholder={t("filters.accessLevel")}
        allLabel={t("filters.allAccessLevels")}
        className={withLabel ? undefined : "w-48"}
      />
      <FilterSelect
        label={withLabel ? t("filters.aiRead") : undefined}
        value={values.allowAiRead}
        onChange={(allowAiRead) => onChange({ allowAiRead })}
        options={aiReadOptions}
        placeholder={t("filters.aiRead")}
        allLabel={t("filters.allAiRead")}
        className={withLabel ? undefined : "w-44"}
      />
    </>
  );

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

  const syncButton = can("Document.Sync") && (
    <>
      <SharePointConfigButton />
      <AppButton
        variant="outline"
        loading={syncMutation.isPending}
        leftIcon={<RefreshCw className="size-4" />}
        onClick={() => syncMutation.mutate()}
      >
        {tLibrary("syncSharePoint")}
      </AppButton>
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
          {params.tab !== "folders" && syncButton}
          {params.tab === "documents" && createDocButton}
          {params.tab === "folders" && createFolderButton}
        </div>
      }
    >
      <Tabs
        value={params.tab}
        onValueChange={(tab) => void setParams({ tab: tab as (typeof TABS)[number], page: 1 })}
      >
        <TabsList>
          <TabsTrigger value="documents">
            <FileText className="size-4" />
            {t("tabs.documents")}
          </TabsTrigger>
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

      {params.tab === "documents" && (
        <DataListView
          loading={docsQuery.isLoading}
          error={docsQuery.error}
          isEmpty={docs.length === 0}
          onRetry={() => void docsQuery.refetch()}
          loadingFallback={<ManagedDocumentGridSkeleton />}
          emptyAction={createDocButton || undefined}
          toolbar={
            <FilterToolbar
              searchValue={params.q}
              searchPlaceholder={tLibrary("searchPlaceholder")}
              onSearchChange={(q) => setFilter({ q })}
              inlineFilters={filterFields(params, setFilter, false)}
              activeFilterCount={activeFilterCount}
              onOpenFilter={() => {
                setDraft({
                  fileType: params.fileType,
                  source: params.source,
                  accessLevel: params.accessLevel,
                  allowAiRead: params.allowAiRead,
                });
                setFilterOpen(true);
              }}
            />
          }
          pagination={
            <DataPagination
              page={params.page}
              pageSize={PAGE_SIZE}
              total={docsQuery.data?.total ?? 0}
              onPageChange={(page) => void setParams({ page })}
            />
          }
        >
          <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {docs.map((doc) => (
              <li
                key={doc.id}
                className="bg-card border-border flex flex-col gap-3 rounded-2xl border p-5 shadow-2xs"
              >
                <div className="flex items-start gap-3">
                  <FileText aria-hidden className="text-primary mt-0.5 size-4 shrink-0" />
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="text-foreground text-sm font-semibold wrap-break-word">
                      {doc.title}
                    </p>
                    <p className="text-muted-foreground text-xs break-all">{doc.fileName}</p>
                    <p className="text-muted-foreground flex flex-wrap gap-x-3 gap-y-0.5 text-xs tabular-nums">
                      <span className="text-foreground/85 font-medium">{doc.folderName}</span>
                      <span>{doc.fileType}</span>
                      <span>{formatFileSize(doc.fileSize)}</span>
                      <span>{formatDisplayDate(doc.updatedAt)}</span>
                    </p>
                  </div>
                  {(canEditDoc || canDeleteDoc) && (
                    <RowActionsMenu
                      onEdit={
                        canEditDoc ? () => setDocDrawer({ open: true, record: doc }) : undefined
                      }
                      onDelete={canDeleteDoc ? () => removeDocument(doc) : undefined}
                    />
                  )}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <StatusBadge tone={doc.source === "SHAREPOINT" ? "info" : "neutral"}>
                      {t(`source.${doc.source}`)}
                    </StatusBadge>
                    {/* Cấp thực tế sau khi kế thừa từ thư mục cha. */}
                    <StatusBadge tone={doc.effectiveAccessLevel === "ALL" ? "neutral" : "warning"}>
                      {t(`accessLevel.${doc.effectiveAccessLevel}`)}
                    </StatusBadge>
                    <StatusBadge tone={doc.allowAiRead ? "success" : "neutral"}>
                      {doc.allowAiRead ? t("aiRead.allowed") : t("aiRead.blocked")}
                    </StatusBadge>
                    {!doc.isActive && <StatusBadge>{t("inactive")}</StatusBadge>}
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <SharePointLink doc={doc} />
                    {/* File Office từ SharePoint cũng xem được trong khung; upload tay thì tải về. */}
                    <AppButton
                      variant="outline"
                      size="sm"
                      leftIcon={<Eye className="size-3.5" />}
                      onClick={() =>
                        setPreview({
                          title: doc.title,
                          fileName: doc.fileName,
                          url: ApiRouters.DOCUMENTS.FILE(doc.id),
                          previewApiUrl: ApiRouters.DOCUMENTS.PREVIEW(doc.id),
                          downloadApiUrl: ApiRouters.DOCUMENTS.DOWNLOAD_URL(doc.id),
                        })
                      }
                    >
                      {t("documents.view")}
                    </AppButton>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </DataListView>
      )}

      {params.tab === "folders" && (
        <DataListView
          loading={treeQuery.isLoading}
          error={treeQuery.error}
          isEmpty={folders.length === 0}
          onRetry={() => void treeQuery.refetch()}
          loadingFallback={<ManagedRowListSkeleton label={t("folders.loading")} />}
          emptyAction={createFolderButton || undefined}
        >
          <ul className="bg-card border-border divide-border divide-y rounded-2xl border shadow-2xs">
            {folders.map(({ node, depth }) => (
              <li key={node.id} className="flex items-start gap-3 px-4 py-3">
                {/* Thụt lề theo cấp; `rem` inline vì độ sâu cây không cố định. */}
                <span style={{ width: `${depth * 1.25}rem` }} className="shrink-0" aria-hidden />
                <Folder aria-hidden className="text-primary mt-0.5 size-4 shrink-0" />
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="text-foreground text-sm font-semibold wrap-break-word">
                    {node.name}
                  </p>
                  <p className="text-muted-foreground flex flex-wrap gap-x-3 gap-y-0.5 text-xs tabular-nums">
                    <span>{t("folders.documentCount", { count: node.totalDocumentCount })}</span>
                    <span>{t("folders.sortLabel", { value: node.sortOrder })}</span>
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                    <StatusBadge tone={node.source === "SHAREPOINT" ? "info" : "neutral"}>
                      {t(`source.${node.source}`)}
                    </StatusBadge>
                    <StatusBadge tone={node.effectiveAccessLevel === "ALL" ? "neutral" : "warning"}>
                      {t(`accessLevel.${node.effectiveAccessLevel}`)}
                    </StatusBadge>
                    {!node.isActive && <StatusBadge>{t("inactive")}</StatusBadge>}
                  </div>
                </div>
                {(canEditFolder || canDeleteFolder) && (
                  <RowActionsMenu
                    onEdit={
                      canEditFolder
                        ? () => setFolderDrawer({ open: true, record: node })
                        : undefined
                    }
                    onDelete={canDeleteFolder ? () => removeFolder(node) : undefined}
                  />
                )}
              </li>
            ))}
          </ul>
        </DataListView>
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
        {filterFields(draft, (next) => setDraft((d) => ({ ...d, ...next })), true)}
      </FilterDrawer>

      <DocumentFormDrawer
        open={docDrawer.open}
        onOpenChange={(open) => setDocDrawer((s) => ({ ...s, open }))}
        record={docDrawer.record}
        folders={folders}
        accessLevels={accessLevels}
      />
      <DocumentFolderFormDrawer
        open={folderDrawer.open}
        onOpenChange={(open) => setFolderDrawer((s) => ({ ...s, open }))}
        record={folderDrawer.record}
        folders={folders}
        accessLevels={accessLevels}
      />
      <FilePreviewSheet target={preview} onClose={() => setPreview(null)} />
    </SettingsSectionPage>
  );
};
