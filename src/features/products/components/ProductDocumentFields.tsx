"use client";

import { useId, useRef, useState } from "react";
import { FileText, FolderOpen, Upload } from "lucide-react";
import { useTranslations } from "next-intl";
import { DocumentLibraryPicker, type CompanyDocument } from "@/features/documents";
import { useFormContext } from "react-hook-form";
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
}: {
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
  const [libraryDocument, setLibraryDocument] = useState<CompanyDocument | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const form = useFormContext<ProductDocumentFormValues>();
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
          <TabsTrigger value="library">
            <FolderOpen aria-hidden className="size-4" />
            {t("fromLibrary")}
          </TabsTrigger>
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
          {libraryDocument && (
            <div
              aria-live="polite"
              className="border-success/50 bg-success-soft/45 space-y-2 rounded-xl border p-4"
            >
              <p className="text-success flex items-start gap-2 text-sm font-semibold">
                <FileText aria-hidden className="mt-0.5 size-4 shrink-0" />
                <span className="min-w-0 wrap-anywhere">{libraryDocument.title}</span>
              </p>
              <p className="text-foreground text-sm break-all">{libraryDocument.fileName}</p>
            </div>
          )}
          <DocumentLibraryPicker
            value={libraryDocument}
            onSelect={(document) => {
              setLibraryDocument(document);
              if (!form.getValues("displayName"))
                form.setValue("displayName", document.title, { shouldDirty: true });
            }}
          />
          <p role="status" className="text-muted-foreground text-xs">
            {t("libraryUiHint")}
          </p>
        </TabsContent>
      </Tabs>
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
    </>
  );
};
