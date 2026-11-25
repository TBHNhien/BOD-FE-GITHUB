"use client";

import { useCallback, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { useQuery } from "@tanstack/react-query";
import { usePermissions } from "@/shared/auth/use-permissions";
import type { AuditLogFilterValues } from "../components/AuditLogFilterFields";
import { buildAuditLogColumns } from "../configs/audit-log.columns";
import { auditLogQueries } from "../queries/audit-log.queries";
import { toAuditListQuery } from "../services/audit-log.service";
import type { AuditLogListItem } from "../types/audit-log.type";
import { useAuditLogSearchParams } from "./useAuditLogSearchParams";

const emptyFilters = (): AuditLogFilterValues => ({
  category: "all",
  actions: "",
  entityTables: "",
  entityId: "",
  fieldName: "",
  ipAddress: "",
  from: "",
  to: "",
  sortDir: "desc",
});

export const useAuditLogListController = () => {
  const t = useTranslations("audits");
  const { can } = usePermissions();
  const canRead = can("AuditLog.Read");
  const { params, setParams, activeFilterCount } = useAuditLogSearchParams();

  const [isFilterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [draft, setDraft] = useState<AuditLogFilterValues>(emptyFilters);
  const [selectedChangeSetId, setSelectedChangeSetId] = useState<string | null>(null);
  const [selectedFocus, setSelectedFocus] = useState<Pick<
    AuditLogListItem,
    "entityTable" | "entityId" | "action"
  > | null>(null);

  const filtersQuery = useQuery({
    ...auditLogQueries.filters(),
    enabled: can("AuditLog.ReadAll"),
  });

  const listParams = useMemo(
    () =>
      toAuditListQuery({
        search: params.q || undefined,
        category: params.category,
        actions: params.actionList,
        entityTables: params.entityTableList,
        entityId: params.entityId || undefined,
        fieldName: params.fieldName || undefined,
        creatorId: params.creatorId || undefined,
        changeSetId: params.changeSetId || undefined,
        ipAddress: params.ipAddress || undefined,
        from: params.from,
        to: params.to,
        sortDirection: params.sortDir,
        page: params.page,
        pageSize: params.pageSize,
      }),
    [params],
  );

  const query = useQuery(auditLogQueries.list(listParams));
  const items = query.data?.items ?? [];

  const actionLabel = useCallback(
    (action: string) => {
      const map: Record<string, string> = {
        Create: t("actions.Create"),
        Update: t("actions.Update"),
        Delete: t("actions.Delete"),
        Login: t("actions.Login"),
        LoginFailed: t("actions.LoginFailed"),
        Logout: t("actions.Logout"),
      };
      return map[action] ?? action;
    },
    [t],
  );

  const entityLabel = useCallback(
    (table: string) => {
      const map: Record<string, string> = {
        ApplicationRole: t("entities.ApplicationRole"),
        ApplicationUser: t("entities.ApplicationUser"),
        Partner: t("entities.Partner"),
        Product: t("entities.Product"),
        Project: t("entities.Project"),
        Industry: t("entities.Industry"),
      };
      return map[table] ?? table;
    },
    [t],
  );

  const openDetail = useCallback(
    (record: AuditLogListItem) => {
      if (!canRead) return;
      setSelectedChangeSetId(record.changeSetId);
      setSelectedFocus({
        entityTable: record.entityTable,
        entityId: record.entityId,
        action: record.action,
      });
    },
    [canRead],
  );

  const closeDetail = useCallback((open: boolean) => {
    if (open) return;
    setSelectedChangeSetId(null);
    setSelectedFocus(null);
  }, []);

  const openFilterDrawer = useCallback(() => {
    setDraft({
      category: params.category,
      actions: params.actions,
      entityTables: params.entityTables,
      entityId: params.entityId,
      fieldName: params.fieldName,
      ipAddress: params.ipAddress,
      from: params.from ?? "",
      to: params.to ?? "",
      sortDir: params.sortDir,
    });
    setFilterDrawerOpen(true);
  }, [params]);

  const applyFilterDraft = useCallback(() => {
    void setParams({
      category: draft.category === "auth" || draft.category === "data" ? draft.category : "all",
      actions: draft.actions,
      entityTables: draft.entityTables,
      entityId: draft.entityId,
      fieldName: draft.fieldName,
      ipAddress: draft.ipAddress,
      from: draft.from || null,
      to: draft.to || null,
      sortDir: draft.sortDir === "asc" ? "asc" : "desc",
      page: 1,
    });
    setFilterDrawerOpen(false);
  }, [draft, setParams]);

  const clearFilterDraft = useCallback(() => {
    setDraft(emptyFilters());
  }, []);

  const filterValues: AuditLogFilterValues = {
    category: params.category,
    actions: params.actions,
    entityTables: params.entityTables,
    entityId: params.entityId,
    fieldName: params.fieldName,
    ipAddress: params.ipAddress,
    from: params.from ?? "",
    to: params.to ?? "",
    sortDir: params.sortDir,
  };

  const rowActions = useCallback(
    (record: AuditLogListItem) => ({
      onEdit: () => openDetail(record),
      readOnly: true as const,
    }),
    [openDetail],
  );

  const columns = useMemo(
    () =>
      buildAuditLogColumns({
        tFields: (key) => t(`fields.${key}`),
        actionLabel,
        entityLabel,
        maskedLabel: t("maskedActor"),
        rowActions,
      }),
    [actionLabel, entityLabel, rowActions, t],
  );

  return {
    params,
    setParams,
    activeFilterCount,
    query,
    items,
    columns,
    rowActions,
    filtersQuery,
    filterValues,
    draft,
    setDraft,
    isFilterDrawerOpen,
    setFilterDrawerOpen,
    openFilterDrawer,
    applyFilterDraft,
    clearFilterDraft,
    openDetail,
    selectedChangeSetId,
    selectedFocus,
    closeDetail,
    canRead,
    actionLabel,
    entityLabel,
  };
};
