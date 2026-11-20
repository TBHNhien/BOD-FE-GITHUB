"use client";

import { useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import type { PartnerListItem } from "@/features/partners";
import { flattenPages, projectQueries } from "../../queries/project.queries";
import { LinkOptionPicker } from "./LinkOptionPicker";

interface ProjectPartnerPickerProps {
  onPick: (partner: PartnerListItem) => void;
  disabled?: boolean;
}

/** Tìm đối tác từ `GET /api/partners` (tìm bằng `q`, sắp theo tên, tải tiếp theo trang). */
export const ProjectPartnerPicker = ({ onPick, disabled }: ProjectPartnerPickerProps) => {
  const t = useTranslations("projects.links");
  const [keyword, setKeyword] = useState("");
  const query = useInfiniteQuery(projectQueries.partnerOptions(keyword));
  const partners = flattenPages(query.data?.pages);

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
