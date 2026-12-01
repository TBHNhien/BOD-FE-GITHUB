"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { Save, Workflow, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { AppButton, FormDrawer, InputField } from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { workflowKeys } from "../queries/workflow.queries";
import { createWorkflowSchema, type CreateWorkflowValues } from "../schemas/workflow.schema";
import { createWorkflow } from "../services/workflow.service";
import { buildWorkflowAutofillValues } from "../utils/workflow.autofill";

const FORM_ID = "workflow-create-form";

const CreateBody = ({
  onClose,
  onPendingChange,
}: {
  onClose: () => void;
  onPendingChange: (pending: boolean) => void;
}) => {
  const t = useTranslations("approvalWorkflows");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const form = useForm<CreateWorkflowValues>({
    resolver: zodResolver(createWorkflowSchema),
    defaultValues: { customerName: "", title: "" },
  });

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => createWorkflow(values),
    successMessage: t("createdSuccess"),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: workflowKeys.all });
      onClose();
    },
  });

  useEffect(() => onPendingChange(isPending), [isPending, onPendingChange]);

  return (
    <FormProvider {...form}>
      <form
        id={FORM_ID}
        onSubmit={(event) => {
          event.preventDefault();
          event.stopPropagation();
          submitForm();
        }}
        className="space-y-5"
      >
        {ENV.IS_LOCAL && (
          <AppButton
            type="button"
            variant="outline"
            leftIcon={<Zap className="text-warning size-4" />}
            onClick={() => form.reset(buildWorkflowAutofillValues(), { keepDefaultValues: false })}
          >
            {tCommon("autofill")}
          </AppButton>
        )}
        <InputField<CreateWorkflowValues>
          name="customerName"
          label={t("fields.customerName")}
          placeholder={t("placeholders.customerName")}
          required
        />
        <InputField<CreateWorkflowValues>
          name="title"
          label={t("fields.title")}
          placeholder={t("placeholders.title")}
          required
        />
      </form>
    </FormProvider>
  );
};

/** Tạo quy trình mới: chỉ nhập khách hàng + tên đề xuất, các bước còn lại điền dần trong trang chi tiết. */
export const WorkflowCreateDrawer = ({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) => {
  const t = useTranslations("approvalWorkflows");
  const tCommon = useTranslations("common");
  const [isPending, setPending] = useState(false);

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t("createTitle")}
      description={t("createDescription")}
      icon={<Workflow className="size-4" />}
      footer={
        <>
          <AppButton
            type="button"
            variant="outline"
            size="lg"
            className="flex-1 sm:flex-none"
            onClick={() => onOpenChange(false)}
          >
            {tCommon("cancel")}
          </AppButton>
          <AppButton
            type="submit"
            form={FORM_ID}
            size="lg"
            loading={isPending}
            className="flex-1 sm:flex-none"
            leftIcon={<Save className="size-4" />}
          >
            {tCommon("createSubmit")}
          </AppButton>
        </>
      }
    >
      {open && <CreateBody onClose={() => onOpenChange(false)} onPendingChange={setPending} />}
    </FormDrawer>
  );
};
