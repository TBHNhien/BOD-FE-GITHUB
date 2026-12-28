"use client";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ClipboardPen, Eye, Save } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { useAuthStore } from "@/shared/auth/use-auth-store";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  ErrorState,
  SettingsSectionPage,
  StatusBadge,
  Tabs,
  TabsList,
  TabsTrigger,
  useConfirm,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { AopDocuments } from "../components/AopDocuments";
import { AopEntryForm } from "../components/AopEntryForm";
import { AopFilters } from "../components/AopFilters";
import { AopManagementPageSkeleton } from "../components/skeletons/AopSkeleton";
import { useAopParams } from "../hooks/use-aop-params";
import { aopKeys, aopQueries } from "../queries/aop.queries";
import { aopPlanSchema } from "../schemas/aop.schema";
import { saveAopPlan } from "../services/aop.service";
import type { AopCatalog, AopPlan } from "../types/aop.type";

export const AopManagementView = () => {
  const t = useTranslations("aop");
  const userId = useAuthStore((state) => state.user?.id ?? "");
  const [params, setParams] = useAopParams();
  const query = useQuery(aopQueries.catalog("mebisoft", userId));
  const changeMonth = useCallback(
    (month: number) => {
      void setParams({ month });
    },
    [setParams],
  );
  const changeTab = useCallback(
    (tab: string) => {
      void setParams({ tab: tab === "revenue" ? "revenue" : "expenses" });
    },
    [setParams],
  );
  if (query.isLoading) return <AopManagementPageSkeleton tab={params.tab} />;
  if (!query.data || query.isError)
    return (
      <SettingsSectionPage title={t("managementTitle")} titleIcon={ClipboardPen}>
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      </SettingsSectionPage>
    );
  return (
    <AopEditor
      key={userId}
      catalog={query.data}
      userId={userId}
      month={Math.max(1, Math.min(12, params.month))}
      tab={params.tab}
      onMonthChange={changeMonth}
      onTabChange={changeTab}
    />
  );
};

const AopEditor = ({
  catalog,
  userId,
  month,
  tab,
  onMonthChange,
  onTabChange,
}: {
  catalog: AopCatalog;
  userId: string;
  month: number;
  tab: string;
  onMonthChange: (month: number) => void;
  onTabChange: (tab: string) => void;
}) => {
  const t = useTranslations("aop");
  const locale = useLocale();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();
  const canWrite = can("MonthlyMetric.Update");
  const canViewReport = can("Dashboard.ExecutiveRead");
  const form = useForm<AopPlan>({
    resolver: zodResolver(aopPlanSchema),
    defaultValues: catalog.plan,
    disabled: !canWrite,
  });
  const [documents, setDocuments] = useState(catalog.documents);
  const [savedDocumentIds, setSavedDocumentIds] = useState(
    catalog.documents.map((item) => item.id).join(","),
  );
  const documentsDirty = documents.map((item) => item.id).join(",") !== savedDocumentIds;
  const isDirty = form.formState.isDirty || documentsDirty;
  const { submitForm, isPending } = useFormAction({
    form,
    action: async (plan) => {
      if (!canWrite) throw new Error(t("readOnly"));
      return saveAopPlan(userId, { plan, documents });
    },
    successMessage: t("saved"),
    onSuccess: (saved) => {
      form.reset(saved.plan);
      setSavedDocumentIds(saved.documents.map((item) => item.id).join(","));
      queryClient.setQueryData(aopKeys.catalog(saved.plan.company, userId), {
        ...catalog,
        ...saved,
      });
    },
  });
  useEffect(() => {
    if (!isDirty) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [isDirty]);
  useEffect(() => {
    if (!isDirty) return;
    const guard = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest("a[href]");
      if (
        !(link instanceof HTMLAnchorElement) ||
        link.target === "_blank" ||
        link.hasAttribute("download")
      )
        return;
      const next = new URL(link.href);
      if (next.origin !== location.origin || next.pathname === location.pathname) return;
      event.preventDefault();
      event.stopPropagation();
      confirmDestructive({
        title: t("leaveTitle"),
        description: t("leaveDescription"),
        confirmText: t("discardChanges"),
        onConfirm: () => router.push(next.pathname + next.search),
      });
    };
    document.addEventListener("click", guard, true);
    return () => document.removeEventListener("click", guard, true);
  }, [isDirty, confirmDestructive, router, t]);
  useEffect(() => {
    const saveShortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
        event.preventDefault();
        if (canWrite && isDirty && !isPending) submitForm();
      }
    };
    window.addEventListener("keydown", saveShortcut);
    return () => window.removeEventListener("keydown", saveShortcut);
  }, [canWrite, isDirty, isPending, submitForm]);
  const errors = form.formState.errors;
  useEffect(() => {
    const index = Array.from({ length: 12 }, (_, index) => index).find((index) =>
      Boolean(errors.months?.[index]),
    );
    if (index === undefined) return;
    onMonthChange(index + 1);
    onTabChange(errors.months?.[index]?.revenues ? "revenue" : "expenses");
  }, [errors, onMonthChange, onTabChange]);
  const updatedAt = useWatch({ control: form.control, name: "updatedAt" });
  return (
    <FormProvider {...form}>
      <SettingsSectionPage
        title={t("managementTitle")}
        titleIcon={ClipboardPen}
        actions={
          <>
            <AopFilters />
            {isDirty && <StatusBadge tone="warning">{t("unsaved")}</StatusBadge>}
            {canViewReport && (
              <AppButton
                type="button"
                variant="outline"
                leftIcon={<Eye className="size-4" />}
                onClick={() => {
                  const proceed = () => router.push(PATHS.OVERVIEW.AOP);
                  if (isDirty) {
                    confirmDestructive({
                      title: t("leaveTitle"),
                      description: t("leaveDescription"),
                      confirmText: t("discardChanges"),
                      onConfirm: proceed,
                    });
                  } else proceed();
                }}
              >
                {t("viewReport")}
              </AppButton>
            )}
            {canWrite && (
              <AppButton
                type="button"
                onClick={submitForm}
                disabled={!isDirty}
                loading={isPending}
                leftIcon={<Save className="size-4" />}
              >
                {t("save")}
              </AppButton>
            )}
          </>
        }
      >
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (canWrite && !isPending) submitForm();
          }}
          className="space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Tabs
              className="max-w-full min-w-0"
              value={String(month)}
              onValueChange={(value) => {
                if (!isPending) onMonthChange(Number(value));
              }}
            >
              <TabsList aria-label={t("month")}>
                {catalog.plan.months.map((item) => (
                  <TabsTrigger
                    key={item.month}
                    value={String(item.month)}
                    aria-label={t("monthLabel", { month: item.month, year: 2027 })}
                  >
                    {t("monthShort", { month: item.month })}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
            {updatedAt && (
              <p className="text-muted-foreground text-xs tabular-nums">
                {t("lastSaved", {
                  date: new Intl.DateTimeFormat(locale, {
                    dateStyle: "short",
                    timeStyle: "short",
                  }).format(new Date(updatedAt)),
                })}
              </p>
            )}
          </div>
          <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-3">
            <div className="min-w-0 xl:col-span-2">
              <AopEntryForm
                key={month}
                monthIndex={month - 1}
                tab={tab}
                onTabChange={onTabChange}
                prices={catalog.prices}
                canWrite={canWrite && !isPending}
              />
            </div>
            <AopDocuments
              documents={documents}
              onChange={setDocuments}
              canWrite={canWrite && !isPending}
            />
          </div>
        </form>
      </SettingsSectionPage>
    </FormProvider>
  );
};
