"use client";

import { useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsString, useQueryState } from "nuqs";
import { handleApiResponse } from "@/shared/api/handle-api";
import { Can } from "@/shared/auth/Can";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  DataListView,
  FilterSelect,
  FilterToolbar,
  useConfirm,
} from "@/shared/components";
import { ExpenseCategoryCardList } from "./ExpenseCategoryCardList";
import { ExpenseCategoryFormDrawer } from "./ExpenseCategoryFormDrawer";
import { ExpenseCategoryGridSkeleton } from "./skeletons/CompanyExpenseSkeleton";
import {
  companyExpenseCategoryQueries,
  refreshCompanyExpenseCategories,
} from "../queries/company-expense-category.queries";
import {
  deleteCompanyExpenseCategory,
  updateCompanyExpenseCategory,
} from "../services/company-expense-category.service";
import type { CompanyExpenseCategory } from "../types/company-expense.type";

type DrawerState = { open: boolean; record: CompanyExpenseCategory | null };

export const ExpenseCategoryCatalogPanel = () => {
  const t = useTranslations("companyExpenses.categories");
  const queryClient = useQueryClient();
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();
  const [q, setQ] = useQueryState(
    "cq",
    parseAsString.withDefault("").withOptions({ history: "replace", clearOnDefault: true }),
  );
  const [status, setStatus] = useQueryState(
    "cstatus",
    parseAsString.withDefault("").withOptions({ history: "replace", clearOnDefault: true }),
  );
  const [drawer, setDrawer] = useState<DrawerState>({ open: false, record: null });

  let isActiveParam: boolean | undefined;
  if (status === "active") isActiveParam = true;
  else if (status === "inactive") isActiveParam = false;

  const query = useQuery({
    ...companyExpenseCategoryQueries.list({
      q: q || undefined,
      isActive: isActiveParam,
    }),
    enabled: can("CompanyExpenseCategory.ReadAll"),
  });

  const items = useMemo(() => query.data ?? [], [query.data]);
  const canUpdate = can("CompanyExpenseCategory.Update");
  const canDelete = can("CompanyExpenseCategory.Delete");

  const openCreate = () => setDrawer({ open: true, record: null });
  const openEdit = (record: CompanyExpenseCategory) => setDrawer({ open: true, record });

  const toggleActive = async (record: CompanyExpenseCategory) => {
    const res = await updateCompanyExpenseCategory(record.id, {
      name: record.name,
      sortOrder: record.sortOrder,
      isActive: !record.isActive,
    });
    if (
      handleApiResponse(res, {
        successMessage: record.isActive ? t("deactivatedSuccess") : t("activatedSuccess"),
      })
    ) {
      await refreshCompanyExpenseCategories(queryClient);
    }
  };

  const requestDelete = (record: CompanyExpenseCategory) => {
    confirmDestructive({
      title: t("deleteTitle", { name: record.name }),
      description: t("deleteDescription"),
      onConfirm: async () => {
        const res = await deleteCompanyExpenseCategory(record.id);
        if (handleApiResponse(res, { successMessage: t("deletedSuccess") })) {
          await refreshCompanyExpenseCategories(queryClient);
        }
      },
    });
  };

  const createButton = (
    <Can policy="CompanyExpenseCategory.Create">
      <AppButton leftIcon={<Plus className="size-4" />} onClick={openCreate}>
        {t("createButton")}
      </AppButton>
    </Can>
  );

  if (!can("CompanyExpenseCategory.ReadAll")) {
    return (
      <p className="text-muted-foreground py-10 text-center text-sm">{t("noReadPermission")}</p>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-end gap-2">{createButton}</div>
      <DataListView
        loading={query.isLoading}
        error={query.error}
        isEmpty={items.length === 0}
        onRetry={() => void query.refetch()}
        loadingFallback={<ExpenseCategoryGridSkeleton />}
        emptyAction={createButton}
        toolbar={
          <FilterToolbar
            searchValue={q}
            searchPlaceholder={t("searchPlaceholder")}
            onSearchChange={(next) => void setQ(next)}
            inlineFilters={
              <FilterSelect
                value={status}
                onChange={(next) => void setStatus(next)}
                options={[
                  { value: "active", label: t("status.active") },
                  { value: "inactive", label: t("status.inactive") },
                ]}
                placeholder={t("filters.status")}
                allLabel={t("filters.allStatuses")}
                className="w-44"
              />
            }
            activeFilterCount={status ? 1 : 0}
          />
        }
      >
        <ExpenseCategoryCardList
          items={items}
          canUpdate={canUpdate}
          canDelete={canDelete}
          onOpenDetail={openEdit}
          onToggleActive={(record) => void toggleActive(record)}
          onDelete={requestDelete}
        />
      </DataListView>

      <ExpenseCategoryFormDrawer
        open={drawer.open}
        onOpenChange={(open) => setDrawer((prev) => ({ ...prev, open }))}
        record={drawer.record}
      />
    </div>
  );
};
