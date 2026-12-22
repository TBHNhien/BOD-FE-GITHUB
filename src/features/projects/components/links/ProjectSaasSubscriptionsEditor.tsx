"use client";

import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Save } from "lucide-react";
import { useTranslations } from "next-intl";
import { handleApiResponse } from "@/shared/api/handle-api";
import { AppButton, ErrorState, type LinkRow, Skeleton, StatusBadge } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import { projectKeys, projectQueries } from "../../queries/project.queries";
import { replaceProjectSaasSubscriptions } from "../../services/project.service";
import type { ProjectSaasSubscription } from "../../types/project.type";

const CHECKBOX_CLASS =
  "border-border accent-primary focus-visible:ring-ring size-4 shrink-0 rounded focus-visible:ring-2 focus-visible:outline-none";

const KNOWN_STATUSES = ["ACTIVE", "NEW", "RENEWED", "INACTIVE", "CANCELED"] as const;
const isKnownStatus = (status: string): status is (typeof KNOWN_STATUSES)[number] =>
  (KNOWN_STATUSES as readonly string[]).includes(status);

/** Nhãn gói, thời hạn, trạng thái của một thuê bao — dùng chung cho danh sách và bộ chọn. */
export const useSubscriptionRow = () => {
  const t = useTranslations("projects.links");
  const tTier = useTranslations("dataEntry.saas.tiers");
  const tStatus = useTranslations("projects.links.subscriptionStatus");

  return (sub: ProjectSaasSubscription): LinkRow => ({
    key: String(sub.id),
    planLabel: sub.saasCategoryName ?? (sub.planTier ? tTier(sub.planTier) : t("noPlan")),
    name: sub.productName,
    relationLabel: t("period", {
      start: formatDisplayDate(sub.startDate),
      end: sub.endDate ? formatDisplayDate(sub.endDate) : t("noEndDate"),
    }),
    aside: (
      <StatusBadge tone={sub.status === "ACTIVE" ? "success" : "neutral"}>
        {isKnownStatus(sub.status) ? tStatus(sub.status) : sub.status}
      </StatusBadge>
    ),
  });
};

interface ProjectSaasSubscriptionsEditorProps {
  projectId: string;
  expectedProjectRevision: number;
  assigned: readonly ProjectSaasSubscription[];
  onClose: () => void;
  onBindSubmit?: (submit: (() => Promise<boolean>) | null) => void;
}

/**
 * Bộ chọn = thuê bao đang gắn ∪ thuê bao còn trống của khách hàng chính (gộp theo `id`).
 * Dòng vừa bỏ chọn vẫn nằm trong danh sách đang gắn cho tới khi lưu, nên chọn lại được.
 */
export const ProjectSaasSubscriptionsEditor = ({
  projectId,
  expectedProjectRevision,
  assigned,
  onClose,
  onBindSubmit,
}: ProjectSaasSubscriptionsEditorProps) => {
  const t = useTranslations("projects.links");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const toRow = useSubscriptionRow();

  const assignedQuery = useQuery(projectQueries.saasSubscriptions(projectId, false));
  const availableQuery = useQuery(projectQueries.saasSubscriptions(projectId, true));
  const [selected, setSelected] = useState(() => new Set(assigned.map((sub) => sub.id)));
  const [isPending, setPending] = useState(false);

  const options = [...(assignedQuery.data ?? assigned), ...(availableQuery.data ?? [])].filter(
    (sub, index, all) => all.findIndex((other) => other.id === sub.id) === index,
  );

  const toggle = (id: number) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const refresh = () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId), exact: true }),
      queryClient.invalidateQueries({ queryKey: projectKeys.saasSubscriptionsAll(projectId) }),
    ]);

  const save = async () => {
    setPending(true);
    try {
      const res = await replaceProjectSaasSubscriptions(
        projectId,
        [...selected],
        expectedProjectRevision,
      );
      // Lỗi (400/404/409): giữ lựa chọn đang sửa, tải lại dữ liệu mới để người dùng xem lại trước khi lưu.
      const ok = handleApiResponse(res, { successMessage: t("savedSubscriptions") });
      await refresh();
      if (ok) {
        await Promise.all([
          queryClient.invalidateQueries({
            queryKey: [...projectKeys.detail(projectId), "overview"],
          }),
          queryClient.invalidateQueries({ queryKey: projectKeys.lists() }),
        ]);
        onClose();
      }
      return ok;
    } finally {
      setPending(false);
    }
  };

  useEffect(() => {
    onBindSubmit?.(save);
    return () => onBindSubmit?.(null);
  });

  const isLoading = assignedQuery.isPending || availableQuery.isPending;
  const error = assignedQuery.error ?? availableQuery.error;

  return (
    <div className="mt-2 space-y-4">
      {isLoading && <Skeleton className="h-24 w-full rounded-xl" />}
      {!isLoading && error && (
        <ErrorState
          error={error}
          onRetry={() => {
            void assignedQuery.refetch();
            void availableQuery.refetch();
          }}
        />
      )}
      {!isLoading && !error && options.length === 0 && (
        <p className="text-muted-foreground text-sm">{t("noAvailableSubscriptions")}</p>
      )}
      {!isLoading && !error && options.length > 0 && (
        <ul className="divide-border divide-y">
          {options.map((sub) => {
            const row = toRow(sub);
            const checked = selected.has(sub.id);
            return (
              <li key={row.key}>
                <label
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-xl px-2 py-3 transition-colors",
                    checked ? "bg-accent/60" : "hover:bg-muted/50",
                    isPending && "cursor-not-allowed opacity-70",
                  )}
                >
                  <input
                    type="checkbox"
                    className={CHECKBOX_CLASS}
                    checked={checked}
                    disabled={isPending}
                    onChange={() => toggle(sub.id)}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-primary font-mono text-xs font-semibold">{row.planLabel}</p>
                    <p className="text-foreground text-sm leading-snug font-semibold">{row.name}</p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <span className="text-muted-foreground text-xs font-medium">
                      {row.relationLabel}
                    </span>
                    {row.aside}
                  </div>
                </label>
              </li>
            );
          })}
        </ul>
      )}

      <div className="border-border/70 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
        <p className="text-muted-foreground text-xs">{t("subscriptionsUnsavedHint")}</p>
        <div className="flex items-center gap-2.5">
          <AppButton type="button" variant="outline" onClick={onClose} disabled={isPending}>
            {tCommon("cancel")}
          </AppButton>
          <AppButton
            type="button"
            loading={isPending}
            disabled={isLoading || Boolean(error)}
            leftIcon={<Save className="size-4" />}
            onClick={() => void save()}
          >
            {t("saveSubscriptions")}
          </AppButton>
        </div>
      </div>
    </div>
  );
};
