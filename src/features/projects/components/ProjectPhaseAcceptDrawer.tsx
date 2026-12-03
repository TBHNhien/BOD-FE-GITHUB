"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueries, useQuery } from "@tanstack/react-query";
import { BadgeCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { AppButton, EmptyState, ErrorState, FormDrawer, Skeleton } from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { cn } from "@/shared/utils/cn";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import { useProjectDossierRefresh } from "../hooks/useProjectDossier";
import { projectQueries } from "../queries/project.queries";
import {
  PHASE_ACCEPT_FIELD_MAP,
  phaseAcceptSchema,
  type PhaseAcceptFormValues,
} from "../schemas/project-dossier.schema";
import { acceptPhase } from "../services/project-dossier.service";
import type { ProjectDetail, ProjectPhase } from "../types/project.type";
import type { ProjectAcceptance } from "../types/project-dossier.type";
import { moneyOrDash } from "../utils/project-dossier.utils";
import { EM_DASH } from "../utils/project.metrics";

const FORM_ID = "project-phase-accept-form";
const LIST_PAGE_SIZE = 100;

export const ProjectPhaseAcceptDrawer = ({
  open,
  onOpenChange,
  project,
  phase,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: ProjectDetail;
  phase: ProjectPhase | null;
}) => {
  const t = useTranslations("projects.dossier.phaseAccept");
  const tCommon = useTranslations("common");
  const projectId = String(project.id);
  const phaseId = phase?.id ?? null;
  const refresh = useProjectDossierRefresh(projectId);

  const handleOpenChange = (next: boolean) => {
    onOpenChange(next);
  };

  const listQuery = useQuery({
    ...projectQueries.acceptances(projectId, {
      status: "SIGNED",
      phaseId: phaseId ?? undefined,
      page: 1,
      pageSize: LIST_PAGE_SIZE,
    }),
    enabled: open && phaseId !== null,
  });

  const candidates = listQuery.data?.items ?? [];

  const detailResults = useQueries({
    queries: candidates.map((item) => ({
      ...projectQueries.acceptance(projectId, String(item.id)),
      enabled: open,
    })),
  });

  const detailsPending = detailResults.some((result) => result.isPending);
  const eligible: ProjectAcceptance[] = detailResults
    .map((result) => result.data)
    .filter(
      (acceptance): acceptance is ProjectAcceptance =>
        acceptance !== undefined &&
        acceptance.status === "SIGNED" &&
        acceptance.phases.some((line) => line.phaseId === phaseId && line.completesPhaseScope),
    );

  const form = useForm<PhaseAcceptFormValues>({
    resolver: zodResolver(phaseAcceptSchema),
    defaultValues: { acceptanceId: "" },
  });
  const selectedId = useWatch({ control: form.control, name: "acceptanceId" });

  useEffect(() => {
    if (!open) return;
    form.reset({ acceptanceId: "" });
  }, [form, open, phaseId]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) =>
      acceptPhase(projectId, phaseId ?? 0, {
        expectedProjectRevision: project.projectRevision ?? 0,
        acceptanceId: Number(values.acceptanceId),
      }),
    fieldMapping: PHASE_ACCEPT_FIELD_MAP,
    successMessage: t("success"),
    onSuccess: async () => {
      handleOpenChange(false);
      await refresh();
    },
  });

  const isLoading = listQuery.isPending || detailsPending;

  return (
    <FormDrawer
      open={open}
      onOpenChange={handleOpenChange}
      title={t("title")}
      description={phase ? `${phase.code} · ${phase.name}` : undefined}
      icon={<BadgeCheck className="size-4" />}
      footer={
        <>
          <AppButton
            type="button"
            variant="outline"
            size="lg"
            onClick={() => handleOpenChange(false)}
          >
            {tCommon("cancel")}
          </AppButton>
          <AppButton
            type="submit"
            form={FORM_ID}
            size="lg"
            loading={isPending}
            disabled={!selectedId}
            leftIcon={<BadgeCheck className="size-4" />}
          >
            {t("submit")}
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
            if (selectedId) submitForm();
          }}
        >
          <p className="text-muted-foreground text-xs">{t("pick")}</p>

          {isLoading && <Skeleton className="h-24 w-full rounded-xl" />}
          {!isLoading && listQuery.isError && (
            <ErrorState error={listQuery.error} onRetry={() => void listQuery.refetch()} />
          )}
          {!isLoading && !listQuery.isError && eligible.length === 0 && (
            <EmptyState title={t("empty")} />
          )}
          {!isLoading && eligible.length > 0 && (
            <ul role="radiogroup" className="space-y-3">
              {eligible.map((acceptance) => {
                const selected = String(acceptance.id) === selectedId;
                const line = acceptance.phases.find((item) => item.phaseId === phaseId);
                return (
                  <li key={acceptance.id}>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() =>
                        form.setValue("acceptanceId", String(acceptance.id), {
                          shouldValidate: true,
                          shouldDirty: true,
                        })
                      }
                      className={cn(
                        "focus-visible:ring-ring w-full cursor-pointer rounded-xl border p-3 text-left focus-visible:ring-2 focus-visible:outline-none",
                        selected
                          ? "border-primary bg-accent/70"
                          : "border-border bg-card hover:bg-muted/40",
                      )}
                    >
                      <span className="text-muted-foreground block font-mono text-xs font-semibold">
                        {acceptance.number}
                      </span>
                      <span className="text-foreground block text-sm font-semibold">
                        {acceptance.name}
                      </span>
                      <span className="text-muted-foreground mt-1 block text-xs tabular-nums">
                        {formatDisplayDate(acceptance.acceptanceDate) || EM_DASH}
                        {" · "}
                        {t("amount")}:{" "}
                        {moneyOrDash(line?.acceptedValue ?? null, acceptance.currency)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </form>
      </FormProvider>
    </FormDrawer>
  );
};
