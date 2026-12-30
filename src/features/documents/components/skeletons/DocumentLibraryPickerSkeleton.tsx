import { Skeleton, SkeletonStatus } from "@/shared/components";
import { useTranslations } from "next-intl";

/** Cùng nhịp hàng và đường nhánh với cây chọn tài liệu. */
export const DocumentLibraryPickerSkeleton = ({ filesOnly = false }: { filesOnly?: boolean }) => {
  const t = useTranslations("documentLibraryPicker");
  if (filesOnly)
    return (
      <SkeletonStatus label={t("loading")}>
        {[0, 1].map((key) => (
          <div key={key} className="flex items-start gap-2 py-2 pl-10">
            <Skeleton className="mt-0.5 size-4 shrink-0" />
            <div className="min-w-0 flex-1 space-y-1">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-24" />
            </div>
            <Skeleton className="h-8 w-16 rounded-full" />
          </div>
        ))}
      </SkeletonStatus>
    );
  return (
    <SkeletonStatus label={t("loading")} className="max-h-80 overflow-y-auto">
      {[0, 1, 2].map((key) => (
        <div key={key}>
          <div className="flex items-start gap-2 py-2">
            <Skeleton className="size-8 shrink-0 rounded-full" />
            <Skeleton className="mt-2 size-4 shrink-0" />
            <Skeleton className="mt-1.5 h-4 w-40 max-w-full" />
          </div>
          <div className="border-border ml-4 border-l pl-4">
            <div className="flex items-start gap-2 py-2">
              <Skeleton className="size-8 shrink-0 rounded-full" />
              <Skeleton className="mt-2 size-4 shrink-0" />
              <Skeleton className="mt-1.5 h-4 w-32 max-w-full" />
            </div>
          </div>
        </div>
      ))}
    </SkeletonStatus>
  );
};
