"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Eye, Save } from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsStringLiteral, useQueryState } from "nuqs";
import { FormProvider, useForm } from "react-hook-form";
import { useResourcePermissions } from "@/shared/auth/use-resource-permissions";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  DetailFormSkeleton,
  ErrorState,
  Page,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { ProjectFinanceTab } from "../components/ProjectFinanceTab";
import { ProjectFormFields } from "../components/ProjectFormFields";
import { ProjectHealthStrip } from "../components/ProjectHealthStrip";
import { ProjectLinksPanel } from "../components/ProjectLinksPanel";
import { ProjectProgressTab } from "../components/ProjectProgressTab";
import { projectKeys, projectQueries } from "../queries/project.queries";
import { projectSchema, type ProjectFormValues } from "../schemas/project.schema";
import { updateProject } from "../services/project.service";
import {
  PROJECT_FORM_DEFAULTS,
  PROJECT_FORM_FIELD_MAP,
  toProjectFormValues,
  toProjectUpsert,
} from "../utils/project.form";
import { EM_DASH } from "../utils/project.metrics";

const DETAIL_TABS = ["info", "finance", "progress"] as const;

export const ProjectDetailView = ({ id }: { id: string }) => {
  const router = useRouter();
  // Danh sách cần Project.ReadAll — thiếu quyền thì không có chỗ để "quay lại".
  const { canList } = useResourcePermissions("Project");
  const queryClient = useQueryClient();
  const tProjects = useTranslations("projects");
  const tTabs = useTranslations("projects.tabs");
  const tCommon = useTranslations("common");
  const { can } = usePermissions();

  const canUpdate = can("Project.Update");

  const [activeTab, setActiveTab] = useQueryState(
    "tab",
    parseAsStringLiteral(DETAIL_TABS).withDefault("info").withOptions({
      history: "replace",
      clearOnDefault: true,
    }),
  );

  const query = useQuery(projectQueries.detail(id));

  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    disabled: !canUpdate,
    defaultValues: PROJECT_FORM_DEFAULTS,
  });

  // Làm mới dữ liệu (sau khi lưu liên kết, tài chính, tiến độ…) không ghi đè ô người dùng đang sửa.
  useEffect(() => {
    if (query.data) {
      form.reset(toProjectFormValues(query.data), { keepDirtyValues: true });
    }
  }, [form, query.data]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => updateProject(id, toProjectUpsert(values)),
    fieldMapping: PROJECT_FORM_FIELD_MAP,
    successMessage: tProjects("updatedSuccess"),
    onSuccess: async () => {
      form.reset(form.getValues());
      await queryClient.invalidateQueries({ queryKey: projectKeys.all });
    },
  });

  const pageSubtitle = query.data
    ? tProjects("detailSubtitle", {
        code: query.data.code,
        pm: query.data.managerName || EM_DASH,
      })
    : tProjects("subtitle");

  return (
    <Page
      title={query.data?.name ?? tProjects("title")}
      subtitle={pageSubtitle}
      breadcrumb={[
        { label: tProjects("title"), href: canList ? PATHS.PROJECTS.ROOT : undefined },
        { label: query.data?.code ?? id },
      ]}
      actions={
        <>
          {canList && (
            <AppButton
              type="button"
              variant="outline"
              leftIcon={<ArrowLeft className="size-4" />}
              onClick={() => router.push(PATHS.PROJECTS.ROOT)}
            >
              {tCommon("back")}
            </AppButton>
          )}
          {canUpdate && (
            <AppButton
              type="button"
              loading={isPending}
              disabled={!query.data}
              leftIcon={<Save className="size-4" />}
              onClick={() => {
                if (activeTab !== "info") {
                  void setActiveTab("info");
                }
                submitForm();
              }}
            >
              {tCommon("save")}
            </AppButton>
          )}
        </>
      }
    >
      {query.isLoading && <DetailFormSkeleton />}
      {!query.isLoading && Boolean(query.error) && (
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      )}
      {!query.isLoading && !query.error && Boolean(query.data) && (
        <div className="space-y-4">
          {!canUpdate && (
            <div className="border-primary/25 bg-accent/70 text-accent-foreground flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-xs font-medium">
              <Eye className="size-4 shrink-0" />
              <span>{tCommon("readOnlyBanner")}</span>
            </div>
          )}

          <ProjectHealthStrip project={query.data!} />

          <Tabs
            value={activeTab}
            onValueChange={(val) => void setActiveTab(val as (typeof DETAIL_TABS)[number])}
          >
            <TabsList>
              <TabsTrigger value="info">{tTabs("info")}</TabsTrigger>
              <TabsTrigger value="finance">{tTabs("finance")}</TabsTrigger>
              <TabsTrigger value="progress">{tTabs("progress")}</TabsTrigger>
            </TabsList>

            <TabsContent value="info" className="mt-4 space-y-4">
              <FormProvider {...form}>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (canUpdate) submitForm();
                  }}
                >
                  <ProjectFormFields mode="edit" project={query.data!} />
                </form>
              </FormProvider>
              <ProjectLinksPanel project={query.data!} canUpdate={canUpdate} />
            </TabsContent>

            <TabsContent value="finance" className="mt-4">
              <ProjectFinanceTab project={query.data!} canUpdate={canUpdate} />
            </TabsContent>

            <TabsContent value="progress" className="mt-4">
              <ProjectProgressTab project={query.data!} canUpdate={canUpdate} />
            </TabsContent>
          </Tabs>
        </div>
      )}
    </Page>
  );
};
