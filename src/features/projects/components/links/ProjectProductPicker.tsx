"use client";

import { useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import type { ProductRecord } from "@/features/products";
import { LinkOptionPicker } from "@/shared/components";
import { flattenPages, projectQueries } from "../../queries/project.queries";

interface ProjectProductPickerProps {
  onPick: (product: ProductRecord) => void;
  disabled?: boolean;
}

/** Tìm sản phẩm từ `GET /api/products` (tìm bằng `search`, tải tiếp theo trang). */
export const ProjectProductPicker = ({ onPick, disabled }: ProjectProductPickerProps) => {
  const t = useTranslations("projects.links");
  const [keyword, setKeyword] = useState("");
  const query = useInfiniteQuery(projectQueries.productOptions(keyword));
  const products = flattenPages(query.data?.pages);

  return (
    <LinkOptionPicker
      title={t("addProductTitle")}
      placeholder={t("searchProductPlaceholder")}
      emptyText={t("noProductFound")}
      forbiddenText={t("noProductPermission")}
      keyword={keyword}
      onKeywordChange={setKeyword}
      options={products}
      isPending={query.isPending}
      error={query.error}
      onRetry={() => void query.refetch()}
      hasMore={query.hasNextPage}
      isFetchingMore={query.isFetchingNextPage}
      isFetchMoreError={query.isFetchNextPageError}
      onLoadMore={() => void query.fetchNextPage()}
      onPick={(id) => {
        const product = products.find((item) => item.id === id);
        if (product) onPick(product);
      }}
      disabled={disabled}
    />
  );
};
