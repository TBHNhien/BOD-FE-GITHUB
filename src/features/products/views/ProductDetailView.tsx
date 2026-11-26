"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, ExternalLink, Eye, Save, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { parseAsStringLiteral, useQueryState } from "nuqs";
import { PartnerLinksSection } from "@/features/partners";
import { handleApiResponse } from "@/shared/api/handle-api";
import { useResourcePermissions } from "@/shared/auth/use-resource-permissions";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  DetailFormSkeleton,
  ErrorState,
  Page,
  StatusBadge,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  useConfirm,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import { ProductFormFields } from "../components/ProductFormFields";
import { ProductAiTab } from "../components/ai/ProductAiTab";
import { resolveProductStatusTone } from "../configs/product.columns";
import { PRODUCT_STATUS_PRESETS, type KnownProductStatus } from "../constants/product.constants";
import { productKeys, productQueries } from "../queries/product.queries";
import { productSchema, type ProductFormValues } from "../schemas/product.schema";
import { deleteProduct, replaceProductPartners, updateProduct } from "../services/product.service";
import {
  PRODUCT_FORM_DEFAULTS,
  toProductFormValues,
  toProductUpsertPayload,
} from "../utils/product.form";

const isKnownStatus = (val: string): val is KnownProductStatus =>
  (PRODUCT_STATUS_PRESETS as readonly string[]).includes(val);

const DETAIL_TABS = ["info", "ai"] as const;
type ProductDetailTab = (typeof DETAIL_TABS)[number];

export const ProductDetailView = ({ id }: { id: string }) => {
  const router = useRouter();
  // Danh sách cần Product.ReadAll — thiếu quyền thì không có chỗ để "quay lại".
  const { canList } = useResourcePermissions("Product");
  const queryClient = useQueryClient();
  const tProducts = useTranslations("products");
  const tDetailTabs = useTranslations("products.detailTabs");
  const tFields = useTranslations("products.fields");
  const tStatus = useTranslations("products.status");
  const tCommon = useTranslations("common");
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();

  const canUpdate = can("Product.Update");
  const canDelete = can("Product.Delete");
  const canReadAi = can("Product.Read");

  const [activeTab, setActiveTab] = useQueryState(
    "tab",
    parseAsStringLiteral(DETAIL_TABS).withDefault("info").withOptions({
      history: "replace",
      clearOnDefault: true,
    }),
  );
  const resolvedTab: ProductDetailTab = canReadAi ? activeTab : "info";

  const query = useQuery(productQueries.detail(id));
  const ownersQuery = useQuery({ ...productQueries.owners(), enabled: can("User.ReadAll") });

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    disabled: !canUpdate,
    defaultValues: PRODUCT_FORM_DEFAULTS,
  });

  // Tải lại chi tiết (VD: sau khi lưu đối tác liên kết) không ghi đè ô người dùng đang sửa.
  useEffect(() => {
    if (query.data) {
      form.reset(toProductFormValues(query.data), { keepDirtyValues: true });
    }
  }, [form, query.data]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => updateProduct(id, toProductUpsertPayload(values)),
    successMessage: tProducts("updatedSuccess"),
    onSuccess: async () => {
      form.reset(form.getValues());
      await queryClient.invalidateQueries({ queryKey: productKeys.all });
    },
  });

  const handleDelete = () => {
    confirmDestructive({
      onConfirm: async () => {
        const res = await deleteProduct(id);
        if (handleApiResponse(res, { successMessage: tProducts("deletedSuccess") })) {
          await queryClient.invalidateQueries({ queryKey: productKeys.all });
          router.push(canList ? PATHS.PRODUCTS.ROOT : PATHS.HOME);
        }
      },
    });
  };

  const product = query.data;
  const pageSubtitle = product
    ? tProducts("detailSubtitle", { code: product.code })
    : tProducts("subtitle");

  const resolvedStatusLabel =
    product && isKnownStatus(product.status) ? tStatus(product.status) : (product?.status ?? "");

  const infoSections = product ? (
    <>
      <FormProvider {...form}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (canUpdate) submitForm();
          }}
        >
          <ProductFormFields
            mode="edit"
            ownersData={ownersQuery.data}
            linkedIndustries={product.industries}
          />
        </form>
      </FormProvider>

      <PartnerLinksSection
        links={product.partners ?? []}
        canUpdate={canUpdate}
        save={(items) => replaceProductPartners(id, items)}
        onSaved={() =>
          queryClient.invalidateQueries({ queryKey: productKeys.detail(id), exact: true })
        }
      />
    </>
  ) : null;

  return (
    <Page
      title={product?.name ?? tProducts("title")}
      subtitle={pageSubtitle}
      breadcrumb={[
        { label: tProducts("title"), href: canList ? PATHS.PRODUCTS.ROOT : undefined },
        { label: product?.code ?? id },
      ]}
      actions={
        <>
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
          {Boolean(product?.demoUrl) && (
            <AppButton
              type="button"
              variant="outline"
              leftIcon={<ExternalLink className="size-4" />}
              onClick={() => {
                if (product?.demoUrl) {
                  window.open(product.demoUrl, "_blank", "noopener,noreferrer");
                }
              }}
            >
              {tProducts("openDemo")}
            </AppButton>
          )}
          {Boolean(product && canDelete) && (
            <AppButton
              type="button"
              variant="destructive"
              leftIcon={<Trash2 className="size-4" />}
              onClick={handleDelete}
            >
              {tCommon("delete")}
            </AppButton>
          )}
          {Boolean(product && canUpdate && resolvedTab === "info") && (
            <AppButton
              type="button"
              loading={isPending}
              leftIcon={<Save className="size-4" />}
              onClick={() => submitForm()}
            >
              {tCommon("save")}
            </AppButton>
          )}
        </>
      }
    >
      {query.isLoading && <DetailFormSkeleton />}
      {!query.isLoading && Boolean(query.error) && (
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      )}
      {!query.isLoading && !query.error && Boolean(product) && (
        <div className="space-y-4">
          {!canUpdate && (
            <div className="border-primary/25 bg-accent/70 text-accent-foreground flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-xs font-medium">
              <Eye className="size-4 shrink-0" />
              <span>{tCommon("readOnlyBanner")}</span>
            </div>
          )}

          <div className="border-border bg-card divide-border grid grid-cols-2 gap-4 rounded-2xl border px-5 py-4 shadow-2xs sm:grid-cols-4 sm:gap-0 sm:divide-x">
            <div className="sm:pr-5">
              <div className="text-muted-foreground text-xs font-medium">{tFields("code")}</div>
              <div className="text-primary mt-1 font-mono text-sm font-semibold">
                {product!.code}
              </div>
            </div>
            <div className="sm:px-5">
              <div className="text-muted-foreground text-xs font-medium">{tFields("status")}</div>
              <div className="mt-1">
                <StatusBadge tone={resolveProductStatusTone(product!.status)}>
                  {resolvedStatusLabel}
                </StatusBadge>
              </div>
            </div>
            <div className="sm:px-5">
              <div className="text-muted-foreground text-xs font-medium">
                {tFields("createdAt")}
              </div>
              <div className="text-foreground mt-1 text-sm font-semibold tabular-nums">
                {formatDisplayDate(product!.createdAt)}
              </div>
            </div>
            <div className="sm:pl-5">
              <div className="text-muted-foreground text-xs font-medium">
                {tFields("lastModifiedAt")}
              </div>
              <div className="text-foreground mt-1 text-sm font-semibold tabular-nums">
                {formatDisplayDate(product!.lastModifiedAt ?? product!.createdAt)}
              </div>
            </div>
          </div>

          {canReadAi ? (
            <Tabs
              value={resolvedTab}
              onValueChange={(val) => void setActiveTab(val as ProductDetailTab)}
            >
              <TabsList>
                <TabsTrigger value="info">{tDetailTabs("info")}</TabsTrigger>
                <TabsTrigger value="ai">{tDetailTabs("ai")}</TabsTrigger>
              </TabsList>
              <TabsContent value="info" className="mt-4 space-y-4">
                {infoSections}
              </TabsContent>
              <TabsContent value="ai" className="mt-4">
                <ProductAiTab productId={id} canUpdate={canUpdate} />
              </TabsContent>
            </Tabs>
          ) : (
            infoSections
          )}
        </div>
      )}
    </Page>
  );
};
