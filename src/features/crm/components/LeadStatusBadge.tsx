"use client";

import { useTranslations } from "next-intl";
import { StatusBadge } from "@/shared/components";
import { CRM_LEAD_STATUS_TONE, resolveLeadConversion } from "../constants/crm.constants";
import type { CrmLeadStatus, CrmPipelineStage } from "../types/crm.type";

/** Badge trạng thái Lead; Lead đã chuyển đổi hiện đích chuyển (Chuyển Opty / Chuyển Won / Opty · Thất Bại). */
export const LeadStatusBadge = ({
  status,
  convertedOpportunityStage,
  className,
}: {
  status: CrmLeadStatus;
  convertedOpportunityStage?: CrmPipelineStage | null;
  className?: string;
}) => {
  const t = useTranslations("crm");
  const conversion =
    status === "CONVERTED" ? resolveLeadConversion(convertedOpportunityStage) : null;

  return (
    <StatusBadge tone={conversion?.tone ?? CRM_LEAD_STATUS_TONE[status]} className={className}>
      {conversion ? t(`enums.leadConversion.${conversion.key}`) : t(`enums.leadStatus.${status}`)}
    </StatusBadge>
  );
};
