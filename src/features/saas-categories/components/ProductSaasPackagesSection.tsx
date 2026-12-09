"use client";

import { createElement, useCallback, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CirclePause, CirclePlay, Layers, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { handleApiResponse } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  DataCardSkeleton,
  ErrorState,
  RowActionsMenu,
  SectionCard,
  StatusBadge,
  TruncatedText,
  useConfirm,
  type RowActionItem,
} from "@/shared/components";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import {
  refreshSaasCategoryConsumers,
  saasCategoryQueries,
} from "../queries/saas-category.queries";
import { toSaasCategoryFormValues, toSaasCategoryWrite } from "../schemas/saas-category.schema";
import { deleteSaasCategory, updateSaasCategory } from "../services/saas-category.service";
import type { SaasCategoryRecord } from "../types/saas-category.type";
import { SaasCategoryFormDrawer } from "./SaasCategoryFormDrawer";

interface ProductSaasPackagesSectionProps {
  productId: number;
  productName: string;
  productCode?: string;
}

/**
 * Khối quản lý các gói dịch vụ SaaS (VD: Free, Basic, Pro, Plus, Enterprise) gắn trực tiếp trên 1 sản phẩm.
 */
export const ProductSaasPackagesSection = ({
  productId,
  productName,
  productCode,
}: ProductSaasPackagesSectionProps) => {
  const t = useTranslations("saasCategories");
  const queryClient = useQueryClient();
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();

  const canRead = can("SaasCategory.ReadAll");
  const canCreate = can("SaasCategory.Create");
  const canUpdate = can("SaasCategory.Update");
  const canDelete = can("SaasCategory.Delete");

  const [drawer, setDrawer] = useState<{ open: boolean; record: SaasCategoryRecord | null }>({
    open: false,
    record: null,
  });

  const packagesQuery = useQuery({
    ...saasCategoryQueries.list({ productId }),
    enabled: canRead && productId > 0,
  });

  const items = packagesQuery.data ?? [];
  const nextSortOrder = items.length > 0 ? Math.max(...items.map((item) => item.sortOrder)) + 1 : 1;

  const toggleActive = useCallback(
    async (record: SaasCategoryRecord) => {
      const payload = toSaasCategoryWrite({
        ...toSaasCategoryFormValues(record),
        isActive: !record.isActive,
      });
      const res = await updateSaasCategory(record.id, payload);
      const message = record.isActive ? t("deactivatedSuccess") : t("activatedSuccess");
      if (handleApiResponse(res, { successMessage: message })) {
        await refreshSaasCategoryConsumers(queryClient);
      }
    },
    [queryClient, t],
  );

  const requestDelete = useCallback(
    (record: SaasCategoryRecord) => {
      confirmDestructive({
        title: t("deleteTitle", { name: record.name }),
        description: t("deleteDescription"),
        onConfirm: async () => {
          const res = await deleteSaasCategory(record.id);
          if (handleApiResponse(res, { successMessage: t("deletedSuccess") })) {
            await refreshSaasCategoryConsumers(queryClient);
          }
        },
      });
    },
    [confirmDestructive, queryClient, t],
  );

  if (!canRead) return null;

  return (
    <>
      <SectionCard
        title={t("productSectionTitle", { count: items.length })}
        titleIcon={Layers}
        headerRight={
          canCreate ? (
            <AppButton
              type="button"
              size="sm"
              leftIcon={<Plus className="size-4" />}
              onClick={() => setDrawer({ open: true, record: null })}
            >
              {t("createButton")}
            </AppButton>
          ) : undefined
        }
      >
        {packagesQuery.isLoading && <DataCardSkeleton count={3} columns={3} />}

        {Boolean(packagesQuery.error) && (
          <ErrorState error={packagesQuery.error} onRetry={() => void packagesQuery.refetch()} />
        )}

        {!packagesQuery.isLoading && !packagesQuery.error && items.length === 0 && (
          <div className="border-border bg-muted/20 flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed px-6 py-8 text-center">
            <span className="bg-brand-soft text-primary flex size-11 items-center justify-center rounded-2xl">
              <Layers className="size-5" aria-hidden />
            </span>
            <div className="max-w-md space-y-1">
              <p className="text-foreground text-sm font-semibold">{t("productEmptyTitle")}</p>
              <p className="text-muted-foreground text-xs leading-relaxed">
                {t("productEmptyDescription")}
              </p>
            </div>
            {canCreate && (
              <AppButton
                type="button"
                variant="outline"
                size="sm"
                leftIcon={<Plus className="size-4" />}
                onClick={() => setDrawer({ open: true, record: null })}
              >
                {t("createButton")}
              </AppButton>
            )}
          </div>
        )}

        {!packagesQuery.isLoading && !packagesQuery.error && items.length > 0 && (
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3">
            {items.map((pkg) => {
              const isFree = pkg.price === 0;
              const extraActions: RowActionItem[] = canUpdate
                ? [
                    {
                      key: "toggle-active",
                      label: pkg.isActive ? t("actions.deactivate") : t("actions.activate"),
                      icon: createElement(pkg.isActive ? CirclePause : CirclePlay, {
                        className: "size-3.5",
                      }),
                      onSelect: () => void toggleActive(pkg),
                    },
                  ]
                : [];

              return (
                <div
                  key={pkg.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setDrawer({ open: true, record: pkg })}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setDrawer({ open: true, record: pkg });
                    }
                  }}
                  className="border-border bg-background/70 hover:border-primary/45 hover:bg-card flex cursor-pointer flex-col gap-3 rounded-2xl border p-4 transition-all hover:shadow-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-foreground truncate text-sm font-bold">{pkg.name}</h3>
                      <p className="text-muted-foreground mt-0.5 font-mono text-[11px]">
                        {pkg.code}
                      </p>
                    </div>
                    <div
                      className="flex shrink-0 items-center gap-1"
                      onClick={(event) => event.stopPropagation()}
                    >
                      <StatusBadge
                        tone={pkg.isActive ? "success" : "neutral"}
                        className="whitespace-nowrap"
                      >
                        {pkg.isActive ? t("status.active") : t("status.inactive")}
                      </StatusBadge>
                      {(canUpdate || canDelete) && (
                        <RowActionsMenu
                          onEdit={() => setDrawer({ open: true, record: pkg })}
                          readOnly={!canUpdate}
                          extraActions={extraActions}
                          onDelete={canDelete ? () => requestDelete(pkg) : undefined}
                        />
                      )}
                    </div>
                  </div>

                  <div className="space-y-0.5">
                    <p className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
                      {pkg.price == null
                        ? "—"
                        : isFree
                          ? t("freePlanLabel")
                          : formatVndCurrency(pkg.price)}
                      {pkg.price != null && !isFree && (
                        <span className="text-muted-foreground ml-1 text-xs font-medium">
                          / {t(`billingCycle.${pkg.billingCycle}`).toLowerCase()}
                        </span>
                      )}
                    </p>
                    {!isFree &&
                      pkg.billingCycle !== "MONTHLY" &&
                      pkg.monthlyEquivalentPrice != null && (
                        <p className="text-muted-foreground text-xs tabular-nums">
                          {t("hints.monthlyEquivalent", {
                            value: formatVndCurrency(pkg.monthlyEquivalentPrice),
                          })}
                        </p>
                      )}
                  </div>

                  {Boolean(pkg.description) && (
                    <TruncatedText
                      text={pkg.description!}
                      lines={2}
                      className="text-muted-foreground border-border/70 mt-auto border-t pt-2.5 text-xs leading-relaxed"
                    />
                  )}
                </div>
              );
            })}
          </div>
        )}
      </SectionCard>

      <SaasCategoryFormDrawer
        open={drawer.open}
        onOpenChange={(open) => setDrawer((prev) => ({ ...prev, open }))}
        record={drawer.record}
        lockedProduct={{ id: productId, name: productName, code: productCode }}
        defaultSortOrder={nextSortOrder}
      />
    </>
  );
};
