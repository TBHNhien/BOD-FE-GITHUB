"use client";

import { useTranslations } from "next-intl";
import { CommissionField } from "@/shared/components";
import type { ProjectFormValues } from "../../schemas/project.schema";

/** Ô hoa hồng của hồ sơ dự án — phải nằm trong `FormProvider` của form dự án. */
export const ProjectCommissionField = ({
  contractValue,
}: {
  /** Giá trị hợp đồng chưa thuế; `null` = chưa có hợp đồng. */
  contractValue: string | null;
}) => {
  const tFields = useTranslations("projects.fields");
  const tTip = useTranslations("fieldTooltips");
  const tHints = useTranslations("projects.hints");

  return (
    <CommissionField<ProjectFormValues>
      amountName="commissionAmount"
      percentName="commissionPercent"
      tooltip={tTip("project.commissionAmount")}
      label={tFields("commissionAmount")}
      baseValue={Number(contractValue) || null}
      missingBaseHint={tHints("commissionNoContract")}
    />
  );
};
