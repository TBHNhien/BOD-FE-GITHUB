"use client";

import { useTranslations } from "next-intl";
import { FilterSelect } from "@/shared/components";

interface AiAgentFilterFieldsProps {
  layout: "inline" | "stacked";
  protocol: string;
  onChange: (nextProtocol: string) => void;
}

export const AiAgentFilterFields = ({ layout, protocol, onChange }: AiAgentFilterFieldsProps) => {
  const t = useTranslations("aiAgents");
  const tCommon = useTranslations("common");
  const isStacked = layout === "stacked";

  const protocolOptions = [
    { value: "Agent-to-Agent", label: "Agent-to-Agent" },
    { value: "Org-to-Org", label: t("protocolOrgToOrg") },
    { value: "Cloud-IoT", label: t("protocolCloudIot") },
  ];

  return (
    <FilterSelect
      label={isStacked ? t("protocolPlaceholder") : undefined}
      value={protocol}
      onChange={onChange}
      options={protocolOptions}
      placeholder={t("protocolPlaceholder")}
      allLabel={tCommon("all")}
      className={isStacked ? "w-full" : "w-56"}
    />
  );
};
