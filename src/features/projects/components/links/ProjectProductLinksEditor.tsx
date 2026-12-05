"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { Save, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useFieldArray, useForm, useWatch } from "react-hook-form";
import type { ProductRecord } from "@/features/products";
import { AppButton, SelectField, type SelectOption } from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import {
  isProductRelation,
  PROJECT_PRODUCT_RELATION_LIST,
} from "../../constants/project.constants";
import { projectKeys } from "../../queries/project.queries";
import {
  projectProductLinksSchema,
  type ProjectProductLinksFormValues,
} from "../../schemas/project-product-links.schema";
import { replaceProjectProducts } from "../../services/project.service";
import type { ProjectProductLink } from "../../types/project.type";
import { ProjectProductPicker } from "./ProjectProductPicker";

interface ProjectProductLinksEditorProps {
  projectId: string;
  expectedProjectRevision: number;
  links: readonly ProjectProductLink[];
  canSearchProducts: boolean;
  onClose: () => void;
  onBindSubmit?: (submit: (() => void) | null) => void;
}

const toFormValues = (links: readonly ProjectProductLink[]): ProjectProductLinksFormValues => ({
  items: links.map((link) => ({
    productId: link.productId,
    productCode: link.productCode,
    productName: link.productName,
    relationType: link.relationType,
  })),
});

/** PUT thay toàn bộ danh sách — gửi `items: []` khi gỡ hết. */
const toWriteItems = (values: ProjectProductLinksFormValues) =>
  values.items.map((item) => ({
    productId: item.productId,
    relationType: item.relationType.trim(),
  }));

export const ProjectProductLinksEditor = ({
  projectId,
  expectedProjectRevision,
  links,
  canSearchProducts,
  onClose,
  onBindSubmit,
}: ProjectProductLinksEditorProps) => {
  const t = useTranslations("projects.links");
  const tRelations = useTranslations("projects.productRelations");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();

  const form = useForm<ProjectProductLinksFormValues>({
    resolver: zodResolver(projectProductLinksSchema),
    defaultValues: toFormValues(links),
  });
  const { fields, append, remove } = useFieldArray({ control: form.control, name: "items" });
  const watchedItems = useWatch({ control: form.control, name: "items" });

  const relationOptions: SelectOption[] = PROJECT_PRODUCT_RELATION_LIST.map((value) => ({
    value,
    label: tRelations(value),
  }));
  const storedRelations = new Set((watchedItems ?? []).map((item) => item.relationType));
  for (const value of storedRelations) {
    if (value && !isProductRelation(value)) relationOptions.push({ value, label: value });
  }

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) =>
      replaceProjectProducts(projectId, toWriteItems(values), expectedProjectRevision),
    successMessage: t("savedProducts"),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId), exact: true });
      onClose();
    },
  });

  useEffect(() => {
    onBindSubmit?.(submitForm);
    return () => onBindSubmit?.(null);
  }, [onBindSubmit, submitForm]);

  const handlePick = (product: ProductRecord) => {
    append({
      productId: product.id,
      productCode: product.code,
      productName: product.name,
      relationType: "",
    });
  };

  return (
    <FormProvider {...form}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submitForm();
        }}
        className="mt-2 space-y-4"
      >
        {fields.length === 0 && (
          <p className="text-muted-foreground text-sm">{t("emptyEditingProducts")}</p>
        )}
        {fields.length > 0 && (
          <ul className="divide-border divide-y">
            {fields.map((field, index) => (
              <li
                key={field.id}
                className="grid grid-cols-1 gap-3 py-3 md:grid-cols-[minmax(0,1fr)_14rem_auto] md:items-start"
              >
                <div className="min-w-0 md:pt-7">
                  <p className="text-primary font-mono text-xs font-semibold">
                    {field.productCode}
                  </p>
                  <p className="text-foreground text-sm leading-snug font-semibold">
                    {field.productName}
                  </p>
                </div>
                <SelectField<ProjectProductLinksFormValues>
                  name={`items.${index}.relationType`}
                  label={t("relation")}
                  options={relationOptions}
                  required
                />
                <div className="md:pt-6">
                  <AppButton
                    type="button"
                    size="icon"
                    variant="ghost"
                    aria-label={t("removeLink", { name: field.productName })}
                    onClick={() => remove(index)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="size-4" />
                  </AppButton>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="border-border/70 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
          <p className="text-muted-foreground text-xs">{t("unsavedHint")}</p>
          <div className="flex items-center gap-2.5">
            <AppButton type="button" variant="outline" onClick={onClose} disabled={isPending}>
              {tCommon("cancel")}
            </AppButton>
            <AppButton type="submit" loading={isPending} leftIcon={<Save className="size-4" />}>
              {t("saveLinks")}
            </AppButton>
          </div>
        </div>

        <div className="border-border/70 border-t pt-4">
          {canSearchProducts ? (
            <ProjectProductPicker onPick={handlePick} disabled={isPending} />
          ) : (
            <p className="text-muted-foreground text-xs">{t("noProductPermission")}</p>
          )}
        </div>
      </form>
    </FormProvider>
  );
};
