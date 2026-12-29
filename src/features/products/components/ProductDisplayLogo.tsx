"use client";

import { Package } from "lucide-react";
import { ApiRouters } from "@/shared/api/api-routes";
import { EntityLogo, getProductLogoUrl } from "@/shared/components";

/** The logo endpoint requires a session, so catalog cards do not need Product.Read lookups. */
export const ProductDisplayLogo = ({
  productId,
  name,
  logoFileId,
}: {
  productId: number;
  name: string;
  logoFileId?: number | null;
}) => {
  const src =
    logoFileId === undefined
      ? ApiRouters.PRODUCTS.LOGO(productId)
      : getProductLogoUrl(productId, logoFileId);
  return <EntityLogo src={src} alt={name} fallbackIcon={Package} framed={false} />;
};
