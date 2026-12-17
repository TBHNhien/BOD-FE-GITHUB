"use client";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Save, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { useResourcePermissions } from "@/shared/auth/use-resource-permissions";
import { usePermissions } from "@/shared/auth/use-permissions";
import { AppButton, Page } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { todayInBusinessZone } from "@/shared/utils/date.utils";
import { ProductFormFields } from "../components/ProductFormFields";
import { productKeys, productQueries } from "../queries/product.queries";
import { productSchema, type ProductFormValues } from "../schemas/product.schema";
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

  const { can } = usePermissions();
  const canReadLookups = can("Product.ReadAll");
  const lookupsQuery = useQuery({ ...productQueries.lookups(), enabled: canReadLookups });

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: PRODUCT_FORM_DEFAULTS,
  });

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) =>
      createProduct({
        ...toProductUpsertPayload(values, { includePartners: true }),
        ...(values.initialCost != null && values.initialCost !== ""
          ? { initialCost: Number(values.initialCost), initialCostDate: todayInBusinessZone() }
          : {}),
      }),
    successMessage: tProducts("createdSuccess"),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: productKeys.all }),
        queryClient.invalidateQueries({ queryKey: ["saas"] }),
      ]);
      if (canList) router.push(PATHS.PRODUCTS.ROOT);
      else form.reset(PRODUCT_FORM_DEFAULTS);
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
      subtitle={tProducts("subtitle")}
      breadcrumb={[
        { label: tProducts("title"), href: canList ? PATHS.PRODUCTS.ROOT : undefined },
        { label: tProducts("createTitle") },
      ]}
      actions={
        <>
          <AppButton
            type="button"
            variant="outline"
            leftIcon={<Zap className="text-warning size-4" />}
            onClick={handleAutofill}
          >
            {tCommon("autofill")}
          </AppButton>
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
          <AppButton
            type="button"
            loading={isPending}
            leftIcon={<Save className="size-4" />}
            onClick={() => submitForm()}
          >
            {tCommon("createSubmit")}
          </AppButton>
        </>
      }
    >
      <FormProvider {...form}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitForm();
          }}
        >
          <ProductFormFields
            lookups={lookupsQuery.data}
            lookupsLoading={lookupsQuery.isLoading}
            lookupsError={lookupsQuery.isError}
            canReadLookups={canReadLookups}
          />
        </form>
      </FormProvider>
    </Page>
  );
};
