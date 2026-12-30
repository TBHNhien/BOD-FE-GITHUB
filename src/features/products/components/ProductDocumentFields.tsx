"use client";

import { useId, useRef } from "react";
import { FileText, FolderOpen, Upload } from "lucide-react";
import { useTranslations } from "next-intl";
import { DocumentLibraryPicker } from "@/features/documents";
import { useFieldArray, useFormContext, useWatch } from "react-hook-form";
import {
  AppButton,
  DatePickerField,
  InputField,
  FieldLabel,
  SelectField,
  SwitchField,
  TextareaField,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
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
  required = false,
  source,
  onSourceChange,
  allowLibrary = true,
}: {
  allowLibrary?: boolean;
  source: "device" | "library";
  onSourceChange: (source: "device" | "library") => void;
  fileName?: string;
  required?: boolean;
  onPickFile: (file: File) => void;
}) => {
  const t = useTranslations("products.documents");
  const tPh = useTranslations("placeholders");
  const tTip = useTranslations("fieldTooltips");
  const fileId = useId();
  const input = useRef<HTMLInputElement>(null);
  const form = useFormContext<ProductDocumentFormValues>();
  const { fields, append, remove } = useFieldArray({ control: form.control, name: "items" });
  const items = useWatch({ control: form.control, name: "items" }) ?? [];
  return (
    <>
      <Tabs
        value={source}
        onValueChange={(value) => onSourceChange(value === "library" ? "library" : "device")}
      >
        <TabsList aria-label={t("sourceLabel")}>
          <TabsTrigger value="device">
            <Upload aria-hidden className="size-4" />
            {t("fromDevice")}
          </TabsTrigger>
          {allowLibrary && (
            <TabsTrigger value="library">
              <FolderOpen aria-hidden className="size-4" />
              {t("fromLibrary")}
            </TabsTrigger>
          )}
        </TabsList>
        <TabsContent value="device" className="space-y-2">
          <FieldLabel htmlFor={fileId} label={t("fields.file")} required={required} />
          <div>
            <AppButton
              id={fileId}
              type="button"
              variant="outline"
              leftIcon={<Upload className="size-4" />}
              aria-describedby={`${fileId}-hint`}
              onClick={() => input.current?.click()}
            >
              {t("chooseFile")}
            </AppButton>
          </div>
          <p id={`${fileId}-hint`} className="text-muted-foreground text-xs">
            {t("fileHint")}
          </p>
          {Boolean(fileName) && (
            <p
              aria-live="polite"
              className="text-foreground flex items-start gap-2 text-sm font-medium"
            >
              <FileText aria-hidden className="text-primary mt-0.5 size-4 shrink-0" />
              <span className="min-w-0 break-all">{fileName}</span>
            </p>
          )}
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
        </TabsContent>
        <TabsContent value="library" className="space-y-4">
          <DocumentLibraryPicker
            source="MANUAL"
            selectedIds={items.map((item) => item.companyDocumentId)}
            maxSelection={50}
            disabled={form.formState.isSubmitting}
            onToggle={(document) => {
              const index = items.findIndex((item) => item.companyDocumentId === document.id);
              if (index >= 0) remove(index);
              else if (items.length < 50 && document.source === "MANUAL" && document.isActive)
                append({
                  companyDocumentId: document.id,
                  title: document.title,
                  fileName: document.fileName,
                });
            }}
          />
          <div className="divide-border divide-y">
            {fields.map((item, index) => (
              <div key={item.id} className="space-y-4 py-4">
                <p className="text-foreground text-sm font-semibold wrap-anywhere">{item.title}</p>
                <p className="text-muted-foreground text-sm break-all">{item.fileName}</p>
                <AppButton type="button" variant="outline" size="sm" onClick={() => remove(index)}>
                  {t("removeSelection")}
                </AppButton>
              </div>
            ))}
          </div>
          {form.formState.errors.items?.message && (
            <p role="alert" className="text-destructive text-xs">
              {form.formState.errors.items.message}
            </p>
          )}
        </TabsContent>
      </Tabs>
      <SelectField<ProductDocumentFormValues>
        name="type"
        tooltip={tTip("product.documentType")}
        label={t("fields.type")}
        required
        options={PRODUCT_DOCUMENT_TYPES.map((type) => ({ value: type, label: t(`types.${type}`) }))}
      />
      {source === "device" && (
        <InputField<ProductDocumentFormValues>
          name="displayName"
          placeholder={tPh("documentName")}
          label={t("fields.displayName")}
          required
        />
      )}
      <DatePickerField<ProductDocumentFormValues> name="documentDate" label={t("fields.date")} />
      {source === "device" && (
        <TextareaField<ProductDocumentFormValues>
          name="notes"
          placeholder={tPh("notes")}
          label={t("fields.notes")}
        />
      )}
      <SwitchField<ProductDocumentFormValues>
        name="allowAiRead"
        tooltip={tTip("product.allowAiRead")}
        label={t("fields.allowAiRead")}
      />
    </>
  );
};
