"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { useFormContext } from "react-hook-form";
import {
  AppButton,
  DatePickerField,
  InputField,
  SelectField,
  SwitchField,
  TextareaField,
  toast,
} from "@/shared/components";
import {
  PRODUCT_DOCUMENT_TYPES,
  PRODUCT_DOCUMENT_ACCEPT,
  productDocumentFileError,
  type ProductDocumentFormValues,
} from "../schemas/product-document.schema";

export const ProductDocumentFields = ({
  fileName,
  onPickFile,
}: {
  fileName?: string;
  onPickFile: (file: File) => void;
}) => {
  const t = useTranslations("products.documents");
  const tPh = useTranslations("placeholders");
  const tTip = useTranslations("fieldTooltips");
  const input = useRef<HTMLInputElement>(null);
  const form = useFormContext<ProductDocumentFormValues>();
  return (
    <>
      <SelectField<ProductDocumentFormValues>
        name="type"
        tooltip={tTip("product.documentType")}
        label={t("fields.type")}
        required
        options={PRODUCT_DOCUMENT_TYPES.map((type) => ({ value: type, label: t(`types.${type}`) }))}
      />
      <InputField<ProductDocumentFormValues>
        name="displayName"
        placeholder={tPh("documentName")}
        label={t("fields.displayName")}
        required
      />
      <DatePickerField<ProductDocumentFormValues> name="documentDate" label={t("fields.date")} />
      <TextareaField<ProductDocumentFormValues>
        name="notes"
        placeholder={tPh("notes")}
        label={t("fields.notes")}
      />
      <SwitchField<ProductDocumentFormValues>
        name="allowAiRead"
        tooltip={tTip("product.allowAiRead")}
        label={t("fields.allowAiRead")}
      />
      <div className="space-y-2">
        <AppButton type="button" variant="outline" onClick={() => input.current?.click()}>
          {t("chooseFile")}
        </AppButton>
        <p className="text-muted-foreground text-xs">{t("fileHint")}</p>
        <p className="text-foreground text-sm break-all">{fileName}</p>
        <input
          ref={input}
          type="file"
          accept={PRODUCT_DOCUMENT_ACCEPT}
          aria-label={t("chooseFile")}
          className="sr-only"
          onChange={(event) => {
            const picked = event.target.files?.[0];
            event.target.value = "";
            if (!picked) return;
            const error = productDocumentFileError(picked);
            if (error) {
              toast.error(t(error));
              return;
            }
            if (!form.getValues("displayName"))
              form.setValue("displayName", picked.name, { shouldDirty: true });
            onPickFile(picked);
          }}
        />
      </div>
    </>
  );
};
