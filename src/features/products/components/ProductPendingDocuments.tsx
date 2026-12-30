"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FileText, Pencil, Plus, Trash2, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { AppButton, FormDrawer, SectionCard } from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { useFormAction } from "@/shared/hooks/use-form-action";
import {
  makeProductDocumentSchema,
  PRODUCT_DOCUMENT_DEFAULTS,
  PRODUCT_DOCUMENT_TYPES,
  type ProductDocumentFormValues,
} from "../schemas/product-document.schema";
import { buildProductDocumentAutofillValues } from "../utils/product.autofill";
import type { PendingProductDocument } from "../utils/product-create-workflow";
import { ProductDocumentFields } from "./ProductDocumentFields";

export const ProductPendingDocuments = ({
  items,
  onChange,
  disabled,
}: {
  items: PendingProductDocument[];
  onChange: (items: PendingProductDocument[]) => void;
  disabled: boolean;
}) => {
  const t = useTranslations("products.documents");
  const common = useTranslations("common");
  const [editor, setEditor] = useState<PendingProductDocument | null | undefined>();
  const [source, setSource] = useState<"device" | "library">("device");
  const [file, setFile] = useState<File | null>(null);
  const form = useForm<ProductDocumentFormValues>({
    resolver: zodResolver(
      makeProductDocumentSchema(
        {
          nameRequired: t("nameRequired"),
          nameTooLong: t("nameTooLong"),
          notesTooLong: t("notesTooLong"),
          selectionRequired: t("selectionRequired"),
        },
        source,
      ),
    ),
    defaultValues: PRODUCT_DOCUMENT_DEFAULTS,
  });
  const { submitForm, isPending } = useFormAction<ProductDocumentFormValues, null>({
    form,
    action: async (values) => {
      if (disabled) throw new Error(common("readOnlyBanner"));
      if (source === "device" && !file) throw new Error(t("fileRequired"));
      const draft = {
        key: editor?.key ?? crypto.randomUUID(),
        source,
        values,
        file: source === "device" ? file : null,
      };
      onChange(
        editor ? items.map((item) => (item.key === editor.key ? draft : item)) : [...items, draft],
      );
      return { result: true, statusCode: 200, message: "", data: null };
    },
    onSuccess: () => setEditor(undefined),
  });
  const open = (item: PendingProductDocument | null) => {
    setSource(item?.source ?? "device");
    form.reset(item?.values ?? PRODUCT_DOCUMENT_DEFAULTS);
    setFile(item?.file ?? null);
    setEditor(item);
  };
  return (
    <SectionCard
      title={t("title")}
      titleIcon={FileText}
      headerRight={
        <AppButton
          type="button"
          disabled={disabled}
          leftIcon={<Plus className="size-4" />}
          onClick={() => open(null)}
        >
          {t("add")}
        </AppButton>
      }
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {PRODUCT_DOCUMENT_TYPES.map((type) => (
          <div key={type} className="min-w-0 space-y-3">
            <h3 className="text-foreground text-sm font-semibold">{t(`types.${type}`)}</h3>
            <ul className="divide-border divide-y">
              {items
                .filter((item) => item.values.type === type)
                .map((item) => (
                  <li key={item.key} className="min-w-0 space-y-3 py-3">
                    <p className="text-foreground text-sm font-semibold break-all">
                      {item.source === "library"
                        ? t("selectedCount", { count: item.values.items.length })
                        : item.values.displayName}
                    </p>
                    {item.source === "library" &&
                      item.values.items.map((document) => (
                        <div key={document.companyDocumentId} className="space-y-1">
                          <p className="text-foreground text-sm font-medium wrap-anywhere">
                            {document.title}
                          </p>
                          <p className="text-muted-foreground text-sm break-all">
                            {document.fileName}
                          </p>
                        </div>
                      ))}
                    {item.file && (
                      <p className="text-muted-foreground text-sm break-all">{item.file.name}</p>
                    )}
                    <div className="flex flex-wrap gap-2">
                      <AppButton
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={disabled}
                        leftIcon={<Pencil className="size-4" />}
                        onClick={() => open(item)}
                      >
                        {common("edit")}
                      </AppButton>
                      <AppButton
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={disabled}
                        leftIcon={<Trash2 className="size-4" />}
                        onClick={() => onChange(items.filter((other) => other.key !== item.key))}
                      >
                        {common("delete")}
                      </AppButton>
                    </div>
                  </li>
                ))}
            </ul>
            {!items.some((item) => item.values.type === type) && (
              <p className="text-muted-foreground py-3 text-sm">{t("empty")}</p>
            )}
          </div>
        ))}
      </div>
      {items.length === 0 && (
        <p className="text-muted-foreground mt-4 text-sm">{t("pendingHint")}</p>
      )}
      <FormDrawer
        open={editor !== undefined}
        onOpenChange={(next) => {
          if (!next) setEditor(undefined);
        }}
        title={editor ? t("editTitle") : t("createTitle")}
        icon={<FileText className="size-4" />}
        footer={
          <>
            {ENV.IS_LOCAL && !editor && (
              <AppButton
                type="button"
                variant="outline"
                leftIcon={<Zap className="size-4" />}
                onClick={() => form.reset(buildProductDocumentAutofillValues())}
              >
                {common("autofill")}
              </AppButton>
            )}
            <AppButton type="button" variant="outline" onClick={() => setEditor(undefined)}>
              {common("cancel")}
            </AppButton>
            <AppButton
              type="submit"
              form="pending-product-document-form"
              loading={isPending}
              disabled={disabled}
            >
              {t("queueSave")}
            </AppButton>
          </>
        }
      >
        <FormProvider {...form}>
          <form
            id="pending-product-document-form"
            onSubmit={(event) => {
              event.preventDefault();
              if (!disabled && !isPending) submitForm();
            }}
          >
            <fieldset disabled={disabled || isPending} className="min-w-0 space-y-4">
              <ProductDocumentFields
                source={source}
                onSourceChange={setSource}
                required
                fileName={file?.name}
                onPickFile={setFile}
              />
            </fieldset>
          </form>
        </FormProvider>
      </FormDrawer>
    </SectionCard>
  );
};
