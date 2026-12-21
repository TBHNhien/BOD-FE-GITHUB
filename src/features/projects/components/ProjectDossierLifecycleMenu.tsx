"use client";

import { useEffect, useState, type ReactNode } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Ban, CopyPlus, FileX2, Send, Undo2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { handleApiResponse } from "@/shared/api/handle-api";
import {
  AppButton,
  FormDrawer,
  RowActionsMenu,
  TextareaField,
  type RowActionItem,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import {
  useProjectDossierRefresh,
  type ProjectDossierPermissions,
} from "../hooks/useProjectDossier";
import {
  TRANSITION_REASON_DEFAULTS,
  TRANSITION_REASON_FIELD_MAP,
  transitionReasonOptionalSchema,
  transitionReasonRequiredSchema,
  type TransitionReasonFormValues,
} from "../schemas/project-dossier.schema";
import { runDossierLifecycleAction } from "../services/project-dossier.service";
import type {
  DossierDocumentStatus,
  DossierLifecycleAction,
  DossierLifecycleTarget,
} from "../types/project-dossier.type";
import {
  availableLifecycleActions,
  LIFECYCLE_ACTIONS_REQUIRING_REASON,
} from "../utils/project-dossier.utils";

const FORM_ID = "project-dossier-lifecycle-form";

const ACTION_ICON: Record<DossierLifecycleAction, ReactNode> = {
  submit: <Send className="size-3.5" />,
  returnToDraft: <Undo2 className="size-3.5" />,
  cancel: <Ban className="size-3.5" />,
  void: <FileX2 className="size-3.5" />,
  replacementDraft: <CopyPlus className="size-3.5" />,
};

const DESTRUCTIVE_ACTIONS: readonly DossierLifecycleAction[] = ["cancel", "void"];

const ReasonDrawer = ({
  action,
  onClose,
  projectId,
  projectRevision,
  target,
  documentLabel,
}: {
  action: DossierLifecycleAction | null;
  onClose: () => void;
  projectId: string;
  projectRevision: number;
  target: DossierLifecycleTarget;
  documentLabel: string;
}) => {
  const t = useTranslations("projects.dossier.lifecycle");
  const tPh = useTranslations("placeholders");
  const tCommon = useTranslations("common");
  const refresh = useProjectDossierRefresh(projectId);
  const resolvedAction = action ?? "cancel";
  const reasonRequired = LIFECYCLE_ACTIONS_REQUIRING_REASON.includes(resolvedAction);

  const form = useForm<TransitionReasonFormValues>({
    resolver: zodResolver(
      reasonRequired ? transitionReasonRequiredSchema : transitionReasonOptionalSchema,
    ),
    defaultValues: TRANSITION_REASON_DEFAULTS,
  });

  useEffect(() => {
    if (action) form.reset(TRANSITION_REASON_DEFAULTS);
  }, [action, form]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) =>
      runDossierLifecycleAction(projectId, target, resolvedAction, {
        expectedProjectRevision: projectRevision,
        reason: values.reason.trim() || null,
      }),
    fieldMapping: TRANSITION_REASON_FIELD_MAP,
    successMessage: t(`success.${resolvedAction}`),
    onSuccess: async () => {
      onClose();
      await refresh();
    },
  });

  return (
    <FormDrawer
      open={action !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      title={t(`actions.${resolvedAction}`)}
      description={documentLabel}
      icon={ACTION_ICON[resolvedAction]}
      footer={
        <>
          <AppButton type="button" variant="outline" size="lg" onClick={onClose}>
            {tCommon("cancel")}
          </AppButton>
          <AppButton
            type="submit"
            form={FORM_ID}
            size="lg"
            variant={DESTRUCTIVE_ACTIONS.includes(resolvedAction) ? "destructive" : "default"}
            loading={isPending}
          >
            {t(`actions.${resolvedAction}`)}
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
            submitForm();
          }}
        >
          <TextareaField<TransitionReasonFormValues>
            name="reason"
            placeholder={tPh("lifecycleReason")}
            label={t("reason")}
            rows={4}
            required={reasonRequired}
          />
        </form>
      </FormProvider>
    </FormDrawer>
  );
};

/**
 * Menu `…` vòng đời của phụ lục / biên bản nghiệm thu / phiên bản SOW theo trạng thái:
 * nháp → trình / huỷ; đã trình → trả về nháp / huỷ; đã ký → vô hiệu / bản thay thế
 * (hai thao tác sau cần `Project.DocumentCorrect`).
 */
export const ProjectDossierLifecycleMenu = ({
  projectId,
  projectRevision,
  target,
  status,
  documentLabel,
  permissions,
}: {
  projectId: string;
  projectRevision: number;
  target: DossierLifecycleTarget;
  status: DossierDocumentStatus;
  documentLabel: string;
  permissions: Pick<ProjectDossierPermissions, "canUpdate" | "canCorrect">;
}) => {
  const t = useTranslations("projects.dossier.lifecycle");
  const refresh = useProjectDossierRefresh(projectId);
  const [pending, setPending] = useState<DossierLifecycleAction | null>(null);

  const available = availableLifecycleActions(status, {
    isSowVersion: target.kind === "sowVersion",
    canUpdate: permissions.canUpdate,
    canCorrect: permissions.canCorrect,
  });

  if (available.length === 0) return null;

  const submitNow = async () => {
    const res = await runDossierLifecycleAction(projectId, target, "submit", {
      expectedProjectRevision: projectRevision,
    });
    if (handleApiResponse(res, { successMessage: t("success.submit") })) {
      await refresh();
    }
  };

  const extraActions: RowActionItem[] = available.map((action) => ({
    key: action,
    label: t(`actions.${action}`),
    icon: ACTION_ICON[action],
    onSelect: () => {
      if (action === "submit") {
        void submitNow();
        return;
      }
      setPending(action);
    },
  }));

  return (
    <>
      <RowActionsMenu extraActions={extraActions} />
      <ReasonDrawer
        action={pending}
        onClose={() => setPending(null)}
        projectId={projectId}
        projectRevision={projectRevision}
        target={target}
        documentLabel={documentLabel}
      />
    </>
  );
};
