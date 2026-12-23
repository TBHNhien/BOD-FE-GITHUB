"use client";

import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import {
  DatePickerField,
  InputField,
  MultiSelectField,
  SelectField,
  TextareaField,
} from "@/shared/components";
import { projectQueries } from "../queries/project.queries";
import {
  addendumDisplayName,
  addendumDisplayNumber,
  SOW_NO_BASIS_ADDENDUM,
  type SowVersionFormValues,
} from "../schemas/project-dossier.schema";
import type { ProjectPhase } from "../types/project.type";
import { DOSSIER_LIST_PARAMS } from "../utils/project-dossier.utils";

/** Nội dung một version SoW (BE §8.2) dùng chung cho tạo SoW, tạo version và sửa nháp. */
export const ProjectSowContentFields = ({
  projectId,
  open,
  phases,
}: {
  projectId: string;
  open: boolean;
  phases: readonly ProjectPhase[];
}) => {
  const t = useTranslations("projects.sows");
  const tPh = useTranslations("placeholders");
  const tTip = useTranslations("fieldTooltips");

  const addendaQuery = useQuery({
    ...projectQueries.addenda(projectId, { ...DOSSIER_LIST_PARAMS, status: "SIGNED" }),
    enabled: open,
  });

  const phaseOptions = [...phases]
    .sort((a, b) => a.sequence - b.sequence)
    .map((phase) => ({ value: phase.id, label: phase.name }));

  const basisOptions = [
    { value: SOW_NO_BASIS_ADDENDUM, label: t("fields.noBasisAddendum") },
    ...(addendaQuery.data?.items ?? []).map((addendum) => ({
      value: String(addendum.id),
      label: `${addendumDisplayNumber(addendum)} · ${addendumDisplayName(addendum)}`,
    })),
  ];

  return (
    <>
      <InputField<SowVersionFormValues>
        name="name"
        placeholder={tPh("sowName")}
        label={t("fields.name")}
        required
      />
      <TextareaField<SowVersionFormValues>
        name="summary"
        placeholder={tPh("sowSummary")}
        label={t("fields.summary")}
        rows={2}
      />
      <MultiSelectField<SowVersionFormValues>
        name="phaseIds"
        tooltip={tTip("sow.phaseIds")}
        showSelectAll
        label={t("fields.phaseIds")}
        options={phaseOptions}
        emptyText={t("fields.phaseIdsEmpty")}
      />
      <SelectField<SowVersionFormValues>
        name="basisAddendumId"
        tooltip={tTip("sow.basisAddendumId")}
        label={t("fields.basisAddendumId")}
        options={basisOptions}
      />
      <TextareaField<SowVersionFormValues>
        name="scopeText"
        tooltip={tTip("sow.scopeText")}
        placeholder={tPh("scopeText")}
        label={t("fields.scopeText")}
        rows={4}
      />
      <TextareaField<SowVersionFormValues>
        name="deliverablesText"
        tooltip={tTip("sow.deliverablesText")}
        placeholder={tPh("deliverablesText")}
        label={t("fields.deliverablesText")}
        rows={4}
      />
      <TextareaField<SowVersionFormValues>
        name="acceptanceCriteriaText"
        tooltip={tTip("sow.acceptanceCriteriaText")}
        placeholder={tPh("acceptanceCriteriaText")}
        label={t("fields.acceptanceCriteriaText")}
        rows={4}
      />
      <TextareaField<SowVersionFormValues>
        name="outOfScopeText"
        tooltip={tTip("sow.outOfScopeText")}
        placeholder={tPh("outOfScopeText")}
        label={t("fields.outOfScopeText")}
        rows={3}
      />
      <TextareaField<SowVersionFormValues>
        name="customerResponsibilitiesText"
        tooltip={tTip("sow.customerResponsibilitiesText")}
        placeholder={tPh("customerResponsibilitiesText")}
        label={t("fields.customerResponsibilitiesText")}
        rows={3}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <DatePickerField<SowVersionFormValues>
          name="plannedStartDate"
          label={t("fields.plannedStartDate")}
        />
        <DatePickerField<SowVersionFormValues>
          name="plannedEndDate"
          label={t("fields.plannedEndDate")}
        />
      </div>
    </>
  );
};
