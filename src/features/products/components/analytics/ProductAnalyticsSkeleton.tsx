"use client";

import { Skeleton } from "@/shared/components";

export const ProductAnalyticsSkeleton = () => (
  <div role="status" aria-busy="true" className="space-y-6">
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: 4 }, (_, index) => (
        <Skeleton key={index} className="h-[116px] rounded-2xl" />
      ))}
    </div>
    <Skeleton className="h-[320px] rounded-2xl" />
    <Skeleton className="h-[260px] rounded-2xl" />
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
      {Array.from({ length: 3 }, (_, index) => (
        <Skeleton key={index} className="h-[240px] rounded-2xl" />
      ))}
    </div>
  </div>
);
