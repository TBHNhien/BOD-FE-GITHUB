"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CalendarClock, FolderTree, Info, Library, Webhook } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { handleApiResponse } from "@/shared/api/handle-api";
import {
  AppButton,
  ErrorState,
  FormDrawer,
  InfoFieldList,
  InputField,
  Skeleton,
  StatusBadge,
  SwitchField,
  toast,
  useConfirm,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { documentLibraryKeys, documentLibraryQueries } from "../queries/document-library.queries";
import {
  resetSharePointConfig,
  updateSharePointConfig,
} from "../services/document-library.service";
import type { SharePointConfigResponse } from "../types/document-library.type";

const configSchema = z.object({
  sharePointUrl: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập đường dẫn SharePoint.")
    .max(2000, "Đường dẫn SharePoint không được vượt quá 2000 ký tự.")
    .refine((value) => value.startsWith("https://"), "Đường dẫn phải bắt đầu bằng https://"),
  syncImmediately: z.boolean(),
});

type ConfigFormValues = z.infer<typeof configSchema>;

/** Cron Quartz `0 M H * * ?` → "HH:mm"; dạng khác trả về null để hiện nguyên chuỗi. */
const parseDailyTime = (cron: string): string | null => {
  const match = /^0 (\d{1,2}) (\d{1,2}) \* \* \?$/.exec(cron.trim());
  if (!match) return null;
  return `${match[2].padStart(2, "0")}:${match[1].padStart(2, "0")}`;
};

interface SharePointConfigDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** Quản trị viên (`Document.Sync`) xem / đổi / khôi phục link SharePoint của Kho tài liệu (DASHBO-179). */
export const SharePointConfigDrawer = ({ open, onOpenChange }: SharePointConfigDrawerProps) => {
  const t = useTranslations("documents.library");
  const tc = useTranslations("documents.library.sharePointConfig");
  const tCommon = useTranslations("common");
  const tTip = useTranslations("fieldTooltips");
  const queryClient = useQueryClient();
  const { confirmDestructive } = useConfirm();

  const configQuery = useQuery({ ...documentLibraryQueries.sharePointConfig(), enabled: open });
  const config = configQuery.data;

  const form = useForm<ConfigFormValues>({
    resolver: zodResolver(configSchema),
    defaultValues: { sharePointUrl: "", syncImmediately: true },
  });

  useEffect(() => {
    if (open && config) {
      form.reset({ sharePointUrl: config.sharePointUrl ?? "", syncImmediately: true });
    }
  }, [config, form, open]);

  const afterChange = async (data: SharePointConfigResponse, expectSync = false) => {
    const stats = data.syncResult;
    if (!stats && expectSync) {
      // BE vẫn lưu link khi không chạy được đồng bộ (đang có lượt đồng bộ khác, chưa cấu hình đủ…) nên phải báo rõ.
      toast.error(data.syncSkippedReason || t("syncNotRun"));
    } else if (stats?.status === "FAILED") {
      toast.error(stats.errorMessage || t("syncFailed"));
    } else if (stats) {
      toast.success(
        t("synced"),
        t("syncedDetail", {
          folders: stats.foldersCreated + stats.foldersUpdated,
          created: stats.documentsCreated,
          updated: stats.documentsUpdated,
          deleted: stats.documentsDeleted,
        }),
      );
    }
    // Đổi nguồn thì cây thư mục, danh sách, lịch sử đồng bộ và chính cấu hình đều đổi theo.
    await queryClient.invalidateQueries({ queryKey: documentLibraryKeys.all });
  };

  const { submitForm, isPending } = useFormAction<ConfigFormValues, SharePointConfigResponse>({
    form,
    action: (values) =>
      updateSharePointConfig({
        sharePointUrl: values.sharePointUrl.trim(),
        validateConnection: true,
        syncImmediately: values.syncImmediately,
      }),
    successMessage: tc("saved"),
    onSuccess: (data) => {
      void afterChange(data, form.getValues("syncImmediately"));
      onOpenChange(false);
    },
  });

  const requestReset = () =>
    confirmDestructive({
      title: tc("resetTitle"),
      description: tc("resetDescription"),
      confirmText: tc("reset"),
      onConfirm: async () => {
        const res = await resetSharePointConfig();
        if (handleApiResponse(res, { successMessage: tc("resetDone") })) {
          await afterChange(res.data);
          onOpenChange(false);
        }
      },
    });

  const dailyTime = config ? parseDailyTime(config.cronExpression) : null;
  const formId = "document-sharepoint-config-form";

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={tc("title")}
      icon={<Library className="size-4" aria-hidden />}
      footer={
        <>
          {config?.source === "DATABASE" && (
            <AppButton type="button" variant="outline" onClick={requestReset}>
              {tc("reset")}
            </AppButton>
          )}
          <AppButton type="button" variant="outline" onClick={() => onOpenChange(false)}>
            {tCommon("cancel")}
          </AppButton>
          <AppButton type="submit" form={formId} variant="default" loading={isPending}>
            {tCommon("save")}
          </AppButton>
        </>
      }
    >
      {configQuery.isLoading && (
        <div className="space-y-4" aria-busy>
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-40 w-full" />
        </div>
      )}

      {Boolean(configQuery.error) && (
        <ErrorState error={configQuery.error} onRetry={() => void configQuery.refetch()} />
      )}

      {Boolean(config) && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge tone={config!.source === "DATABASE" ? "success" : "neutral"} dot>
              {tc(`source.${config!.source}`)}
            </StatusBadge>
            {!config!.enabled && (
              <StatusBadge tone="warning" dot>
                {tc("serverDisabled")}
              </StatusBadge>
            )}
          </div>

          <FormProvider {...form}>
            <form
              id={formId}
              onSubmit={(e) => {
                e.preventDefault();
                submitForm();
              }}
              className="space-y-4"
            >
              <InputField
                name="sharePointUrl"
                helperText={tc("urlHint")}
                tooltip={tTip("document.sharePointUrl")}
                label={tc("urlLabel")}
                placeholder={tc("urlPlaceholder")}
                required
              />
              <SwitchField<ConfigFormValues>
                name="syncImmediately"
                tooltip={tTip("document.syncImmediately")}
                label={tc("syncImmediately")}
              />
            </form>
          </FormProvider>

          <p className="text-muted-foreground flex items-start gap-2 text-xs leading-relaxed">
            <Info aria-hidden className="mt-0.5 size-3.5 shrink-0" />
            {tc("replaceWarning")}
          </p>

          <InfoFieldList
            rows={[
              {
                id: "site",
                icon: FolderTree,
                label: tc("preview.site"),
                value: config!.sitePath || "—",
              },
              {
                id: "drive",
                icon: Library,
                label: tc("preview.drive"),
                value: config!.driveName || "—",
              },
              {
                id: "root",
                icon: FolderTree,
                label: tc("preview.root"),
                value: config!.rootFolderPath || tc("preview.wholeLibrary"),
              },
              {
                id: "schedule",
                icon: CalendarClock,
                label: tc("preview.schedule"),
                value: dailyTime
                  ? tc("preview.daily", { time: dailyTime, zone: config!.timeZoneId })
                  : `${config!.cronExpression} (${config!.timeZoneId})`,
              },
              {
                id: "webhook",
                icon: Webhook,
                label: tc("preview.webhook"),
                value: config!.webhookEnabled ? tc("preview.on") : tc("preview.off"),
              },
            ]}
          />
        </div>
      )}
    </FormDrawer>
  );
};
