"use client";

import { useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { LinkOptionPicker } from "@/shared/components";
import { partnerQueries } from "../../queries/partner.queries";
import type { PartnerListItem } from "../../types/partner.type";

interface PartnerPickerProps {
  onPick: (partner: PartnerListItem) => void;
  disabled?: boolean;
}

/** Tìm đối tác từ `GET /api/partners` (tìm bằng `q`, sắp theo tên, tải tiếp theo trang). */
export const PartnerPicker = ({ onPick, disabled }: PartnerPickerProps) => {
  const t = useTranslations("partners.links");
  const [keyword, setKeyword] = useState("");
  const query = useInfiniteQuery(partnerQueries.options(keyword));
  // Dữ liệu có thể dịch trang giữa hai lần tải — bỏ đối tác trùng id.
  const partners = [
    ...new Map(
      (query.data?.pages ?? []).flatMap((page) => page.items).map((item) => [item.id, item]),
    ).values(),
  ];

  return (
    <LinkOptionPicker
      title={t("addPartnerTitle")}
      placeholder={t("searchPartnerPlaceholder")}
      emptyText={t("noPartnerFound")}
      forbiddenText={t("noPartnerPermission")}
      keyword={keyword}
      onKeywordChange={setKeyword}
      options={partners}
      isPending={query.isPending}
      error={query.error}
      onRetry={() => void query.refetch()}
      hasMore={query.hasNextPage}
      isFetchingMore={query.isFetchingNextPage}
      isFetchMoreError={query.isFetchNextPageError}
      onLoadMore={() => void query.fetchNextPage()}
      onPick={(id) => {
        const partner = partners.find((item) => item.id === id);
        if (partner) onPick(partner);
      }}
      disabled={disabled}
    />
  );
};
