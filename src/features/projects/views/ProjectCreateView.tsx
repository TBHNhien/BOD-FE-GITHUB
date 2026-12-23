"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Save, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { usePermissions } from "@/shared/auth/use-permissions";
import { useResourcePermissions } from "@/shared/auth/use-resource-permissions";
import { AppButton, Page } from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { ProjectFormFields } from "../components/ProjectFormFields";
import { useProjectScope } from "../context/project-scope";
import { projectKeys, projectQueries } from "../queries/project.queries";
import { projectSchema, type ProjectFormValues } from "../schemas/project.schema";
import { createProject, uploadProjectLogo } from "../services/project.service";
import { buildProjectAutofillValues } from "../utils/project.autofill";
import {
  PROJECT_FORM_DEFAULTS,
  PROJECT_FORM_FIELD_MAP,
  toProjectCreate,
} from "../utils/project.form";

export const ProjectCreateView = () => {
  const router = useRouter();
  // Danh sách cần Project.ReadAll — thiếu quyền thì không có chỗ để "quay lại".
  const { canList } = useResourcePermissions("Project");
  const { can } = usePermissions();
  const queryClient = useQueryClient();
  const tProjects = useTranslations("projects");
  const tCommon = useTranslations("common");
  const { isDx, paths, isDigitalTransformation } = useProjectScope();
  // Cùng query key với khối Cơ cấu nhân sự → dùng chung cache.
  const lookups = useQuery({
    ...projectQueries.lookups({ isDigitalTransformation }),
    enabled: can("Project.ReadAll"),
  });

  const [pendingLogoFile, setPendingLogoFile] = useState<File | null>(null);

  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: PROJECT_FORM_DEFAULTS,
  });

  const { submitForm, isPending } = useFormAction({
    form,
    action: async (values) => {
      // Mục Chuyển đổi số: Project phải gắn khách hàng Chuyển Đổi Số ngay khi tạo (`customerPartnerId` là ID Partner).
      if (isDx && values.customerPartnerId === "none") {
        const message = tProjects("dx.customerRequired");
        form.setError("customerPartnerId", { type: "manual", message });
        return { result: false, statusCode: 400, message, data: null };
      }
      return createProject(toProjectCreate(values));
    },
    fieldMapping: PROJECT_FORM_FIELD_MAP,
    successMessage: tProjects("createdSuccess"),
    onSuccess: async (created) => {
      if (created && pendingLogoFile) {
        await uploadProjectLogo(created.id, pendingLogoFile);
        setPendingLogoFile(null);
      }
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: projectKeys.all }),
        queryClient.invalidateQueries({ queryKey: ["project-base"] }),
        // Hoa hồng của dự án đi vào chi phí doanh nghiệp và màn Quản Trị.
        queryClient.invalidateQueries({ queryKey: ["dashboard"] }),
        queryClient.invalidateQueries({ queryKey: ["company-expenses"] }),
      ]);
      if (created && can("Project.Read")) {
        router.push(paths.DETAIL(created.id));
        return;
      }
      if (canList) {
        router.push(paths.ROOT);
        return;
      }
      form.reset(PROJECT_FORM_DEFAULTS);
    },
  });

  return (
    <Page
      title={tProjects("createTitle")}
      breadcrumb={[
        {
          label: isDx ? tProjects("dx.title") : tProjects("title"),
          href: canList ? paths.ROOT : undefined,
        },
        { label: tProjects("createTitle") },
      ]}
      actions={
        <>
          <AppButton
            type="button"
            variant="outline"
            leftIcon={<Zap className="text-warning size-4" />}
            onClick={() =>
              form.reset(buildProjectAutofillValues(lookups.data?.resourceRoles), {
                keepDefaultValues: false,
              })
            }
          >
            {tCommon("autofill")}
          </AppButton>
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
          <AppButton
            type="button"
            loading={isPending}
            leftIcon={<Save className="size-4" />}
            onClick={submitForm}
          >
            {tCommon("createSubmit")}
          </AppButton>
        </>
      }
    >
      <FormProvider {...form}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitForm();
          }}
        >
          <ProjectFormFields
            pendingLogoFile={pendingLogoFile}
            onPendingLogoChange={setPendingLogoFile}
          />
        </form>
      </FormProvider>
    </Page>
  );
};
