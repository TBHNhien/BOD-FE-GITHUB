"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Package } from "lucide-react";
import { useTranslations } from "next-intl";
import { handleApiResponse } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  EntityLogo,
  getProductLogoUrl,
  LogoUploadField,
  SectionCard,
  toast,
  useConfirm,
} from "@/shared/components";
import { productKeys } from "../queries/product.queries";
import { deleteProductLogo, uploadProductLogo } from "../services/product-document.service";
import type { ProductRecord } from "../types/product.type";

export const ProductLogoSection = ({ product }: { product: ProductRecord }) => {
  const t = useTranslations("products.logo");
  const { can } = usePermissions();
  const client = useQueryClient();
  const { confirmDestructive } = useConfirm();
  const mutation = useMutation({
    mutationFn: async (file: File | null) => {
      if (!can("Product.Update")) return;
      const result = file
        ? await uploadProductLogo(product.id, file)
        : await deleteProductLogo(product.id);
      if (handleApiResponse(result, { successMessage: t("saved") })) {
        client.setQueryData<ProductRecord>(productKeys.detail(String(product.id)), (current) =>
          current
            ? {
                ...current,
                logoFileId: file && result.data ? result.data.logoFileId : null,
              }
            : current,
        );
        await Promise.all([
          client.invalidateQueries({ queryKey: productKeys.all }),
          client.invalidateQueries({ queryKey: ["saas"] }),
        ]);
      }
    },
    onError: (error) => toast.error(error.message),
  });
  const url = getProductLogoUrl(product.id, product.logoFileId);
  return (
    <section className="space-y-4">
      {can("Product.Update") ? (
        <LogoUploadField
          asSection
          label={t("title")}
          hint={t("hint")}
          currentUrl={url}
          alt={product.name}
          fallbackIcon={Package}
          loading={mutation.isPending}
          uploadLabel={t("upload")}
          replaceLabel={t("replace")}
          removeLabel={t("remove")}
          invalidTypeMessage={t("invalidType")}
          tooLargeMessage={t("tooLarge")}
          onSelectFile={(file) => mutation.mutate(file)}
          onRemove={() =>
            confirmDestructive({
              title: t("deleteTitle"),
              onConfirm: () => mutation.mutateAsync(null),
            })
          }
        />
      ) : (
        <SectionCard title={t("title")} titleIcon={Package}>
          {url ? (
            <EntityLogo
              src={url}
              alt={product.name}
              fallbackIcon={Package}
              size="lg"
              framed={false}
            />
          ) : (
            <Package aria-hidden className="text-primary size-6" />
          )}
        </SectionCard>
      )}
    </section>
  );
};
