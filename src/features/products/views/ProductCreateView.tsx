"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Package, Save, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import {
  createSaasCategory,
  PendingSaasPackagesSection,
  toSaasCategoryWrite,
  type PendingSaasPackage,
} from "@/features/saas-categories";
import { useResourcePermissions } from "@/shared/auth/use-resource-permissions";
import { usePermissions } from "@/shared/auth/use-permissions";
import { AppButton, LogoUploadField, Page } from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { PATHS } from "@/shared/config/paths";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { todayInBusinessZone } from "@/shared/utils/date.utils";
import { ProductPendingDocuments } from "../components/ProductPendingDocuments";
import { ProductFormFields } from "../components/ProductFormFields";
import { productKeys, productQueries } from "../queries/product.queries";
import { productSchema, type ProductFormValues } from "../schemas/product.schema";
import {
  createProductWithAssets,
  type PendingProductDocument,
  type ProductCreateProgress,
} from "../utils/product-create-workflow";
import {
  createProductDocument,
  importProductDocumentsFromCompany,
  uploadProductDocumentFiles,
  uploadProductLogo,
} from "../services/product-document.service";
import { createProduct } from "../services/product.service";
import { buildProductAutofillValues } from "../utils/product.autofill";
import { PRODUCT_FORM_DEFAULTS, toProductUpsertPayload } from "../utils/product.form";

export const ProductCreateView = () => {
  const router = useRouter();
  // Danh sách cần Product.ReadAll — thiếu quyền thì không có chỗ để "quay lại".
  const { canList } = useResourcePermissions("Product");
  const queryClient = useQueryClient();
  const tProducts = useTranslations("products");
  const tCommon = useTranslations("common");

  const [completed, setCompleted] = useState(false);
  const tDocuments = useTranslations("products.documents");
  const tLogo = useTranslations("products.logo");
  const [pendingLogo, setPendingLogo] = useState<File | null>(null);
  const [documents, setDocuments] = useState<PendingProductDocument[]>([]);
  const [packages, setPackages] = useState<PendingSaasPackage[]>([]);
  const [createdId, setCreatedId] = useState<number | null>(null);
  const progress = useRef<ProductCreateProgress>({ documents: {} });
  const { can } = usePermissions();
  const canUpload = can("Product.Update");
  const canCreatePackages = can("SaasCategory.Create");
  const canReadLookups = can("Product.ReadAll");
  const lookupsQuery = useQuery({ ...productQueries.lookups(), enabled: canReadLookups });

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: PRODUCT_FORM_DEFAULTS,
  });
  const productName = useWatch({ control: form.control, name: "name" });

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) =>
      createProductWithAssets({
        progress: progress.current,
        uploadFailedMessage: tDocuments("uploadFailed"),
        importUncertainMessage: tDocuments("importOutcomeUnknown"),
        payload: {
          ...toProductUpsertPayload(values, { includePartners: true }),
          ...(values.initialCost != null && values.initialCost !== ""
            ? { initialCost: Number(values.initialCost), initialCostDate: todayInBusinessZone() }
            : {}),
        },
        logo: canUpload ? pendingLogo : null,
        documents: canUpload ? documents : [],
        packages: canCreatePackages
          ? packages.map(({ key, values }) => {
              const { productId: _productId, ...payload } = toSaasCategoryWrite(values);
              return { key, payload };
            })
          : [],
        api: {
          create: createProduct,
          logo: uploadProductLogo,
          upload: uploadProductDocumentFiles,
          document: createProductDocument,
          importDocuments: importProductDocumentsFromCompany,
          package: createSaasCategory,
        },
        onCreated: () => {
          setCreatedId(progress.current.productId ?? null);
        },
      }),
    successMessage: tProducts("createdSuccess"),
    onSuccess: async () => {
      setCompleted(true);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: productKeys.all }),
        queryClient.invalidateQueries({ queryKey: ["saas"] }),
      ]);
      if (canList) router.push(PATHS.PRODUCTS.ROOT);
      else {
        form.reset(PRODUCT_FORM_DEFAULTS);
        setPendingLogo(null);
        setDocuments([]);
        setPackages([]);
        setCreatedId(null);
        setCompleted(false);
        progress.current = { documents: {} };
      }
    },
  });

  const handleAutofill = () => {
    const ownerIds = (lookupsQuery.data?.owners ?? []).map((u) => u.id);
    const industryIds = (lookupsQuery.data?.industries ?? [])
      .filter((industry) => industry.isActive)
      .map((industry) => industry.id);
    const partnerIds = (lookupsQuery.data?.partners ?? [])
      .filter((partner) => partner.status.toUpperCase() === "ACTIVE")
      .map((partner) => partner.id);
    form.reset(buildProductAutofillValues(ownerIds, industryIds, partnerIds), {
      keepDefaultValues: false,
    });
  };

  return (
    <Page
      title={tProducts("createTitle")}
      titleIcon={Package}
      breadcrumb={[
        { label: tProducts("title"), href: canList ? PATHS.PRODUCTS.ROOT : undefined },
        { label: tProducts("createTitle") },
      ]}
      actions={
        <>
          {ENV.IS_LOCAL && (
            <AppButton
              type="button"
              disabled={isPending || createdId != null}
              variant="outline"
              leftIcon={<Zap className="text-warning size-4" />}
              onClick={handleAutofill}
            >
              {tCommon("autofill")}
            </AppButton>
          )}
          {canList && (
            <AppButton
              type="button"
              variant="outline"
              leftIcon={<ArrowLeft className="size-4" />}
              onClick={() => router.push(PATHS.PRODUCTS.ROOT)}
            >
              {tCommon("back")}
            </AppButton>
          )}
          {can("Product.Create") && (
            <AppButton
              type="button"
              loading={isPending}
              disabled={completed}
              leftIcon={<Save className="size-4" />}
              onClick={() => submitForm()}
            >
              {createdId != null ? tProducts("retryAssets") : tCommon("createSubmit")}
            </AppButton>
          )}
        </>
      }
    >
      <div className="space-y-4">
        {createdId != null && !isPending && !completed && (
          <div className="space-y-4">
            <p
              role="status"
              className="border-warning/50 bg-warning-soft text-foreground rounded-2xl border p-4 text-sm"
            >
              {tProducts("assetsIncomplete")}
            </p>
            {can("Product.Read") && (
              <AppButton
                type="button"
                variant="outline"
                onClick={() => router.push(PATHS.PRODUCTS.DETAIL(createdId))}
              >
                {tDocuments("checkProductDocuments")}
              </AppButton>
            )}
          </div>
        )}
        {canUpload && (
          <LogoUploadField
            asSection
            label={tLogo("title")}
            hint={tLogo("hint")}
            alt={tProducts("createTitle")}
            fallbackIcon={Package}
            pendingFile={pendingLogo}
            disabled={isPending || createdId != null}
            uploadLabel={tLogo("upload")}
            replaceLabel={tLogo("replace")}
            removeLabel={tLogo("remove")}
            invalidTypeMessage={tLogo("invalidType")}
            tooLargeMessage={tLogo("tooLarge")}
            onSelectFile={setPendingLogo}
            onRemove={() => setPendingLogo(null)}
          />
        )}
        <FormProvider {...form}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (can("Product.Create") && !isPending) submitForm();
            }}
          >
            <fieldset className="min-w-0" disabled={isPending || createdId != null}>
              <ProductFormFields
                lookups={lookupsQuery.data}
                lookupsLoading={lookupsQuery.isLoading}
                lookupsError={lookupsQuery.isError}
                canReadLookups={canReadLookups}
              />
            </fieldset>
          </form>
        </FormProvider>
        <PendingSaasPackagesSection
          items={packages}
          onChange={setPackages}
          disabled={isPending || createdId != null}
          productName={productName}
        />
        {canUpload && (
          <ProductPendingDocuments
            items={documents}
            onChange={setDocuments}
            disabled={isPending || createdId != null}
          />
        )}
      </div>
    </Page>
  );
};
