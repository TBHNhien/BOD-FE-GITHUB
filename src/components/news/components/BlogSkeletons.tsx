import { Skeleton } from '@/components/ui/skeleton'

export const BlogCardSkeleton = () => (
  <div className="flex h-full w-full flex-col overflow-hidden rounded-[8px] border border-[#DEE4ED] bg-white shadow-md">
    <Skeleton className="aspect-[16/9] w-full rounded-none" />
    <div className="flex flex-1 flex-col gap-2 p-4">
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-2/3" />
    </div>
  </div>
)

export const HeroCardSkeleton = () => (
  <div className="flex flex-col rounded-[8px] border border-[#DEE4ED] bg-white shadow-lg lg:h-[736px]">
    <div className="relative aspect-square w-full lg:h-[80%]">
      <Skeleton className="absolute inset-0 rounded-t-[8px]" />
    </div>
    <div className="flex flex-1 flex-col gap-2 p-4">
      <Skeleton className="h-6 w-3/4" />
      <Skeleton className="h-4 w-full animate-pulse" />
      <Skeleton className="h-4 w-5/6 animate-pulse" />
    </div>
  </div>
)

export const PreviewCardSkeleton = () => (
  <div className="flex w-full flex-col overflow-hidden rounded-[8px] border border-[#DEE4ED] bg-white shadow-lg lg:h-[128px] lg:flex-row">
    <div className="relative aspect-[16/9] w-full lg:w-[46%]">
      <Skeleton className="absolute inset-0" />
    </div>
    <div className="flex w-full flex-col gap-2 p-4 lg:w-[54%]">
      <Skeleton className="h-4 w-3/4 animate-pulse" />
      <Skeleton className="h-3 w-full animate-pulse" />
      <Skeleton className="h-3 w-5/6 animate-pulse" />
    </div>
  </div>
)
