"use client";

import { useTranslations } from "next-intl";
import { BrandMark, Skeleton, SkeletonStatus } from "@/shared/components";
import { ENV } from "@/shared/config/env";

const FieldSkeleton = () => (
  <div className="space-y-1.5">
    <Skeleton className="h-5 w-32" />
    <Skeleton className="h-10 w-full rounded-full" />
  </div>
);

export const LoginSkeleton = () => {
  const t = useTranslations("common");

  return (
    <SkeletonStatus
      label={t("loading")}
      className="flex w-full max-w-md flex-col items-center gap-5 sm:gap-6"
    >
      <header className="flex flex-col items-center gap-3 text-center">
        <BrandMark width={176} />
        <div aria-hidden="true" className="flex items-center gap-2.5">
          <span className="via-border to-border/80 h-px w-14 bg-linear-to-r from-transparent" />
          <span className="bg-primary/70 size-1.5 rotate-45 rounded-xs" />
          <span className="from-border/80 via-border h-px w-14 bg-linear-to-r to-transparent" />
        </div>
      </header>
      <div
        aria-hidden="true"
        className="border-border bg-card/60 w-full rounded-3xl border p-6 sm:p-8"
      >
        <Skeleton className="mx-auto mb-6 h-8 w-36" />
        <div className="space-y-4">
          <FieldSkeleton />
          <FieldSkeleton />
          <div className="flex justify-between gap-2 pt-0.5">
            <Skeleton className="h-4 w-28 self-center" />
            <Skeleton className="h-8 w-28 rounded-full" />
          </div>
          <div className="pt-1.5">
            <Skeleton className="h-12 w-full rounded-full" />
          </div>
        </div>
      </div>
      {ENV.IS_LOCAL && <Skeleton className="h-8 w-40 rounded-full" />}
    </SkeletonStatus>
  );
};
