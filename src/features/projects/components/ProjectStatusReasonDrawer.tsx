"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Undo2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { AppButton, FormDrawer, TextareaField } from "@/shared/components";
import type { ProjectLifecycleStatus } from "../constants/project.constants";
import type { ProjectListItem } from "../types/project.type";

const FORM_ID = "project-status-reason-form";

const statusReasonSchema = z.object({
  reason: z.string().trim().min(1, "validation.projects.enterTheReasonForChangingTheStatus"),
});

type StatusReasonFormValues = z.infer<typeof statusReasonSchema>;

interface ProjectStatusReasonDrawerProps {
  project: ProjectListItem | null;
  nextStatus: ProjectLifecycleStatus | null;
  onClose: () => void;
  onConfirm: (reason: string) => Promise<boolean>;
}

/** Drawer hỏi lý do khi mở khóa dự án ACCEPTED / CANCELLED trên Kanban. */
export const ProjectStatusReasonDrawer = ({
  project,
  nextStatus,
  onClose,
  onConfirm,
}: ProjectStatusReasonDrawerProps) => {
  const t = useTranslations("projects");
  const tStatus = useTranslations("projects.status");
  const tCommon = useTranslations("common");
  const [isPending, setIsPending] = useState(false);
  const open = project !== null && nextStatus !== null;

  const form = useForm<StatusReasonFormValues>({
    resolver: zodResolver(statusReasonSchema),
    defaultValues: { reason: "" },
  });

  useEffect(() => {
    if (open) form.reset({ reason: "" });
  }, [open, form, project?.id, nextStatus]);

  return (
    <FormDrawer
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      title={t("statusChangeReasonTitle")}
      description={
        project && nextStatus
          ? t("statusChangeReasonDescription", {
              name: project.name,
              from: tStatus(project.status),
              to: tStatus(nextStatus),
            })
          : undefined
      }
      icon={<Undo2 className="size-5" />}
      footer={
        <>
          <AppButton type="button" variant="outline" size="lg" onClick={onClose}>
            {tCommon("cancel")}
          </AppButton>
          <AppButton type="submit" form={FORM_ID} size="lg" loading={isPending}>
            {t("statusChangeReasonConfirm")}
          </AppButton>
        </>
      }
    >
      <FormProvider {...form}>
        <form
          id={FORM_ID}
          className="space-y-5"
          onSubmit={(event) => {
            event.preventDefault();
            void form.handleSubmit(async (values) => {
              setIsPending(true);
              try {
                const ok = await onConfirm(values.reason.trim());
                if (ok) onClose();
              } finally {
                setIsPending(false);
              }
            })();
          }}
        >
          <TextareaField<StatusReasonFormValues>
            name="reason"
            label={t("fields.statusChangeReason")}
            rows={4}
            placeholder={t("hints.statusChangeReasonPlaceholder")}
            required
          />
        </form>
      </FormProvider>
    </FormDrawer>
  );
};
