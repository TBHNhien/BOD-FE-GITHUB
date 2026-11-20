"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import type { PartnerListItem } from "@/features/partners";
import { AppButton, AppSearchInput } from "@/shared/components";
import { projectQueries } from "../../queries/project.queries";

interface ProjectPartnerPickerProps {
  onPick: (partner: PartnerListItem) => void;
  disabled?: boolean;
}

/** Tìm đối tác từ `GET /api/partners` (10 kết quả, sắp theo tên) để gắn vào dự án. */
export const ProjectPartnerPicker = ({ onPick, disabled }: ProjectPartnerPickerProps) => {
  const t = useTranslations("projects.links");
  const [keyword, setKeyword] = useState("");
  const query = useQuery(projectQueries.partnerOptions(keyword));
  const results = query.data?.items ?? [];

  return (
    <div className="space-y-3">
      <h4 className="text-foreground text-sm font-semibold">{t("addPartnerTitle")}</h4>
      <AppSearchInput
        value={keyword}
        onDebouncedValueChange={setKeyword}
        placeholder={t("searchPartnerPlaceholder")}
        className="w-full"
      />
      {!query.isLoading && results.length === 0 && (
        <p className="text-muted-foreground text-xs">{t("noPartnerFound")}</p>
      )}
      {results.length > 0 && (
        <ul className="divide-border/70 divide-y">
          {results.map((partner) => (
            <li key={partner.id} className="flex items-center justify-between gap-3 py-2.5">
              <div className="min-w-0">
                <p className="text-primary font-mono text-xs font-semibold">{partner.code}</p>
                <p className="text-foreground text-sm leading-snug font-medium">{partner.name}</p>
              </div>
              <AppButton
                type="button"
                size="sm"
                variant="outline"
                disabled={disabled}
                leftIcon={<Plus className="size-3.5" />}
                onClick={() => onPick(partner)}
              >
                {t("add")}
              </AppButton>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
