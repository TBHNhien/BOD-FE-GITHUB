"use client";

import { RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton } from "./AppButton";

export interface LoadMoreButtonProps {
  hasMore: boolean;
  isLoading: boolean;
  /** Lỗi khi tải trang kế tiếp — các dòng đã có vẫn được giữ. */
  isError: boolean;
  onLoadMore: () => void;
}

/** Nút "Xem thêm" cho danh sách nối trang (`useInfiniteQuery`). */
export const LoadMoreButton = ({
  hasMore,
  isLoading,
  isError,
  onLoadMore,
}: LoadMoreButtonProps) => {
  const t = useTranslations("common");

  if (isError) {
    return (
      <div className="flex flex-wrap items-center justify-center gap-3 py-3">
        <p className="text-destructive text-xs font-medium">{t("loadMoreError")}</p>
        <AppButton
          type="button"
          size="sm"
          variant="outline"
          loading={isLoading}
          leftIcon={<RotateCcw className="size-3.5" />}
          onClick={onLoadMore}
        >
          {t("retry")}
        </AppButton>
      </div>
    );
  }

  if (!hasMore) return null;

  return (
    <div className="flex justify-center py-3">
      <AppButton type="button" size="sm" variant="outline" loading={isLoading} onClick={onLoadMore}>
        {t("loadMore")}
      </AppButton>
    </div>
  );
};
