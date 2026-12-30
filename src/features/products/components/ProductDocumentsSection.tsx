"use client";

import { useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Download, Eye, FileText, Pencil, Plus, Trash2, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { FilePreviewSheet, type FilePreviewTarget } from "@/features/accounting-documents";
import { ApiRouters } from "@/shared/api/api-routes";
import { ENV } from "@/shared/config/env";
import { buildProductDocumentAutofillValues } from "../utils/product.autofill";
import {
  PRODUCT_DOCUMENT_TYPES as TYPES,
  PRODUCT_DOCUMENT_DEFAULTS as DEFAULTS,
  makeProductDocumentSchema,
  type ProductDocumentFormValues as Values,
} from "../schemas/product-document.schema";
import { handleApiResponse, unwrapApiResult } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  ErrorState,
  FormDrawer,
  SectionCard,
  toast,
  useConfirm,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import { formatFileSize, saveUrlAsFile } from "@/shared/utils/download.utils";
import { productKeys, productQueries } from "../queries/product.queries";
import {
  createProductDocument,
  deleteProductDocument,
  getProductDocumentDownloadUrl,
  importProductDocumentsFromCompany,
  updateProductDocument,
  uploadProductDocumentFiles,
} from "../services/product-document.service";
import {
  toProductCompanyImport,
  toProductDocumentMetadata,
  toProductDocumentPatch,
} from "../utils/product-document.utils";
import type { ProductDocument } from "../types/product-document.type";
import { ProductDocumentFields } from "./ProductDocumentFields";
import { ProductDocumentsSkeleton } from "./skeletons/ProductDocumentsSkeleton";

/** The Product contract shares the Project upload → metadata flow, without dossier revisions. */
export const ProductDocumentsSection = ({
  productId,
  readOnly = false,
}: {
  productId: string;
  readOnly?: boolean;
}) => {
  const t = useTranslations("products.documents");
  const common = useTranslations("common");
  const { can } = usePermissions();
  const canRead = can("Product.Read");
  const canUpdate = can("Product.Update") && !readOnly;
  const client = useQueryClient();
  const query = useQuery({ ...productQueries.documents(productId), enabled: canRead });
  const { confirmDestructive } = useConfirm();
  const [editor, setEditor] = useState<ProductDocument | null | undefined>();
  const [source, setSource] = useState<"device" | "library">("device");
  const [file, setFile] = useState<File | null>(null);
  const [downloading, setDownloading] = useState<number | null>(null);
  const [importUncertain, setImportUncertain] = useState(false);
  const [preview, setPreview] = useState<FilePreviewTarget | null>(null);
  const operationId = useRef<string | null>(null);
  const stagedId = useRef<number | null>(null);
  const schema = makeProductDocumentSchema(
    {
      nameRequired: t("nameRequired"),
      nameTooLong: t("nameTooLong"),
      notesTooLong: t("notesTooLong"),
      selectionRequired: t("selectionRequired"),
    },
    source,
  );
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: DEFAULTS,
    disabled: !canUpdate,
  });
  const refresh = () => client.invalidateQueries({ queryKey: productKeys.documents(productId) });
  const { submitForm, isPending } = useFormAction<Values, unknown>({
    form,
    action: async (values) => {
      if (!canUpdate) throw new Error(common("readOnlyBanner"));
      if (source === "library") {
        if (importUncertain) throw new Error(t("importOutcomeUnknown"));
        try {
          const result = await importProductDocumentsFromCompany(
            productId,
            toProductCompanyImport(values),
          );
          if (!result.result && (result.statusCode >= 500 || !result.statusCode))
            throw new Error(t("importOutcomeUnknown"));
          return result;
        } catch {
          setImportUncertain(true);
          void refresh();
          throw new Error(t("importOutcomeUnknown"));
        }
      }
      if (!editor && !file) throw new Error(t("fileRequired"));
      if (file && stagedId.current == null) {
        operationId.current ??= crypto.randomUUID();
        const uploaded = await uploadProductDocumentFiles(productId, [file], operationId.current);
        if (!uploaded.result) return uploaded;
        const staged = uploaded.data.files[0];
        if (!staged) throw new Error(t("uploadFailed"));
        stagedId.current = staged.fileAttachmentId;
      }
      const payload = toProductDocumentMetadata(values);
      if (editor) {
        return updateProductDocument(
          productId,
          editor.id,
          toProductDocumentPatch(editor, values, stagedId.current),
        );
      }
      if (stagedId.current == null) throw new Error(t("fileRequired"));
      return createProductDocument(productId, { ...payload, fileAttachmentId: stagedId.current });
    },
    successMessage: t("saved"),
    onSuccess: () => {
      setEditor(undefined);
      setFile(null);
      stagedId.current = null;
      operationId.current = null;
      void refresh();
    },
  });
  const openEditor = (item: ProductDocument | null) => {
    setSource("device");
    setImportUncertain(false);
    setFile(null);
    stagedId.current = null;
    operationId.current = null;
    form.reset(
      item
        ? {
            type: item.type,
            displayName: item.displayName,
            documentDate: item.documentDate ?? "",
            notes: item.notes ?? "",
            allowAiRead: item.allowAiRead,
            items: [],
          }
        : DEFAULTS,
    );
    setEditor(item);
  };
  const download = async (item: ProductDocument) => {
    setDownloading(item.id);
    try {
      const info = unwrapApiResult(
        await getProductDocumentDownloadUrl(productId, item.file.fileAttachmentId),
      );
      saveUrlAsFile(
        info.mode === "DIRECT_URL" && info.downloadUrl ? info.downloadUrl : info.fallbackFileUrl,
        info.fileName,
      );
    } catch (error) {
      toast.error(error instanceof Error ? error.message : t("downloadFailed"));
    } finally {
      setDownloading(null);
    }
  };
  const remove = (item: ProductDocument) =>
    confirmDestructive({
      title: t("deleteTitle", { name: item.displayName }),
      onConfirm: async () => {
        if (!canUpdate) return;
        const result = await deleteProductDocument(productId, item.id);
        if (handleApiResponse(result, { successMessage: t("deleted") })) await refresh();
      },
    });
  if (!canRead) return null;
  if (query.isLoading) return <ProductDocumentsSkeleton readOnly={!canUpdate} />;
  if (query.isError) return <ErrorState error={query.error} onRetry={() => void query.refetch()} />;

  return (
    <SectionCard
      title={t("title")}
      titleIcon={FileText}
      headerRight={
        canUpdate && (
          <AppButton
            type="button"
            leftIcon={<Plus className="size-4" />}
            onClick={() => openEditor(null)}
          >
            {t("add")}
          </AppButton>
        )
      }
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {TYPES.map((type) => (
          <div key={type} className="min-w-0 space-y-3">
            <h3 className="text-foreground text-sm font-semibold">{t(`types.${type}`)}</h3>
            <ul className="divide-border divide-y">
              {(query.data ?? [])
                .filter((item) => item.type === type)
                .map((item) => (
                  <li key={item.id} className="min-w-0 space-y-3 py-3">
                    <p className="text-foreground text-sm font-semibold break-all">
                      {item.displayName}
                    </p>
                    <p className="text-muted-foreground text-sm break-all">{item.file.fileName}</p>
                    <p className="text-muted-foreground text-xs tabular-nums">
                      {formatFileSize(item.file.size)} · {formatDisplayDate(item.documentDate)}
                    </p>
                    {Boolean(item.notes) && (
                      <p className="text-muted-foreground text-sm wrap-break-word">{item.notes}</p>
                    )}
                    <p className="text-muted-foreground text-xs">
                      {item.allowAiRead ? t("aiEnabled") : t("aiDisabled")}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <AppButton
                        type="button"
                        variant="outline"
                        size="sm"
                        leftIcon={<Eye className="size-4" />}
                        onClick={() =>
                          setPreview({
                            title: item.displayName,
                            fileName: item.file.fileName,
                            url: ApiRouters.PRODUCTS.DOCUMENT_FILE_DOWNLOAD(
                              productId,
                              item.file.fileAttachmentId,
                            ),
                            previewApiUrl: `${ApiRouters.PRODUCTS.DOCUMENT_FILE_DOWNLOAD_URL(productId, item.file.fileAttachmentId)}?inline=true`,
                            downloadApiUrl: `${ApiRouters.PRODUCTS.DOCUMENT_FILE_DOWNLOAD_URL(productId, item.file.fileAttachmentId)}?inline=false`,
                          })
                        }
                      >
                        {t("preview")}
                      </AppButton>
                      <AppButton
                        type="button"
                        variant="outline"
                        size="sm"
                        leftIcon={<Download className="size-4" />}
                        loading={downloading === item.id}
                        onClick={() => void download(item)}
                      >
                        {t("download")}
                      </AppButton>
                      {canUpdate && (
                        <>
                          <AppButton
                            type="button"
                            variant="outline"
                            size="sm"
                            leftIcon={<Pencil className="size-4" />}
                            onClick={() => openEditor(item)}
                          >
                            {common("edit")}
                          </AppButton>
                          <AppButton
                            type="button"
                            variant="outline"
                            size="sm"
                            leftIcon={<Trash2 className="size-4" />}
                            onClick={() => remove(item)}
                          >
                            {common("delete")}
                          </AppButton>
                        </>
                      )}
                    </div>
                  </li>
                ))}
            </ul>
            {!(query.data ?? []).some((item) => item.type === type) && (
              <p className="text-muted-foreground py-3 text-sm">{t("empty")}</p>
            )}
          </div>
        ))}
      </div>
      <FilePreviewSheet target={preview} onClose={() => setPreview(null)} />
      {canUpdate && (
        <FormDrawer
          open={editor !== undefined}
          onOpenChange={(next) => {
            if (!next && !isPending) setEditor(undefined);
          }}
          title={editor ? t("editTitle") : t("createTitle")}
          icon={<FileText className="size-4" />}
          footer={
            <>
              {ENV.IS_LOCAL && !editor && (
                <AppButton
                  type="button"
                  variant="outline"
                  disabled={isPending}
                  leftIcon={<Zap className="size-4" />}
                  onClick={() => form.reset(buildProductDocumentAutofillValues())}
                >
                  {common("autofill")}
                </AppButton>
              )}
              <AppButton
                type="button"
                variant="outline"
                disabled={isPending}
                onClick={() => setEditor(undefined)}
              >
                {common("cancel")}
              </AppButton>
              <AppButton
                type="submit"
                form="product-document-form"
                loading={isPending}
                disabled={source === "library" && importUncertain}
              >
                {common("save")}
              </AppButton>
            </>
          }
        >
          <FormProvider {...form}>
            <form
              id="product-document-form"
              className="space-y-4"
              onSubmit={(event) => {
                event.preventDefault();
                if (canUpdate && !isPending) submitForm();
              }}
            >
              {importUncertain && (
                <p role="alert" className="text-destructive text-sm">
                  {t("importOutcomeUnknown")}
                </p>
              )}
              <fieldset disabled={isPending} className="min-w-0 space-y-4">
                <ProductDocumentFields
                  allowLibrary={!editor}
                  source={source}
                  onSourceChange={setSource}
                  required={!editor}
                  fileName={file?.name ?? editor?.file.fileName}
                  onPickFile={(picked) => {
                    setFile(picked);
                    operationId.current = null;
                    stagedId.current = null;
                  }}
                />
              </fieldset>
            </form>
          </FormProvider>
        </FormDrawer>
      )}
    </SectionCard>
  );
};
