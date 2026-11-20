"use client";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Save, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { AppButton, Page } from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { PATHS } from "@/shared/config/paths";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { ProductFormFields } from "../components/ProductFormFields";
import { productKeys, productQueries } from "../queries/product.queries";
import { productSchema, type ProductFormValues } from "../schemas/product.schema";
import { createProduct } from "../services/product.service";
import { buildProductAutofillValues } from "../utils/product.autofill";
import { PRODUCT_FORM_DEFAULTS, toProductUpsertPayload } from "../utils/product.form";

export const ProductCreateView = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const tProducts = useTranslations("products");
  const tCommon = useTranslations("common");

  const ownersQuery = useQuery(productQueries.owners());
  const industriesQuery = useQuery(productQueries.industries());

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: PRODUCT_FORM_DEFAULTS,
  });

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => createProduct(toProductUpsertPayload(values)),
    successMessage: tProducts("createdSuccess"),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: productKeys.all });
      router.push(PATHS.PRODUCTS.ROOT);
    },
  });

  const handleAutofill = () => {
    const ownerIds = (ownersQuery.data?.items ?? []).map((u) => u.id);
    const industryIds = (industriesQuery.data ?? [])
      .filter((industry) => industry.isActive)
      .map((industry) => industry.id);
    form.reset(buildProductAutofillValues(ownerIds, industryIds), { keepDefaultValues: false });
  };

  return (
    <Page
      title={tProducts("createTitle")}
      subtitle={tProducts("subtitle")}
      breadcrumb={[
        { label: tProducts("title"), href: PATHS.PRODUCTS.ROOT },
        { label: tProducts("createTitle") },
      ]}
      actions={
        <>
          {ENV.IS_LOCAL && (
            <AppButton
              type="button"
              variant="outline"
              leftIcon={<Zap className="text-warning size-4" />}
              onClick={handleAutofill}
            >
              {tCommon("autofill")}
            </AppButton>
          )}
          <AppButton
            type="button"
            variant="outline"
            leftIcon={<ArrowLeft className="size-4" />}
            onClick={() => router.push(PATHS.PRODUCTS.ROOT)}
          >
            {tCommon("back")}
          </AppButton>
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
          <ProductFormFields ownersData={ownersQuery.data} />
        </form>
      </FormProvider>
    </Page>
  );
};
