"use client";

import { useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Network, Plus } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { parseAsString, useQueryState } from "nuqs";
import { handleApiResponse } from "@/shared/api/handle-api";
import { Can } from "@/shared/auth/Can";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  DataListView,
  ErrorState,
  FilterToolbar,
  SectionCard,
  SettingsSectionPage,
  useConfirm,
} from "@/shared/components";
import { HeadcountQuickDrawer } from "../components/HeadcountQuickDrawer";
import { OrgChartTreeCard } from "../components/OrgChartTreeCard";
import { OrgUnitCardList } from "../components/OrgUnitCardList";
import { OrgUnitFormDrawer } from "../components/OrgUnitFormDrawer";
import { OrgChartSkeleton, OrgUnitGridSkeleton } from "../components/skeletons/OrgChartSkeleton";
import { orgChartQueries, refreshOrgChart } from "../queries/org-chart.queries";
import { deleteOrgUnit } from "../services/org-chart.service";
import type { OrgChartNode, OrgUnitItem } from "../types/org-chart.type";
import { flattenOrgNodes } from "../utils/org-chart.tree";

type UnitDrawerState = { open: boolean; record: OrgUnitItem | null };
type HeadcountDrawerState = { open: boolean; node: OrgChartNode | null };

const nodeToUnitItem = (node: OrgChartNode): OrgUnitItem => ({
  id: node.id,
  code: node.code,
  name: node.name,
  nameEn: node.nameEn,
  parentId: node.parentId,
  parentCode: null,
  parentName: null,
  headcount: node.headcount,
  displayOrder: node.displayOrder,
  isActive: node.isActive,
  createdAt: null,
  updatedAt: null,
});

/** 6.1 Tổ chức & Org Chart — cây + CRUD đơn vị theo `OrgUnit.*`. */
export const OrgChartView = () => {
  const t = useTranslations("orgChart");
  const locale = useLocale();
  const queryClient = useQueryClient();
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();
  const [q, setQ] = useQueryState(
    "q",
    parseAsString.withDefault("").withOptions({ history: "replace", clearOnDefault: true }),
  );

  const [unitDrawer, setUnitDrawer] = useState<UnitDrawerState>({ open: false, record: null });
  const [headcountDrawer, setHeadcountDrawer] = useState<HeadcountDrawerState>({
    open: false,
    node: null,
  });

  const canUpdate = can("OrgUnit.Update");
  const canDelete = can("OrgUnit.Delete");

  const treeQuery = useQuery({
    ...orgChartQueries.tree({ includeInactive: false }),
    enabled: can("OrgUnit.Read"),
  });
  const unitsQuery = useQuery({
    ...orgChartQueries.units({ q: q || undefined }),
    enabled: can("OrgUnit.Read"),
  });

  const tree = useMemo(() => treeQuery.data ?? [], [treeQuery.data]);
  const units = useMemo(() => unitsQuery.data ?? [], [unitsQuery.data]);
  const unitIdsWithChildren = useMemo(() => {
    const ids = new Set<number>();
    for (const node of flattenOrgNodes(tree)) {
      if (node.children.length > 0) ids.add(node.id);
    }
    return ids;
  }, [tree]);

  const openCreate = () => setUnitDrawer({ open: true, record: null });
  const openEditUnit = (record: OrgUnitItem) => setUnitDrawer({ open: true, record });
  const openEditNode = (node: OrgChartNode) => openEditUnit(nodeToUnitItem(node));

  const requestDelete = (record: OrgUnitItem) => {
    confirmDestructive({
      title: t("deleteTitle", { name: record.name }),
      description: t("deleteDescription"),
      onConfirm: async () => {
        const res = await deleteOrgUnit(record.id);
        if (handleApiResponse(res, { successMessage: t("deletedSuccess") })) {
          await refreshOrgChart(queryClient);
        }
      },
    });
  };

  const createButton = (
    <Can policy="OrgUnit.Create">
      <AppButton leftIcon={<Plus className="size-4" />} onClick={openCreate}>
        {t("createButton")}
      </AppButton>
    </Can>
  );

  const loading = treeQuery.isLoading || unitsQuery.isLoading;
  const error = treeQuery.error ?? unitsQuery.error;

  return (
    <SettingsSectionPage actions={createButton}>
      {loading && <OrgChartSkeleton />}
      {Boolean(error) && !loading && (
        <ErrorState
          error={error}
          onRetry={() => {
            void treeQuery.refetch();
            void unitsQuery.refetch();
          }}
        />
      )}
      {!loading && !error && (
        <div className="space-y-5">
          <OrgChartTreeCard
            roots={tree}
            canUpdate={canUpdate}
            onEditUnit={openEditNode}
            onEditHeadcount={(node) => setHeadcountDrawer({ open: true, node })}
          />

          <SectionCard titleIcon={Network} title={t("unitsTitle")} headerRight={createButton}>
            <DataListView
              loading={unitsQuery.isFetching && units.length === 0}
              error={unitsQuery.error}
              isEmpty={units.length === 0}
              onRetry={() => void unitsQuery.refetch()}
              loadingFallback={<OrgUnitGridSkeleton />}
              emptyAction={createButton}
              toolbar={
                <FilterToolbar
                  searchValue={q}
                  searchPlaceholder={t("searchPlaceholder")}
                  onSearchChange={(next) => void setQ(next)}
                />
              }
            >
              <OrgUnitCardList
                items={units}
                canUpdate={canUpdate}
                canDelete={canDelete}
                unitIdsWithChildren={unitIdsWithChildren}
                onOpenDetail={openEditUnit}
                onDelete={requestDelete}
              />
            </DataListView>
          </SectionCard>
        </div>
      )}

      <OrgUnitFormDrawer
        open={unitDrawer.open}
        onOpenChange={(open) => setUnitDrawer((prev) => ({ ...prev, open }))}
        record={unitDrawer.record}
        tree={tree}
        locale={locale}
      />
      <HeadcountQuickDrawer
        open={headcountDrawer.open}
        onOpenChange={(open) => setHeadcountDrawer((prev) => ({ ...prev, open }))}
        node={headcountDrawer.node}
        locale={locale}
      />
    </SettingsSectionPage>
  );
};
