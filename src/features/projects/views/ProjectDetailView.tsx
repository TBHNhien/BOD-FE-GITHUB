"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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
import { useFormAction } from "@/shared/hooks/use-form-action";
import { ProjectContractTab } from "../components/ProjectContractTab";
import { ProjectDocumentsTab } from "../components/ProjectDocumentsTab";
import { ProjectFinancialDetailsSection } from "../components/ProjectFinancialDetailsSection";
import { ProjectFormFields } from "../components/ProjectFormFields";
import { useProjectScope } from "../context/project-scope";
import { ProjectHealthStrip } from "../components/ProjectHealthStrip";
import { ProjectLinksPanel } from "../components/ProjectLinksPanel";
import { ProjectPhasesTab } from "../components/ProjectPhasesTab";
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

const DETAIL_TABS = ["info", "delivery", "documents"] as const;

export const ProjectDetailView = ({ id }: { id: string }) => {
  const router = useRouter();
  // Danh sách cần Project.ReadAll — thiếu quyền thì không có chỗ để "quay lại".
  const { canList } = useResourcePermissions("Project");
  const queryClient = useQueryClient();
  const tProjects = useTranslations("projects");
  const tTabs = useTranslations("projects.tabs");
  const tCommon = useTranslations("common");
  const { can } = usePermissions();
  const { isDx, paths } = useProjectScope();

  const canUpdate = can("Project.Update");
  const dossierPermissions = useProjectDossierPermissions();
  const contractSubmitRef = useRef<(() => Promise<boolean>) | null>(null);
  const [isSaving, setIsSaving] = useState(false);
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

  const { submitForm, submitFormAsync } = useFormAction({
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
      return updateProject(
        id,
        toProjectUpdate(values, snapshot, revision, { includeIndustries: !isDx }),
      );
    },
    fieldMapping: PROJECT_FORM_FIELD_MAP,
    successMessage: tProjects("updatedSuccess"),
    onSuccess: async () => {
      form.reset({ ...form.getValues(), statusChangeReason: "" });
      await queryClient.invalidateQueries({ queryKey: projectKeys.all });
    },
  });

  const bindContractSubmit = useCallback((submit: (() => Promise<boolean>) | null) => {
    contractSubmitRef.current = submit;
  }, []);

  /** Một nút Lưu cho cả trang: hồ sơ dự án trước, rồi hợp đồng (nối tiếp vì cùng một revision dự án). */
  const handleSave = async () => {
    if (productLinksSubmitRef.current) {
      productLinksSubmitRef.current();
      return;
    }
    setIsSaving(true);
    try {
      const projectSaved = await submitFormAsync();
      if (projectSaved) await contractSubmitRef.current?.();
    } finally {
      setIsSaving(false);
    }
  };

  const bindProductLinksSubmit = useCallback((submit: (() => void) | null) => {
    productLinksSubmitRef.current = submit;
  }, []);

  const showHeaderSave = canUpdate && activeTab === "info";

  return (
    <Page
      title={query.data?.name ?? tProjects("title")}
      breadcrumb={[
        {
          label: isDx ? tProjects("dx.title") : tProjects("title"),
          href: canList ? paths.ROOT : undefined,
        },
        { label: query.data?.code ?? id },
      ]}
      actions={
        <>
          {canList && (
            <AppButton
              type="button"
              variant="outline"
              leftIcon={<ArrowLeft className="size-4" />}
              onClick={() => router.push(paths.ROOT)}
            >
              {tCommon("back")}
            </AppButton>
          )}
          {showHeaderSave && (
            <AppButton
              type="button"
              loading={isSaving}
              disabled={!query.data}
              leftIcon={<Save className="size-4" />}
              onClick={() => void handleSave()}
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

          <ProjectHealthStrip project={query.data!} canUpdate={canUpdate} />

          <Tabs
            value={activeTab}
            onValueChange={(val) => void setActiveTab(val as (typeof DETAIL_TABS)[number])}
          >
            <TabsList>
              <TabsTrigger value="info">{tTabs("info")}</TabsTrigger>
              <TabsTrigger value="delivery">{tTabs("delivery")}</TabsTrigger>
              <TabsTrigger value="documents">{tTabs("documents")}</TabsTrigger>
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
              <ProjectContractTab
                project={query.data!}
                canUpdate={canUpdate}
                onBindSubmit={bindContractSubmit}
              />
              <ProjectFinancialDetailsSection
                projectId={id}
                projectRevision={query.data!.projectRevision ?? 0}
                canUpdate={canUpdate}
              />
            </TabsContent>

            <TabsContent value="delivery" className="mt-4 space-y-4">
              <ProjectPhasesTab project={query.data!} permissions={dossierPermissions} />
            </TabsContent>

            <TabsContent value="documents" className="mt-4">
              <ProjectDocumentsTab
                projectId={id}
                projectRevision={query.data!.projectRevision ?? 0}
                canUpdate={canUpdate}
              />
            </TabsContent>
          </Tabs>
        </div>
      )}
    </Page>
  );
};
