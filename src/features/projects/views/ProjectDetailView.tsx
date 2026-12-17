"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Eye, Save } from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsStringLiteral, useQueryState } from "nuqs";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { useResourcePermissions } from "@/shared/auth/use-resource-permissions";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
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
import { ProjectMilestonesSection } from "../components/ProjectMilestonesSection";
import { ProjectFormFields } from "../components/ProjectFormFields";
import { useProjectScope } from "../context/project-scope";
import { ProjectHealthStrip } from "../components/ProjectHealthStrip";
import { ProjectLinksPanel } from "../components/ProjectLinksPanel";
import { ProjectPhasesTab } from "../components/ProjectPhasesTab";
import { ProjectDetailSkeleton } from "../components/skeletons/ProjectDetailSkeleton";
import { PROJECT_RESOURCE_ROLES, isClosedLifecycleStatus } from "../constants/project.constants";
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
  const [isSaving, setIsSaving] = useState(false);
  const productLinksSubmitRef = useRef<(() => Promise<boolean>) | null>(null);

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

  const [watchedResources, watchedResourceCosts] = useWatch({
    control: form.control,
    name: ["resources", "resourceCosts"],
  });
  const isResourceCostEdited =
    Object.keys(form.formState.dirtyFields.resourceCosts ?? {}).length > 0;
  // Tính trên FE: Nhân sự = Σ (số lượng × chi phí mỗi thành viên) theo vị trí; chỉ áp khi người dùng đã sửa chi phí.
  const personnelCost = isResourceCostEdited
    ? PROJECT_RESOURCE_ROLES.reduce(
        (sum, role) => sum + (watchedResources?.[role] ?? 0) * (watchedResourceCosts?.[role] ?? 0),
        0,
      )
    : null;

  const { submitForm, submitFormAsync } = useFormAction({
    form,
    action: async (values) => {
      // Đọc từ cache: vừa lưu liên kết xong thì revision đã tăng, `query.data` của lần render này còn cũ.
      const current = queryClient.getQueryData(projectQueries.detail(id).queryKey) ?? query.data!;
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
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: projectKeys.all }),
        queryClient.invalidateQueries({ queryKey: ["project-base"] }),
      ]);
    },
  });

  /** Nút Lưu đầu trang lưu hồ sơ dự án; hợp đồng có nút lưu riêng ở tab Hợp đồng & Giai đoạn. */
  const handleSave = async () => {
    const saveLinks = productLinksSubmitRef.current;
    setIsSaving(true);
    try {
      if (saveLinks) {
        // Đang mở bộ chọn gói SaaS: lưu gói trước, rồi lưu hồ sơ nếu có ô đã sửa.
        const linked = await saveLinks();
        if (!linked || Object.keys(form.formState.dirtyFields).length === 0) return;
      }
      await submitFormAsync();
    } finally {
      setIsSaving(false);
    }
  };

  const bindProductLinksSubmit = useCallback((submit: (() => Promise<boolean>) | null) => {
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
      {query.isLoading && <ProjectDetailSkeleton />}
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
            {/* Điện thoại: ba cột bằng nhau với tên ngắn, không xuống dòng. */}
            <TabsList className="max-sm:grid max-sm:w-full max-sm:grid-cols-3">
              <TabsTrigger value="info">
                <span className="sm:hidden">{tTabs("infoShort")}</span>
                <span className="max-sm:hidden">{tTabs("info")}</span>
              </TabsTrigger>
              <TabsTrigger value="delivery">
                <span className="sm:hidden">{tTabs("deliveryShort")}</span>
                <span className="max-sm:hidden">{tTabs("delivery")}</span>
              </TabsTrigger>
              <TabsTrigger value="documents">
                <span className="sm:hidden">{tTabs("documentsShort")}</span>
                <span className="max-sm:hidden">{tTabs("documents")}</span>
              </TabsTrigger>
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
              {/* Tiến Trình 5 mốc: form riêng, lưu riêng (PUT /milestones), đặt ngay sau Lịch Trình. */}
              <ProjectMilestonesSection projectId={id} canUpdate={canUpdate} />
              <ProjectLinksPanel
                project={query.data!}
                canUpdate={canUpdate}
                onBindProductSubmit={bindProductLinksSubmit}
              />
              <ProjectFinancialDetailsSection
                projectId={id}
                projectRevision={query.data!.projectRevision ?? 0}
                canUpdate={canUpdate}
                personnelCost={personnelCost}
              />
            </TabsContent>

            <TabsContent value="delivery" className="mt-4 space-y-4">
              <ProjectContractTab project={query.data!} canUpdate={canUpdate} />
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
