"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, UserCog } from "lucide-react";
import { useTranslations } from "next-intl";
import { HrOrgChartCard } from "@/features/dashboard";
import { handleApiResponse } from "@/shared/api/handle-api";
import { Can } from "@/shared/auth/Can";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  ErrorState,
  PageLoading,
  RowActionsMenu,
  SectionCard,
  SettingsSectionPage,
  TruncatedText,
  useConfirm,
} from "@/shared/components";
import { BodFormDrawer } from "../components/BodFormDrawer";
import { orgChartKeys, orgChartQueries } from "../queries/org-chart.queries";
import { deleteBodMember } from "../services/org-chart.service";
import type { BodMember } from "../types/org-chart.type";

/**
 * 6.1 Tổ chức & Org Chart. Sơ đồ + phòng ban + CEO đồng bộ từ HRM (chỉ xem);
 * chỉ danh sách BOD nhập/sửa/xoá tại đây. Dữ liệu hiện là MẪU (BE chưa có API).
 */
export const OrgChartView = () => {
  const t = useTranslations("orgChart");
  const queryClient = useQueryClient();
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();
  const query = useQuery(orgChartQueries.detail());
  const [drawer, setDrawer] = useState<{ open: boolean; record: BodMember | null }>({
    open: false,
    record: null,
  });

  const data = query.data;
  // shortcut: BE chưa có policy BOD — tạm gate theo User.Create/Update/Delete.
  const canUpdate = can("User.Update");
  const canDelete = can("User.Delete");

  const requestDelete = (member: BodMember) =>
    confirmDestructive({
      title: t("deleteTitle", { name: member.fullName }),
      description: t("deleteDescription"),
      onConfirm: async () => {
        const res = await deleteBodMember(member.id);
        if (handleApiResponse(res, { successMessage: t("deletedSuccess") })) {
          await queryClient.invalidateQueries({ queryKey: orgChartKeys.all });
        }
      },
    });

  const createButton = (
    <Can policy="User.Create">
      <AppButton
        leftIcon={<Plus className="size-4" />}
        onClick={() => setDrawer({ open: true, record: null })}
      >
        {t("createButton")}
      </AppButton>
    </Can>
  );

  return (
    <SettingsSectionPage subtitle={t("subtitle")}>
      {query.isLoading && <PageLoading variant="table" />}
      {!query.isLoading && Boolean(query.error) && (
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      )}
      {Boolean(data) && (
        <div className="space-y-5">
          <HrOrgChartCard departments={data!.departments} />

          <SectionCard
            mock
            titleIcon={UserCog}
            title={t("bodTitle")}
            subtitle={t("bodSubtitle")}
            headerRight={createButton}
          >
            {data!.board.length === 0 ? (
              <p className="text-muted-foreground py-6 text-center text-sm">{t("emptyBod")}</p>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {data!.board.map((member) => (
                  <div
                    key={member.id}
                    className="border-border bg-card flex flex-col gap-2 rounded-2xl border p-5 shadow-2xs"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="text-foreground text-base leading-snug font-bold">
                          {member.fullName}
                        </h3>
                        <p className="text-muted-foreground text-xs">{member.position}</p>
                      </div>
                      <RowActionsMenu
                        readOnly={!canUpdate}
                        onEdit={() => setDrawer({ open: true, record: member })}
                        onDelete={canDelete ? () => requestDelete(member) : undefined}
                      />
                    </div>
                    {Boolean(member.notes) && (
                      <TruncatedText
                        text={member.notes!}
                        lines={2}
                        className="text-muted-foreground border-border mt-auto border-t pt-3 text-xs"
                      />
                    )}
                  </div>
                ))}
              </div>
            )}
          </SectionCard>
        </div>
      )}

      <BodFormDrawer
        open={drawer.open}
        onOpenChange={(open) => setDrawer((prev) => ({ ...prev, open }))}
        record={drawer.record}
      />
    </SettingsSectionPage>
  );
};
