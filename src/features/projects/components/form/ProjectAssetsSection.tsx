"use client";

import { Gem } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormSection, TagsField, TextareaField } from "@/shared/components";
import type { ProjectFormValues } from "../../schemas/project.schema";

export const ProjectAssetsSection = () => {
  const tSections = useTranslations("projects.sections");
  const tFields = useTranslations("projects.fields");
  const tHints = useTranslations("projects.hints");

  return (
    <FormSection
      title={tSections("assetsTitle")}
      description={tSections("assetsDescription")}
      icon={<Gem className="size-5" />}
    >
      <TagsField<ProjectFormValues>
        name="reusableAssets"
        label={tFields("reusableAssets")}
        placeholder={tHints("reusableAssetsPlaceholder")}
        helperText={tHints("reusableAssetsHelper")}
        emptyText={tHints("noAssets")}
      />
      <TextareaField<ProjectFormValues>
        name="lessonsLearned"
        label={tFields("lessonsLearned")}
        placeholder={tHints("lessonsPlaceholder")}
        rows={3}
      />
    </FormSection>
  );
};
