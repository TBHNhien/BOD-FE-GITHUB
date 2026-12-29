"use client";

import { useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CalendarDays, FileText, FolderTree, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsInteger, parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs";
import { handleApiResponse } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  DataListView,
  FilterDrawer,
  FilterPillSelect,
  FilterSelect,
  FilterToolbar,
  RowActionsMenu,
  SettingsSectionPage,
  StatusBadge,
  Tabs,
  TabsList,
  TabsTrigger,
  toast,
  useConfirm,
} from "@/shared/components";
import { AccountingCategoryFormDrawer } from "../components/AccountingCategoryFormDrawer";
import { AccountingDocumentFormDrawer } from "../components/AccountingDocumentFormDrawer";
import { AccountingDocumentTreeItem } from "../components/AccountingDocumentTreeItem";
import {
  AccountingCategoryGridSkeleton,
  AccountingDocumentGridSkeleton,
} from "../components/skeletons/AccountingDocumentListSkeleton";
import {
  accountingDocumentQueries,
  refreshAccountingDocuments,
} from "../queries/accounting-document.queries";
import { ACCOUNTING_DOCUMENT_STATUSES } from "../schemas/accounting-document.schema";
import {
  deleteAccountingDocument,
  deleteAccountingDocumentCategory,
} from "../services/accounting-document.service";
import { ApiRouters } from "@/shared/api/api-routes";
import type {
  AccountingDocument,
  AccountingDocumentCategory,
  AccountingDocumentStatus,
} from "../types/accounting-document.type";
import { FilePreviewSheet, type FilePreviewTarget } from "../components/FilePreviewSheet";
import { categoryLabel } from "../utils/category-label.utils";

const TABS = ["documents", "categories"] as const;
const ALL_CATEGORY_TAB = "all";
const CURRENT_YEAR = new Date().getFullYear();

const searchParsers = {
  tab: parseAsStringLiteral(TABS).withDefault("documents"),
  year: parseAsInteger.withDefault(CURRENT_YEAR),
  q: parseAsString.withDefault(""),
  categoryId: parseAsString.withDefault(""),
  status: parseAsString.withDefault(""),
};

const isStatus = (value: string): value is AccountingDocumentStatus =>
  (ACCOUNTING_DOCUMENT_STATUSES as readonly string[]).includes(value);

type DrawerState<T> = { open: boolean; record: T | null };

/**
 * Cấu Hình Hệ Thống → Nhập số liệu → Hồ sơ kế toán: quản lý PDF theo năm + danh mục động.
 * Nguồn của khối "Hồ Sơ Kế Toán" ở Phân hệ 1 → Điều Hành (FE_ACCOUNTING_DOCUMENTS_CONTRACT).
 */
export const AccountingDocumentListView = () => {
  const t = useTranslations("accountingDocuments");
  const queryClient = useQueryClient();
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();

  const [params, setParams] = useQueryStates(searchParsers, {
    history: "replace",
    clearOnDefault: true,
  });

  // `parent` có giá trị = đang thêm tài liệu con cho hồ sơ đó.
  const [docDrawer, setDocDrawer] = useState<
    DrawerState<AccountingDocument> & { parent: AccountingDocument | null }
  >({
    open: false,
    record: null,
    parent: null,
  });
  const [catDrawer, setCatDrawer] = useState<DrawerState<AccountingDocumentCategory>>({
    open: false,
    record: null,
  });
  const [filterOpen, setFilterOpen] = useState(false);
  const [draft, setDraft] = useState({ status: "" });

  const listParams = {
    year: params.year,
    categoryId: params.categoryId ? Number(params.categoryId) : undefined,
    status: isStatus(params.status) ? params.status : undefined,
    search: params.q.trim() || undefined,
    // Danh sách chỉ hiện hồ sơ gốc; tài liệu con tải khi mở từng cha.
    rootOnly: true,
  };
  const docsQuery = useQuery({
    ...accountingDocumentQueries.list(listParams),
    enabled: params.tab === "documents",
  });
  const categoriesQuery = useQuery(accountingDocumentQueries.categories());
  const categories = categoriesQuery.data ?? [];
  const docs = docsQuery.data ?? [];

  const yearOptions = useMemo(() => {
    const years = new Set([params.year]);
    for (let y = CURRENT_YEAR + 1; y >= CURRENT_YEAR - 5; y -= 1) years.add(y);
    return [...years]
      .sort((a, b) => b - a)
      .map((y) => ({ value: String(y), label: t("yearOption", { year: y }) }));
  }, [params.year, t]);

  const statusOptions = ACCOUNTING_DOCUMENT_STATUSES.map((s) => ({
    value: s,
    label: t(`status.${s}`),
  }));
  const activeFilterCount = params.status ? 1 : 0;
  const nextSortOrder = categories.reduce((max, c) => Math.max(max, c.sortOrder), 0) + 10;

  const [preview, setPreview] = useState<FilePreviewTarget | null>(null);
  const viewPdf = (doc: AccountingDocument) =>
    setPreview({
      title: doc.title,
      fileName: doc.fileName,
      url: ApiRouters.ACCOUNTING_DOCUMENTS.FILE(doc.id),
    });

  const removeDocument = (doc: AccountingDocument) => {
    // BE trả 409 khi cha còn con (không tự xoá cả nhánh) → báo trước, khỏi bắt người dùng xác nhận rồi mới lỗi.
    if (doc.hasChildren) {
      toast.error(t("children.deleteBlocked", { title: doc.title }));
      return;
    }
    return confirmDestructive({
      title: t("deleteTitle", { title: doc.title }),
      description: t("deleteDescription"),
      onConfirm: async () => {
        const res = await deleteAccountingDocument(doc.id);
        if (handleApiResponse(res, { successMessage: t("deletedSuccess") })) {
          await refreshAccountingDocuments(queryClient);
        }
      },
    });
  };

  const removeCategory = (cat: AccountingDocumentCategory) =>
    confirmDestructive({
      title: t("categories.deleteTitle", { name: cat.name }),
      description: t("categories.deleteDescription"),
      onConfirm: async () => {
        const res = await deleteAccountingDocumentCategory(cat.id);
        if (handleApiResponse(res, { successMessage: t("categories.deletedSuccess") })) {
          await refreshAccountingDocuments(queryClient);
        }
      },
    });

  const createDocButton = can("AccountingDocument.Create") && (
    <AppButton
      leftIcon={<Plus className="size-4" />}
      onClick={() => setDocDrawer({ open: true, record: null, parent: null })}
    >
      {t("createButton")}
    </AppButton>
  );
  const createCatButton = can("AccountingDocument.Create") && (
    <AppButton
      leftIcon={<Plus className="size-4" />}
      onClick={() => setCatDrawer({ open: true, record: null })}
    >
      {t("categories.createButton")}
    </AppButton>
  );

  return (
    <SettingsSectionPage
      actions={
        <div className="flex flex-wrap items-center gap-2">
          {params.tab === "documents" && (
            <FilterPillSelect
              icon={CalendarDays}
              label={t("filters.year")}
              value={String(params.year)}
              options={yearOptions}
              onChange={(next) => void setParams({ year: Number(next) })}
            />
          )}
          {params.tab === "documents" ? createDocButton : createCatButton}
        </div>
      }
    >
      <Tabs
        value={params.tab}
        onValueChange={(tab) => void setParams({ tab: tab as (typeof TABS)[number] })}
      >
        <TabsList>
          <TabsTrigger value="documents">
            <FileText className="size-4" />
            {t("tabs.documents")}
          </TabsTrigger>
          <TabsTrigger value="categories">
            <FolderTree className="size-4" />
            {t("tabs.categories")}
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {params.tab === "documents" && (
        <Tabs
          value={params.categoryId || ALL_CATEGORY_TAB}
          onValueChange={(next) =>
            void setParams({ categoryId: next === ALL_CATEGORY_TAB ? "" : next })
          }
        >
          <TabsList
            variant="line"
            aria-label={t("filters.category")}
            className="max-w-full overflow-x-auto"
          >
            <TabsTrigger value={ALL_CATEGORY_TAB}>{t("categoryTabs.all")}</TabsTrigger>
            {categories.map((category) => (
              <TabsTrigger key={category.id} value={String(category.id)}>
                {categoryLabel(category.name)}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      )}

      {params.tab === "documents" && (
        <DataListView
          loading={docsQuery.isLoading}
          error={docsQuery.error}
          isEmpty={docs.length === 0}
          onRetry={() => void docsQuery.refetch()}
          loadingFallback={<AccountingDocumentGridSkeleton />}
          emptyAction={createDocButton || undefined}
          toolbar={
            <FilterToolbar
              searchValue={params.q}
              searchPlaceholder={t("searchPlaceholder")}
              onSearchChange={(q) => void setParams({ q })}
              inlineFilters={
                <>
                  <FilterSelect
                    value={params.status}
                    onChange={(status) => void setParams({ status })}
                    options={statusOptions}
                    placeholder={t("filters.status")}
                    allLabel={t("filters.allStatuses")}
                    className="w-44"
                  />
                </>
              }
              activeFilterCount={activeFilterCount}
              onOpenFilter={() => {
                setDraft({ status: params.status });
                setFilterOpen(true);
              }}
            />
          }
        >
          {/* items-start: thẻ cha mở ra dài hơn thẻ bên cạnh thì không kéo giãn thẻ kia. */}
          <ul className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
            {docs.map((doc) => (
              <AccountingDocumentTreeItem
                key={doc.id}
                doc={doc}
                onView={viewPdf}
                onEdit={(record) => setDocDrawer({ open: true, record, parent: null })}
                onDelete={removeDocument}
                onAddChild={(parent) => setDocDrawer({ open: true, record: null, parent })}
              />
            ))}
          </ul>
        </DataListView>
      )}

      {params.tab === "categories" && (
        <DataListView
          loading={categoriesQuery.isLoading}
          error={categoriesQuery.error}
          isEmpty={categories.length === 0}
          onRetry={() => void categoriesQuery.refetch()}
          loadingFallback={<AccountingCategoryGridSkeleton />}
          emptyAction={createCatButton || undefined}
        >
          <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {categories.map((cat) => (
              <li
                key={cat.id}
                className="bg-card border-border flex items-start gap-3 rounded-2xl border p-5 shadow-2xs"
              >
                <FolderTree aria-hidden className="text-primary mt-0.5 size-4 shrink-0" />
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="text-foreground text-sm font-semibold wrap-break-word">
                    {cat.name}
                  </p>
                  <p className="text-muted-foreground flex flex-wrap gap-x-3 text-xs tabular-nums">
                    <span>{t("categories.sortLabel", { value: cat.sortOrder })}</span>
                  </p>
                </div>
                <StatusBadge tone={cat.isActive ? "success" : "neutral"}>
                  {cat.isActive ? t("categories.active") : t("categories.inactive")}
                </StatusBadge>
                {(can("AccountingDocument.Update") || can("AccountingDocument.Delete")) && (
                  <RowActionsMenu
                    onEdit={
                      can("AccountingDocument.Update")
                        ? () => setCatDrawer({ open: true, record: cat })
                        : undefined
                    }
                    onDelete={
                      can("AccountingDocument.Delete") ? () => removeCategory(cat) : undefined
                    }
                  />
                )}
              </li>
            ))}
          </ul>
        </DataListView>
      )}

      <FilterDrawer
        open={filterOpen}
        onOpenChange={setFilterOpen}
        hasActiveDraft={Boolean(draft.status)}
        onClear={() => setDraft({ status: "" })}
        onApply={() => {
          void setParams(draft);
          setFilterOpen(false);
        }}
      >
        <FilterSelect
          label={t("filters.status")}
          value={draft.status}
          onChange={(status) => setDraft((d) => ({ ...d, status }))}
          options={statusOptions}
          placeholder={t("filters.status")}
          allLabel={t("filters.allStatuses")}
        />
      </FilterDrawer>

      <AccountingDocumentFormDrawer
        open={docDrawer.open}
        onOpenChange={(open) => setDocDrawer((s) => ({ ...s, open }))}
        record={docDrawer.record}
        parent={docDrawer.parent}
        defaultYear={params.year}
      />
      <FilePreviewSheet target={preview} onClose={() => setPreview(null)} />
      <AccountingCategoryFormDrawer
        open={catDrawer.open}
        onOpenChange={(open) => setCatDrawer((s) => ({ ...s, open }))}
        record={catDrawer.record}
        nextSortOrder={nextSortOrder}
      />
    </SettingsSectionPage>
  );
};
