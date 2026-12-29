"use client";

import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import { ApiRouters } from "@/shared/api/api-routes";
import { cn } from "@/shared/utils/cn";

export const getProjectLogoUrl = (
  projectId: string | number | null | undefined,
  logoFileId: number | null | undefined,
): string | null =>
  projectId != null && logoFileId != null
    ? `${ApiRouters.PROJECTS.LOGO(projectId)}?v=${logoFileId}`
    : null;

export const getProductLogoUrl = (
  productId: string | number,
  logoFileId: number | null | undefined,
): string | null =>
  logoFileId != null ? `${ApiRouters.PRODUCTS.LOGO(productId)}?v=${logoFileId}` : null;

export const getCustomerLogoUrl = (
  customerId: string | number | null | undefined,
  logoFileId: number | null | undefined,
): string | null =>
  customerId != null && logoFileId != null
    ? `${ApiRouters.CRM.CUSTOMER_LOGO(customerId)}?v=${logoFileId}`
    : null;

/** Ưu tiên logo Dự án, nếu trống thì dùng logo Khách hàng, cuối cùng trả `null` để fallback icon. */
export const resolveProjectDisplayLogoUrl = (params: {
  projectId: string | number;
  logoFileId?: number | null;
  customerPartnerId?: number | null;
  customerLogoFileId?: number | null;
}): string | null =>
  getProjectLogoUrl(params.projectId, params.logoFileId) ??
  getCustomerLogoUrl(params.customerPartnerId, params.customerLogoFileId);

const SIZE_CLASSES = {
  sm: { box: "size-9 rounded-lg", icon: "size-4" },
  md: { box: "size-10 rounded-xl", icon: "size-5" },
  lg: { box: "size-12 rounded-2xl", icon: "size-6" },
} as const;

export interface EntityLogoProps {
  src?: string | null;
  alt: string;
  fallbackIcon: LucideIcon;
  size?: keyof typeof SIZE_CLASSES;
  /** `false`: chỉ hiện ảnh logo, không viền, không nền, không bo góc. */
  framed?: boolean;
  className?: string;
}

export const EntityLogo = ({
  src,
  alt,
  fallbackIcon: FallbackIcon,
  size = "md",
  framed = true,
  className,
}: EntityLogoProps) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = Boolean(src) && failedSrc !== src;
  const dims = SIZE_CLASSES[size];

  if (showImage && src) {
    return (
      <div
        className={cn(
          "flex shrink-0 items-center justify-center",
          dims.box,
          framed ? "border-border/80 bg-background overflow-hidden border p-1" : "rounded-none",
          className,
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailedSrc(src)}
          className="size-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "bg-brand-soft text-primary flex shrink-0 items-center justify-center",
        dims.box,
        className,
      )}
    >
      <FallbackIcon aria-hidden className={dims.icon} />
    </div>
  );
};
