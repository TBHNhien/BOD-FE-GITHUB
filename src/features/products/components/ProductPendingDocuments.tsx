"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FileText, Pencil, Plus, Trash2, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { AppButton, FormDrawer } from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { useFormAction } from "@/shared/hooks/use-form-action";
import {
  makeProductDocumentSchema,
  PRODUCT_DOCUMENT_DEFAULTS,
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
  const [file, setFile] = useState<File | null>(null);
  const form = useForm<ProductDocumentFormValues>({
    resolver: zodResolver(
      makeProductDocumentSchema({
        nameRequired: t("nameRequired"),
        nameTooLong: t("nameTooLong"),
        notesTooLong: t("notesTooLong"),
      }),
    ),
    defaultValues: PRODUCT_DOCUMENT_DEFAULTS,
  });
  const { submitForm, isPending } = useFormAction<ProductDocumentFormValues, null>({
    form,
    action: async (values) => {
      if (disabled) throw new Error(common("readOnlyBanner"));
      if (!file) throw new Error(t("fileRequired"));
      const draft = { key: editor?.key ?? crypto.randomUUID(), values, file };
      onChange(
        editor ? items.map((item) => (item.key === editor.key ? draft : item)) : [...items, draft],
      );
      return { result: true, statusCode: 200, message: "", data: null };
    },
    onSuccess: () => setEditor(undefined),
  });
  const open = (item: PendingProductDocument | null) => {
    form.reset(item?.values ?? PRODUCT_DOCUMENT_DEFAULTS);
    setFile(item?.file ?? null);
    setEditor(item);
  };
  return (
    <section className="min-w-0 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-foreground flex items-center gap-2 text-sm font-semibold">
          <FileText aria-hidden className="text-primary size-4" />
          {t("title")}
        </h2>
        <AppButton
          type="button"
          disabled={disabled}
          leftIcon={<Plus className="size-4" />}
          onClick={() => open(null)}
        >
          {t("add")}
        </AppButton>
      </div>
      <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {items.map((item) => (
          <li key={item.key} className="border-border bg-card space-y-3 rounded-2xl border p-5">
            <p className="text-foreground text-sm font-semibold break-all">
              {item.values.displayName}
            </p>
            <p className="text-muted-foreground text-sm break-all">{item.file.name}</p>
            <p className="text-muted-foreground text-xs">{t(`types.${item.values.type}`)}</p>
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
      {items.length === 0 && <p className="text-muted-foreground text-sm">{t("pendingHint")}</p>}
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
              if (!disabled) submitForm();
            }}
          >
            <fieldset disabled={disabled || isPending} className="min-w-0 space-y-4">
              <ProductDocumentFields fileName={file?.name} onPickFile={setFile} />
            </fieldset>
          </form>
        </FormProvider>
      </FormDrawer>
    </section>
  );
};
