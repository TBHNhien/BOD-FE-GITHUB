"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Eye, Save } from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsStringLiteral, useQueryState } from "nuqs";
import { FormProvider, useForm } from "react-hook-form";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  ErrorState,
  Page,
  PageLoading,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { ProjectFinanceTab, ProjectMilestonesTab } from "../components/ProjectExtraTabs";
import { ProjectFormFields } from "../components/ProjectFormFields";
import { PROJECT_STATUS } from "../constants/project.constants";
import { projectKeys, projectQueries } from "../queries/project.queries";
import { projectSchema, type ProjectFormValues } from "../schemas/project.schema";
import { updateProject } from "../services/project.service";

const DETAIL_TABS = ["info", "finance", "milestones"] as const;

export const ProjectDetailView = ({ id }: { id: string }) => {
  const router = useRouter();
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
    defaultValues: {
      code: "",
      name: "",
      businessUnit: "Product Lab",
      domain: "Đa ngành B2B",
      pmName: "",
      contractValue: 0,
      costBudget: 0,
      manMonths: 1,
      progress: 0,
      status: PROJECT_STATUS.ON_TRACK,
      startDate: "",
      endDate: "",
      techStack: "",
      description: "",
    },
  });

  useEffect(() => {
    if (query.data) {
      form.reset({
        code: query.data.code,
        name: query.data.name,
        businessUnit: query.data.businessUnit,
        domain: query.data.domain,
        pmName: query.data.pmName,
        contractValue: query.data.contractValue,
        costBudget: query.data.costBudget,
        manMonths: query.data.manMonths,
        progress: query.data.progress,
        status: query.data.status,
        startDate: query.data.startDate,
        endDate: query.data.endDate,
        techStack: query.data.techStack,
        description: query.data.description,
      });
    }
  }, [form, query.data]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => updateProject(id, values),
    successMessage: tProjects("updatedSuccess"),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: projectKeys.all });
    },
  });

  const pageTitle = query.data
    ? tProjects("detailTitle", { code: query.data.code })
    : tProjects("title");

  return (
    <Page
      title={pageTitle}
      subtitle={query.data?.name ?? tProjects("subtitle")}
      breadcrumb={[
        { label: tProjects("title"), href: PATHS.PROJECTS.ROOT },
        { label: query.data?.code ?? id },
      ]}
      actions={
        <>
          <AppButton
            type="button"
            variant="outline"
            leftIcon={<ArrowLeft className="size-4" />}
            onClick={() => router.push(PATHS.PROJECTS.ROOT)}
          >
            {tCommon("back")}
          </AppButton>
          {canUpdate && (
            <AppButton
              type="button"
              loading={isPending}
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
      {query.isLoading && <PageLoading />}
      {!query.isLoading && Boolean(query.error) && (
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      )}
      {!query.isLoading && !query.error && Boolean(query.data) && (
        <div className="space-y-4">
          {!canUpdate && (
            <div className="flex items-center gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs font-medium text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300">
              <Eye className="size-4 shrink-0" />
              <span>{tCommon("readOnlyBanner")}</span>
            </div>
          )}

          <Tabs
            value={activeTab}
            onValueChange={(val) => void setActiveTab(val as (typeof DETAIL_TABS)[number])}
          >
            <TabsList>
              <TabsTrigger value="info">{tTabs("info")}</TabsTrigger>
              <TabsTrigger value="finance">{tTabs("finance")}</TabsTrigger>
              <TabsTrigger value="milestones">{tTabs("milestones")}</TabsTrigger>
            </TabsList>

            <TabsContent value="info" className="mt-4">
              <FormProvider {...form}>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (canUpdate) submitForm();
                  }}
                  className="border-border bg-card rounded-2xl border p-6 shadow-2xs"
                >
                  <ProjectFormFields mode="edit" />
                </form>
              </FormProvider>
            </TabsContent>

            <TabsContent value="finance" className="mt-4">
              <ProjectFinanceTab project={query.data!} />
            </TabsContent>

            <TabsContent value="milestones" className="mt-4">
              <ProjectMilestonesTab project={query.data!} />
            </TabsContent>
          </Tabs>
        </div>
      )}
    </Page>
  );
};
