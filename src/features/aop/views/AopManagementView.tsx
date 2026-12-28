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
  const query = useQuery(aopQueries.catalog(params.year, userId));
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
  if (!query.data)
    return (
      <SettingsSectionPage title={t("managementTitle")} titleIcon={ClipboardPen}>
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      </SettingsSectionPage>
    );
  return (
    <AopEditor
      key={`${userId}:${params.year}`}
      catalog={query.data}
      userId={userId}
      onYearChange={(year) => void setParams({ year })}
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
  onYearChange,
}: {
  catalog: AopCatalog;
  userId: string;
  month: number;
  tab: string;
  onMonthChange: (month: number) => void;
  onTabChange: (tab: string) => void;
  onYearChange: (year: number) => void;
}) => {
  const t = useTranslations("aop");
  const locale = useLocale();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();
  const canWrite = can("Aop.Update");
  const canViewReport = can("Aop.ReportRead");
  const form = useForm<AopPlan>({
    resolver: zodResolver(aopPlanSchema),
    defaultValues: catalog.plan,
    disabled: !canWrite,
  });
  const isDirty = form.formState.isDirty;
  const [conflict, setConflict] = useState(false);
  useEffect(() => {
    if (!isDirty) form.reset(catalog.plan);
  }, [catalog.plan, isDirty, form]);
  const { submitForm, isPending } = useFormAction({
    form,
    action: async (plan) => {
      if (!canWrite) throw new Error(t("readOnly"));
      const response = await saveAopPlan(plan);
      if (response.statusCode === 409) {
        setConflict(true);
        return { ...response, message: t("saveConflict") };
      }
      return response;
    },
    successMessage: t("saved"),
    onSuccess: (saved) => {
      if (!saved) return;
      setConflict(false);
      form.reset(saved);
      queryClient.setQueryData(aopKeys.catalog(saved.year, userId), { ...catalog, plan: saved });
      void queryClient.invalidateQueries({ queryKey: ["aop", userId, "report"] });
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
        const documentForm = document.getElementById("aop-document-form");
        if (documentForm instanceof HTMLFormElement) {
          documentForm.requestSubmit();
          return;
        }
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
            <AopFilters
              year={catalog.plan.year}
              onYearChange={(year) => {
                if (isDirty)
                  confirmDestructive({
                    title: t("leaveTitle"),
                    description: t("leaveDescription"),
                    confirmText: t("discardChanges"),
                    onConfirm: () => onYearChange(year),
                  });
                else onYearChange(year);
              }}
            />
            {isDirty && <StatusBadge tone="warning">{t("unsaved")}</StatusBadge>}
            {canViewReport && (
              <AppButton
                type="button"
                variant="outline"
                leftIcon={<Eye className="size-4" />}
                onClick={() => {
                  const proceed = () =>
                    router.push(`${PATHS.OVERVIEW.AOP}?year=${catalog.plan.year}`);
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
        {conflict && (
          <div className="space-y-3" role="alert">
            <p className="text-warning text-sm">{t("saveConflict")}</p>
            <AppButton
              type="button"
              variant="outline"
              onClick={() =>
                confirmDestructive({
                  title: t("leaveTitle"),
                  description: t("leaveDescription"),
                  confirmText: t("discardChanges"),
                  onConfirm: async () => {
                    const latest = await queryClient.fetchQuery(
                      aopQueries.catalog(catalog.plan.year, userId),
                    );
                    if (latest) {
                      form.reset(latest.plan);
                      setConflict(false);
                    }
                  },
                })
              }
            >
              {t("reloadPlan")}
            </AppButton>
          </div>
        )}
        <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-3">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (canWrite && !isPending) submitForm();
            }}
            className="min-w-0 space-y-5 xl:col-span-2"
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
                      aria-label={t("monthLabel", { month: item.month, year: catalog.plan.year })}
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
            <div className="min-w-0">
              <AopEntryForm
                key={month}
                monthIndex={month - 1}
                tab={tab}
                onTabChange={onTabChange}
                categories={catalog.lookups.expenseCategories.toSorted(
                  (a, b) => a.sortOrder - b.sortOrder,
                )}
                canWrite={canWrite && !isPending}
              />
            </div>
          </form>
          <AopDocuments
            key={`${catalog.plan.year}:${month}`}
            year={catalog.plan.year}
            month={month}
            canWrite={canWrite && !isPending}
          />
        </div>
      </SettingsSectionPage>
    </FormProvider>
  );
};
