"use client";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Save, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { AppButton, Page } from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { PATHS } from "@/shared/config/paths";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { ProjectFormFields } from "../components/ProjectFormFields";
import { PROJECT_STATUS } from "../constants/project.constants";
import { projectKeys } from "../queries/project.queries";
import { projectSchema, type ProjectFormValues } from "../schemas/project.schema";
import { createProject } from "../services/project.service";
import { buildProjectAutofillValues } from "../utils/project.autofill";

export const ProjectCreateView = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const tProjects = useTranslations("projects");
  const tCommon = useTranslations("common");

  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      code: "",
      name: "",
      businessUnit: "Product Lab",
      domain: "Đa ngành B2B",
      pmName: "",
      contractValue: 3.5,
      costBudget: 2.1,
      manMonths: 24,
      progress: 0,
      status: PROJECT_STATUS.ON_TRACK,
      startDate: "2026-07-01",
      endDate: "2026-12-31",
      techStack: "Next.js, TanStack Query, shadcn/ui, MebiOS",
      description: "",
    },
  });

  const { submitForm, isPending } = useFormAction({
    form,
    action: createProject,
    successMessage: tProjects("createdSuccess"),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: projectKeys.all });
      router.push(PATHS.PROJECTS.ROOT);
    },
  });

  return (
    <Page
      title={tProjects("createTitle")}
      subtitle={tProjects("subtitle")}
      breadcrumb={[
        { label: tProjects("title"), href: PATHS.PROJECTS.ROOT },
        { label: tProjects("createTitle") },
      ]}
      actions={
        <>
          {ENV.IS_LOCAL && (
            <AppButton
              type="button"
              variant="outline"
              leftIcon={<Zap className="text-warning size-4" />}
              onClick={() => form.reset(buildProjectAutofillValues(), { keepDefaultValues: false })}
            >
              {tCommon("autofill")}
            </AppButton>
          )}
          <AppButton
            type="button"
            variant="outline"
            leftIcon={<ArrowLeft className="size-4" />}
            onClick={() => router.push(PATHS.PROJECTS.ROOT)}
          >
            {tCommon("back")}
          </AppButton>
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
          className="border-border bg-card rounded-2xl border p-6 shadow-2xs"
        >
          <ProjectFormFields mode="create" />
        </form>
      </FormProvider>
    </Page>
  );
};
