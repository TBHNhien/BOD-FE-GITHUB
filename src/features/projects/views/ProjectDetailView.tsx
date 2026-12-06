"use client";

import { useCallback, useEffect, useRef } from "react";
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
import { ProjectContractTab } from "../components/ProjectContractTab";
import { ProjectFinanceTab } from "../components/ProjectFinanceTab";
import { ProjectFormFields } from "../components/ProjectFormFields";
import { ProjectHealthStrip } from "../components/ProjectHealthStrip";
import { ProjectLinksPanel } from "../components/ProjectLinksPanel";
import { ProjectOverviewCard } from "../components/ProjectOverviewCard";
import { ProjectPhasesTab } from "../components/ProjectPhasesTab";
import { ProjectProgressTab } from "../components/ProjectProgressTab";
import { ProjectRecordDocuments } from "../components/ProjectRecordDocuments";
import { isClosedLifecycleStatus } from "../constants/project.constants";
import { useProjectDossierPermissions } from "../hooks/useProjectDossier";
import { projectKeys, projectQueries } from "../queries/project.queries";
import { projectSchema, type ProjectFormValues } from "../schemas/project.schema";
import { getProjectById, updateProject, updateProjectStatus } from "../services/project.service";
import {
  PROJECT_FORM_DEFAULTS,
  PROJECT_FORM_FIELD_MAP,
  toProjectFormValues,
  toProjectUpdate,
} from "../utils/project.form";

const DETAIL_TABS = [
  "info",
  "overview",
  "contract",
  "addenda",
  "phases",
  "sows",
  "acceptances",
  "finance",
  "progress",
] as const;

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
  const dossierPermissions = useProjectDossierPermissions();
  const contractSubmitRef = useRef<(() => void) | null>(null);
  const productLinksSubmitRef = useRef<(() => void) | null>(null);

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
    action: async (values) => {
      const current = query.data!;
      let revision = current.projectRevision ?? 0;
      let snapshot = current;
      if (values.status !== current.status) {
        const reason = values.statusChangeReason.trim();
        if (isClosedLifecycleStatus(current.status) && !reason) {
          const message = tProjects("hints.statusChangeReasonRequired");
          form.setError("statusChangeReason", { type: "manual", message });
          return { result: false, statusCode: 400, message, data: null };
        }
        const statusRes = await updateProjectStatus(id, {
          status: values.status,
          expectedProjectRevision: revision,
          reason: reason || null,
        });
        if (!statusRes.result) return statusRes;
        const fresh = await getProjectById(id);
        if (!fresh.result || !fresh.data) return fresh;
        snapshot = fresh.data;
        revision = fresh.data.projectRevision ?? revision;
      }
      return updateProject(id, toProjectUpdate(values, snapshot, revision));
    },
    fieldMapping: PROJECT_FORM_FIELD_MAP,
    successMessage: tProjects("updatedSuccess"),
    onSuccess: async () => {
      form.reset({ ...form.getValues(), statusChangeReason: "" });
      await queryClient.invalidateQueries({ queryKey: projectKeys.all });
    },
  });

  const bindContractSubmit = useCallback((submit: (() => void) | null) => {
    contractSubmitRef.current = submit;
  }, []);

  const bindProductLinksSubmit = useCallback((submit: (() => void) | null) => {
    productLinksSubmitRef.current = submit;
  }, []);

  const contractLocked = Boolean(query.data?.contract) && query.data?.contract?.status !== "DRAFT";
  const showHeaderSave =
    canUpdate && (activeTab === "info" || (activeTab === "contract" && !contractLocked));

  return (
    <Page
      title={query.data?.name ?? tProjects("title")}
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
          {showHeaderSave && (
            <AppButton
              type="button"
              loading={isPending}
              disabled={!query.data}
              leftIcon={<Save className="size-4" />}
              onClick={() => {
                if (activeTab === "contract") {
                  contractSubmitRef.current?.();
                  return;
                }
                if (productLinksSubmitRef.current) {
                  productLinksSubmitRef.current();
                  return;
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
              <TabsTrigger value="overview">{tTabs("overview")}</TabsTrigger>
              <TabsTrigger value="contract">{tTabs("contract")}</TabsTrigger>
              <TabsTrigger value="addenda">{tTabs("addenda")}</TabsTrigger>
              <TabsTrigger value="phases">{tTabs("phases")}</TabsTrigger>
              <TabsTrigger value="sows">{tTabs("sows")}</TabsTrigger>
              <TabsTrigger value="acceptances">{tTabs("acceptances")}</TabsTrigger>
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
                  <ProjectFormFields project={query.data!} />
                </form>
              </FormProvider>
              <ProjectLinksPanel
                project={query.data!}
                canUpdate={canUpdate}
                onBindProductSubmit={bindProductLinksSubmit}
              />
            </TabsContent>

            <TabsContent value="overview" className="mt-4">
              <ProjectOverviewCard projectId={id} />
            </TabsContent>

            <TabsContent value="contract" className="mt-4">
              <ProjectContractTab
                project={query.data!}
                canUpdate={canUpdate}
                canConfirm={dossierPermissions.canConfirm}
                canCorrect={dossierPermissions.canCorrect}
                onBindSubmit={bindContractSubmit}
              />
            </TabsContent>

            <TabsContent value="addenda" className="mt-4">
              <ProjectRecordDocuments projectId={id} type="ADDENDUM" title={tTabs("addenda")} />
            </TabsContent>

            <TabsContent value="phases" className="mt-4">
              <ProjectPhasesTab project={query.data!} permissions={dossierPermissions} />
            </TabsContent>

            <TabsContent value="sows" className="mt-4">
              <ProjectRecordDocuments projectId={id} type="SOW" title={tTabs("sows")} />
            </TabsContent>

            <TabsContent value="acceptances" className="mt-4">
              <ProjectRecordDocuments
                projectId={id}
                type="ACCEPTANCE"
                title={tTabs("acceptances")}
              />
            </TabsContent>

            <TabsContent value="finance" className="mt-4">
              <ProjectFinanceTab
                project={query.data!}
                onOpenPhases={() => void setActiveTab("phases")}
              />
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
